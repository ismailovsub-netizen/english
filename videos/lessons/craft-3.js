// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Reading and writing', 'The thesis');
{ const c = stage(210); say('The thesis. | You will learn what a thesis is, how to test it, and how to improve a first try into a strong one.', [c.icon('target', 250, 105, 170, { c: 'f' })]); }

scene('What a thesis is');
{ const c = stage(390), P = c.box(150, 190, 260, 370, '', { c: 'm', op: .08 }), I = c.lines(40, 24, 220, 4, { gap: 14 }), T = c.box(150, 96, 226, 34, 'thesis', { c: 'f', solid: 1, fs: 20 }), B = [0, 1, 2].map(i => c.lines(40, 136 + i * 74, 220, 4, { gap: 14 })), pr = [0, 1, 2].map(i => c.box(400, 164 + i * 74, 150, 52, 'reason ' + (i + 1), { c: 'bhv'[i], fs: 21 }));
  say('A thesis is your answer to the question. | It is a claim that a reasonable person could disagree with.', tx('**Thesis**: your answer, as a claim that someone could **disagree** with.'), null);
  say('It is the last sentence of the introduction.', [P, I, after(.8, T)]);
  say('Every paragraph after it gives a reason to believe it.', stag(.5, ...B.map((b, i) => [b, after(.3, pr[i]), after(.5, c.link(pr[i], { x: 150, y: 96, w: 226, h: 34 }, '', { c: 'bhv'[i], w: 2.6 }))]))); }

scene('Thesis or not?'); art('circle-question-mark:f');
say('This is a fact. Nobody can disagree. | So it is not a thesis.', bad('*Othello* is a tragedy written in about 1603.'.replace(/\*/g, '')), null);
say('This is an announcement. | It tells the reader what you will do, but not what you think.', bad('This essay will discuss love in both texts.'), null);
say('This is a claim about an idea. | Someone could answer that Othello’s love also survives. So it needs proof, and it gives the essay something to do.', good('Both writers present love as a source of belonging, but only Gaskell shows it surviving doubt.'), null);

scene('Three tests');
{ const c = stage(330), f = flow(c, ['Does it answer the <b>exact</b> question?', 'Is it about an <b>idea</b>, not only techniques?', 'Could someone <b>disagree</b>?'], { h: 84, gap: 34, cs: 'bhv', box: { fs: 25 } });
  say('Test your thesis with three questions. | Does it answer the exact question? | Is it about an idea, and not only about techniques? | Could someone disagree?', null, ...f);
  say('If one answer is no, change the thesis before you write anything else.', tx('One “no”? **Change the thesis first.**')); }

scene('Sentence patterns'); art('puzzle:f');
say('These patterns help you to start. | For one text: although one thing seems true, the writer suggests a deeper idea, because of a reason.', null, write('One text', '[f:Although] …, Shakespeare suggests that …, [f:because] …', 'b', 5));
say('For two texts: both writers present a shared idea, but while one shows this, the other shows that.', write('Two texts', '[f:Both] writers present …, [f:but while] Shakespeare shows …, Gaskell shows …', 'h', 5));
say('For to what extent: the claim is largely true, because of a reason, but it fails when there is an exception.', write('“To what extent”', 'The claim is [f:largely] true, because …, [f:but] it fails when …', 'v', 5));

mistake('list-checks', 'The common mistake is a list of devices.', 'The poet uses similes, enjambment and personification to describe winter.', 'That sentence could describe thousands of poems. | Name the idea that the devices express.', 'The poet presents winter as a death, so the speaker’s sadness seems to belong to the whole world.');

exam('Based on PreBac 2025 (b), adapted to belonging', 'How is belonging shown through different characters and settings?', 'Exam question. How is belonging shown through different characters and settings?');
say('First try: settings are important in both texts. | Test two and three fail. It is general, and nobody disagrees.', write('First try', 'Settings are important in both texts.', 'x', 2), tx('[x:Too general.] Nobody disagrees.'));
say('Better: settings matter in both texts, but people matter more. | Now it is a claim. But it says the same thing about both texts.', write('Better', 'Settings matter in both texts, but people matter more.', 'f', 3), tx('[f:A claim], but it does not separate the texts.'));
say('To separate them, ask what the new place does to each character.', null);
scene('Model answer');
{ const c = stage(200), o = c.person(70, 70, 'Othello', { c: 'b', s: .85 }), cy = c.box(180, 62, 110, 60, 'Cyprus', { c: 'b', fs: 22 }), m = c.person(320, 70, 'Margaret', { c: 'h', s: .85, hair: 1 }), mi = c.box(435, 62, 110, 60, 'Milton', { c: 'h', fs: 22 });
  say('Cyprus isolates Othello. | Milton brings Margaret into contact with new people.', [o, cy, c.label(120, 160, 'alone with Iago', { c: 'x' })], [m, mi, c.label(380, 160, 'people change her mind', { c: 'h' })]);
  model('Thesis', 'Both writers use a move to a new place to test belonging, but Cyprus isolates Othello from anyone who could correct Iago’s lies, whereas Milton brings Margaret into contact with people who change her mind.');
  say('It answers the question, it is about an idea, and someone could disagree.', null); }

remember(['Remember: a thesis is your answer, as a claim that needs proof.', 'A thesis is your **answer**, as a claim that needs proof.'], ['It is the last sentence of the introduction.', 'Place: the **last sentence** of the introduction.'], ['For two texts, say what they share, and how they differ.', 'Two texts: what they **share**, and how they **differ**.']);
