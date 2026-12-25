// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Love');
{ const c = stage(200); say('Love. | You will learn what each love is based on, and why only one of them survives doubt.', c.icon('heart-crack', 150, 100, 115, { c: 'x' }), c.icon('heart', 350, 100, 115, { c: 'h' })); }

scene('Two questions');
{ const c = stage(140); const a = c.person(180, 70, '', { c: 'b' }), b = c.person(320, 70, '', { c: 'h', hair: 1 });
  say('Two people who love each other create a small group of their own. | For an essay, ask two questions. | What is the love based on? | Can it survive doubt?', [a, b, c.link(a, b, '', { c: 'f', both: 1 })], null, tx('What is it **based on**?'), tx('Can it **survive doubt**?')); }

scene('Compare the two couples');
{ const t = table([['', '[x:Othello, Desdemona]', '[h:Margaret, Thornton]'].map(col), ['speed', 'very fast', 'almost the whole novel'], ['based on', 'his stories, her sympathy', 'arguments, mistakes, knowledge'], ['doubt', 'he believes another man', 'he protects her anyway'], ['result', 'death', 'marriage']], { size: 22, board: 1 });
  say('Othello and Desdemona marry very fast. Margaret and Thornton need almost the whole novel. | The first love is based on his stories and her sympathy. The second is based on arguments, mistakes and knowledge. | When doubt comes, Othello believes another man. Thornton protects Margaret, even while he doubts. | The results are death, and marriage.', [t.in, t.row(0), after(.8, t.row(1))], t.row(2), t.row(3), t.row(4)); }

scene('Othello and Desdemona');
{ const p = passage(['She loved me for {1:the dangers I had passed},', 'And I loved her that she did {2:pity} them.'], { src: 'Othello, 1.3', gap: 6 });
  p.read(0, 2);
  say('Each loves a quality in the other: his courage, and her sympathy. | But they have had little time to know each other in daily life.', [p.mark(1, 'b'), p.mark(2, 'h')], null);
  const q = passage(['And when I love thee not,', '{1:Chaos} is come again.'], { src: 'Othello, 3.3', gap: [4, 44], size: 30 });
  q.read(0, 2);
  say('Chaos is complete disorder. | He says that his whole world depends on this love.', q.tag(1, 'complete disorder', 'x'), null); }

scene('Margaret and Thornton');
{ const p = passage(['A more {1:proud, disagreeable} girl I never saw.'], { src: 'Thornton, Ch. 10', wrap: 1, size: 29 });
  p.read(0, 1);
  say('Their first impressions are bad. | They see each other’s faults before they agree to marry. | So their trust is based on knowledge.', p.mark(1, 'x'), tx('They know each other’s **faults** first.'), tx('So their trust is based on **knowledge**.')); }

mistake('heart-crack', 'The common mistake is to say that it was never real love.', 'Othello never really loved Desdemona.', 'Say what is missing in the love.', 'Othello’s love is real, but it has not been tested, and he has nobody honest to ask when doubt arrives.');

exam('PreBac 2025, Part 3 (a), adapted', '“Belonging always comes at a cost.” To what extent do you agree?', 'Exam question. Belonging always comes at a cost. To what extent do you agree?');
model('Claim', 'Love gives belonging in both texts, but the cost is different.', 'f');
model('Othello', 'Othello has given up his freedom for marriage, and he stores his whole life in one person: ‘there where I have garnered up my heart’ (4.2). When he doubts her, he has nothing left.', 'b');
scene('Model paragraph');
model('North and South', 'Thornton and Margaret give up pride. ‘I am not good enough!’ she says (Ch. 52), and he feels the same.', 'v');
model('Judgement', 'The cost is always real, but losing pride improves Gaskell’s couple, while losing trust kills Shakespeare’s.', 'f');

remember(['Remember: based on what? And can it survive doubt?', 'Based on **what**? Can it survive **doubt**?'], ['Othello and Desdemona: stories and sympathy.', 'Othello, Desdemona: **stories and sympathy**.'], ['Margaret and Thornton: knowledge.', 'Margaret, Thornton: **knowledge**.']);
