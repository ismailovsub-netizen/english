// accent #ffb27a
// use english/icons.js
// use english/english.js
title('The exam', 'What earns the marks');
{ const c = stage(210), a = c.box(130, 105, 220, 150, '<b>50%</b><small>content</small>', { c: 'b', solid: 1, fs: 44 }), b = c.box(370, 105, 220, 150, '<b>50%</b><small>English</small>', { c: 'v', solid: 1, fs: 44 }); say('What earns the marks. | You will learn how an essay is marked, and how to improve one sentence so that it earns more.', stag(.4, a, b)); }

scene('Two halves, equal value');
{ const c = stage(330), e = c.box(250, 55, 300, 90, 'one essay', { c: 'k', fs: 27 }), a = c.box(125, 230, 230, 150, '<b>Content</b><small>what you say about the text</small>', { c: 'b', fs: 28 }), b = c.box(375, 230, 230, 150, '<b>English</b><small>how clearly and correctly you say it</small>', { c: 'v', fs: 28 });
  say('Every essay gets two marks of equal value.', e);
  say('Content is what you say about the text. | English is how clearly and correctly you say it.', [c.link(e, a), after(.3, a)], [c.link(e, b), after(.3, b)]);
  say('This is the same in all three parts of the exam. | A strong idea in weak English cannot reach the top band, | and perfect English with no idea cannot either.', tx('The same in Parts 1, 2 and 3.'), [a.pulse(), ls('Strong idea, weak English: **not** the top band.')], [b.pulse(), ls('Good English, no idea: **not** the top band.')]); }

scene('Content'); art('route:b', 'cog:h', 'eye:v', 'scale:f');
say('For content, the best answers do four things.');
say('One: they have one clear argument, from the first paragraph to the last.', ls('**One clear argument** from start to end.', 1));
say('Two: they explain how the writing creates meaning, not only what happens.', ls('They explain **how** the writing creates meaning.', 2));
say('Three: they explain what is suggested, but not stated.', ls('They explain what is **suggested** but not stated.', 3));
say('Four: they give a second possible interpretation, and decide which one is stronger.', ls('They give a **second interpretation** and judge it.', 4));
say('In part three, they also link the two texts, and use a historical fact to explain a line.', ls('Part 3: they **link** the texts and use history to explain a line.'));

scene('Same quotation, two answers');
{ const p = passage(['a deep {1:lead-coloured} cloud'], { src: 'North and South, Ch. 7: Milton seen from the train', gap: 44 });
  p.read(0, 1, '«»');
  say('Answer one says that Gaskell uses description. | That names what is there. It explains nothing.', bad('Gaskell uses lots of description of Milton.'), null);
  say('Answer two explains one word. | Lead is a heavy, poisonous metal, | so the reader distrusts the town before meeting its people.', p.mark(1, 'h'), p.note(1, 'heavy, poisonous metal', 'h'), good('Gaskell colours Milton like lead, so the reader distrusts it before meeting its people.')); }

scene('English');
{ const c = stage(400), b = col3(c, ['<b>Order</b><small>each idea is linked to the next</small>', '<b>Exact words</b><small>and different kinds of sentence</small>', '<b>Short quotations</b><small>that fit your grammar</small>', '<b>Few errors</b><small>spelling, grammar, punctuation</small>'], { h: 88, gap: 14, cs: 'vvvv' });
  say('For English, the best answers have four things. | A logical order, with a clear link between one idea and the next. | Exact words, and different kinds of sentence. | Short quotations that fit the grammar of your own sentence. | And almost no errors.', null, ...b);
  say('Errors are the quickest thing to correct, | so keep the last minutes of each part for proofreading.', b[3].pulse(), tx('Last minutes: **proofread**.')); }

scene('The bands');
{ const t = table([['Band', 'Parts 1, 2', 'Part 3'], ['**A**', '27–30', '36–40'], ['**B**', '24–26', '32–35'], ['**C**', '21–23', '28–31']]);
  say('These are the bands. Parts one and two are out of 30, and part three is out of 40.', t.row(0));
  say('For an A, you need at least 27 out of 30, | or 36 out of 40.', [t.row(1), t.hot(1, 1, 'h')], t.hot(1, 2, 'h'));
  say('For a B, 24, or 32. | For a C, 21, or 28.', t.row(2), t.row(3));
  say('The step from one band to the next is only three or four marks. | One better paragraph, or fewer errors, can be enough.', null, tx('One band is only **3 or 4 marks**.')); }

mistake('book-open', 'The common mistake is to use long words in place of exact words.', 'Shakespeare utilises a plethora of multitudinous techniques.', 'Good vocabulary is the exact word. A longer word that says less loses marks. | Say which technique, and what it does.', 'Shakespeare gives Iago many comparisons with animals, which make the marriage sound shameful.');

exam('Exam skill, Part 3', 'Improve this sentence for content and for English: “This quote shows that Thornton is a proud person and he likes his town a lot.”', 'Exam skill. Improve this sentence, for content and for English. This quote shows that Thornton is a proud person, and he likes his town a lot.');
say('Start with content. What is he proud of? | He is proud of belonging to a town. So the town is part of who he is.', tx('[b:Content]: proud **of what**?'), tx('‘proud of belonging to a town’ (Ch. 10)'));
say('Now the English. Remove this quote shows, | and put the quotation inside the sentence.', tx('[v:English]: remove “This quote shows”.'), tx('[v:English]: put the quotation **inside** the sentence.'));
scene('Model answer');
model('Improved', 'Thornton’s claim that he is ‘proud of belonging to a town’ (Ch. 10) shows that Milton is part of his identity and not only the place where he works.');
say('The new sentence has one exact idea, | a short quotation, | and correct grammar.', ls('One **exact idea**'), ls('A **short quotation** inside the sentence'), ls('**Correct** grammar'));

remember(['Remember: content and English each give half of the marks.', '**Content** and **English**: half each.'], ['For content, explain how the writing creates meaning.', 'Content: explain **how** the writing creates meaning.'], ['For English, choose the exact word, and leave time to correct errors.', 'English: the **exact** word, and time to correct errors.']);
