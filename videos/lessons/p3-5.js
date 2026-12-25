// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 3: the essay', 'What the best essays do');
{ const c = stage(200); say('What the best essays do. | You will learn seven features of the top band, why small words matter, and how to check your essay in five minutes.', c.icon('award', 250, 100, 130, { c: 'f' })); }

scene('Seven features of the top band');
{ const c = stage(560), B = col3(c, ['<b>1</b>  They define the key word.', '<b>2</b>  Both texts are in every paragraph.', '<b>3</b>  They quote briefly and exactly.', '<b>4</b>  They analyse small words.', '<b>5</b>  They compare methods as well as ideas.', '<b>6</b>  They give another reading, then decide.', '<b>7</b>  They are checked for errors.'], { h: 66, gap: 11, fs: 23, cs: 'fbhvbhf' });
  say('One: they define the key word. | Two: they discuss both texts in every paragraph. | Three: they quote briefly and exactly. | Four: they analyse small words. | Five: they compare methods, as well as ideas. | Six: they consider another reading, and then decide. | Seven: they are checked for errors.', ...B); }

scene('Small words');
{ const L = [['‘{1:our} country disposition’', '3.3: excludes Othello', 'x'], ['‘{1:for} I am black’', '3.3: his colour is the cause', 'b'], ['‘work {1:with} me’', 'Ch. 39: cooperation', 'h'], ['‘but {1:not now}’', '5.2: Emilia limits the rule', 'v']].map(([q, s, k]) => [passage([q], { src: s, size: 27, gap: 0 }), k]);
  say('Our. Iago says our country, and excludes Othello. | For. It makes his colour a cause. | With. It suggests cooperation. | Not now. Emilia limits a rule that she accepted before.', ...L.map(([p, k]) => [p.all(), after(.6, p.mark(1, k))])); }

scene('Check for five minutes');
art('clock:f', 'search:b');
say('Read only the first sentence of each paragraph. Do they form an argument? | Check the names: Desdemona, Iago, Gaskell, Thornton. | Check its and it’s, commas, and verb tenses. | Underline the titles of the play and the novel.', li('Only the **first sentence** of each paragraph'), li('**Names**: Desdemona, Iago, Gaskell, Thornton'), li('**its / it’s**, commas, verb tenses'), li('**Underline** both titles'));

mistake('hourglass', 'The common mistake is new evidence in the conclusion.', 'I forgot my best quotation, so I will put it in the conclusion.', 'Put it where you have space to analyse it.', 'I use my best pair of quotations in the last main paragraph, where I have space to analyse them.');

exam('PreBac 2026, Part 3 (a), adapted', 'Write a conclusion: to what extent must characters change their attitudes in order to belong?', 'Exam task. Write a conclusion. To what extent must characters change their attitudes, in order to belong?');
model('Answer', 'Characters must change their attitudes to a considerable extent, but not alone.', 'f');
model('Both texts', 'Othello accepts his society’s opinion of him and is destroyed by it, while Margaret and Thornton both admit that they were wrong and can build a life together.', 'b');
scene('Model conclusion');
model('Meaning', 'A community that asks newcomers to change should also examine its own attitudes.', 'h');
say('The last sentence shows why the idea matters beyond the books.', tx('The last sentence shows why the idea **matters beyond the books**.'));

remember(['Remember: both texts are in every paragraph.', '**Both** texts in every paragraph.'], ['Small words often carry the attitude: our, for, with.', 'Analyse small words: **our, for, with**.'], ['Test the first sentence of each paragraph.', 'Test the **first sentence** of each paragraph.']);
