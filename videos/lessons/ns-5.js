// accent #ffb27a
// use english/icons.js
// use english/english.js
title('North and South', 'Margaret and Thornton');
{ const c = stage(200); say('Margaret and Thornton. | You will learn how each of them changes, what causes the change, and what stays the same.', c.person(150, 110, '', { c: 'b', s: 1.5, hair: 1 }), c.person(350, 110, '', { c: 'x', s: 1.5, hat: 1 })); }

scene('A novel about growing up');
{ const c = stage(200); say('A Bildungsroman is a novel about a young person who grows up through experience. | Margaret changes in this way. | And Thornton changes too.', tx('**Bildungsroman**: a novel about growing up through experience.'), stag(.5, c.person(90, 130, '', { c: 'b', s: .7, hair: 1 }), c.person(250, 115, '', { c: 'b', s: .95, hair: 1 }), c.person(410, 100, '', { c: 'b', s: 1.2, hair: 1 })), null); }

scene('Margaret: at first and later');
{ const p = passage(['‘{1:shoppy people}’'], { src: 'at first, Ch. 2', size: 29 }), q = passage(['I must speak {1:factory language}'], { src: 'later, Ch. 29', size: 29 });
  say('At first, she looks down on people in trade. | Later, she uses the words of the town.', [p.all(), p.mark(1, 'x')], [q.all(), q.mark(1, 'h')]);
  say('Language is a sign of belonging, and she defends using it. | At first, others decide for her. | Later, she knows that she must one day answer for her own life.', null, ls('at first: others decide for her'), ls('later: she ‘must one day **answer for her own life**’ (Ch. 49)')); }

scene('Thornton: at first and later');
{ const c = stage(180), a = c.box(125, 90, 225, 140, '<b>Despotism</b><small>rule by one person with complete power (Ch. 15)</small>', { c: 'x', fs: 25 }), b = c.box(375, 90, 225, 140, '<b>Contact</b><small>beyond the ‘cash nexus’ (Ch. 51)</small>', { c: 'h', fs: 25 });
  say('At first, Thornton says that despotism is the best rule for his workers. | Despotism is rule by one person, with complete power.', a, null);
  say('Later, he wants contact with them, beyond the cash nexus. | The cash nexus is a relationship based only on money.', [b, c.link(a, b)], tx('**Cash nexus**: a relationship based only on money.')); }

scene('Why they change');
{ const c = stage(300), m = c.person(100, 80, 'Margaret', { c: 'b', hair: 1 }), t = c.person(400, 80, 'Thornton', { c: 'x', hat: 1 }), h = c.person(250, 230, 'Higgins', { c: 'h' });
  say('They change, because other people answer them. | Higgins corrects Margaret about the Union. | Margaret makes Thornton explain himself. | And Thornton learns from Higgins that a worker can be a friend.', [m, t, h], c.link(h, m, '', { c: 'h' }), c.link(m, t, '', { c: 'b' }), c.link(h, t, '', { c: 'h' }));
  say('One thing stays the same. When his business fails, he refuses to risk other people’s money. | He loses his mill, but keeps his honesty.', tx('‘Be always the **same** John Thornton’ (Ch. 50)'), null); }

mistake('trending-up', 'The common mistake is a change without a cause.', 'Margaret changes a lot in the novel.', 'Name the people who cause the change.', 'Margaret changes because Higgins, Bessy and Thornton each challenge an opinion that she had never questioned.');

exam('PreBac Part 3 style', 'Compare how the two writers use dramatic irony.', 'Exam question. Compare how the two writers use dramatic irony.');
{ const c = stage(200), a = c.box(125, 95, 230, 160, '<b>North and South</b><small>We know that Thornton still loves her. She does not.</small>', { c: 'h', fs: 23 }), b = c.box(375, 95, 230, 160, '<b>Othello</b><small>We know that Iago lies. Othello does not.</small>', { c: 'x', fs: 23 });
  say('In the novel, we know that Thornton still loves Margaret, while she believes that he despises her. We hope that they will discover the truth. | In Othello, we also know more than the character. But we fear the result.', [a, ls('[h:hope]')], [b, ls('[x:fear]')]); }
scene('Model answer');
model('Answer', 'Both writers give the audience more knowledge than the characters have, but Gaskell uses it to create hope and Shakespeare uses it to create fear.');

remember(['Remember: Margaret moves from shoppy people to factory language.', 'Margaret: from ‘**shoppy**’ to ‘**factory language**’.'], ['Thornton moves from despotism to contact.', 'Thornton: from **despotism** to **contact**.'], ['Always name the person who causes the change.', 'Name the **person** who causes the change.']);
