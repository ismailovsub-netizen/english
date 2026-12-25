// accent #ffb27a
// use english/icons.js
// use english/english.js
title('North and South', 'Chapters 1 to 15: moving north');
{ const c = stage(200); say('Chapters one to fifteen: moving north. | You will learn what Margaret and Thornton value, and why each of them is partly wrong.', c.icon('train-front', 250, 100, 130, { c: 'f' })); }

scene('Two sets of values');
{ const c = stage(150), m = c.person(125, 75, 'Margaret', { c: 'b', hair: 1 }), t = c.person(375, 75, 'Thornton', { c: 'x', hat: 1 });
  const k = table([['[b:the South]', '[x:the North]'].map(col), ['old families, the Church', 'work and business'], ['countryside, good manners', 'change, independence'], ['looks down on trade', 'respects effort']], { size: 23, board: 1 });
  say('Margaret values old families, the Church, the countryside, and good manners. She looks down on trade. | Thornton values work, business, change and independence. He respects people who rise by effort.', [m, k.in, k.row(0)], [t, k.row(1), k.row(2), k.row(3)]);
  say('Each thinks that the other’s way of life is worse. | These chapters show why both are partly wrong.', null, null); }

scene('Helstone, and an ideal');
{ const p = passage(['Helstone is {1:like a village in a poem}—', 'in one of Tennyson’s poems.'], { src: 'Margaret, Ch. 1', gap: [44, 4], size: 29 });
  p.read(0, 2, '«»');
  say('She describes an ideal, and not a real village.', p.tag(1, 'an ideal, not a real place', 'h'));
  const q = passage(['I don’t like {1:shoppy} people.'], { src: 'Margaret, Ch. 2', gap: 44, size: 29 });
  q.read(0, 1, '«»');
  say('Shoppy means people in trade. | So she is prejudiced too.', q.tag(1, 'people in trade', 'x'), null); }

scene('Finding people');
{ const c = stage(150), m = c.person(100, 75, 'Margaret', { c: 'b', hair: 1 }), h = c.person(320, 75, 'Higgins', { c: 'h' }), b = c.person(425, 75, 'Bessy', { c: 'h', hair: 1 });
  say('The family moves, because her father can no longer accept the teaching of his Church. | Milton is dark, noisy and expensive. | Then Nicholas and Bessy Higgins speak to her in the street. | He calls her a foreigner, but they become friends.', null, m, [h, b], [c.link(m, h, '', { c: 'h', both: 1 }), ls('‘a **foreigner**’')]);
  const p = passage(['From that day Milton became a {1:brighter} place to her.'], { src: 'narrator, Ch. 8', wrap: 1, size: 28 });
  p.read(0, 1, '«»');
  say('The reason is that she has found a human interest there. | People change the town for her.', p.mark(1, 'f'), tx('**People** change the town for her.')); }

scene('Masters and men');
{ const p = passage(['I see two classes {1:dependent on each other} in every possible way'], { src: 'Margaret, Ch. 15', wrap: 1, size: 28 });
  say('Thornton believes that an owner may decide without explaining. | Margaret disagrees.', ls('Thornton: an owner need not explain.'), null);
  p.read(0, 1, '«»');
  say('Dependent on each other means that the owners need the workers, as much as the workers need the owners.', p.mark(1, 'f')); }

mistake('graduation-cap', 'The common mistake is to think that Margaret is always right.', 'Margaret teaches the rude Northerners how to behave.', 'She has prejudices too.', 'Margaret arrives with prejudices of her own, and the people of Milton show her that they are wrong.');

exam('PreBac Part 3 style', 'What does the handshake scene in chapter 10 show?', 'Exam question. What does the handshake scene in chapter ten show?');
{ const c = stage(170), m = c.person(110, 85, 'she bows', { c: 'b', hair: 1 }), t = c.person(390, 85, 'he offers his hand', { c: 'x', hat: 1 });
  say('Thornton offers Margaret his hand. | She is not used to this custom, and only bows. | He thinks that she is proud.', [t, c.icon('hand', 250, 75, 74, { c: 'x' })], m, tx('He thinks: she is **proud**.'));
  say('Each of them judges the other by their own rules.', tx('Each judges by their **own** rules.')); }
model('Answer', 'Gaskell uses a small gesture to show how a difference in custom can look like an insult.');

remember(['Remember: both Margaret and Thornton begin with prejudice.', '**Both** begin with prejudice.'], ['Helstone is an ideal: like a village in a poem.', 'Helstone is an ideal: ‘like a village in a poem’ (Ch. 1).'], ['Milton becomes brighter because of people.', 'Milton becomes ‘brighter’ because of **people** (Ch. 8).']);
