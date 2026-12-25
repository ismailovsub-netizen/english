// accent #ffb27a
// use english/icons.js
// use english/english.js
title('North and South', 'Symbols and narrative method');
{ const c = stage(200); say('Symbols and narrative method. | You will learn four objects that carry ideas, and five ways in which Gaskell tells the story.', stag(.3, c.icon('rose', 70, 100, 92, { c: 'x' }), c.icon('factory', 190, 100, 92, { c: 'm' }), c.icon('hand', 310, 100, 92, { c: 'f' }), c.icon('users', 430, 100, 92, { c: 'h' }))); }

scene('Objects that carry ideas');
{ const c = stage(440), B = [['rose', '<b>Roses</b><small>home, the past, and finally the couple</small>', 'x'], ['factory', '<b>Smoke and fluff</b><small>what industry does to people</small>', 'k'], ['hand', '<b>Hands</b><small>workers seen only as labour; also contact</small>', 'f'], ['users', '<b>Meals</b><small>who is included, and who is not</small>', 'h']].map(([n, t, k], i) => [c.icon(n, 56, 56 + i * 108, 70, { c: k }), c.box(300, 56 + i * 108, 385, 92, t, { c: k, fs: 25 })]);
  say('Roses are the flowers of Helstone. They mean home, the past, and finally the couple. | Smoke and cotton fluff show what industry does to people. | Hands show workers who are seen only as labour. But a handshake is also contact between people. | Meals show who is included, and who is not.', ...B); }

scene('How the story is told');
{ const c = stage(450), B = col3(c, ['<b>Omniscient narrator</b><small>knows what every character thinks</small>', '<b>Free indirect style</b><small>a character’s thoughts, without “she thought”</small>', '<b>Dialect</b><small>regional speech in writing</small>', '<b>Debate</b><small>long conversations: both sides argue</small>', '<b>Return to earlier places</b><small>shows how Margaret has changed</small>'], { h: 78, gap: 11, fs: 24 });
  say('An omniscient narrator knows what every character thinks, so the reader sees both sides of an argument. | In free indirect style, the narration uses a character’s thoughts and words, without she thought. | Dialect is regional speech in writing. | In a debate, long conversations let both sides argue. | And Margaret returns to earlier places, so the reader can see how she has changed.', ...B); }

scene('An example of dialect');
{ const p = passage(['North {1:an’} South has each {1:getten} their own troubles'], { src: 'Higgins, Ch. 37', wrap: 1, size: 29 });
  p.read(0, 1);
  say('An apostrophe, and getten in place of got, show his accent. | The dialect gives him a voice of his own. | He often wins arguments in that voice.', p.mark(1, 'h'), tx('A **voice of his own**, with dignity.'), null); }

mistake('factory', 'The common mistake is to treat description as fact only.', 'Gaskell writes about smoke because Manchester was smoky.', 'Say what the description does to the reader.', 'Gaskell describes the smoke before she introduces the people, so Margaret and the reader judge the town by its dirt first.');

exam('PreBac Part 3 style', 'Owners call their workers “hands”. What is the effect of this word?', 'Exam question. Owners call their workers hands. What is the effect of this word?');
{ const c = stage(180), p = c.person(125, 90, 'the whole person', { c: 'm', s: 1.1 }), h = c.icon('hand', 375, 80, 100, { c: 'f', label: '“hands”' });
  say('Technique: synecdoche. | A part, the hand, names the whole, the person. | Effect: the word includes only the part that works. Thoughts and feelings are left out.', [h, ls('**Synecdoche**: a part names the whole')], [p, c.link(p, h)], ls('Effect: **thoughts and feelings** are left out')); }
scene('Model answer');
model('Answer', 'By making Thornton meet Higgins in his home, Gaskell corrects the word: the reader sees a father and a thinker, and not a pair of ‘hands’.');

remember(['Remember the four objects: roses, smoke, hands, meals.', '**Roses, smoke, hands, meals.**'], ['Synecdoche is a part that names the whole.', '**Synecdoche**: a part names the whole.'], ['The omniscient narrator shows both sides.', 'The **omniscient narrator** shows both sides.']);
