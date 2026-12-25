// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Reading and writing', 'Using quotations');
{ const c = stage(200); say('Using quotations. | You will learn how to place a quotation inside your own sentence, how to give the reference, and how to analyse it.', c.icon('message-square-quote', 250, 100, 160, { c: 'f' })); }

scene('What embedding means');
{ const c = stage(200), S = c.box(250, 60, 480, 84, '', { c: 'b' }), w = c.label(24, 60, 'your own sentence', { at: 'e', gap: 0 }), q = c.box(250, 165, 220, 60, '‘quotation’', { c: 'f', solid: 1, fs: 24 });
  say('To embed a quotation is to place it inside your own sentence, | so that the whole sentence is grammatical.', [S, w, q], q.to({ x: 370, y: 60 }, 1.3));
  say('Here it is not embedded. The quotation stands alone.', bad('Milton looks bad. “A deep lead-coloured cloud.”'));
  say('Here it is embedded.', good('Margaret’s first view of Milton is ‘a deep lead-coloured cloud’ (Ch. 7).'));
  say('Test it. Read the sentence aloud without the quotation marks. | If it is not correct English, shorten the quotation, or change your own words.', null, tx('Test: read it aloud **without** the quotation marks.')); }

scene('Three ways to embed'); art('quote:f');
say('One: use a single word or phrase. | Milton first appears as a lead-coloured cloud.', null, write('1  Word or phrase', 'Milton first appears as a [f:‘lead-coloured’] cloud (Ch. 7).', 'b', 3));
say('Two: put it after a colon. The words before the colon must be a complete sentence. | Emilia refuses to be silent: I will not charm my tongue.', null, write('2  After a colon', 'Emilia refuses to be silent: [f:‘I will not charm my tongue’] (5.2).', 'h', 4));
say('Three: use it in two parts. | Mrs Thornton promises to be a true friend, but not a tender friend.', null, write('3  In two parts', 'Mrs Thornton promises to be [f:‘a true friend’] but [f:‘Not a tender friend’] (Ch. 30).', 'v', 4));

scene('References');
{ const t = table([['*Othello*'.replace(/\*/g, ''), 'act and scene', '**(3.3)**'], ['North and South', 'chapter', '**(Ch. 10)**'], ['Unseen texts', 'line numbers', '**(12–13)**']], { size: 22 });
  say('After the quotation, give the reference in brackets. | For Othello, the act and the scene. | For North and South, the chapter, because page numbers differ between editions. | For unseen poems and articles, the line numbers.', null, t.row(0), t.row(1), t.row(2));
  say('A slash shows where a line of verse ends. | Three dots show that you left words out.', tx('‘I am black **/** And have not’: a new line starts'), tx('‘a true friend **…** Not a tender friend’: words left out')); }

mistake('quote', 'The common mistake is the phrase: this quote shows.', 'This quote shows us that …', 'Make the word the subject of your sentence. | Then you have to say what the word does.', 'The **adjective** admits … / The **verb** reduces … / The **comparison** suggests …');

exam('Based on PreBac Part 3', 'Correct this: Desdemona has to choose. “I do perceive here a divided duty.” This is about family.', 'Exam skill. Correct this passage. Desdemona has to choose. I do perceive here a divided duty. This is about family.');
{ const p = passage(['I do perceive here {1:a} {2:divided} {3:duty}'], { src: 'Desdemona, 1.3', gap: 44 });
  p.read(0, 1, '«»');
  say('Step one: keep only the important words. | A divided duty.', null, [p.mark(1, 'f'), p.mark(2, 'f'), p.mark(3, 'f'), p.dim(), ls('Keep only ‘a divided duty’.', 1)]);
  say('Step two: put them in a sentence that says who speaks, and when.', ls('Add **who** speaks and **when**.', 2));
  say('Step three: analyse one word. | Divided. Her duty has two parts, so her father still has one of them.', null, [p.note(2, 'in two parts', 'h'), ls('Analyse **‘divided’**.', 3)]); }
scene('Model answer');
model('Embed', 'Asked whom she obeys, Desdemona names ‘a divided duty’ (1.3).', 'b');
model('Analyse', 'The adjective admits that her father still has a claim on her.', 'h');

remember(['Remember: the sentence must be correct with the quotation inside it.', 'The whole sentence must be **grammatical**.'], ['Keep quotations short, and add the reference.', '**Short** quotation, then the **reference**.'], ['Name the word, and say what it does.', 'Name the **word** and say what it **does**.']);
