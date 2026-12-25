// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 1: poetry', 'Writing the comparison');
{ const c = stage(200); say('Writing the comparison. | You will learn the eight steps of a comparative paragraph, and see them in a full example.', stag(.15, ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => c.box(36 + i * 61, 170 - i * 20, 52, 52, String(i + 1), { c: i < 1 || i > 6 ? 'f' : i < 4 ? 'b' : i === 4 ? 'h' : 'v', solid: 1, fs: 24 })))); }

scene('The eight steps');
{ const c = stage(520), I = [['1  Shared idea and difference', 'f'], ['2  Point about poem A', 'b'], ['3  Quotation from A', 'b'], ['4  Analysis of A', 'b'], ['5  Link: whereas, by contrast', 'h'], ['6  Quotation from B', 'v'], ['7  Analysis of B', 'v'], ['8  What the contrast shows', 'f']].map(([s, k], i) => c.box(250, 34 + i * 64, 480, 56, s, { c: k, fs: 24 }));
  say('One: state the shared idea, and the difference. | Two: make a point about poem A. | Three: quote it. | Four: analyse a word, a sound or a line. | Five: link to poem B, with whereas, by contrast, or similarly. | Six: quote poem B. | Seven: analyse it. | Eight: state what the contrast shows.', ...I);
  say('Both poems should get about the same amount of analysis.', [I[3].pulse(), I[6].pulse(), tx('Steps 4 and 7: about the **same length**.')]); }

scene('The link is the centre');
{ const c = stage(200), a = c.box(110, 80, 200, 110, 'Hardy<small>analysis</small>', { c: 'b', fs: 26 }), b = c.box(390, 80, 200, 110, 'Dickinson<small>analysis</small>', { c: 'v', fs: 26 });
  say('Step five tells the reader how poem B answers poem A. | Does it agree? Disagree? Or go further?', [a, b], [c.link(a, b, '?', { c: 'h' })]);
  say('Similarly means that it agrees. | Whereas means that it differs. | Goes further means that it takes the same idea to a stronger point.', ls('**similarly**: it agrees'), ls('**whereas**: it differs'), ls('**goes further**: the same idea, stronger')); }

scene('The whole essay');
{ const c = stage(430), B = [[70, 'Introduction', 'both poets, both titles, thesis', 'f'], [86, 'Paragraph 1', 'one idea, both poems', 'b'], [86, 'Paragraph 2', 'one idea, both poems', 'b'], [86, 'Paragraph 3', 'one idea, both poems', 'b'], [60, 'Conclusion', '', 'v']]; let y = 3; const it = B.map(([h, a, b, k]) => { const z = c.box(250, y + h / 2, 470, h, '<b>' + a + '</b>' + (b ? '<small>' + b + '</small>' : ''), { c: k, fs: 24 }); y += h + 8; return z; });
  say('The introduction names both poets, both titles, the shared subject, and the thesis. | Then come three or four paragraphs, with one idea each, and both poems in each. | The conclusion says what the two poems show together.', it[0], stag(.4, it[1], it[2], it[3]), it[4]); }

mistake('link-2', 'The common mistake is to link with the word also.', 'Blake also uses imagery.', 'Also only adds. | Whereas tells the reader how the poems are related.', 'Wordsworth’s simile makes the city beautiful, whereas Blake’s metaphor makes it a prison.');

exam('Based on PreBac 2026, Part 1', 'Write one comparative paragraph on Hardy’s “The Darkling Thrush” and Dickinson’s “A bird came down the walk”.', 'Exam question. Write one comparative paragraph on Hardy’s Darkling Thrush, and Dickinson’s poem, A bird came down the walk.');
{ const p = passage(['… I {1:could think} there trembled through'], { src: 'Hardy, 29', gap: 40 }), q = passage(['I {1:offered} him a crumb'], { src: 'Dickinson, 14', gap: 40 });
  say('In both poems a speaker watches a small bird, and cannot fully understand it. | Hardy’s speaker says that he could think there was hope. | Could names a possibility, not a belief.', null, p.all(1), p.tag(1, 'possible, not certain', 'b'));
  say('Dickinson’s speaker acts. | I offered him a crumb. | The verb is simple, with no comment. But the bird leaves at once.', null, q.all(1), q.tag(1, 'a simple act', 'v')); }
scene('Model paragraph');
model('1  Idea', 'Both speakers watch a small bird, but neither can fully understand it.', 'f');
model('2–4  Hardy', 'Hardy’s speaker hears the thrush and says that he ‘could think’ (29) there was hope in its song. The modal verb ‘could’ names a possibility and not a belief.', 'b');
scene('Model paragraph');
model('5–7  Dickinson', 'Dickinson’s speaker goes further and acts: ‘I offered him a crumb’ (14). The simple past tense adds no comment, but the bird leaves at once, so the kind act ends the meeting.', 'v');
model('8  What it shows', 'In both poems nature has a life of its own that human beings can observe but not share.', 'f');

remember(['Remember: idea, poem A, link, poem B, and what the contrast shows.', '**Idea, A, link, B**, what the contrast shows.'], ['Give both poems the same amount of analysis.', '**Equal** analysis for both poems.'], ['The full answer to this pair is in the app, under Exam, Worked answers.', 'Full answer in the app: **Exam, Worked answers**.']);
