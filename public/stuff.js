// Find ("Where is it?"): what's put away where. Used by the kitchen screen's Find tab and the phone page's.
// A thing ({ id, name, notes, room, unit, spot, added, updated }) sits in a spot (a drawer, shelf or bin),
// optionally inside a piece of furniture ("unit"), in a room. Names are matched without regard to capitals.
// Needs el() from shared.js.
const Stuff = (() => {
  const norm = (s) => String(s || '').trim().toLowerCase();
  const spotKey = (room, unit, spot) => [room, unit, spot].map(norm).join('\u001f'); // the same key the server uses
  const keyOf = (i) => spotKey(i.room, i.unit, i.spot);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : (/(s|x|ch|sh)$/.test(w) ? 'es' : 's')}`;
  const pathText = (i) => [i.room, i.unit, i.spot].filter(Boolean).join(' › ');
  function ago(t) {
    if (!t) return '';
    const d = (Date.now() - t) / 864e5;
    if (d < 1) return 'today';
    if (d < 2) return 'yesterday';
    if (d < 30) return `${Math.round(d)} days ago`;
    if (d < 365) return `${plural(Math.round(d / 30), 'month')} ago`;
    return `${plural(Math.round(d / 365), 'year')} ago`;
  }

  // Search: every word must appear somewhere. "battery" also finds "AA batteries", "keys" finds "car key".
  function forms(w) {
    const f = new Set([w]);
    if (w.length > 3) { f.add(w.replace(/ies$/, 'y')); f.add(w.replace(/y$/, 'ies')); f.add(w.replace(/(es|s)$/, '')); }
    return [...f].filter(Boolean);
  }
  const words = (q) => norm(q).split(/\s+/).filter(Boolean);
  function matcher(q) {
    const ws = words(q);
    if (!ws.length) return null;
    return (i) => {
      const hay = [i.name, i.notes, i.room, i.unit, i.spot].join(' ').toLowerCase();
      return ws.every((w) => forms(w).some((f) => hay.includes(f)));
    };
  }
  // The text with the searched words marked (as text nodes and <mark>s, never HTML).
  function marked(text, q) {
    const all = words(q).flatMap(forms).sort((a, b) => b.length - a.length);
    if (!all.length) return [text];
    const re = new RegExp(`(${all.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig');
    return String(text).split(re).map((part, n) => (n % 2 ? el('mark', {}, part) : part)).filter((p) => p !== '');
  }

  // Rooms → furniture → spots, each with its things. "Kitchen" and "kitchen" are one room, shown capitalised if either is.
  function tree(items) {
    const rooms = new Map();
    const getOr = (map, k, make) => map.get(k) || map.set(k, make()).get(k);
    const better = (a, b) => (b && /^\p{Lu}/u.test(b) && !/^\p{Lu}/u.test(a || '') ? b : a);
    for (const i of items) {
      const r = getOr(rooms, norm(i.room), () => ({ key: norm(i.room), name: i.room, items: [], units: new Map() }));
      r.name = better(r.name, i.room);
      r.items.push(i);
      const u = getOr(r.units, norm(i.unit), () => ({ key: norm(i.unit), name: i.unit || '', spots: new Map(), count: 0 }));
      u.name = better(u.name, i.unit);
      u.count++;
      const s = getOr(u.spots, norm(i.spot), () => ({ key: keyOf(i), roomKey: r.key, room: i.room, unit: i.unit || '', spot: i.spot, items: [] }));
      s.spot = better(s.spot, i.spot);
      s.items.push(i);
    }
    return [...rooms.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  // Treemap: split the list in two halves by weight, cut the longer side, repeat. Rects in px.
  function treemap(nodes, x, y, w, h, out = []) {
    if (!nodes.length) return out;
    if (nodes.length === 1) { out.push({ node: nodes[0], x, y, w, h }); return out; }
    const tot = nodes.reduce((s, n) => s + n.wt, 0);
    let acc = 0, k = 0;
    while (k < nodes.length - 1 && acc + nodes[k].wt <= tot / 2) acc += nodes[k++].wt;
    if (k === 0) { acc = nodes[0].wt; k = 1; }
    const f = acc / tot;
    if (w >= h) { treemap(nodes.slice(0, k), x, y, w * f, h, out); treemap(nodes.slice(k), x + w * f, y, w * (1 - f), h, out); }
    else { treemap(nodes.slice(0, k), x, y, w, h * f, out); treemap(nodes.slice(k), x, y + h * f, w, h * (1 - f), out); }
    return out;
  }
  // Lays tiles out over `box` by its size (a hidden tab has none; it's drawn again when shown).
  function placeTiles(box, nodes, make) {
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    box.replaceChildren(...treemap(nodes.slice().sort((a, b) => b.wt - a.wt), 0, 0, W, H).map((r) => {
      const t = make(r.node, r.w < 140 || r.h < 90);
      if (r.w < 110) t.classList.add('tiny'); // name on one line, cut short, rather than broken letter by letter
      t.style.left = `${(r.x / W) * 100}%`; t.style.top = `${(r.y / H) * 100}%`;
      t.style.width = `${(r.w / W) * 100}%`; t.style.height = `${(r.h / H) * 100}%`;
      return t;
    }));
  }
  const TINTS = ['#C2502A', '#2A6FAA', '#2F8F5B', '#B5841F', '#7A4E9E', '#3E8A8A', '#B0477A'];
  const kindOf = (name) => (/shel|rack|ledge/i.test(name) ? 'shelf' : /bin|box|basket|bag|tub|crate|case|tote|jar|envelope|folder/i.test(name) ? 'bin' : 'drawer');
  const ROOF = '<svg class="house-roof" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><rect x="760" y="14" width="56" height="70"/><polygon points="0,100 500,6 1000,100"/></svg>';

  // Draws Find into `box`.
  // o = { items, photos, query, at, go(at), open(item)?, tools(spot)?, emptyHint }
  // `at`: null for the house, { room } for a room, { room, spot } for a spot (keys: norm(room), spotKey(...)).
  function render(box, o) {
    const match = matcher(o.query);
    const hits = match ? o.items.filter(match) : [];
    const hitIn = (list) => (match ? list.filter(match).length : 0);
    const rooms = tree(o.items);
    const room = (o.at && rooms.find((r) => r.key === o.at.room)) || null;
    let spot = null;
    if (room && o.at.spot) for (const u of room.units.values()) for (const s of u.spots.values()) if (s.key === o.at.spot) spot = s;

    const crumbs = [['Home', null]];
    if (room) crumbs.push([room.name, { room: room.key }]);
    if (spot) crumbs.push([[spot.unit, spot.spot].filter(Boolean).join(': '), null]);
    const nav = el('nav', { class: 'find-crumbs', 'aria-label': 'Where you are' }, crumbs.map(([text, at], n) =>
      (n === crumbs.length - 1 ? el('span', { class: 'here' }, text)
        : [el('button', { type: 'button', onclick: () => o.go(at) }, text), el('span', { class: 'sep', 'aria-hidden': 'true' }, '›')])).flat());

    // The answer, spelled out: what it is and exactly where.
    let answers = null;
    if (match) {
      const q = o.query.trim();
      answers = el('section', { class: 'find-answers', 'aria-label': 'Matches' },
        el('h2', {}, hits.length ? `${plural(hits.length, 'match')} for “${q}”` : `Nothing called “${q}” yet`),
        hits.length ? hits.slice(0, 50).map((i) => el('button', { type: 'button', class: 'answer', onclick: () => o.go({ room: norm(i.room), spot: keyOf(i) }) },
          el('b', {}, marked(i.name, q)),
          el('span', { class: 'where' }, pathText(i)),
          i.notes ? el('span', { class: 'muted small' }, marked(i.notes, q)) : null))
          : el('p', { class: 'muted' }, 'Try a shorter word, or another name for it.'));
    }

    let map, layout = null;
    if (!rooms.length) {
      map = el('div', { class: 'find-empty' }, el('b', {}, 'Nothing put away yet'), el('p', { class: 'muted' }, o.emptyHint || ''));
    } else if (spot) {
      const photo = o.photos[spot.key];
      const items = spot.items.slice().sort((a, b) => a.name.localeCompare(b.name));
      const last = Math.max(...items.map((i) => i.updated || 0));
      map = el('div', { class: 'spot-view' },
        el('div', { class: 'spot-pic' }, photo
          ? el('img', { src: `/spots/${encodeURIComponent(photo)}`, alt: `Photo of ${spot.spot}`, onerror: (e) => e.target.replaceWith('Photo missing') })
          : el('span', {}, 'No photo of this spot yet')),
        el('div', { class: 'spot-info' },
          el('h2', {}, spot.spot),
          el('p', { class: 'muted' }, `${[spot.unit, spot.room].filter(Boolean).join(', ')} · ${plural(items.length, 'thing')} · updated ${ago(last)}`),
          el('ul', { class: 'stuff-list' }, items.map((i) => {
            const body = [el('span', {}, el('b', {}, i.name), i.notes ? el('span', { class: 'muted' }, i.notes) : null), el('span', { class: 'age' }, ago(i.updated))];
            return el('li', { class: match && match(i) ? 'find-hit' : '' },
              o.open ? el('button', { type: 'button', class: 'stuff-row', onclick: () => o.open(i) }, body) : el('div', { class: 'stuff-row' }, body));
          })),
          o.tools ? o.tools(spot) : null));
    } else if (room) {
      const floor = el('div', { class: 'room-floor' });
      map = floor;
      const units = [...room.units.values()].map((u) => ({ ...u, wt: u.spots.size * 3 + u.count * 0.3 + 1 }));
      layout = () => placeTiles(floor, units, (u) => el('div', { class: 'unit' }, el('div', {},
        el('h3', {}, u.name || 'Other spots'),
        el('div', { class: 'spot-fronts' }, [...u.spots.values()].sort((a, b) => a.spot.localeCompare(b.spot)).map((s) => {
          const h = hitIn(s.items);
          return el('button', { type: 'button', class: `spot-front ${kindOf(s.spot)}${match ? (h ? ' find-hit' : ' find-dim') : ''}`, onclick: () => o.go({ room: room.key, spot: s.key }) },
            el('span', {}, s.spot), el('small', {}, h ? plural(h, 'match') : String(s.items.length)));
        })))));
    } else {
      const floor = el('div', { class: 'floor' });
      map = el('div', { class: 'house' }, floor);
      map.insertAdjacentHTML('afterbegin', ROOF); // fixed markup
      const nodes = rooms.map((r, n) => ({ ...r, wt: r.items.length + 3, tint: TINTS[n % TINTS.length] }));
      layout = () => placeTiles(floor, nodes, (r, small) => {
        const h = hitIn(r.items);
        const spots = [...r.units.values()].reduce((n, u) => n + u.spots.size, 0);
        return el('div', { class: `room-tile${small ? ' small' : ''}${match ? (h ? ' find-hit' : ' find-dim') : ''}`, style: `--tile:${r.tint}` },
          el('button', { type: 'button', title: r.name, onclick: () => o.go({ room: r.key }) },
            el('b', {}, r.name),
            el('span', { class: 'muted' }, `${plural(r.items.length, 'thing')} · ${plural(spots, 'spot')}`),
            h ? el('span', { class: 'hit-badge' }, plural(h, 'match')) : null,
            el('span', { class: 'tile-peek' }, [...new Set(r.items.map((i) => i.name))].slice(0, 14).join(' · '))));
      });
    }

    box.classList.toggle('searching', !!match);
    box.replaceChildren(el('div', { class: 'find-map' }, rooms.length ? nav : null, map), ...(answers ? [answers] : []));
    if (layout) layout(); // needs the map in the page, to measure it
  }

  // Lines pasted from a scan or typed in the phone's box: "AA batteries — about 8" (notes after a dash or colon),
  // one per line or separated by commas. A first line like "Kitchen › Counter › Junk drawer" says where.
  function parseList(text) {
    let lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    let where = null;
    if (lines.length && lines[0].includes('›')) {
      const parts = lines.shift().split('›').map((s) => s.trim()).filter(Boolean);
      if (parts.length >= 2) where = { room: parts[0], unit: parts.length > 2 ? parts.slice(1, -1).join(' › ') : '', spot: parts[parts.length - 1] };
    }
    // A single line with commas is a quick list ("batteries, scissors, tape"); lines stay whole otherwise.
    if (lines.length === 1 && lines[0].includes(',')) lines = lines[0].split(/[,;]/);
    const seen = new Set();
    const items = [];
    for (const raw of lines) {
      const line = raw.replace(/^\s*(?:[-*•·]|\d+[.)])\s*/, '').trim();
      if (!line) continue;
      const m = line.match(/^(.+?)(?:\s+[—–-]|:)\s+(.+)$/);
      const name = (m ? m[1] : line).trim().slice(0, 80);
      if (!name || seen.has(name.toLowerCase())) continue;
      seen.add(name.toLowerCase());
      items.push({ name, notes: m ? m[2].trim().slice(0, 200) : '' });
    }
    return { where, items: items.slice(0, 100) };
  }

  return { render, matcher, spotKey, keyOf, norm, plural, pathText, ago, parseList };
})();
