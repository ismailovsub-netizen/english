// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 3: the essay', 'Thesis and plan for two texts');
{ const c = stage(200); say('Thesis and plan for two texts. | You will learn a sentence pattern for the thesis, and how to put three claims in a logical order.', c.icon('book-open', 130, 100, 105, { c: 'b' }), c.icon('list-checks', 370, 100, 110, { c: 'f' })); }

scene('A thesis for both texts');
{ const c = stage(400), B = flow(c, ['<b>Both writers show …</b><small>what the texts share</small>', '<b>but Shakespeare …</b><small>Othello</small>', '<b>whereas Gaskell …</b><small>North and South</small>', '<b>which suggests …</b><small>your main idea</small>'], { h: 78, gap: 27, cs: 'kbvf', fs: 25 });
  say('The thesis must cover both texts, and state how they are related. | Both writers show: what the texts share. | But Shakespeare. | Whereas Gaskell. | Which suggests: your main idea.', null, ...B); }

scene('Three claims in order');
{ const c = stage(300), S = [['1', 'what seems true at first', 'b'], ['2', 'what makes it more complicated', 'x'], ['3', 'what you finally believe', 'h']].map(([n, t, k], i) => c.box(180 + i * 70, 245 - i * 92, 340, 80, '<b>Claim ' + n + '</b><small>' + t + '</small>', { c: k, fs: 25 }));
  say('Claim one: what seems true at first. | Claim two: what makes it more complicated. | Claim three: what you finally believe.', ...S);
  say('Under each claim, write one moment from each text. | If you can change the order of your claims, they do not form an argument yet.', tx('One moment from **each text** under each claim.'), tx('If the order can change, it is **not an argument yet**.')); }

mistake('list-checks', 'The common mistake is three separate topics.', '1. Place. 2. Race. 3. Love.', 'Each claim must develop the one before.', '1. What seems true. 2. What complicates it. 3. What I conclude.');

exam('PreBac 2026, Part 3 (a), adapted', 'Write a thesis and a plan: to what extent must characters change their attitudes in order to belong?', 'Exam task. Write a thesis and a plan. To what extent must characters change their attitudes, in order to belong?');
model('Thesis', 'Change of attitude is necessary for belonging, but it is not enough when only the outsider changes: in Milton both sides correct their opinions, whereas in Venice only Othello changes, and he changes his opinion of himself.', 'f');
scene('The plan');
{ const t = table([['', '[b:Othello]', '[v:North and South]'].map(col), ['**1** fixed attitudes', '‘My parts, my title’ (1.2)', '‘shoppy people’ (Ch. 2)'], ['**2** direction of change', '‘Haply, for I am black’ (3.3)', '‘a human interest’ (Ch. 8)'], ['**3** insiders too', '‘far more fair than black’ (1.3)', '‘actual personal contact’ (Ch. 51)']].map((r, i) => i ? r.map(rich) : r), { size: 22, board: 1 });
  say('Claim one: both begin with fixed attitudes. | Claim two: the direction of change matters. Othello changes his view of himself. Margaret changes her view of others. | Claim three: insiders must change too.', [t.in, t.row(0), t.row(1)], t.row(2), t.row(3));
  say('Each claim has one quotation from each text. | And each claim takes the argument a step further.', tx('One quotation from **each** text per claim.'), null); }

remember(['Remember: both, but, whereas, which suggests.', '**Both … but … whereas … which suggests …**'], ['Three claims in an order that cannot change.', 'Three claims in an order that **cannot change**.'], ['Under each claim, one moment from each text.', 'Under each claim: **one moment from each text**.']);
