// Google Calendar: sign-in, reading one calendar, and adding, changing and deleting its events.
// Setup (a Google Cloud project with an OAuth client) is in the README under "Adding events".
// The sign-in is kept in data/google.json; config.json holds the client ID and secret.
const fs = require('fs');
const crypto = require('crypto');

// Overridable only so the tests can stand in for Google.
const AUTH_URL = process.env.KH_GOOGLE_AUTH_URL || 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN_URL = process.env.KH_GOOGLE_TOKEN_URL || 'https://oauth2.googleapis.com/token';
const API = process.env.KH_GOOGLE_API || 'https://www.googleapis.com/calendar/v3';
const REVOKE_URL = process.env.KH_GOOGLE_REVOKE_URL || 'https://oauth2.googleapis.com/revoke';
// Events in the calendar, and the list of calendars (to pick one). Nothing else in the account.
const SCOPES = 'https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.calendarlist.readonly';
const TZ = Intl.DateTimeFormat().resolvedOptions().timeZone;

function createGoogle({ config, file, port }) {
  const client = config.google || {};
  const configured = !!(client.clientId && client.clientSecret);
  const redirectUri = `http://127.0.0.1:${port}/google/callback`;
  let saved = {};
  try { saved = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* not signed in yet */ }
  let access = null; // { token, expires }
  let problem = null; // shown on the setup page and the screens, e.g. an expired sign-in
  const pending = new Map(); // sign-in state -> PKCE verifier

  function save() {
    const tmp = `${file}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(saved, null, 2));
    fs.renameSync(tmp, file);
  }

  function authUrl() {
    const state = crypto.randomBytes(16).toString('hex');
    const verifier = crypto.randomBytes(32).toString('base64url');
    pending.set(state, verifier);
    setTimeout(() => pending.delete(state), 15 * 60e3);
    const q = new URLSearchParams({
      client_id: client.clientId, redirect_uri: redirectUri, response_type: 'code', scope: SCOPES,
      access_type: 'offline', prompt: 'consent', state,
      code_challenge: crypto.createHash('sha256').update(verifier).digest('base64url'), code_challenge_method: 'S256',
    });
    return `${AUTH_URL}?${q}`;
  }

  async function tokenRequest(params) {
    const r = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ client_id: client.clientId, client_secret: client.clientSecret, ...params }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.error_description || j.error || `Google said ${r.status}`); e.code = j.error; throw e; }
    return j;
  }

  async function finishSignIn(code, state) {
    const verifier = pending.get(state);
    if (!verifier) throw new Error('That sign-in link expired. Try again.');
    pending.delete(state);
    const j = await tokenRequest({ grant_type: 'authorization_code', code, redirect_uri: redirectUri, code_verifier: verifier });
    if (!j.refresh_token) throw new Error('Google didn’t return a lasting sign-in. Remove Kitchen Hub at myaccount.google.com/permissions and try again.');
    saved = { refreshToken: j.refresh_token };
    access = { token: j.access_token, expires: Date.now() + (j.expires_in - 60) * 1000 };
    problem = null;
    // Start with the main calendar; the setup page can switch it.
    const primary = (await calendars()).find((c) => c.primary);
    if (primary) Object.assign(saved, { calendarId: primary.id, calendarName: primary.name, calendarColor: primary.color });
    save();
  }

  async function token() {
    if (access && Date.now() < access.expires) return access.token;
    if (!saved.refreshToken) throw new Error('Google Calendar isn’t connected.');
    try {
      const j = await tokenRequest({ grant_type: 'refresh_token', refresh_token: saved.refreshToken });
      access = { token: j.access_token, expires: Date.now() + (j.expires_in - 60) * 1000 };
      problem = null;
      return access.token;
    } catch (err) {
      // Revoked, or a Google Cloud project left in "Testing" (sign-ins there last 7 days).
      if (err.code === 'invalid_grant') problem = 'The Google sign-in expired. Sign in again on the kitchen PC.';
      throw err;
    }
  }

  async function call(method, path, body, query) {
    const url = `${API}${path}${query ? `?${new URLSearchParams(query)}` : ''}`;
    const r = await fetch(url, {
      method,
      headers: { Authorization: `Bearer ${await token()}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (r.status === 204) return null;
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      const e = new Error((j.error && j.error.message) || `Google said ${r.status}`);
      e.status = r.status;
      throw e;
    }
    return j;
  }

  // Calendars this account can add events to.
  async function calendars() {
    const j = await call('GET', '/users/me/calendarList', null, { minAccessRole: 'writer' });
    return (j.items || []).map((c) => ({ id: c.id, name: c.summaryOverride || c.summary, color: c.backgroundColor, primary: !!c.primary }));
  }

  // Every event from `from` to `to`, repeating ones as separate days.
  async function listEvents(from, to) {
    const items = [];
    let pageToken;
    do {
      const j = await call('GET', `/calendars/${encodeURIComponent(saved.calendarId)}/events`, null, {
        singleEvents: 'true', orderBy: 'startTime', timeMin: from.toISOString(), timeMax: to.toISOString(),
        maxResults: '2500', ...(pageToken ? { pageToken } : {}),
      });
      items.push(...(j.items || []));
      pageToken = j.nextPageToken;
    } while (pageToken && items.length < 10000);
    return items.filter((e) => e.status !== 'cancelled');
  }

  // {title, date, allDay, start, end, endDate, location, description} from a screen → a Google event.
  // Only the fields that were sent are changed, so editing a title keeps the rest as it was.
  function toGoogle(f) {
    const out = {};
    if (f.summary !== undefined) out.summary = f.summary;
    if (f.location !== undefined) out.location = String(f.location).slice(0, 300);
    if (f.description !== undefined) out.description = String(f.description).slice(0, 2000);
    if (f.date !== undefined) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) throw Object.assign(new Error('A date is needed.'), { status: 400 });
      if (f.allDay) {
        const last = /^\d{4}-\d{2}-\d{2}$/.test(f.endDate || '') && f.endDate >= f.date ? f.endDate : f.date;
        const after = new Date(`${last}T12:00`); after.setDate(after.getDate() + 1);
        const ymd = `${after.getFullYear()}-${String(after.getMonth() + 1).padStart(2, '0')}-${String(after.getDate()).padStart(2, '0')}`;
        out.start = { date: f.date }; out.end = { date: ymd }; // Google's end date is the day after
      } else {
        if (!/^\d{2}:\d{2}$/.test(f.start || '') || !/^\d{2}:\d{2}$/.test(f.end || '')) throw Object.assign(new Error('A start and end time are needed.'), { status: 400 });
        let endDay = f.date;
        if (f.end <= f.start) { // ends after midnight
          const d = new Date(`${f.date}T12:00`); d.setDate(d.getDate() + 1);
          endDay = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }
        out.start = { dateTime: `${f.date}T${f.start}:00`, timeZone: TZ };
        out.end = { dateTime: `${endDay}T${f.end}:00`, timeZone: TZ };
      }
    }
    return out;
  }

  const eventsPath = (eventId) => `/calendars/${encodeURIComponent(saved.calendarId)}/events${eventId ? `/${encodeURIComponent(eventId)}` : ''}`;
  // sendUpdates=none: no emails to any guests on the event.
  const add = (f) => call('POST', eventsPath(), toGoogle(f), { sendUpdates: 'none' });
  const change = (eventId, f) => call('PATCH', eventsPath(eventId), toGoogle(f), { sendUpdates: 'none' });
  const remove = (eventId) => call('DELETE', eventsPath(eventId), null, { sendUpdates: 'none' }).catch((err) => {
    if (err.status === 410 || err.status === 404) return null; // already gone
    throw err;
  });

  return {
    configured,
    connected: () => !!(saved.refreshToken && saved.calendarId),
    calendarId: () => saved.calendarId,
    calendarName: () => saved.calendarName,
    calendarColor: () => saved.calendarColor,
    problem: () => problem,
    status: () => ({ configured, connected: !!(saved.refreshToken && saved.calendarId), calendar: saved.calendarName || null, problem }),
    authUrl, finishSignIn, calendars, listEvents, add, change, remove,
    choose(cal) { Object.assign(saved, { calendarId: cal.id, calendarName: cal.name, calendarColor: cal.color }); save(); },
    async disconnect() {
      // Tell Google to forget it too; carry on even if that fails (e.g. offline).
      if (saved.refreshToken) await fetch(`${REVOKE_URL}?token=${encodeURIComponent(saved.refreshToken)}`, { method: 'POST' }).catch(() => {});
      saved = {}; access = null; problem = null;
      fs.rmSync(file, { force: true });
    },
  };
}

module.exports = { createGoogle };
