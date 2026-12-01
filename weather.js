// Weather forecast for the kitchen screen and phones.
// Comes from Open-Meteo, or from the US National Weather Service when Open-Meteo is down,
// and is saved to disk so a restart during an outage still shows the last forecast.
// Both sources are turned into Open-Meteo's shape, which is what the screens read.
const fs = require('fs');

const NWS_HEADERS = { 'User-Agent': 'KitchenHub/1.0 (home kitchen display)', Accept: 'application/geo+json' };
const pad = (n) => String(n).padStart(2, '0');
const localDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// "2026-12-01T07:00", local time, like Open-Meteo's timezone=auto
const localTime = (d) => `${localDay(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;

async function getJson(url, headers) {
  const r = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (!r.ok) {
    const why = await r.json().then((j) => j.reason || j.detail || '').catch(() => '');
    throw new Error(`${new URL(url).host} answered ${r.status}${why ? ` (${why})` : ''}`);
  }
  return r.json();
}

async function fromOpenMeteo(w, units) {
  const q = new URLSearchParams({
    latitude: w.latitude, longitude: w.longitude, current: 'temperature_2m,weather_code',
    hourly: 'precipitation_probability,temperature_2m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max,sunrise,sunset,uv_index_max',
    temperature_unit: units, timezone: 'auto', forecast_days: 14,
  });
  const r = await getJson(`https://api.open-meteo.com/v1/forecast?${q}`);
  if (!r.daily || !r.current) throw new Error('Open-Meteo sent no forecast');
  return { current: r.current, hourly: r.hourly, daily: r.daily };
}

// NWS forecasts are words ("Chance Rain Showers"); turn them into Open-Meteo's weather codes.
function nwsCode(text) {
  const t = String(text || '').toLowerCase();
  if (/slight chance/.test(t)) return 2;
  if (/thunder/.test(t)) return 95;
  if (/snow|flurr|blizzard/.test(t)) return 73;
  if (/sleet|freezing|ice/.test(t)) return 66;
  if (/drizzle/.test(t)) return 51;
  if (/rain|shower/.test(t)) return 61;
  if (/fog|haze|smoke|mist/.test(t)) return 45;
  if (/partly|mostly sunny|mostly clear/.test(t)) return /mostly/.test(t) ? 1 : 2;
  if (/cloudy|overcast/.test(t)) return 3;
  return 0;
}

// Sunrise and sunset (to within a minute or two) from the standard sunrise equation; NWS doesn't give them.
function sunTimes(day, lat, lon) {
  const rad = Math.PI / 180;
  const [y, m, d] = day.split('-').map(Number);
  const n = Date.UTC(y, m - 1, d, 12) / 864e5 + 2440587.5 - 2451545;
  const j = n - lon / 360;
  const M = (357.5291 + 0.98560028 * j) % 360;
  const C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
  const L = (M + C + 180 + 102.9372) % 360;
  const transit = 2451545 + j + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
  const dec = Math.asin(Math.sin(L * rad) * Math.sin(23.4397 * rad));
  const cosW = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec));
  const w = Math.acos(Math.max(-1, Math.min(1, cosW))) / rad;
  const toDate = (jd) => new Date((jd - 2440587.5) * 864e5);
  return { sunrise: localTime(toDate(transit - w / 360)), sunset: localTime(toDate(transit + w / 360)) };
}

let nwsPoint = null; // the forecast links for this location; they don't change
async function fromNws(w, units) {
  const point = `${Number(w.latitude).toFixed(4)},${Number(w.longitude).toFixed(4)}`;
  if (!nwsPoint || nwsPoint.point !== point) {
    const p = (await getJson(`https://api.weather.gov/points/${point}`, NWS_HEADERS)).properties;
    nwsPoint = { point, hourly: p.forecastHourly, daily: p.forecast };
  }
  const [h, d] = await Promise.all([getJson(nwsPoint.hourly, NWS_HEADERS), getJson(nwsPoint.daily, NWS_HEADERS)]);
  const temp = (p) => (units === 'celsius' && p.temperatureUnit === 'F' ? ((p.temperature - 32) * 5) / 9
    : units !== 'celsius' && p.temperatureUnit === 'C' ? (p.temperature * 9) / 5 + 32 : p.temperature);
  const pop = (p) => (p.probabilityOfPrecipitation && p.probabilityOfPrecipitation.value) || 0;

  const now = Date.now();
  const hours = h.properties.periods.filter((p) => new Date(p.endTime).getTime() > now);
  const periods = d.properties.periods;
  if (!hours.length || !periods.length) throw new Error('weather.gov sent no forecast');
  const hourly = {
    time: hours.map((p) => localTime(new Date(p.startTime))),
    temperature_2m: hours.map(temp),
    precipitation_probability: hours.map(pop),
    weather_code: hours.map((p) => nwsCode(p.shortForecast)),
  };

  // Days: the high is the daytime period's temperature; the low is the night before ("Tonight" is
  // tomorrow's low, as with Open-Meteo). Where a period is missing (e.g. today after 6 PM), use the hours.
  const dayOf = (p) => localDay(new Date(p.startTime));
  const nextDay = (s) => { const [y, m, dd] = s.split('-').map(Number); return localDay(new Date(y, m - 1, dd + 1)); };
  const days = [...new Set([...hourly.time.map((t) => t.slice(0, 10)), ...periods.map(dayOf)])].sort();
  const daily = { time: [], temperature_2m_max: [], temperature_2m_min: [], weather_code: [],
    precipitation_probability_max: [], sunrise: [], sunset: [], uv_index_max: [] };
  for (const day of days) {
    const dayP = periods.find((p) => p.isDaytime && dayOf(p) === day);
    const nightBefore = periods.find((p) => !p.isDaytime && nextDay(dayOf(p)) === day);
    const nightP = periods.find((p) => !p.isDaytime && dayOf(p) === day);
    const temps = hourly.time.map((t, i) => (t.startsWith(day) ? hourly.temperature_2m[i] : null)).filter((v) => v != null);
    const pops = hourly.time.map((t, i) => (t.startsWith(day) ? hourly.precipitation_probability[i] : null)).filter((v) => v != null);
    const hi = dayP ? temp(dayP) : temps.length ? Math.max(...temps) : null;
    const lo = nightBefore ? temp(nightBefore) : temps.length ? Math.min(...temps) : null;
    if (hi == null || lo == null) continue; // the last night period alone isn't a day
    const sun = sunTimes(day, Number(w.latitude), Number(w.longitude));
    daily.time.push(day);
    daily.temperature_2m_max.push(Math.max(hi, lo));
    daily.temperature_2m_min.push(Math.min(hi, lo));
    daily.weather_code.push(nwsCode((dayP || nightP || hours[0]).shortForecast));
    daily.precipitation_probability_max.push(Math.max(0, ...pops, ...[dayP, nightP].filter(Boolean).map(pop)));
    daily.sunrise.push(sun.sunrise);
    daily.sunset.push(sun.sunset);
    daily.uv_index_max.push(null); // NWS has no UV forecast
  }
  return { current: { temperature_2m: hourly.temperature_2m[0], weather_code: hourly.weather_code[0] }, hourly, daily };
}

function createWeather({ config, file, onChange }) {
  let saved = null; // { at, source, units, current, hourly, daily }
  try { saved = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* none yet */ }
  let lastError = null;

  async function refresh() {
    const w = config.weather;
    if (!w || w.latitude == null || w.longitude == null) return false;
    const units = w.units === 'celsius' ? 'celsius' : 'fahrenheit';
    const errors = [];
    for (const [source, get] of [['open-meteo', fromOpenMeteo], ['nws', fromNws]]) {
      try {
        const f = await get(w, units);
        saved = { at: Date.now(), source, units, ...f };
        fs.writeFile(file, JSON.stringify(saved), () => {});
        if (lastError) console.log(`Weather is back (from ${source === 'nws' ? 'the National Weather Service' : 'Open-Meteo'})`);
        lastError = null;
        if (onChange) onChange();
        return source;
      } catch (err) {
        errors.push(err.message);
      }
    }
    const msg = errors.join('; ');
    if (msg !== lastError) console.error('Weather failed:', msg);
    lastError = msg;
    return false;
  }

  // Every 30 minutes; every 10 while on the backup, to get back to the fuller forecast;
  // every 2 while nothing works.
  let timer = null;
  async function loop() {
    clearTimeout(timer);
    const source = await refresh();
    timer = setTimeout(loop, (source === 'open-meteo' ? 30 : source ? 10 : 2) * 60 * 1000);
  }

  // What the screens get: the saved forecast from today on. If it's old (saved before an outage),
  // "now" comes from the forecast for this hour instead of the reading at the time.
  function forClients() {
    if (!saved || !saved.daily) return null;
    const today = localDay(new Date());
    const thisHour = localTime(new Date()).slice(0, 13);
    const first = saved.daily.time.findIndex((t) => t >= today);
    if (first < 0) return null;
    const daily = Object.fromEntries(Object.entries(saved.daily).map(([k, v]) => [k, v.slice(first)]));
    const keep = saved.hourly.time.map((t) => t.slice(0, 13) >= thisHour);
    const hourly = Object.fromEntries(Object.entries(saved.hourly).map(([k, v]) => [k, v.filter((_, i) => keep[i] || saved.hourly.time[i].startsWith(today))]));
    let current = saved.current;
    const i = saved.hourly.time.findIndex((t) => t.startsWith(thisHour));
    if (Date.now() - saved.at > 90 * 60e3 && i >= 0 && saved.hourly.weather_code) {
      current = { temperature_2m: saved.hourly.temperature_2m[i], weather_code: saved.hourly.weather_code[i] };
    }
    return { at: saved.at, source: saved.source, units: saved.units, current, hourly, daily };
  }

  return { loop, refresh, forClients, error: () => lastError };
}

module.exports = { createWeather, sunTimes, nwsCode };
