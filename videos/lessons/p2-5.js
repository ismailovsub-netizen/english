// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 2: non-fiction', 'Writing the commentary');
{ const c = stage(200); say('Writing the commentary. | You will learn the six steps of a Part two paragraph, and see each one in a full example.', stag(.18, ...'PWQAEP'.split('').map((l, i) => c.box(50 + i * 80, 110, 68, 68, l, { c: 'fbbhvf'[i], solid: 1, fs: 30 })))); }

scene('The six steps');
{ const c = stage(500), S = [['1  Point', 'the method and its effect'], ['2  Where', 'its place in the text'], ['3  Quotation', 'a few words'], ['4  Analysis', 'one word or feature'], ['5  Effect here', 'what the audience thinks or feels now'], ['6  Purpose', 'how this helps the whole text']], B = col3(c, S.map(([a, b]) => '<b>' + a + '</b><small>' + b + '</small>'), { h: 73, gap: 10, fs: 23, cs: 'fbbhvf' });
  say('One: the point. Name the method and its effect. | Two: where it comes in the text. | Three: a quotation of a few words. | Four: analyse one word or feature. | Five: what the audience thinks or feels at this moment. | Six: the purpose. How does this help the whole text?', ...B);
  say('Students leave out step six most often. | Without it, the paragraph describes a technique, but does not explain why it is there.', B[5].pulse(), null); }

scene('The whole commentary');
{ const c = stage(400), B = col3(c, ['<b>Introduction</b><small>genre, title, writer, purpose, tone, main method</small>', '<b>Tone</b><small>and where it changes</small>', '<b>Structure</b><small>opening, shift, ending</small>', '<b>Two or three groups of techniques</b>', '<b>Conclusion</b><small>how persuasive, for whom, and why</small>'], { h: 70, gap: 9, fs: 23, cs: 'fbbbv' });
  say('The introduction gives the genre, the title, the writer, the purpose, the tone, and your judgement of the main method. | The body has tone, | structure, | and two or three groups of techniques. | The conclusion says how persuasive the text is, for whom, and why.', ...B); }

mistake('list-checks', 'The common mistake is a conclusion that lists techniques.', 'In conclusion, the writer uses humour, facts and questions.', 'Give a judgement. | What persuades the audience most?', 'The column persuades mainly through its voice: a writer who shares the reader’s fault can ask the reader to change.');

exam('Based on PreBac 2026, Part 2', 'Write one paragraph on how the writer of “Nobody gets lost any more” wins the reader’s trust.', 'Exam question. Write one paragraph on how the writer of Nobody gets lost any more wins the reader’s trust.');
{ const p = passage(['I have used that arrow to find the supermarket. I have used it, once, {1:to find my own car}.'], { src: 'column written for this course', wrap: 1, size: 27 });
  p.read(0, 1);
  say('The writer admits a fault. | And the example is absurd, because your own car should be the easiest thing to find.', p.mark(1, 'h'), tx('Absurd: your own car should be the **easiest** thing to find.')); }
scene('Model paragraph');
model('1 Point', 'The writer admits a fault before criticising the reader.', 'f');
model('2–3 Where, quotation', 'Early in the column, after laughing at a teenager, the writer admits using the arrow ‘to find my own car’.', 'b');
model('4 Analysis', 'The example is absurd, because a person’s own car should be the easiest thing to find.', 'h');
scene('Model paragraph');
model('5 Effect here', 'The reader laughs and does not feel judged.', 'v');
model('6 Purpose', 'This matters because the writer will soon ask readers to change a habit, and they accept the request more easily from someone who has the same fault.', 'f');

remember(['Remember the six steps: point, where, quotation, analysis, effect here, purpose.', '**Point, where, quotation, analysis, effect here, purpose.**'], ['Never leave out the purpose.', 'Never leave out the **purpose**.'], ['The conclusion is a judgement, not a list.', 'The conclusion is a **judgement**, not a list.']);
