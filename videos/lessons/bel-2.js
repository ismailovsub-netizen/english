// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Place and home');
{ const c = stage(200); say('Place and home. | You will learn whether a place or its people make you belong, with evidence from both texts.', c.icon('house', 150, 100, 120, { c: 'h' }), c.icon('map-pin', 350, 100, 110, { c: 'f' })); }

scene('The same movement in both texts');
{ const c = stage(370), R = (y, n, k, o, i1, t1, i2, t2, r) => { const p = c.person(55, y, n, { c: k, s: .75, ...o }), a = c.icon(i1, 190, y - 12, 76, { c: 'h', label: t1 }), b = c.icon(i2, 360, y - 12, 76, { c: 'x', label: t2 }); return [p, a, [b, c.link(a, b)], c.label(275, y + 78, r, { c: k })]; };
  const o = R(80, 'Othello', 'b', {}, 'landmark', 'Venice', 'castle', 'Cyprus', 'he is isolated'), m = R(265, 'Margaret', 'v', { hair: 1 }, 'trees', 'Helstone', 'factory', 'Milton', 'she makes friends');
  say('Both texts begin in a place that seems secure, and then move the main character to a difficult one. | Othello goes from Venice to Cyprus. There he is isolated. | Margaret goes from Helstone to Milton. There she makes friends.', null, [o[0], o[1], after(.8, o[2]), after(1.6, o[3])], [m[0], m[1], after(.8, m[2]), after(1.6, m[3])]); }

scene('Othello: no home to return to');
{ const p = passage(['… an {1:extravagant} and wheeling stranger', 'Of {2:here and everywhere}.'], { src: 'Roderigo, 1.1', gap: [44, 6] });
  p.read(0, 2);
  say('Extravagant here means wandering outside the proper limits. | Here and everywhere accuses him of belonging nowhere.', p.tag(1, 'outside the proper limits', 'x'), p.mark(2, 'x'));
  const q = passage(['The tyrant custom … hath made the flinty and steel couch of war my {1:thrice-driven bed of down}.'], { src: 'Othello, 1.3', wrap: 1, size: 26 });
  q.read(0, 1);
  say('A bed of down is a soft bed. He says that he is most at home at war. | So his home is his profession, and later his wife.', q.mark(1, 'h'), tx('Home = his **profession**, then his **wife**.')); }

scene('Margaret: home changes');
{ const p = passage(['I have been very {1:happy} here'], { src: 'Margaret, leaving Milton, Ch. 43', size: 29 }), q = passage(['what they {1:persisted in} calling her home'], { src: 'narrator, in London, Ch. 44', size: 29 });
  say('At first, she hates Milton. | When she leaves it, she has changed.', null, null);
  p.read(0, 1, '«»'); say('Then she lives in London.', p.mark(1, 'h'));
  q.read(0, 1, '«»');
  say('They persisted. Other people use the word home. Margaret does not.', [q.mark(1, 'x'), tx('**Others** call it home. She does not.')]); }

mistake('map', 'The common mistake is to describe the setting only.', 'Cyprus is an island and Milton is a city.', 'Say what the place does to the character.', 'Cyprus separates Othello from everyone who could correct Iago, while Milton brings Margaret into contact with people who correct her.');

exam('PreBac 2025, Part 3 (b), adapted', 'How is belonging shown through different characters and settings?', 'Exam question. How is belonging shown through different characters and settings?');
model('Claim', 'In both texts a new setting tests belonging, but what matters is who the character meets there.', 'f');
model('Othello', 'After the murder Othello asks, ‘Where should Othello go?’ (5.2). The question has no answer, because he has lost the one person who was his home.', 'b');
scene('Model paragraph');
model('North and South', 'Milton, by contrast, becomes ‘a brighter place’ (Ch. 8) for Margaret as soon as she has friends there.', 'v');
model('Judgement', 'The settings are both hostile at first; the difference is that Margaret finds people she can trust.', 'f');

remember(['Remember: home depends on people more than on places.', 'Home depends on **people** more than on **places**.'], ['Othello’s home is a person, and he loses her.', 'Othello’s home is **one person**. He loses her.'], ['Margaret’s home is a group of people, and she gains them.', 'Margaret’s home is **a group of people**. She gains them.']);
