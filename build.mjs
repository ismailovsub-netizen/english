// Turns src/ into site/data.js and stamps site/sw.js with a hash of every file. Run: node build.mjs
import {readFileSync as rd, writeFileSync as wr, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert';
const S = f => rd(new URL('src/' + f, import.meta.url), 'utf8'), J = f => JSON.parse(S(f));
const KIND = {'~': 'pic', '=': 'idea', '%': 'ex', '!': 'bad'};

const lessons = [];
for (const block of (S('lessons-1.txt') + '\n' + S('lessons-2.txt')).split(/^## /m).slice(1)) {
  const [head, ...body] = block.split('\n'), [id, topic, title, mins] = head.split(' | ');
  const steps = [], qs = []; let s, q;
  for (const l of body) {
    if (!l.trim()) continue;
    const k = l[0], t = l.slice(2);
    if (KIND[k] && l[1] === ' ') steps.push(s = {k: KIND[k], h: t, t: ''}), q = null;
    else if (k === '?') qs.push(q = {id: `${id}-q${qs.length + 1}`, q: t, o: [], why: ''});
    else if (q && k === '*') { q.right = q.o.length; q.o.push(t); }
    else if (q && k === '.') q.o.push(t);
    else if (q && k === ':') q.why = t;
    else { assert(!q, `${id}: stray line "${l}"`); s.t += (s.t && '\n') + l; }
  }
  for (const k of Object.values(KIND)) assert(steps.some(s => s.k === k), `${id} has no ${k} screen`);
  assert(qs.length >= 3, `${id} needs 3 questions`);
  for (const q of qs) assert(q.o.length === 3 && q.right >= 0 && q.why && new Set(q.o).size === 3, `${q.id} is incomplete`);
  lessons.push({id, topic, title, mins: +mins, steps, qs});
}
let g; const terms = [], words = [];
for (const l of S('terms.txt').trim().split('\n')) {
  if (l[0] === '#') { g = l.slice(2); continue; }
  const [n, d, e, w] = l.split(' | '); assert(w, l); terms.push({n, d, e, w, g});
}
for (const l of S('words.txt').trim().split('\n')) { const [n, w] = l.split(' | '); assert(w, l); words.push({n, w}); }
const worked = S('worked.txt').split(/^## /m).slice(1).map(b => { const i = b.indexOf('\n'), [id, part, title, src] = b.slice(0, i).split(' | '); assert(src, id); return {id, part, title, src, text: b.slice(i + 1).trim()}; });
const rows = S('videos.txt').trim().split('\n').map(l => l.split(' ')), vids = Object.fromEntries(rows), films = Object.fromEntries(rows.map(([id, , n, v]) => [id, [+n, v]])); // lesson id, length, bytes, version; the files are only on gh-pages, in v/
for (const id in vids) assert(lessons.some(l => l.id === id) && /^\d:\d\d$/.test(vids[id]), 'video ' + id);
const D = {lessons, vids, films, worked, terms, words, cards: J('cards.json'), questions: J('questions.json'), essays: J('essays.json'), lenses: J('lenses.json'),
  plot: J('plot.json'), people: J('people.json'), facts: J('facts.json'), exams: J('exams.json'), scheme3: J('scheme3.json')};
const ids = [...lessons.flatMap(l => [l.id, ...l.qs.map(q => q.id)]), ...D.cards.map(c => c.id), ...D.exams.map(e => e.id)];
assert.equal(new Set(ids).size, ids.length, 'an id is used twice');
for (const c of D.cards) assert(c.q.includes(c.z), c.id);
// every drawing that a lesson names has to exist
const FIG = Function(rd(new URL('site/figures.js', import.meta.url), 'utf8') + 'return FIG')();
for (const l of lessons) for (const s of l.steps) for (const [, k, a] of s.t.matchAll(/^@(\w+) (.*)/gm)) assert(['flow', 'vs', 'bars', 'table'].includes(k) || k === 'fig' && FIG[a.trim()], `${l.id}: ${k} ${a}`);
wr(new URL('site/data.js', import.meta.url), 'const D=' + JSON.stringify(D) + ';\n');

const files = readdirSync(new URL('site/', import.meta.url)).filter(f => f !== 'sw.js' && f[0] !== '.').sort(), h = createHash('sha256');
for (const f of files) h.update(f).update(rd(new URL('site/' + f, import.meta.url)));
wr(new URL('site/sw.js', import.meta.url), S('sw.js').replace('__HASH__', h.digest('hex').slice(0, 10)).replace('__FILES__', JSON.stringify(['./', ...files])));
console.log(`${lessons.length} lessons, ${lessons.flatMap(l => l.qs).length} questions, ${terms.length} terms, ${files.length} files`);
