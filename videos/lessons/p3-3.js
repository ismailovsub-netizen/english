// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 3: the essay', 'The paragraph with two texts');
{ const c = stage(200); say('The paragraph with two texts. | You will learn six steps, how to compare methods, and see a full example.', stag(.2, ...['fbh', 'vkf'].flatMap((r, j) => [...r].map((k, i) => c.box(110 + i * 140, 60 + j * 84, 126, 70, String(j * 3 + i + 1), { c: k, solid: 1, fs: 30 }))))); }

scene('The six steps');
{ const c = stage(500), B = col3(c, ['<b>1  Claim</b><small>about both texts, with a word from the question</small>', '<b>2  Text A</b><small>place, short quotation, analysis</small>', '<b>3  Link</b><small>“Whereas Venice …, Milton …”</small>', '<b>4  Text B</b><small>place, short quotation, analysis</small>', '<b>5  Context or a second reading</b><small>one sentence</small>', '<b>6  Judgement</b><small>what the difference shows</small>'], { h: 73, gap: 10, fs: 23, cs: 'fbhvkf' });
  say('One: a claim about both texts, with a word from the question. | Two: text A. Give the place, a short quotation, and the analysis. | Three: a link that tells the reader how the texts are related. | Four: text B, in the same way. | Five: context, or a second reading, in one sentence. | Six: a judgement. What does the difference show?', ...B);
  say('Give both quotations the same amount of analysis.', [B[1].pulse(), B[3].pulse()]); }

scene('Compare methods too');
{ const c = stage(230), a = c.box(125, 115, 232, 200, '', { c: 'b' }), b = c.box(375, 115, 232, 200, '', { c: 'v' });
  say('Othello is a play: actors, soliloquies, dramatic irony. The audience watches. | North and South is a novel. The narrator can describe thoughts, and change can be gradual.', [a, c.icon('drama', 125, 85, 90, { c: 'b' }), c.label(125, 180, 'a play: we watch', { c: 'b' })], [b, c.icon('book-open-text', 375, 85, 90, { c: 'v' }), c.label(375, 180, 'a novel: we are told', { c: 'v' })]);
  say('For example: a soliloquy lets us know Iago’s plan, while Gaskell’s narrator explains what both sides think.', tx('A **soliloquy** shows one plan. A **narrator** explains both sides.')); }

mistake('merge', 'The common mistake is one text, with the other added at the end.', '[Ten lines on Othello.] Similarly, Margaret also feels like an outsider.', 'Both texts need a quotation, | and both quotations need analysis.', 'Both texts have a quotation, and both quotations are analysed.');

exam('PreBac 2026, Part 3 (a), adapted', 'To what extent must characters change their attitudes in order to belong? Write the paragraph for claim 2.', 'Exam question. To what extent must characters change their attitudes, in order to belong? Here is the paragraph for claim two.');
model('1 Claim', 'The result depends on the direction in which an attitude changes.', 'f');
model('2 North and South', 'After Margaret meets the Higginses, Milton becomes ‘a brighter place’ because she has found ‘a human interest’ there (Ch. 8). The adjective ‘human’ shows that she now sees people and not only smoke.', 'v');
scene('Model paragraph');
model('3 Link', 'Whereas Margaret changes her view of others, Othello changes his view of himself.', 'h');
model('4 Othello', 'He decides that Desdemona may leave him ‘for I am black’ (3.3). Here ‘for’ means because: he gives his own colour as the cause.', 'b');
scene('Model paragraph');
model('5 Context', 'Venice employed foreign generals without treating them as equals, so he has learned this opinion from the society he serves.', 'k');
model('6 Judgement', 'Margaret understands others better and gains friends; Othello accepts a false idea of himself and loses everything.', 'f');

remember(['Remember: claim, text A, link, text B, context, judgement.', '**Claim, A, link, B, context, judgement.**'], ['Give both quotations equal analysis.', '**Equal** analysis for both quotations.'], ['The complete essay is in the app, under Exam, Worked answers.', 'Complete essay in the app: **Exam, Worked answers**.']);
