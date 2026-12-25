// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Class and status');
{ const c = stage(200); say('Class and status. | You will learn the difference between the two words, and how to compare Iago with Thornton.', stag(.3, c.box(110, 160, 150, 60, '', { c: 'h' }), c.box(250, 130, 150, 120, '', { c: 'f' }), c.box(390, 100, 150, 180, '', { c: 'v' }))); }

scene('Two words to separate');
{ const c = stage(250), a = c.box(125, 125, 232, 220, '', { c: 'b' }), b = c.box(375, 125, 232, 220, '', { c: 'k' });
  say('Status is a person’s position compared with others. | Class is a large social group, with similar wealth, work and habits.', [a, stag(.3, c.person(125, 60, '', { c: 'b', s: .6 }), c.person(125, 135, '', { c: 'b', s: .6 })), c.label(125, 205, 'status', { c: 'b' })], [b, stag(.12, ...[0, 1, 2].map(i => c.person(310 + i * 65, 60, '', { c: 'k', s: .55 })), ...[0, 1, 2].map(i => c.person(310 + i * 65, 145, '', { c: 'm', s: .55 }))), c.label(375, 205, 'class', { c: 'k' })]);
  say('Othello is about status inside an army. One man wants the position of another. | North and South is about classes in a town. Owners and workers depend on each other, but do not mix.', ls('Othello: **status** in an army'), ls('North and South: **classes** in a town')); }

scene('Iago and rank');
{ const p = passage(['{1:Preferment} goes by {2:letter and affection}.'], { src: 'Iago, 1.1', gap: 44, size: 29 });
  p.read(0, 1);
  say('Preferment is promotion. | Letter means a letter of recommendation. He means that Cassio was promoted by favour, and not by experience.', p.tag(1, 'promotion', 'f'), p.tag(2, 'favour', 'x'));
  const q = passage(['Now art thou {1:my lieutenant}.'], { src: 'Othello, 3.3', size: 29 });
  q.read(0, 1);
  say('Iago gets the rank that he wanted, but only by deceiving Othello.', q.mark(1, 'h')); }

scene('Thornton and the workers');
{ const c = stage(180), a = c.box(125, 90, 225, 140, '<b>‘despotism’</b><small>one person rules (Ch. 15)</small>', { c: 'x', fs: 25 }), b = c.box(375, 90, 225, 140, '<b>‘personal contact’</b><small>‘the very breath of life’ (Ch. 51)</small>', { c: 'h', fs: 23 });
  say('Thornton first says that workers need despotism. | Higgins answers that workers help to make the profits, and should share them. | Later, Thornton believes in actual personal contact.', a, ls('Higgins: workers ‘help to **make their profits**’ (Ch. 17)'), [b, c.link(a, b)]);
  say('Iago says I. Higgins says we. | One grievance is personal. The other is shared.', null, tx('Iago: “**I**”. Higgins: “**we**”.')); }

mistake('coins', 'The common mistake is to think that class only means money.', 'Thornton is upper class because he is rich.', 'Birth and education count too.', 'Thornton is rich, but the Hales’ Southern relatives respect birth and education more than new wealth.');

exam('PreBac 2026, Part 3 (a), adapted', 'To what extent must characters change their attitudes in order to belong?', 'Exam question. To what extent must characters change their attitudes in order to belong?');
model('Claim', 'People of different rank can belong together only if both sides change.', 'f');
model('North and South', 'Thornton moves from ‘despotism’ (Ch. 15) to ‘actual personal contact’ (Ch. 51). The adjective ‘personal’ rejects the idea that wages are the only link.', 'v');
scene('Model paragraph');
model('Othello', 'Iago never questions his own opinion of his worth: ‘I know my price; I am worth no worse a place’ (1.1). The noun ‘price’ shows that he measures people by rank and value.', 'b');
model('Judgement', 'Gaskell’s characters improve their relationships by changing their views, while Iago keeps his and destroys everyone around him.', 'f');

remember(['Remember: status is a position, and class is a group.', '**Status**: a position. **Class**: a group.'], ['Preferment means promotion.', '‘**Preferment**’ (1.1) = promotion.'], ['Thornton changes his view. Iago keeps his.', 'Thornton **changes** his view. Iago **keeps** his.']);
