// Drawings for texts and essays (English). In a lesson: "// use english/icons.js" and "// use english/english.js". See english/GUIDE.md.
V.v = '#c3a6ff'; document.documentElement.style.setProperty('--v', V.v);
const col = s => s.replace(/\[([fghxbkmv]):(.+?)\]/g, (_, c, t) => `<span style="color:${V[c]}">${t}</span>`); // [b:text] = coloured text
const tx = s => text(col(s)), ls = (s, n) => li(col(s), n);
const spanWords = h => h.replace(/(<[^>]+>)|([^\s<]+)/g, (m, tag) => tag || `<span class="w">${m}</span>`);
const lightUp = (ws, p) => { const n = ws.length; ws.forEach((w, i) => { w.style.opacity = Math.max(0, Math.min(1, p * (n + 2) - i)); }); };
const secs = t => (DUR[t.replace(/\s+/g, ' ').trim()] || { d: t.length / 14.5 }).d;

// ---------- a passage with marks and notes ----------
// passage(['line with {1:marked words}', …], { src, size, gap, wrap }): wrap for prose; gap = space under each line for notes, a number or one number for each line
function passage(lines, o = {}) {
  const e = $new('div', 'psg', (o.src ? `<small>${o.src}</small>` : '') + lines.map((l, i) => `<div class="pl" style="margin-bottom:${Array.isArray(o.gap) ? o.gap[i] || 0 : o.gap || 0}px">${o.n ? `<span class="no">${o.n + i}</span>` : ''}${l.split(/(\{\w+:[^}]+\})/).map(x => { const m = x.match(/^\{(\w+):(.+)\}$/); return m ? `<span class="mk m${m[1]}">${spanWords(m[2])}</span>` : spanWords(x); }).join('')}</div>`).join(''));
  e.style.fontSize = (o.size || (o.wrap ? 28 : 34)) + 'px'; if (o.wrap) e.classList.add('wrap'); scn.vis.append(e); const show = p => { e.style.opacity = Math.max(+e.style.opacity, Math.min(1, p * 4)); };
  const plain = lines.map(l => l.replace(/\{\w+:([^}]+)\}/g, '$1')), rows = [...e.querySelectorAll('.pl')], q = id => { const m = e.querySelector('.m' + id); if (!m) throw Error('no mark ' + id); return m; };
  const me = { el: e,
    in: act(.4, p => show(p)),
    line: (i, d) => { const ws = [...rows[i].querySelectorAll('.w')]; return act(d || ws.length * .22, p => { show(p); lightUp(ws, p); }, { e: lin }); },
    all: (d = .7) => { const ws = [...e.querySelectorAll('.w')]; return act(d, p => { show(p); lightUp(ws, p); }, { e: lin }); },
    read: (a = 0, b = lines.length, v = '❝❞', before = '') => { // the second voice reads lines a to b while the words appear
      let s = plain.slice(a, b).join(' ').replace(/<[^>]+>/g, '').replace(/[“”‖]/g, ''); if (!/[.!?;:,]$/.test(s)) s += '.'; const said = v[0] + s + v[1], ws = rows.slice(a, b).flatMap(r => [...r.querySelectorAll('.w')]);
      if (before) say(before, me.in); say(said, act(secs(said) - .15, p => { show(p); lightUp(ws, p); }, { e: lin })); },
    mark: (id, c = 'b', d = .5) => { q(id); const ms = [...e.querySelectorAll('.m' + id)]; return act(d, p => { for (const m of ms) { m.style.backgroundImage = `linear-gradient(${V[c]}55,${V[c]}55)`; m.style.backgroundSize = `${100 * p}% 84%`; if (p > .3) m.classList.add('on'); } }); },
    note: (id, s, c = 'b', oo = {}) => { const n = $new('div', 'nt', col(s)); n.style.setProperty('--c', V[c]); e.append(n);
      return act(.45, p => { n.style.opacity = p; n.style.transform = `translateY(${-8 * (1 - p)}px)`; }, { e: out, init() { const k = e.getBoundingClientRect(), rs = q(id).getClientRects(), r = rs[oo.part ?? rs.length - 1], w = n.offsetWidth, cx = r.left + r.width / 2 - k.left, x = Math.max(16, Math.min(k.width - w - 14, cx - w / 2)); n.style.left = x + 'px'; n.style.top = r.bottom - k.top + 9 + (oo.dy || 0) + 'px'; n.style.setProperty('--px', Math.max(4, Math.min(w - 6, cx - x)) + 'px'); } }); },
    tag: (id, s, c) => [me.mark(id, c), after(.25, me.note(id, s, c))],
    dim: (on = 1) => act(.1, () => e.classList.toggle('dim', !!on)), off: act(.3, p => { e.style.opacity = 1 - p; }) };
  passages.push(e); return me;
}
const passages = [];
const finish0 = finish; finish = async () => { // verse lines are never broken: the letters get smaller until the longest line fits
  await Promise.all(['400', '600'].map(w => document.fonts.load(w + ' 20px SS')));
  for (const e of passages) { if (e.classList.contains('wrap')) continue; const max = e.clientWidth - 40, w = Math.max(...[...e.querySelectorAll('.pl')].map(l => l.offsetWidth)), f = parseFloat(getComputedStyle(e).fontSize), k = Math.min(f, f * max / w); e.style.fontSize = k + 'px'; if (k < 23) issues.push(`passage letters only ${k.toFixed(0)}px: ${e.textContent.slice(0, 50)}`); }
  return finish0(); };

// ---------- cards for the lower half ----------
const write = (label, s, c = 'f', d) => { // a sentence of a model answer is written word by word
  const e = $new('div', 'ln wr', (label ? `<span class="tag">${label}</span><br>` : '') + spanWords(col(rich(s)))); e.style.setProperty('--c', V[c]); const a = put(e), ws = [...e.querySelectorAll('.w')], t = d || Math.max(1, ws.length * .2);
  return [a, act(t, p => lightUp(ws, p), { e: lin })]; };
const model = (label, s, c = 'h') => { const v = s.replace(/<[^>]+>|\*\*|[‘“”]|’(?=[\s.,;:!?)]|$)/g, '').replace(/\s*\((?:\d|Ch\.)[^)]*\)/g, '').replace(/\[\w:(.+?)\]/g, '$1'); say(v, write(label, s, c, Math.max(1, secs(v) - .2))); }; // the voice reads a model answer while its words appear; references such as (3.3) are not read
const verdict = c => s => { const e = $new('div', 'ln vd', `<i><svg viewBox="0 0 24 24">${ICON[c === 'h' ? 'check' : 'x']}</svg></i><span>${col(rich(s))}</span>`); e.style.setProperty('--c', V[c]); return put(e); };
const good = verdict('h'), bad = verdict('x');

// ---------- drawings in pixels: x to the right, y downwards ----------
const stage = (h, o = {}) => new Graph({ x: [0, 500], y: [h, 0], h, axes: false, bare: true, ...o });
const G = Graph.prototype;
const edge = (a, x, y, gap = 7) => { const dx = x - a.x, dy = y - a.y, w = (a.w || 80) / 2 + gap, h = (a.h || 40) / 2 + gap, k = Math.min(Math.abs(dx) < .01 ? 1e9 : w / Math.abs(dx), Math.abs(dy) < .01 ? 1e9 : h / Math.abs(dy)); return [a.x + dx * k, a.y + dy * k]; };
G.box = function (x, y, w, h, s, o = {}) { return this.add('box', { x, y, w, h, s, c: 'f', e: out, k: 1, ...o }, .5); }; // centre, size, text; { solid: 1 } filled, { fs } letter size, { left: 1 }, { dim }
G.d_box = function (i, p, o) {
  let t = i.el; if (!t) { t = i.el = $new('div', 'bx' + (i.left ? ' l' : '')); this.el.append(t); }
  if (t._s !== i.s) { t._s = i.s; t.innerHTML = col(rich(i.s)); t._h = 0; } const solid = i.solid; if (i.fs) t.style.fontSize = i.fs + 'px'; t.style.width = i.w - 18 + 'px'; t.style.color = solid ? '#14101f' : '#fff';
  t._h = t.offsetHeight; if (t._h > i.h - 2 && i.p === 1 && !i.warn) { i.warn = 1; issues.push(`box too small (${t._h} > ${i.h}): ${t.textContent.slice(0, 40)}`); }
  const k = (.9 + .1 * p) * i.k * (1 + (i.z || 0) * .06); t.style.opacity = p * o; t.style.transform = `translate(${i.x - (i.w - 18) / 2}px,${i.y - t._h / 2}px) scale(${k})`;
  return `<rect x="${i.x - i.w / 2 * k}" y="${i.y - i.h / 2 * k}" width="${i.w * k}" height="${i.h * k}" rx="${i.rx ?? 14}" fill="${V[i.c]}" fill-opacity="${(solid ? 1 : i.op ?? .17) * p}" stroke="${V[i.c]}" stroke-width="${i.sw ?? 2.4}" stroke-opacity="${p}"/>`; };
G.icon = function (name, x, y, w, o = {}) { if (!ICON[name]) throw Error('no icon ' + name); return this.add('icon', { name, x, y, w, h: w, c: 'f', sw: 1.7, op: 0, e: ioe, rot: 0, ...o }, o.d || 1); }; // centre and size
G.d_icon = function (i, p, o) { const k = i.w / 24 * (1 + (i.z || 0) * .15); if (i.label) this.lab(i, 0, i.x, i.y + i.w / 2, i.label, 's', i.lc || i.c, p * o, 7); return `<g transform="translate(${i.x} ${i.y}) rotate(${i.rot}) scale(${k}) translate(-12 -12)" fill="${V[i.c]}" fill-opacity="${i.op * p}" stroke="${V[i.c]}" stroke-width="${i.sw * Math.min(1, 60 / i.w + .35)}" stroke-linecap="round" stroke-linejoin="round" ${p < 1 ? `stroke-dasharray="${p} 2"` : ''}>${ICON[i.name]}</g>`; };
G.person = function (x, y, name, o = {}) { return this.add('person', { x, y, label: name, c: 'f', w: 84, h: 124, e: out, s: 1, ...o }, .6); }; // x, y = middle; { hair: 1 } long hair, { crown: 1 }, { hat: 1 }
G.d_person = function (i, p, o) { const s = i.s * (.8 + .2 * p) * (1 + (i.z || 0) * .12), c = V[i.c]; if (i.label) this.lab(i, 0, i.x, i.y + 34 * i.s, i.label, 's', i.lc || i.c, p * o, 3);
  return `<g transform="translate(${i.x} ${i.y - 14 * i.s}) scale(${s})" opacity="${p}">${i.hair ? `<path d="M-23 14C-31 -46 31 -46 23 14Z" fill="${c}" opacity=".45"/>` : ''}<path d="M-38 46C-38 16 -20 12 0 12S38 16 38 46Z" fill="${c}" fill-opacity=".9"/><circle cy="-13" r="18" fill="${c}" stroke="#100d1c" stroke-width="3"/>${i.hat ? `<path d="M-28 -24H28M-16 -26V-48H16V-26Z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>` : ''}${i.crown ? `<path d="M-17 -30L-20 -50L-8 -40L0 -54L8 -40L20 -50L17 -30Z" fill="${c}"/>` : ''}${i.mask ? '<path d="M-14 -19H14L10 -9H3L0 -13L-3 -9H-10Z" fill="#100d1c"/>' : ''}</g>`; };
G.link = function (a, b, label, o = {}) { return this.add('link', { a, b, label, c: 'm', w: 3.4, arrow: 1, side: 0, ...o }, .7); }; // follows both ends when they move; { both: 1 }, { arrow: 0 }, { dash: 1 }, { side: 14 } moved sideways
G.d_link = function (i, p, o) { const L = Math.hypot(i.b.x - i.a.x, i.b.y - i.a.y) || 1, nx = -(i.b.y - i.a.y) / L * i.side, ny = (i.b.x - i.a.x) / L * i.side, A = edge(i.a, i.b.x, i.b.y), B = edge(i.b, i.a.x, i.a.y), x1 = A[0] + nx, y1 = A[1] + ny, x2 = lerp(x1, B[0] + nx, p), y2 = lerp(y1, B[1] + ny, p);
  if (i.label) this.lab(i, 0, (A[0] + B[0]) / 2 + nx, (A[1] + B[1]) / 2 + ny, i.label, i.at || 'n', i.lc || i.c, Math.max(0, p * 2 - 1) * o, i.gap ?? 7); const w = i.w * (1 + (i.z || 0));
  return (i.arrow ? sv.arrow(x1, y1, x2, y2, i.c, w, i.dash) : sv.path(`M${x1} ${y1}L${x2} ${y2}`, i.c, w, i.dash ? 'stroke-dasharray="7 8"' : '')) + (i.both && p === 1 ? sv.head(x1, y1, Math.atan2(y1 - y2, x1 - x2), i.c, 15) : ''); };
G.lines = function (x, y, w, n, o = {}) { return this.add('lines', { x, y, w, n, c: 'm', gap: 13, t: 7, e: lin, ...o }, o.d || n * .22); }; // lines of writing, as on a page
G.d_lines = function (i, p) { let s = ''; for (let k = 0; k < i.n; k++) { const q = Math.max(0, Math.min(1, p * i.n - k)), w = i.w * (k === i.n - 1 ? .62 : [1, .94, .98, .91][k % 4]) * q; if (w > 1) s += `<rect x="${i.x}" y="${i.y + k * i.gap}" width="${w}" height="${i.t}" rx="${i.t / 2}" fill="${V[i.c]}"/>`; } return s; };
G.beat = function (syl, o = {}) { return this.add('beat', { syl, x: 6, y: 10, w: 488, c: 'b', c0: 'm', e: lin, fs: 21, H: 70, ...o }, o.d || syl.length * .3); }; // [['win', 1], ['ter', 0]]: tall bar = stressed
G.d_beat = function (i, p, o) { const T = i.syl.reduce((a, [s]) => a + s.length + 2.2, 0), k = i.w / T; let x = i.x, s = ''; i.at = [];
  i.syl.forEach(([t, hi], n) => { const w = (t.length + 2.2) * k, q = out(Math.max(0, Math.min(1, p * i.syl.length - n))), h = (hi ? i.H : i.H * .32) * q; i.at.push([x, w]); s += `<rect x="${x + 3}" y="${i.y + i.H - h}" width="${w - 6}" height="${h}" rx="7" fill="${V[hi ? i.c : i.c0]}" opacity="${hi ? 1 : .6}"/>`; this.lab(i, n, x + w / 2, i.y + i.H, `<span style="font-size:${i.fs}px${hi ? ';font-weight:800' : ''}">${t}</span>`, 's', hi ? 'k' : 'm', q * o, 7); x += w; }); return s; };
G.feet = function (b, sizes, o = {}) { return this.add('feet', { b, sizes, c: 'f', ...o }, .4 * sizes.length); }; // brackets under groups of syllables, numbered
G.d_feet = function (i, p, o) { if (!i.b.at) return ''; let n = 0, s = ''; const y = i.b.y + i.b.H + 40; i.sizes.forEach((z, k) => { const a = i.b.at[n], b = i.b.at[n + z - 1], q = Math.max(0, Math.min(1, p * i.sizes.length - k)); n += z; s += `<g opacity="${q}">` + sv.path(`M${a[0] + 5} ${y}v7H${b[0] + b[1] - 5}v-7`, i.c, 3) + '</g>'; this.lab(i, k, (a[0] + b[0] + b[1]) / 2, y + 8, `<b style="color:inherit">${i.names?.[k] ?? k + 1}</b>`, 's', i.c, q * o, 5); }); return s; };
// boxes one under the other with arrows: flow(c, ['text', …], { y, h, gap, cs }) → [[box], [arrow, box], …] to use as actions
const flow = (c, items, o = {}) => { const h = o.h || 64, gap = o.gap ?? 26, B = items.map((s, i) => c.box(o.x || 250, (o.y || 0) + h / 2 + 3 + i * (h + gap), o.w || 470, h, s, { c: (o.cs || 'fbhvx')[o.cs ? i : 0], ...o.box })); const r = B.map((b, i) => i ? [c.link(B[i - 1], b), after(.25, b)] : b); r.boxes = B; return r; };

// ---------- short forms ----------
const mistake = (icon, v1, b, v2, g) => { scene('Common mistake'); const c = stage(150); say(v1, [c.icon(icon, 250, 72, 118, { c: 'x' }), bad(b)]); say(v2, ...(v2.includes('|') ? [null] : []), good(g)); };
const row = (c, y, items, o = {}) => { const n = items.length, gap = o.gap ?? 14, w = (490 - gap * (n - 1)) / n; return items.map((s, i) => c.box(5 + w / 2 + i * (w + gap), y, w, o.h || 70, s, { c: (o.cs || 'bhvxf')[i], fs: o.fs || 22, ...o.box })); }; // boxes next to each other
const col3 = (c, items, o = {}) => items.map((s, i) => c.box(o.x || 250, (o.y || 3) + (o.h || 80) / 2 + i * ((o.h || 80) + (o.gap ?? 14)), o.w || 470, o.h || 80, s, { c: (o.cs || 'bhvxf')[i], fs: o.fs || 25, ...o.box })); // boxes one under the other, no arrows
const art = (...n) => { const c = stage(136); push(stag(.25, n.map((x, i) => { const [k, q] = x.split(':'); return c.icon(k, 250 + (i - (n.length - 1) / 2) * 130, 68, 104, { c: q || 'f' }); })), T + .3); return c; }; // a row of drawings above a list: art('eye:b', 'ear:h')
