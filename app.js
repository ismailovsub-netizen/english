'use strict';
const $ = s => document.querySelector(s), main = $('#main');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const KEY = 'english-course', GAPS = [3, 7, 14, 30], TEXT = {o: 'Othello', n: 'North and South'};
const S = {done: {}, at: {}, sch: {}, ex: [], draft: {}, seen: {}};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch {}
let full = false; // storage refused a write
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); full = false; } catch { full = true; } };
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const by = (a, k = 'id') => Object.fromEntries(a.map(x => [x[k], x]));
const CARD = by(D.cards), LESSON = by(D.lessons), LENS = by(D.lenses), ESSAY = by(D.essays), QS = by(D.questions);
const QUIZQ = by(D.lessons.flatMap(l => l.qs.map(q => ({...q, topic: l.topic, from: l.title}))));
const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const date = t => new Date(t).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'});

const ART = {
  exam: '<circle cx="34" cy="44" r="24"/><path d="M34 30v14l9 6M74 20h36M74 36h28M74 52h36M74 68h20"/>',
  craft: '<path d="M18 72l6-22L78 10l16 16-54 40zM68 18l16 16M18 72h84"/>',
  p1: '<path d="M22 50c10-22 36-26 50-10l16-4-10 12c-2 18-22 24-38 18l-24 8 10-14M44 46c8 0 14 4 16 12M60 74v8M50 74v8M8 82h104"/><circle cx="68" cy="42" r="1.5"/>',
  p2: '<path d="M20 38v18h14l36 18V20L34 38zM40 58l6 22h10l-5-17M84 34c6 7 6 19 0 26M96 24c12 14 12 32 0 46"/>',
  oth: '<path d="M22 18c26 8 50-8 76 0-6 20 6 34 0 54-26-8-50 8-76 0 6-20-6-34 0-54zM42 36c8-6 14 2 10 9l-7 7-7-7c-2-4 0-7 4-9zM74 48c8-6 14 2 10 9l-7 7-7-7c-2-4 0-7 4-9z"/>',
  ns: '<path d="M8 80h64V48L56 58V48L40 58V48L24 58V16H12v42M18 16c-4-8 6-8 4-14M92 80V54M92 66c-8 0-10-6-10-8 6 0 10 4 10 8zM92 70c8 0 10-6 10-8-6 0-10 4-10 8z"/><circle cx="92" cy="42" r="12"/><path d="M92 42c-5-4 1-10 5-5s-2 11-8 8"/>',
  bel: '<path d="M8 80V46l22-18 22 18v34zM68 80V46l22-18 22 18v34zM52 62h16M52 80h16M24 80V62h12v18M84 80V62h12v18"/>',
  p3: '<path d="M60 12v64M40 80h40M20 26h80M20 26L8 54h24zM100 26L88 54h24zM8 54c2 12 22 12 24 0M88 54c2 12 22 12 24 0"/>'};
const TOPICS = [['exam', 'The exam', 'What it is and what it rewards'], ['craft', 'Essay basics', 'Reading, thesis, paragraphs, quotations'], ['p1', 'Part 1: two poems', 'Compare unseen poetry'],
  ['p2', 'Part 2: persuasion', 'Explain an unseen article or speech'], ['oth', 'Othello', 'Story, people, symbols, context'], ['ns', 'North and South', 'Story, people, symbols, context'],
  ['bel', 'Belonging', 'Nine kinds, across both texts'], ['p3', 'Part 3: the essay', 'Two set texts, one argument']];
const TNAME = Object.fromEntries(TOPICS);
const of = t => D.lessons.filter(l => l.topic === t), nDone = t => of(t).filter(l => S.done[l.id]).length;
const I = {
  close: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M15 5l-7 7 7 7"/>', half: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>',
  learn: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>', practise: '<rect x="3" y="7" width="14" height="14" rx="3"/><path d="M8 3h10a3 3 0 0 1 3 3v10"/>',
  exam: '<path d="M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4"/>', look: '<circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5"/>',
  videos: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9v6l5-3z"/>'};
const svg = (d, c = '', b = '0 0 24 24') => `<svg viewBox="${b}" class="${c}" aria-hidden="true">${d}</svg>`;
const ring = (n, t) => svg(`<circle cx="20" cy="20" r="17"/>${n ? `<circle class="v" cx="20" cy="20" r="17" transform="rotate(-90 20 20)" stroke-dasharray="${107 * n / t} 107"/>` : ''}${n === t ? '<path d="M13 20.5l5 5 9-10"/>' : ''}`, 'ring', '0 0 40 40');
const bar = (n, t, label) => `<div class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${n}"><i style="width:${t ? n / t * 100 : 0}%"></i></div>`;

/* ---- Text */
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, (_, t) => `<em class="${t === 'Othello' ? 'o' : t === 'North and South' ? 'n' : ''}">${t}</em>`);
const lines = s => esc(s).replace(/ \/ /g, '\n');
const side = ref => /^Ch/.test(ref) ? 'n' : /^\d/.test(ref) ? 'o' : '';
// Diagrams made of text, so they grow with the font: steps, two sides, bars and tables
const cells = s => s.split(' | ').map(x => x.trim());
const DIA = {
  flow: s => `<ol class="flow">${cells(s).map(x => `<li>${inl(x)}</li>`).join('')}</ol>`,
  vs: s => `<div class="vs">${cells(s).map(x => { const i = x.indexOf(':'); return `<div><b>${inl(x.slice(0, i))}</b><p>${inl(x.slice(i + 1).trim())}</p></div>`; }).join('')}</div>`,
  bars: s => { const a = cells(s).map(x => x.split('=')), m = Math.max(...a.map(x => +x[1])); return `<div class="bars">${a.map(([n, v]) => `<div><span>${inl(n)}</span><i style="width:${v / m * 100}%"></i>${/\d/.test(n.replace(/Part \d/, '')) ? '' : `<b>${v} marks</b>`}</div>`).join('')}</div>`; },
  table(s) { // two columns, or very short cells, fit a phone; anything wider becomes one block per row
    const [h, ...rows] = s.split(' ;; ').map(x => x.split('|').map(y => y.trim()));
    if (h.length < 3 || rows.flat().every(x => x.length < 15)) return `<table><thead><tr>${h.map(x => `<th scope="col">${inl(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(w => `<tr>${w.map(x => `<td>${inl(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    return `<div class="rows">${rows.map(w => `<div><b>${inl(w[0])}</b><dl>${w.slice(1).map((x, i) => x ? `<dt>${inl(h[i + 1])}</dt><dd>${inl(x)}</dd>` : '').join('')}</dl></div>`).join('')}</div>`;
  },
  fig(n) { const f = FIG[n.trim()]; return `<figure><svg viewBox="0 0 340 ${f.h}" role="img" aria-label="${esc(f.label)}">${f.body}</svg>${f.cap ? `<figcaption>${f.cap}</figcaption>` : ''}</figure>`; }};
function md(t) {
  let out = '', li = '';
  const flush = () => { if (li) out += `<ul>${li}</ul>`; li = ''; };
  for (const l of t.split('\n')) {
    if (l.startsWith('- ')) { li += `<li>${inl(l.slice(2))}</li>`; continue; }
    flush();
    const g = /^@(\w+) (.*)/.exec(l), lab = /^\[\[(.+?)\]\] (.*)/.exec(l);
    if (g) out += DIA[g[1]](g[2]);
    else if (lab) out += `<div class="ans"><b>${esc(lab[1])}</b><p>${inl(lab[2].replace(/\[\[(.+?)\]\] /g, '**[$1]** '))}</p></div>`;
    else if (l.startsWith('> ')) { const [q, r] = l.slice(2).split(' | '); out += `<blockquote class="${side(r)}">${lines(q)}<cite>${side(r) ? TEXT[side(r)] + ', ' : ''}${esc(r)}</cite></blockquote>`; }
    else if (l.startsWith('x ')) out += `<div class="weak">${inl(l.slice(2))}</div>`;
    else if (l.startsWith('v ')) out += `<div class="good">${inl(l.slice(2))}</div>`;
    else out += `<p>${inl(l)}</p>`;
  }
  flush(); return `<div class="md">${out}</div>`;
}
const quote = (c, gap) => { const i = c.q.indexOf(c.z); return lines(c.q.slice(0, i) + '\u0001' + c.z + '\u0002' + c.q.slice(i + c.z.length)).replace('\u0001', gap ? '<span class="gap" role="img" aria-label="missing words">' : '<mark>').replace('\u0002', gap ? '</span>' : '</mark>'); };
const src = (c, right = '') => `<div class="src ${c.x}"><span>${TEXT[c.x]}, ${esc(c.ref)}</span><span>${esc(right)}</span></div>`;
const pair = c => c.p ? `<div class="link"><b>Pair it with ${TEXT[CARD[c.p].x]}, ${esc(CARD[c.p].ref)}</b><span class="q">${lines(CARD[c.p].q)}</span><p>${esc(c.link)}</p></div>` : '';

/* ---- Spaced repetition: a miss comes back tomorrow; right answers move out 3, 7, 14, then 30 days */
function grade(id, ok) {
  const old = S.sch[id];
  if (ok && old && old.d > today()) { delete old.m; return save(); } // early practice does not push the date out
  const b = ok ? Math.min((old?.b || 0) + 1, GAPS.length) : 0;
  S.sch[id] = {b, d: today() + (ok ? GAPS[b - 1] : 1), ...(ok ? {} : {m: 1})}; save();
}
const known = id => CARD[id] || QUIZQ[id];
const due = () => Object.keys(S.sch).filter(id => known(id) && S.sch[id].d <= today()).sort((a, b) => S.sch[a].d - S.sch[b].d);
const missed = () => Object.keys(S.sch).filter(id => known(id) && S.sch[id].m);

/* ---- Pages. The bottom of the stack is a tab; everything else opens over it. */
let tab = 'learn', stack = [];
const scrolls = [];
const open = (p, replace) => { if (replace) stack.pop(); else { scrolls.push(scrollY); history.pushState(0, ''); } stack.push(p); draw(); scrollTo(0, 0); main.focus({preventScroll: true}); };
const back = () => history.back();
addEventListener('popstate', () => { if (!stack.length) return; stack.pop(); draw(); scrollTo(0, scrolls.pop() || 0); });
const head = (t, sub = '') => `<div class="top"><button class="ic" data-a="back" aria-label="Back">${svg(I.back)}</button><div style="flex:1">${sub ? `<p class="note">${esc(sub)}</p>` : ''}<h1 style="font-size:30px">${esc(t)}</h1></div></div>`;
function draw() {
  const p = stack.at(-1);
  document.body.className = p && (p.is === 'run' || p.is === 'mark') ? 'full' : '';
  $('#tabs').hidden = !!p;
  $('#tabs').innerHTML = [['learn', 'Learn'], ['practise', 'Practise'], ['exam', 'Exam'], ['look', 'Look up'], ['videos', 'Videos']].map(([k, n]) => `<button data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${svg(I[k])}${n}</button>`).join('');
  (p ? PAGE[p.is] : TAB[tab])(p); tick();
}
const title = t => `<div class="top"><h1>${t}</h1><button class="ic" data-a="mode" aria-label="Switch between light and dark">${svg(I.half)}</button></div>${full ? '<p class="warn">This phone would not save your progress. Check that you are not in private browsing.</p>' : ''}`;

/* ---- Videos: each lesson's film, in the lesson and in a tab of its own. Watched means the last tenth was reached. */
const video = l => `<div class="vid"><video data-vid="${l.id}" controls playsinline preload="none" poster="v/${l.id}.jpg" src="v/${l.id}.mp4" aria-label="Video: ${esc(l.title)}"><track kind="captions" srclang="en" label="English" src="v/${l.id}.vtt"></video><p class="note">Video, ${D.vids[l.id]} min. It needs an internet connection. <a href="v/${l.id}.mp4" download="${l.id}.mp4">Save the video</a> to watch it offline.</p></div>`;
const FILMS = D.lessons.filter(l => D.vids[l.id]);
document.addEventListener('timeupdate', e => { const v = e.target, id = v.dataset.vid; if (id && !S.seen[id] && v.currentTime > v.duration * .9) { S.seen[id] = 1; save(); } }, true);

/* ---- Learn */
const next = () => D.lessons.find(l => S.at[l.id] && !S.done[l.id]) || D.lessons.find(l => !S.done[l.id]);
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const TAB = {
  videos() {
    const n = FILMS.filter(l => S.seen[l.id]).length, l = FILMS.find(l => !S.seen[l.id]);
    main.innerHTML = title('Video lessons') + `<p class="note">${n} of ${FILMS.length} watched. The videos need an internet connection. To watch one without internet, open it first and save it to your phone.</p>${l ? `<button class="btn pri" data-video="${l.id}">${n ? 'Next' : 'First'}: ${esc(l.title)}</button>` : ''}`
      + TOPICS.map(([t, name]) => [name, FILMS.filter(l => l.topic === t)]).filter(([, a]) => a.length).map(([name, a]) => `<h2 class="sec">${name}</h2><div class="list">${a.map(l => `<button data-video="${l.id}">${ring(+!!S.seen[l.id], 1)}<span class="g"><b>${esc(l.title)}</b>${S.seen[l.id] ? '<span class="note">Watched</span>' : ''}</span><span class="cnt">${D.vids[l.id]}</span></button>`).join('')}</div>`).join('');
  },
  learn() {
    const l = next();
    main.innerHTML = title('English from zero') + (l ? `<section class="hero">${svg(ART[l.topic], 'art', '0 0 120 90')}<p class="note">${TNAME[l.topic]} · ${l.mins} min</p><h2>${esc(l.title)}</h2><button class="btn" data-lesson="${l.id}">${S.at[l.id] ? 'Continue' : 'Start'}</button></section>`
      : `<section class="hero">${svg(ART.p3, 'art', '0 0 120 90')}<h2>You have finished every lesson</h2><p class="note">Keep going with quotes that are due, and write a timed essay.</p><button class="btn" data-tab="exam">Go to Exam</button></section>`)
      + `<h2 class="sec">Topics</h2><div class="list">${TOPICS.map(([t, n, d]) => `<button data-topic="${t}">${ring(nDone(t), of(t).length)}<span class="g"><b>${n}</b><span class="note">${d}</span></span><span class="cnt">${nDone(t)} of ${of(t).length}</span></button>`).join('')}</div>`
      + (standalone() ? '' : `<h2 class="sec">Put it on your Home Screen</h2><div class="card"><div class="md"><p><b>iPhone, in Chrome or Safari:</b> tap Share, then <b>Add to Home Screen</b>.</p><p><b>Android:</b> open the browser menu, then tap <b>Install app</b> or <b>Add to Home screen</b>.</p></div><p class="note">After that it works without internet. Your progress stays on this device, and the Home Screen app keeps its own, so install it before you start.</p></div>`);
  },
  practise() {
    const d = due().length, m = missed().length, met = D.cards.filter(c => S.sch[c.id]).length;
    const row = (a, n, sub, c = '') => `<button ${a}><span class="g"><b>${n}</b>${sub ? `<span class="note">${sub}</span>` : ''}</span><span class="cnt">${c}</span></button>`;
    main.innerHTML = title('Practise') + `<div class="card"><h2>Due today</h2>${d ? `<div class="score">${d}</div><button class="btn pri" data-go="due">Start${d > 20 ? ' with 20' : ''}</button>` : '<p class="note">Nothing is due. Quotes and lesson questions come back here just before you would forget them.</p>'}</div>
      <div class="list">${met < D.cards.length ? row('data-go="new"', 'Learn 10 new quotes', `You have met ${met} of ${D.cards.length}`) : ''}${row('data-go="missed"', 'Missed', 'What you last got wrong', m)}</div>
      <h2 class="sec">Quick quizzes</h2><div class="list">${row('data-go="who"', 'Who says it?', '10 quotes')}${row('data-go="pair"', 'Pair the quotes', 'Match one text to the other')}${row('data-go="lens"', 'Which kind of belonging?', '10 quotes')}${row('data-go="term"', 'Name the device', '10 definitions')}</div>
      <h2 class="sec">By topic</h2><div class="list">${TOPICS.map(([t, n]) => row(`data-go="t:${t}"`, n, '', pl(of(t).flatMap(l => l.qs).length, 'question'))).join('')}</div>
      <h2 class="sec">Quotes by kind of belonging</h2><div class="list">${D.lenses.map(l => row(`data-go="l:${l.id}"`, esc(l.name), '', pl(D.cards.filter(c => c.t === l.id).length, 'quote'))).join('')}</div>`;
  },
  exam() {
    const best = id => { const a = S.ex.filter(e => e.id === id && e.max); return a.length ? `${Math.max(...a.map(e => e.got))}/${a[0].max}` : ''; };
    const item = (e, sub) => `<button data-exam="${e.id}"><span class="g"><b>${esc(e.title || e.q)}</b>${sub ? `<span class="note">${esc(sub)}</span>` : ''}</span><span class="cnt">${best(e.id) || (S.draft[e.id] ? 'Draft' : '')}</span></button>`;
    const P = n => D.exams.filter(e => e.part === n).map(e => item(e, e.hint)).join('');
    main.innerHTML = title('Exam') + `<p class="note">Write, then mark yourself point by point and compare with a model. All of these questions were written for this course.</p>
      <h2 class="sec">Five-minute warm-ups</h2><div class="list"><button data-short="thesis"><span class="g"><b>Write a thesis</b><span class="note">One or two sentences on both texts</span></span></button><button data-short="topic"><span class="g"><b>Write a topic sentence</b><span class="note">The first line of a comparative paragraph</span></span></button></div>
      <h2 class="sec">Worked answers</h2><p class="note">Every step, from reading the task to the final answer.</p><div class="list">${[['p1', 'Part 1: two poems'], ['p2', 'Part 2: article or speech'], ['p3', 'Part 3: belonging, 2019 to 2026']].map(([k, n]) => `<button data-worked="${k}"><span class="g"><b>${n}</b></span><span class="cnt">${D.worked.filter(w => w.part === k).length}</span></button>`).join('')}</div>
      <h2 class="sec">Part 1: two poems</h2><div class="list">${P(1)}</div><h2 class="sec">Part 2: article or speech</h2><div class="list">${P(2)}</div>
      <h2 class="sec">Part 3: belonging</h2><button class="btn pri" data-a="any3">Pick a question for me</button>${D.lenses.map(l => `<div class="list"><details><summary><span class="g"><b>${esc(l.name)}</b></span><span class="cnt">${pl(D.questions.filter(q => q.t === l.id).length, 'question')}</span></summary>${''}<div class="list" style="border-radius:0">${D.questions.filter(q => q.t === l.id).map(q => item(q, ESSAY[q.id] ? 'Full model essay' : 'Model thesis and plan')).join('')}</div></details></div>`).join('')}`
      + (S.ex.length ? `<h2 class="sec">What you have written</h2><div class="list">${S.ex.map((e, i) => `<details><summary><span class="g"><b>${esc(e.name)}</b><span class="note">${date(e.t)}</span></span><span class="cnt">${e.max ? `${e.got}/${e.max}` : ''}</span></summary><div class="det"><p class="q">${esc(e.text) || 'You wrote this one on paper.'}</p><button class="btn" data-del="${i}">Delete</button></div></details>`).reverse().join('')}</div>` : '');
  },
  look() {
    main.innerHTML = title('Look up') + `<input type="search" id="find" placeholder="Search everything" aria-label="Search everything" autocomplete="off" autocapitalize="none" value="${esc(F.s)}"><div class="chips" id="secs" role="group" aria-label="Section"></div><div id="filters"></div><p class="note" id="count" role="status"></p><div class="list" id="list"></div><button class="btn" id="more" data-a="all">Show all</button>`;
    list();
  }};

/* ---- Look up */
const F = {s: '', k: 'quotes', x: '', t: '', all: false};
const plain = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/ \/ /g, ' ').toLowerCase();
const fold = (top, body, cls = '') => `<details class="${cls}"><summary><span class="g">${top}</span></summary><div class="det">${body}</div></details>`;
const SEC = {
  quotes: ['Quotes', D.cards, c => fold(`${src(c, LENS[c.t].name.split(',')[0])}<span class="q">${quote(c)}</span>`, `<p><b>${esc(c.who)}.</b> ${esc(c.note)}</p>${pair(c)}`)],
  terms: ['Devices', D.terms, t => fold(`<b>${esc(t.n)}</b><span class="note">${inl(t.d)}</span>`, `<p><b>Example:</b> ${inl(t.e)}</p><p><b>What to say:</b> ${esc(t.w)}</p>`)],
  words: ['Words', D.words, w => fold(`<b>${esc(w.n)}</b><span>${esc(w.w)}</span>`, '')],
  plot: ['Plot', D.plot, p => fold(`${src(p)}<b>${esc(p.h)}</b>`, `<p>${esc(p.t)}</p>`)],
  people: ['People', D.people, p => fold(`<div class="src ${p.x}"><span>${TEXT[p.x]}</span></div><b>${esc(p.h)}</b><span class="note">${esc(p.role)}</span>`, `<p>${esc(p.t)}</p>${p.q ? `<blockquote class="${p.x}">${lines(p.q)}<cite>${esc(p.ref)}</cite></blockquote>` : ''}<div class="link"><b>Belonging</b><p>${esc(p.b)}</p></div>`)],
  facts: ['Themes and context', D.facts, f => fold(`<div class="src ${f.x}"><span>${TEXT[f.x]}, ${f.k.toLowerCase()}</span></div><b>${esc(f.h)}</b>`, `<p>${esc(f.t)}</p>`)],
  lenses: ['Belonging', D.lenses, l => `<button data-lens="${l.id}"><span class="g"><b>${esc(l.name)}</b><span class="note">Ideas, comparison, thesis and plan</span></span></button>`],
  essays: ['Model essays', D.essays, e => `<button data-essay="${e.id}"><span class="g"><b>${esc(e.q)}</b><span class="note">${esc(LENS[e.t].name)}</span></span></button>`]};
const hay = new Map();
const text = r => { if (!hay.has(r)) hay.set(r, plain(Object.entries(r).filter(([k]) => !['id', 'p', 'z'].includes(k)).map(([, v]) => typeof v === 'string' ? v : JSON.stringify(v)).join(' '))); return hay.get(r); };
function list() {
  const s = plain(F.s.trim()), hits = k => SEC[k][1].filter(r => (!s || text(r).includes(s)) && (k !== F.k || !r.x || !F.x || r.x === F.x) && (k !== 'quotes' || F.k !== k || !F.t || r.t === F.t));
  $('#secs').innerHTML = Object.entries(SEC).map(([k, [n]]) => `<button data-sec="${k}" aria-pressed="${k === F.k}">${n}${s ? ` ${hits(k).length}` : ''}</button>`).join('');
  $('#filters').innerHTML = (SEC[F.k][1][0].x ? `<div class="seg" role="group" aria-label="Text">${[['', 'Both'], ['o', TEXT.o], ['n', TEXT.n]].map(([k, n]) => `<button data-x="${k}" aria-pressed="${F.x === k}">${n}</button>`).join('')}</div>` : '')
    + (F.k === 'quotes' ? `<select id="lens" aria-label="Kind of belonging" style="margin-top:12px"><option value="">Every kind of belonging</option>${D.lenses.map(l => `<option value="${l.id}" ${F.t === l.id ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select>` : '');
  const a = hits(F.k), n = F.all ? a.length : 40;
  $('#count').textContent = a.length ? `${a.length} found${F.k === 'quotes' ? '. If your edition words a line differently, quote yours.' : ''}` : 'Nothing here. Try one word, or another section.';
  $('#list').hidden = !a.length; $('#list').innerHTML = a.slice(0, n).map(SEC[F.k][2]).join(''); $('#more').hidden = a.length <= n;
}

/* ---- Lessons and practice share one runner. An entry is {r: reference, a: chosen option, o: option order, again} */
const KICK = {pic: 'What it means', idea: 'In detail', ex: 'Worked example', bad: 'Common mistake'};
function startLesson(id, replace) {
  const l = LESSON[id], at = S.at[id], n = at?.list?.filter(e => /^s\d+$/.test(e.r)).length;
  if (at?.list && n !== l.steps.length) { // the lesson was rewritten since: keep the answers, restart the explanations
    const i = at.i - n; at.list = [...l.steps.map((_, i) => ({r: 's' + i})), ...at.list.filter(e => !/^s\d+$/.test(e.r))]; at.i = i > 0 ? i + l.steps.length : 0;
  }
  const list = at?.list || [...l.steps.map((_, i) => ({r: 's' + i})), ...l.qs.map(q => ({r: q.id}))];
  open({is: 'run', run: 'lesson', id, list, i: at?.i || 0}, replace);
}
const startPractice = (name, list) => list.length && open({is: 'run', run: 'practice', name, list, i: 0});
const isCard = e => !!CARD[e.r];
function mc(e) { // the question behind an entry, with a fixed option order
  if (e.gen) return e.gen;
  const q = QUIZQ[e.r]; e.o ||= shuffle(q.o.map((_, i) => i));
  return {q: q.q, opts: e.o.map(i => inl(q.o[i])), right: e.o.indexOf(q.right), why: inl(q.why)};
}
function answered(p, e, ok) {
  if (!e.again && !e.gen) grade(e.r, ok);
  if (!ok) p.list.splice(p.run === 'lesson' ? p.list.length : Math.min(p.i + 4, p.list.length), 0, e.gen ? {gen: e.gen, again: 1} : {r: e.r, again: 1});
}
const keepPlace = p => { if (p.run === 'lesson') { S.at[p.id] = {i: p.i, list: p.list}; save(); } };
const PAGE = {
  run(p) {
    if (p.i >= p.list.length) return finish(p);
    const e = p.list[p.i], l = LESSON[p.id];
    let body, foot;
    if (e.r?.[0] === 's' && /^s\d+$/.test(e.r)) {
      const s = l.steps[+e.r.slice(1)];
      body = `<p class="kick">${KICK[s.k]}</p>${s.k === 'bad' ? `<div class="warn"><h2>${inl(s.h)}</h2>${md(s.t)}</div>` : `<h1 style="font-size:30px">${inl(s.h)}</h1><div class="big">${md(s.t)}</div>`}`;
      if (e.r === 's0' && D.vids[l.id]) body = video(l) + body;
      foot = `<button class="btn pri" data-a="on">Continue</button>`;
    } else if (isCard(e)) {
      const c = CARD[e.r], shown = p.shown;
      body = (e.again ? '<p class="kick">Once more</p>' : '') + (shown ? `<div class="flash long">${src(c, LENS[c.t].name.split(',')[0])}<div class="q" style="margin:0">${quote(c)}</div><p><b>${esc(c.who)}.</b></p><div><b>Why it matters</b><p>${esc(c.note)}</p></div>${pair(c)}</div>`
        : `<button class="flash ${c.q.length > 110 ? 'long' : ''}" data-a="show">${src(c, LENS[c.t].name.split(',')[0])}<span class="q">${quote(c, 1)}</span><span class="note">Say the missing words, then tap</span></button>`);
      foot = shown ? '<button class="btn" data-a="miss">Missed it</button><button class="btn pri" data-a="got">Got it</button>' : '<button class="btn pri" data-a="show">Show the words</button>';
    } else {
      const q = mc(e), done = e.a != null, ok = e.a === q.right;
      body = `<p class="kick">${e.again ? 'Once more' : 'Question'}</p>${q.pre || ''}<h2>${inl(q.q)}</h2><div class="opts">${q.opts.map((o, i) => `<button data-opt="${i}" ${done ? 'disabled' : ''} class="${done && i === q.right ? 'yes' : done && i === e.a ? 'no' : ''}"><span class="${q.serif ? 'q' : ''}">${o}</span>${done && i === q.right ? '<b>Correct</b>' : done && i === e.a ? '<b>Your answer</b>' : ''}</button>`).join('')}</div>`
        + (done ? `<div class="why ${ok ? 'y' : 'w'}" role="status"><b>${ok ? 'Right' : 'Not quite'}</b><p>${q.why}</p></div>` : '');
      foot = done ? '<button class="btn pri" data-a="on">Continue</button>' : '';
    }
    main.innerHTML = `<div class="run"><div class="top"><button class="ic" data-a="back" aria-label="Close">${svg(I.close)}</button>${bar(p.i, p.list.length, 'Progress')}</div><div class="body">${body}</div>${foot || p.i && p.run === 'lesson' ? `<div class="foot">${p.i && p.run === 'lesson' ? '<button class="btn" data-a="prev">Back</button>' : ''}${foot}</div>` : ''}</div>`;
  },
  topic(p) {
    main.innerHTML = head(TNAME[p.id]) + `<div class="list">${of(p.id).map((l, i) => `<button data-lesson="${l.id}">${ring(+!!S.done[l.id], 1)}<span class="g"><b>${i + 1}. ${esc(l.title)}</b><span class="note">${l.mins} min${D.vids[l.id] ? ' · video' : ''}${S.at[l.id] ? ' · started' : S.done[l.id] ? ' · done' : ''}</span></span></button>`).join('')}</div>`;
  },
  video(p) {
    const l = LESSON[p.id], nxt = FILMS[FILMS.indexOf(l) + 1];
    main.innerHTML = head(l.title, TNAME[l.topic]) + video(l) + `<button class="btn" data-lesson="${l.id}">Open the lesson</button>${nxt ? `<button class="btn pri" data-video="${nxt.id}" data-replace="1">Next video: ${esc(nxt.title)}</button>` : ''}`;
  },
  workedlist(p) {
    main.innerHTML = head('Worked answers', {p1: 'Part 1', p2: 'Part 2', p3: 'Part 3'}[p.id]) + `<div class="list">${D.worked.filter(w => w.part === p.id).map(w => `<button data-w="${w.id}"><span class="g"><b>${esc(w.title)}</b><span class="note">${esc(w.src)}</span></span></button>`).join('')}</div>`;
  },
  worked(p) {
    const w = D.worked.find(w => w.id === p.id), e = D.exams.find(e => e.id === p.id);
    main.innerHTML = head('Worked answer', w.part.replace('p', 'Part ')) + `<h2>${esc(w.title)}</h2><p class="note">${esc(w.src)}</p>${e ? `<button class="btn pri" data-exam="${e.id}">Open the ${e.part === 1 ? 'poems' : 'text'}</button>` : ''}`
      + w.text.split(/^### /m).filter(s => s.trim()).map((s, i) => { const at = s.indexOf('\n'), h = w.text.startsWith('### ') || i; return `<div class="card">${h ? `<h2>${esc(s.slice(0, at))}</h2>` : ''}${md(h ? s.slice(at + 1).trim() : s.trim())}</div>`; }).join('');
  },
  essay(p) {
    const e = ESSAY[p.id], part = t => t.replace(/ ?\[\[(.*?)\]\] ?/g, '\u0001$1\u0002'), f = t => esc(part(t)).replace(/\u0001(.*?)\u0002/g, ' <span class="tag">$1</span> ');
    main.innerHTML = head('Model essay', LENS[e.t].name) + `<h2>${esc(e.q)}</h2><div class="card"><div class="prose">${[e.intro, ...e.paras, e.conc].map(t => `<p>${f(t)}</p>`).join('')}</div></div><div class="card"><h2>Why it works</h2><div class="md"><ul>${e.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div><p class="note">The first paragraph is labelled step by step. Learn the moves, not the sentences.</p></div>`;
  },
  lens(p) {
    const l = LENS[p.id], ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    main.innerHTML = head(l.name) + `<div class="card"><p>${esc(l.idea)}</p></div><div class="card"><div class="src o">Othello</div><p>${esc(l.o)}</p><p class="note">${esc(l.ctx.o)}</p><div class="src n">North and South</div><p>${esc(l.n)}</p><p class="note">${esc(l.ctx.n)}</p></div>
      <div class="card"><div class="link md"><b>Alike</b>${ul(l.same)}<b>Different</b>${ul(l.diff)}</div></div><div class="card"><h2>A thesis</h2><p class="q">${esc(l.thesis)}</p><h2>A plan</h2><div class="md"><ol style="padding-left:22px;display:grid;gap:8px">${l.plan.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div></div>
      <div class="card"><h2>Words to use</h2><p>${esc(l.vocab.join(', '))}</p></div><div class="list">${D.essays.filter(e => e.t === l.id).map(SEC.essays[2]).join('')}</div><button class="btn pri" data-go="l:${l.id}">Practise these quotes</button>`;
  },
  short(p) { // thesis or topic sentence against a model
    const q = QS[p.q], th = p.k === 'thesis', id = 'short-' + p.k;
    main.innerHTML = head(th ? 'Write a thesis' : 'Write a topic sentence', '5 minutes') + `<div class="card"><h2>${esc(q.q)}</h2>${clock(id, 5)}</div><textarea id="write" class="s" data-d="${id}" aria-label="Your sentence" placeholder="${th ? 'One or two sentences on both texts' : 'One sentence that covers both texts'}">${esc(S.draft[id] || '')}</textarea>`
      + (p.open ? `<div class="card"><h2>${th ? 'A model' : 'Four models'}</h2>${th ? `<p class="q">${esc(q.thesis)}</p>` : `<ol class="q" style="padding-left:22px;display:grid;gap:10px">${q.topics.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`}</div><div class="card"><h2>Check yours</h2>${(th ? ['It answers the exact question', 'It sets the two texts against each other', 'Someone could disagree with it'] : ['It makes a point about both writers, not the plot', 'It uses a key word from the question', 'It could only belong to this essay']).map(t => `<label class="ck"><input type="checkbox">${t}</label>`).join('')}</div><button class="btn pri" data-a="again">Another question</button>`
        : '<button class="btn pri" data-a="compare">Save and compare</button>');
  },
  exam(p) {
    const e = p.e;
    const texts = (e.texts || []).map(t => { let n = 0; return `<div class="card"><h2>${esc(t.h)}</h2><p class="note">${esc(t.by)}</p>${e.part === 1 ? `<div class="poem">${t.v.map(s => `<div>${s.split('\n').map(l => `<span>${esc(l)}</span><i>${++n % 5 ? '' : n}</i>`).join('')}</div>`).join('')}</div>` : `<div class="prose">${t.v.map(s => `<p>${esc(s)}</p>`).join('')}</div>`}</div>`; }).join('');
    const words = (S.draft[e.id] || '').trim().split(/\s+/).filter(Boolean).length;
    main.innerHTML = head(`Part ${e.part}`, `${e.max} marks · about ${e.mins} minutes`) + `<div class="card"><h2>${esc(e.task)}</h2>${e.part === 3 ? '<p class="note">Write about both <em>Othello</em> and <em>North and South</em> in detail.</p>' : ''}${clock(e.id, e.mins)}</div>${texts}<label class="note" for="write">Type here, or write on paper as you will in the exam. Your draft saves itself. <span id="words">${pl(words, 'word')}</span></label><textarea id="write" data-d="${e.id}">${esc(S.draft[e.id] || '')}</textarea><button class="btn pri" data-a="mark">Finish and mark it</button>`;
  },
  mark(p) {
    const e = p.e, i = p.got.length;
    const [side, m, t, help] = e.points[i];
    main.innerHTML = `<div class="run"><div class="top"><button class="ic" data-a="back" aria-label="Close marking">${svg(I.close)}</button>${bar(i, e.points.length, 'Marking')}</div><div class="body"><p class="kick">${side === 'c' ? 'Content' : 'Expression'} · ${pl(m, 'mark')}</p><h1 style="font-size:30px">${esc(t)}</h1><p>${esc(help)}</p>${S.draft[e.id] ? `<details class="card"><summary><b>Show my answer</b></summary><p class="q">${esc(S.draft[e.id])}</p></details>` : ''}</div><div class="foot" style="flex-direction:column"><button class="btn pri" data-got="1">Yes, throughout</button><div class="row"><button class="btn" data-got="0.5">Partly</button><button class="btn" data-got="0">Not yet</button></div></div></div>`;
  }};
function finish(p) {
  const qs = p.list.filter(e => !e.again && !/^s\d+$/.test(e.r || '')), ids = new Set(p.list.filter(e => e.again).map(e => e.r || e.gen)), ok = qs.filter(e => !ids.has(e.r || e.gen)).length;
  let nxt;
  if (p.run === 'lesson') { S.done[p.id] = 1; delete S.at[p.id]; save(); nxt = D.lessons[D.lessons.indexOf(LESSON[p.id]) + 1]; }
  main.innerHTML = `<div class="run"><div class="mid"><div class="score">${ok}/${qs.length}</div><h1 style="font-size:30px">${p.run === 'lesson' ? 'Lesson done' : esc(p.name)}</h1><p class="note">right first time. ${qs.some(e => e.r) ? 'What you missed comes back tomorrow; the rest returns in a few days.' : ''}</p></div><div class="foot">${nxt ? `<button class="btn" data-a="back">Close</button><button class="btn pri" data-lesson="${nxt.id}" data-replace="1">Next lesson</button>` : '<button class="btn pri" data-a="back">Done</button>'}</div></div>`;
}

/* ---- Exam */
const examFor = id => { const e = D.exams.find(e => e.id === id); if (e) return {...e, max: 30, name: e.title}; const q = QS[id]; return {id, part: 3, max: 40, mins: 96, task: q.q, name: q.q, points: D.scheme3}; };
PAGE.result = p => {
  const e = p.e, sum = k => e.points.reduce((a, [s, m], i) => a + (s === k ? m * p.got[i] : 0), 0), c = sum('c'), x = sum('e');
  if (!p.saved) { p.saved = 1; S.ex.push({id: e.id, name: e.name, got: c + x, max: e.max, t: Date.now(), text: (S.draft[e.id] || '').trim()}); delete S.draft[e.id]; delete S.timer; save(); }
  const weak = e.points.filter((_, i) => p.got[i] < 1).map(q => q[2]), q = QS[e.id], l = q && LENS[q.t];
  main.innerHTML = head('Your mark', e.name) + `<div class="card"><div class="score">${c + x}/${e.max}</div><p>Content ${c}/${e.max / 2}, expression ${x}/${e.max / 2}</p><p class="note">This is your own estimate. Show the answer to your teacher for a real mark.</p></div>
    ${weak.length ? `<div class="card"><h2>Work on these next</h2><div class="md"><ul>${weak.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div></div>` : ''}
    ${D.worked.some(w => w.id === e.id) ? `<button class="btn pri" data-w="${e.id}">Read the full worked answer</button>` : ''}${e.model ? `<h2 class="sec">Parts of a model answer</h2>${e.model.map(([h, t]) => `<div class="card"><h2>${h}</h2><div class="prose"><p>${esc(t)}</p></div></div>`).join('')}` : `<div class="card"><h2>A model thesis</h2><p class="q">${esc(q.thesis)}</p></div><div class="list"><button data-lens="${l.id}"><span class="g"><b>Ideas and a plan</b><span class="note">${esc(l.name)}</span></span></button>${ESSAY[e.id] ? `<button data-essay="${e.id}"><span class="g"><b>Read the full model essay</b></span></button>` : ''}</div>`}`;
};
const left = (id, mins) => S.timer?.id === id ? Math.max(0, S.timer.end ? Math.ceil((S.timer.end - Date.now()) / 1000) : S.timer.left) : mins * 60;
const clock = (id, mins) => `<div class="row" style="align-items:center"><span class="time" id="time" data-id="${id}" data-m="${mins}"></span><button class="btn" id="clock" data-a="clock"></button></div>`;
function tick() {
  const t = $('#time'); if (!t) return; const s = left(t.dataset.id, +t.dataset.m), on = S.timer?.id === t.dataset.id && S.timer.end;
  t.textContent = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'Time is up'; $('#clock').textContent = !s ? 'Reset' : on ? 'Pause' : 'Start timer';
}
setInterval(tick, 500);

/* ---- Quizzes made from the quote bank and the device list */
const LN = Object.fromEntries(D.lenses.map(l => [l.id, l.name])), who = c => c.who.split(',')[0], pick = (a, n) => shuffle(a).slice(0, n);
const gen = (q, right, wrong, why, pre = '', serif) => { const o = shuffle([right, ...wrong]); return {gen: {q, opts: o, right: o.indexOf(right), why, pre, serif}}; };
const show = c => `<div class="card">${src(c)}<div class="q" style="font-size:20px">${lines(c.q)}</div></div>`, expl = c => `<b>${esc(c.who)}.</b> ${esc(c.note)}`;
const QUIZ = {
  who() { const P = D.cards.filter(c => !/ and |^A voice/.test(who(c))); return pick(P, 10).map(c => gen('Who says this?', esc(who(c)), pick([...new Set(P.filter(d => d.x === c.x).map(who))].filter(n => n !== who(c)), 3).map(esc), expl(c), show(c))); },
  lens: () => pick(D.cards, 10).map(c => gen('Which kind of belonging does this fit best?', esc(LN[c.t]), pick(Object.keys(LN).filter(t => t !== c.t), 3).map(t => esc(LN[t])), expl(c) + ' A good essay could argue for others too.', show(c))),
  pair: () => pick(D.cards.filter(c => c.p), 10).map(c => { const p = CARD[c.p]; return gen(`Which *${TEXT[p.x]}* quote pairs with this?`, lines(p.q), pick(D.cards.filter(d => d.p && d.x === p.x && d.t !== c.t), 2).map(d => lines(d.q)), esc(c.link), show(c), true); }),
  term: () => pick(D.terms, 10).map(t => gen(`What is this called? “${t.d}”`, esc(t.n), pick(D.terms.filter(u => u.g === t.g && u !== t), 3).map(u => esc(u.n)), `<b>${esc(t.n)}.</b> ${inl(t.e)}. ${esc(t.w)}.`))};
function go(k) {
  const ref = a => a.map(r => ({r})), fresh = a => [...a].sort((x, y) => (S.sch[x.id]?.d || 0) - (S.sch[y.id]?.d || 0));
  if (k === 'due') return startPractice('Due today', ref(due().slice(0, 20)));
  if (k === 'new') return startPractice('New quotes', ref(D.cards.filter(c => !S.sch[c.id]).slice(0, 10).map(c => c.id)));
  if (k === 'missed') return startPractice('Missed', ref(shuffle(missed()).slice(0, 20)));
  if (k.startsWith('t:')) return startPractice(TNAME[k.slice(2)], ref(pick(of(k.slice(2)).flatMap(l => l.qs), 10).map(q => q.id)));
  if (k.startsWith('l:')) return startPractice(LN[k.slice(2)], ref(fresh(D.cards.filter(c => c.t === k.slice(2))).slice(0, 12).map(c => c.id)));
  startPractice('Quiz', QUIZ[k]());
}

/* ---- Actions */
const shortQ = k => pick(D.questions.filter(q => k === 'thesis' || q.topics.length), 1)[0].id;
const moved = () => { draw(); scrollTo(0, 0); main.focus({preventScroll: true}); };
const DO = {
  back, mode() { const r = document.documentElement, dark = (S.mode || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) === 'dark'; r.dataset.mode = S.mode = dark ? 'light' : 'dark'; save(); theme(); },
  on(p) { p.i++; p.shown = false; keepPlace(p); moved(); }, prev(p) { p.i--; keepPlace(p); moved(); },
  show(p) { p.shown = true; moved(); }, got(p) { answered(p, p.list[p.i], true); DO.on(p); }, miss(p) { answered(p, p.list[p.i], false); DO.on(p); },
  clock() { const {id, m} = $('#time').dataset, s = left(id, +m), on = S.timer?.id === id && S.timer.end; S.timer = !s ? null : on ? {id, left: s} : {id, end: Date.now() + s * 1e3}; save(); tick(); },
  mark(p) { S.timer = null; save(); open({is: 'mark', e: p.e, got: []}, true); },
  any3() { open({is: 'exam', e: examFor(pick(D.questions, 1)[0].id)}); },
  compare(p) { const id = 'short-' + p.k, t = (S.draft[id] || '').trim(); if (t) S.ex.push({id, name: (p.k === 'thesis' ? 'Thesis: ' : 'Topic sentence: ') + QS[p.q].q, t: Date.now(), text: t}); S.timer = null; save(); p.open = true; draw(); },
  again(p) { delete S.draft['short-' + p.k]; save(); p.open = false; p.q = shortQ(p.k); moved(); },
  all() { F.all = true; list(); }};
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset, p = stack.at(-1);
  if (d.tab) { tab = d.tab; draw(); scrollTo(0, 0); }
  else if (d.a) DO[d.a](p);
  else if (d.lesson) startLesson(d.lesson, d.replace);
  else if (d.video) open({is: 'video', id: d.video}, d.replace);
  else if (d.topic) open({is: 'topic', id: d.topic});
  else if (d.go) go(d.go);
  else if (d.opt) { const e = p.list[p.i]; if (e.a != null) return; const q = mc(e); e.a = +d.opt; answered(p, e, e.a === q.right); keepPlace(p); draw(); const w = $('.why'); w.scrollIntoView({block: 'nearest'}); $('[data-a=on]').focus({preventScroll: true}); }
  else if (d.exam) open({is: 'exam', e: examFor(d.exam)});
  else if (d.short) open({is: 'short', k: d.short, q: shortQ(d.short)});
  else if (d.got) { p.got.push(+d.got); if (p.got.length === p.e.points.length) p.is = 'result'; moved(); }
  else if (d.worked) open({is: 'workedlist', id: d.worked});
  else if (d.w) open({is: 'worked', id: d.w});
  else if (d.essay) open({is: 'essay', id: d.essay});
  else if (d.lens) open({is: 'lens', id: d.lens});
  else if (d.sec) { F.k = d.sec; F.all = false; list(); }
  else if ('x' in d) { F.x = d.x; list(); }
  else if (d.del) { if (!d.sure) { d.sure = 1; b.textContent = 'Tap again to delete'; } else { S.ex.splice(+d.del, 1); save(); draw(); } }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'find') { F.s = t.value; F.all = false; list(); }
  if (t.id === 'lens') { F.t = t.value; list(); }
  if (t.id === 'write') { S.draft[t.dataset.d] = t.value; save(); const w = $('#words'); if (w) w.textContent = pl(t.value.trim().split(/\s+/).filter(Boolean).length, 'word'); }
});
function theme() { document.querySelectorAll('meta[name=theme-color]').forEach((m, i) => m.content = S.mode ? (S.mode === 'dark' ? '#000000' : '#f2f2f7') : ['#f2f2f7', '#000000'][i]); }
if (S.mode) document.documentElement.dataset.mode = S.mode;
let day = today(); document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== day) { day = today(); if (!stack.length) draw(); } });
theme(); draw(); tick();
navigator.storage?.persist?.().catch(() => {});
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
