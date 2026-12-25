// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Work and community');
{ const c = stage(200); say('Work and community. | You will learn what a community gives, what it asks, and how to compare Othello’s army with Thornton’s mill.', c.icon('shield', 150, 100, 115, { c: 'b' }), c.icon('factory', 350, 100, 115, { c: 'k' })); }

scene('What it gives and what it asks');
{ const c = stage(270), m = c.person(250, 140, 'member', { c: 'k' }), a = c.box(80, 130, 150, 190, '<b>gives</b><small>a role<br>respect<br>safety<br>help</small>', { c: 'h', fs: 27 }), b = c.box(420, 130, 150, 190, '<b>asks</b><small>obedience<br>service<br>loyalty</small>', { c: 'x', fs: 27 });
  say('A community is a group of people with shared work, interests or beliefs. | It gives its members a role, respect, safety and help. | In return, it asks for obedience, service and loyalty.', m, [a, c.link(a, m, '', { c: 'h' })], [b, c.link(m, b, '', { c: 'x' })]);
  say('In an essay, show both sides.', tx('In an essay, show **both** sides.')); }

scene('Othello: the army');
{ const p = passage(['{1:Farewell} the plumèd troops and the big wars'], { src: 'Othello, 3.3', gap: 6 });
  say('Othello’s community is the army. | When he believes that his marriage has failed, he says goodbye to the soldiers.', null, null);
  p.read(0, 1);
  say('In the last scene, Venice removes his command in one sentence.', p.mark(1, 'b'));
  const q = passage(['Your power and your command is {1:taken off},', 'And Cassio rules in Cyprus.'], { src: 'Lodovico, 5.2', gap: 6 });
  q.read(0, 2, '«»');
  say('His belonging disappears with the job.', [q.mark(1, 'x'), tx('His belonging disappears **with the job**.')]); }

scene('North and South: the Union and the mill');
{ const c = stage(160), h = c.icon('megaphone', 125, 65, 88, { c: 'h', label: 'the Union' }), t = c.icon('factory', 375, 65, 88, { c: 'x', label: 'the mill' });
  say('Higgins says of the Union: it’s our only power. | It protects workers. But it also forced Boucher to join.', [h, ls('‘it’s our **only power**’ (Ch. 36)')], ls('but it forced **Boucher** to join'));
  say('When Thornton has lost his business, his men write that they would like to work for him again. | He can offer them nothing at that moment. So this is loyalty, and not self-interest.', [t, ls('Thornton’s men **choose** him (Ch. 51)')], ls('no money to offer: **loyalty**')); }

mistake('users', 'The common mistake is to say that groups are good.', 'Being part of a group makes you belong.', 'Say what the group gives, and what it demands.', 'Both texts show groups that protect their members and also demand something from them.');

exam('PreBac 2024, Part 3 (a), adapted', 'To what extent is the desire to belong a weakness or a strength?', 'Exam question. To what extent is the desire to belong a weakness, or a strength?');
model('Claim', 'The desire to belong is a strength when a group is loyal in return.', 'f');
model('Othello', 'Othello serves Venice faithfully, but his command is ‘taken off’ (5.2). The passive verb does not even name who removes him.', 'b');
scene('Model paragraph');
model('North and South', 'Thornton’s workers choose to support him after he has lost his mill.', 'v');
model('Judgement', 'Othello gives loyalty to a state that values only his use, while Thornton has built a relationship that continues without money.', 'f');

remember(['Remember: a community gives, and a community asks.', 'A community **gives** and **asks**.'], ['Othello’s place ends with his command.', 'Othello’s place ends with his **command** (5.2).'], ['Thornton’s men choose him when he has nothing to offer.', 'Thornton’s men **choose** him (Ch. 51).']);
