// Browser checks. Run: node build.mjs && node test.mjs (needs Playwright). SHOTS=dir also saves screenshots.
import {createRequire} from 'node:module';
import http from 'node:http';
import {readFileSync, existsSync} from 'node:fs';
import assert from 'node:assert';
const {chromium} = createRequire(import.meta.url)('playwright');
const MIME = {html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', webmanifest: 'application/manifest+json'};
const srv = http.createServer((q, r) => { // served under /english/, as on GitHub Pages
  if (q.url.startsWith('/english/v/')) return r.writeHead(200, {'content-type': 'image/png'}).end(readFileSync('site/icon-180.png')); // the videos are only on gh-pages
  const f = 'site/' + (q.url.split('?')[0].replace(/^\/english\//, '') || 'index.html');
  if (!q.url.startsWith('/english/') || !existsSync(f)) return r.writeHead(404).end();
  r.writeHead(200, {'content-type': MIME[f.split('.').pop()] || 'text/plain'}).end(readFileSync(f));
}).listen(0);
const URL_ = `http://localhost:${srv.address().port}/english/`, b = await chromium.launch(), D = Function(readFileSync('site/data.js', 'utf8') + 'return D')();
const errs = [];
const mk = async (o = {}) => { const c = await b.newContext({viewport: {width: 402, height: 874}, deviceScaleFactor: 1, ...o}), p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); await p.goto(URL_); return [p, c]; };
const shot = (p, n, fullPage) => process.env.SHOTS && p.screenshot({path: `${process.env.SHOTS}/${n}.png`, fullPage});
const state = p => p.evaluate(() => JSON.parse(localStorage.getItem('english-course')));
const wide = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const small = p => p.evaluate(() => [...document.querySelectorAll('button,select,input:not([type=checkbox]),summary')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 44).map(e => e.outerHTML.slice(0, 90)));
const pickOpt = async (p, right) => { // choose the right or a wrong answer of the lesson question on screen
  const q = await p.locator('.run h2').last().textContent(), item = D.lessons.flatMap(l => l.qs).find(x => x.q.replace(/\*/g, '') === q);
  assert(item, 'unknown question: ' + q);
  const good = item.o[item.right].replace(/\*/g, ''), o = p.locator('.opts button');
  for (let i = 0; i < 3; i++) if (((await o.nth(i).innerText()).trim() === good) === right) return o.nth(i).click();
};

const [p, c] = await mk();
const tab = n => p.locator('#tabs button', {hasText: n}).click();
await p.click('.hero .btn'); assert.equal((await p.locator('video').getAttribute('src')).split('?')[0], 'v/exam-1.mp4'); await shot(p, 'video');
for (const _ of D.lessons[0].steps) await p.click('[data-a=on]');
await pickOpt(p, false); assert.equal(await p.locator('.why b').first().textContent(), 'Not quite'); await shot(p, 'question');
await p.click('[data-a=on]');
await p.reload(); await p.click('.hero .btn'); // resumes on question 2
assert.equal(await p.locator('.run h2').textContent(), D.lessons[0].qs[1].q);
for (let i = 1; i < 4; i++) { await pickOpt(p, true); await p.click('[data-a=on]'); }
assert.equal(await p.locator('.kick').textContent(), 'Once more'); // the miss comes back before the end
await pickOpt(p, true); await p.click('[data-a=on]');
assert.match(await p.locator('.run').innerText(), /3\/4/);
let s = await state(p), day = await p.evaluate(() => today());
assert.equal(s.done['exam-1'], 1); assert.equal(s.sch['exam-1-q1'].d, day + 1); assert.equal(s.sch['exam-1-q2'].d, day + 3);
await p.click('text=Next lesson'); await p.click('[data-a=back]'); assert(await p.locator('#tabs').isVisible());

await tab('Practise'); assert.match(await p.locator('main').innerText(), /Nothing is due/);
await p.click('[data-go=new]'); await shot(p, 'card'); await p.click('.flash'); await p.click('text=Missed it'); await p.click('.foot [data-a=show]'); await shot(p, 'card-back'); await p.click('text=Got it'); await p.click('[data-a=back]');
s = await state(p); assert.equal(s.sch[D.cards[0].id].d, day + 1); assert.equal(s.sch[D.cards[1].id].d, day + 3);
await p.evaluate(() => { for (const k in S.sch) S.sch[k].d = today() - 1; S.sch['gone-id'] = {b: 1, d: 0}; save(); draw(); });
assert.equal(await p.locator('.score').textContent(), '6'); await p.click('[data-go=due]'); await p.click('[data-a=back]');
await p.evaluate(() => { const id = D.cards[0].id; S.sch[id].d = today(); for (const g of [3, 7, 14, 30, 30]) { grade(id, true); if (S.sch[id].d !== today() + g) throw Error('gap ' + g); S.sch[id].d = today(); } });
for (const k of ['who', 'pair', 'lens', 'term']) { await p.click(`[data-go=${k}]`); await p.locator('.opts button').first().click(); assert(await p.locator('.yes').count()); await p.click('[data-a=back]'); }

await tab('Exam'); await p.click('[data-exam=p2-lost]'); await p.fill('#write', 'My <b>answer</b> is here'); assert.equal(await p.locator('#words').textContent(), '4 words');
await p.click('#clock'); await p.waitForTimeout(1700); assert.match(await p.locator('#time').textContent(), /71:5/);
await p.reload(); await tab('Exam'); await p.click('[data-exam=p2-lost]'); assert.equal(await p.inputValue('#write'), 'My <b>answer</b> is here');
await p.click('[data-a=mark]'); await shot(p, 'mark'); for (let i = 0; i < 10; i++) await p.click(i ? '[data-got="1"]' : '[data-got="0.5"]');
assert.equal(await p.locator('.score').textContent(), '28.5/30'); await shot(p, 'result', true); await p.click('[data-a=back]');
s = await state(p); assert.equal(s.ex.length, 1); assert.equal(s.draft['p2-lost'], undefined);
await p.click('[data-short=thesis]'); await p.fill('#write', 'Both texts'); await p.click('[data-a=compare]'); assert.equal(await p.locator('.ck').count(), 3); await p.click('[data-a=back]');
assert.equal((await state(p)).ex.length, 2);
await p.click('[data-a=any3]'); assert.match(await p.locator('main').innerText(), /40 marks/); await p.click('[data-a=back]');

// progress saved by the first version: a half-read lesson with fewer screens, and one stopped at a question
{
  const [o, oc] = await mk(), old = (n, qs, i) => ({i, list: [...Array.from({length: n}, (_, i) => ({r: 's' + i})), ...qs.map(r => ({r}))]});
  await o.evaluate(v => { localStorage.setItem('english-course', JSON.stringify(v)); }, {done: {'exam-1': 1}, at: {'oth-4': old(5, ['oth-4-q1', 'oth-4-q2', 'oth-4-q3', 'oth-4-q4'], 2), 'oth-1': old(5, ['oth-1-q1', 'oth-1-q2', 'oth-1-q3'], 6)}, sch: {'exam-1-q1': {b: 2, d: 0}}, ex: [], draft: {}});
  await o.reload(); await o.evaluate(() => startLesson('oth-1')); assert.equal(await o.locator('.run h2').last().textContent(), D.lessons.find(l => l.id === 'oth-1').qs[1].q.replace(/\*/g, ''));
  await o.evaluate(() => { stack = []; startLesson('oth-4'); });
  assert.equal((await state(o)).done['exam-1'], 1); assert.equal(await o.evaluate(() => due().length), 1); await oc.close();
}

await tab('Videos'); assert.equal(await p.locator('main h1').textContent(), 'Video lessons'); assert.match(await p.locator('[data-offline]').innerText(), /Download all videos/); assert.equal(await p.locator('.list [data-video]').count(), Object.keys(D.vids).length); await shot(p, 'videos');
await p.click('.list [data-video=oth-3]'); assert.equal((await p.locator('video').getAttribute('src')).split('?')[0], 'v/oth-3.mp4'); await shot(p, 'video-page');
const at = t => p.evaluate(t => { const v = document.querySelector('video'); for (const [k, x] of [['duration', 100], ['currentTime', t]]) Object.defineProperty(v, k, {value: x, configurable: true}); v.dispatchEvent(new Event('timeupdate')); }, t);
await at(50); assert.equal((await state(p)).seen['oth-3'], undefined); await at(95); assert.equal((await state(p)).seen['oth-3'], 1);
await p.click('text=Next video'); assert.equal((await p.locator('video').getAttribute('src')).split('?')[0], 'v/oth-4.mp4'); await p.click('[data-a=back]'); assert.match(await p.locator('.list [data-video=oth-3]').innerText(), /Watched/);

await tab('Look up'); await p.fill('#find', 'handkerchief'); await shot(p, 'look'); assert(await p.locator('#list details').count() > 0);
await p.fill('#find', 'zzzz'); assert.match(await p.locator('#count').textContent(), /Nothing/); await p.fill('#find', '');
for (const k of ['terms', 'words', 'plot', 'people', 'facts', 'lenses', 'essays']) { await p.click(`[data-sec=${k}]`); assert(await p.locator('#list > *').count(), k); }
await p.locator('#list button').first().click(); assert.equal(await p.locator('.prose p').count(), 6); assert(!/\[\[/.test(await p.locator('main').innerText())); await p.click('[data-a=back]');

await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(async () => (await caches.keys()).length === 1 && (await (await caches.open((await caches.keys())[0])).keys()).length > 8);
await p.evaluate(() => caches.open('physics-old')); await c.setOffline(true); srv.close(); srv.closeAllConnections();
await p.reload(); assert.equal(await p.locator('h1').first().textContent(), 'English from zero'); assert(await p.evaluate(() => caches.has('physics-old')));
await p.goto(URL_ + 'index.html?x=1'); assert.equal(await p.locator('.list [data-topic]').count(), 8);

// every screen of every lesson, page and paper: nothing wider than the phone, no small targets
srv.listen(new URL(URL_).port);
for (const [w, colorScheme] of [[360, 'dark'], [402, 'light']]) {
  const [q] = await mk({viewport: {width: w, height: 780}, colorScheme});
  const bad = await q.evaluate(() => {
    const out = [], chk = n => { if (document.documentElement.scrollWidth > innerWidth) out.push('wide: ' + n); for (const e of document.querySelectorAll('button,summary,select')) if (e.offsetParent && e.getBoundingClientRect().height < 43.5) out.push('small: ' + n + ' ' + e.outerHTML.slice(0, 80)); if (/undefined|\[object|NaN|\*\*|\[\[|(^|\n)@\w|;;/.test(main.innerText)) out.push('text: ' + n); for (const s of document.querySelectorAll('figure svg')) { const v = s.getBoundingClientRect(); for (const x of s.querySelectorAll('text')) { const r = x.getBoundingClientRect(); if (r.left < v.left - 1 || r.right > v.right + 1 || r.bottom > v.bottom + 2) out.push('drawing: ' + n + ' ' + x.textContent); } } };
    for (const t of ['learn', 'practise', 'exam', 'videos', 'look']) { tab = t; stack = []; draw(); chk(t); }
    for (const k in SEC) { F.k = k; F.all = true; list(); document.querySelectorAll('details').forEach(d => d.open = true); chk(k); }
    const go1 = (p, n) => { stack = [p]; draw(); chk(n); };
    for (const l of D.lessons) [...l.steps.map((_, i) => 's' + i), ...l.qs.map(q => q.id)].forEach(r => go1({is: 'run', run: 'lesson', id: l.id, i: 0, list: [{r}]}, l.id + ' ' + r));
    for (const c of D.cards) for (const shown of [0, 1]) go1({is: 'run', run: 'practice', i: 0, shown, list: [{r: c.id}]}, c.id);
    for (const [t] of TOPICS) go1({is: 'topic', id: t}, t); for (const l of FILMS) go1({is: 'video', id: l.id}, 'video ' + l.id);
    for (const e of [...D.exams, ...D.questions]) { go1({is: 'exam', e: examFor(e.id)}, e.id); go1({is: 'mark', e: examFor(e.id), got: []}, e.id); }
    for (const e of D.essays) go1({is: 'essay', id: e.id}, e.id);
    for (const w of D.worked) go1({is: 'worked', id: w.id}, 'worked ' + w.id); for (const k of ['p1', 'p2', 'p3']) go1({is: 'workedlist', id: k}, k);
    for (const l of D.lenses) go1({is: 'lens', id: l.id}, l.id);
    return out;
  });
  assert.deepEqual(bad, []);
  await q.reload(); await shot(q, 'learn-' + colorScheme, true);
  for (const [k, sel] of [['pic', 0], ['idea', 1], ['bad', 4]]) { await q.evaluate(i => { stack = [{is: 'run', run: 'lesson', id: 'oth-2', i: 0, list: [{r: 's' + i}]}]; draw(); }, sel); await shot(q, `${k}-${colorScheme}`); }
  await q.evaluate(() => { stack = []; tab = 'practise'; draw(); }); await shot(q, 'practise-' + colorScheme); await q.evaluate(() => { tab = 'exam'; draw(); }); await shot(q, 'exam-' + colorScheme);
  await q.evaluate(() => { stack = [{is: 'exam', e: examFor('p1-cities')}]; draw(); }); await shot(q, 'poem-' + colorScheme);
}
assert.deepEqual(errs.filter(e => !/ERR_INTERNET_DISCONNECTED|ERR_CONNECTION/.test(e)), []);
await b.close(); srv.close(); console.log('all checks passed');
