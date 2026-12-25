// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Family and duty');
{ const c = stage(200); say('Family and duty. | You will learn two kinds of family, and what happens to each kind in the two texts.', c.icon('baby', 150, 100, 115, { c: 'b' }), c.icon('hand-heart', 350, 100, 115, { c: 'h' })); }

scene('Two kinds of family');
{ const c = stage(190), a = c.box(125, 95, 232, 170, '<b>By birth</b><small>parents, brothers, daughters: it gives a first place, and expects obedience</small>', { c: 'b', fs: 25 }), b = c.box(375, 95, 232, 170, '<b>By choice</b><small>people who take responsibility for each other</small>', { c: 'h', fs: 25 });
  say('A family by birth gives you a first place. And it expects obedience. | A family by choice is a group of people who take responsibility for each other.', a, b);
  say('Both texts show a family by birth breaking. | Only North and South shows new families taking its place.', tx('**Both** texts: a family by birth breaks.'), tx('**Only North and South**: new families form.')); }

scene('Othello: a father rejects his daughter');
{ const p = passage(['I had rather to {1:adopt} a child than {2:get} it.'], { src: 'Brabantio, 1.3', gap: 44 });
  p.read(0, 1);
  say('Get means to be the natural father of. | He withdraws her place, because she disobeyed. | Later we hear that he died of grief.', p.tag(2, 'be the father by birth', 'x'), tx('She disobeys, so he **withdraws** her place.'), null);
  const q = passage(['{1:My life upon her faith}!—{2:Honest Iago} …'], { src: 'Othello, 1.3', gap: 44 });
  q.read(0, 1);
  say('He is right about her. | He is wrong about Iago.', q.tag(1, 'right', 'h'), q.tag(2, 'wrong', 'x')); }

scene('North and South: new bonds');
{ const c = stage(170), a = c.person(90, 85, 'Higgins', { c: 'h' }), k = [150, 185, 220].map(x => c.person(x - 10, 100, '', { c: 'v', s: .5 })), m = c.person(300, 85, 'Mrs Thornton', { c: 'x', hair: 1 }), g = c.person(445, 85, 'Margaret', { c: 'b', hair: 1 });
  say('The Hales lose their home, because of Mr Hale’s conscience. And Frederick lives abroad. | Then new bonds form. | Higgins cares for Boucher’s children. | Mrs Thornton keeps her promise to Mrs Hale.', null, null, [a, stag(.2, ...k), ls('Higgins cares for **Boucher’s children**')], [m, g, ls('Mrs Thornton **keeps her promise**')]); }

mistake('house', 'The common mistake is to say that family is always good.', 'Family helps characters to belong.', 'Show what it gives, and what it demands.', 'Family gives characters their first place, but it also demands obedience and can withdraw that place.');

exam('PreBac 2019, Part 3 (a), adapted', 'To what extent do characters suffer for the actions of others when they try to belong?', 'Exam question. To what extent do characters suffer for the actions of others, when they try to belong?');
model('Claim', 'In both texts a daughter suffers for a decision made by her father.', 'f');
model('North and South', 'Mr Hale leaves the Church, and Margaret loses Helstone although she did not choose the move.', 'v');
scene('Model paragraph');
model('Othello', 'Brabantio warns that Desdemona ‘has deceived her father, and may thee’ (1.3). Iago repeats the idea in 3.3, so a father’s anger becomes evidence against her.', 'b');
model('Judgement', 'Margaret can recover from her father’s choice, but Desdemona dies partly because her father’s words are believed.', 'f');

remember(['Remember: family by birth, and family by choice.', 'Family **by birth** and family **by choice**.'], ['Birth can be withdrawn. Brabantio shows it.', 'Brabantio: a place by birth can be **withdrawn**.'], ['Higgins makes a new family.', 'Higgins **makes** a new family.']);
