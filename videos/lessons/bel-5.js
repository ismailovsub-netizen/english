// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Women and gender');
{ const c = stage(200); say('Women and gender. | You will learn the rule in both societies, what happens when a woman acts in public, and how to compare Desdemona with Margaret.', c.person(160, 110, 'Desdemona', { c: 'h', s: 1.2, hair: 1 }), c.person(340, 110, 'Margaret', { c: 'b', s: 1.2, hair: 1 })); }

scene('The rule in both societies');
{ const c = stage(400), B = flow(c, ['<b>The rule</b><small>a woman belongs at home, under a man’s authority</small>', '<b>She acts or speaks in public</b>', '<b>Others call it a sexual or romantic act</b>', '<b>Her reputation suffers</b>'], { h: 76, gap: 28, cs: 'khfx', fs: 24 });
  say('A patriarchy is a society in which men hold most of the power.', null);
  say('The rule is that a woman belongs at home, under the authority of a man. | She acts or speaks in public. | Others explain it as a sexual or romantic act. | And her reputation suffers.', ...B); }

scene('Othello');
{ const c = stage(150); say('Desdemona chooses her husband without her father’s permission. | Later, her courage is used as proof that she can deceive.', [c.person(130, 75, 'Desdemona', { c: 'h', hair: 1 }), c.icon('gem', 250, 65, 64, { c: 'f' })], ls('Her courage becomes “**proof**” that she can deceive.'));
  const p = passage(['They are all but {1:stomachs}, and we all but {2:food}'], { src: 'Emilia, 3.4', gap: 44 });
  p.read(0, 1, '«»');
  say('They means men. | Emilia says that men use women while they want them, and then reject them.', p.tag(1, 'men', 'x'), p.tag(2, 'women', 'h')); }

scene('North and South');
{ const c = stage(180), a = c.box(125, 90, 232, 150, '<b>Chapter 1</b><small>she stands still while shawls are placed on her</small>', { c: 'm', fs: 25 }), b = c.box(375, 90, 232, 150, '<b>Chapter 49</b><small>part of her life is ‘set apart for freedom in working’</small>', { c: 'h', fs: 25 });
  say('In chapter one, Margaret stands still while shawls are placed on her, like an object on display. | By chapter forty-nine, she decides how to use her own time and money.', a, [b, c.link(a, b)]);
  say('She takes control of her own life.', tx('From **object** to **decision**.')); }

mistake('user', 'The common mistake is weak then, strong now.', 'In the past women were weak.', 'Show how society answers their courage.', 'In both texts women act with courage, and the story shows how society punishes or limits them.');

exam('PreBac 2026, Part 3 (b), adapted', 'How is belonging both a personal choice and something that society controls?', 'Exam question. How is belonging both a personal choice, and something that society controls?');
model('Claim', 'Both heroines make a brave public choice, and society gives it a different meaning.', 'f');
model('Othello', 'Desdemona tells the Senate that she loves Othello and wants ‘to live with him’ (1.3). Her father has already said that she must be bewitched.', 'b');
scene('Model paragraph');
model('North and South', 'Margaret protects Thornton at the riot, and people say that she loves him. She answers, ‘I would do it again’ (Ch. 24), and the word ‘again’ refuses the shame.', 'v');
model('Judgement', 'Both women choose, but only Margaret lives long enough to make society accept her choices.', 'f');

remember(['Remember: a public act is given a false meaning.', 'A **public act** is given a false meaning.'], ['Emilia explains the rule: stomachs and food.', 'Emilia: ‘**stomachs**’ and ‘**food**’ (3.4).'], ['Margaret moves from an object to her own decisions.', 'Margaret: from **object** to **her own decisions**.']);
