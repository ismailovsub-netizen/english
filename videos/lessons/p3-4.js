// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 3: the essay', 'Context and other interpretations');
{ const c = stage(200); say('Context and other interpretations. | You will learn how to add each of them in one sentence, and how to end with a judgement.', c.icon('hourglass', 150, 100, 110, { c: 'k' }), c.icon('eye', 350, 100, 120, { c: 'v' })); }

scene('Two additions, one sentence each');
{ const c = stage(400), B = flow(c, ['<b>Quotation and analysis</b>', '<b>Context</b><small>“Because …” or “At a time when …”</small>', '<b>Another reading</b><small>“A feminist reader might …”</small>', '<b>Your judgement</b><small>“The word … supports …”</small>'], { h: 78, gap: 27, cs: 'bkvf', fs: 25 });
  say('Context is information about the time in which the text was written. | An interpretation, or reading, is a way of understanding a line.', null, null);
  say('Begin with your quotation and analysis. | Add context, with because, or at a time when. | Add another reading. | Then give your judgement.', ...B); }

scene('Context in one sentence');
art('mail:k', 'scale:f');
model('Context', 'Because a daughter needed her father’s permission to marry, Brabantio finds witchcraft easier to believe than her free choice.', 'k');
say('The fact comes first. | Then it explains what a character thinks.', ls('**fact**: a father’s permission'), ls('**explains**: why Brabantio believes in witchcraft'));

scene('Four critical readings');
{ const c = stage(430), B = [['user', '<b>Feminist</b><small>How is power divided between men and women?</small>', 'h'], ['coins', '<b>Marxist</b><small>Who owns, who works and who profits?</small>', 'f'], ['map', '<b>Postcolonial</b><small>Who is treated as foreign, and by whom?</small>', 'b'], ['clock', '<b>Then and now</b><small>How do first and modern audiences react?</small>', 'v']].map(([n, t, k], i) => [c.icon(n, 50, 52 + i * 106, 64, { c: k }), c.box(296, 52 + i * 106, 392, 92, t, { c: k, fs: 25 })]);
  say('A feminist reader asks how power is divided between men and women. | A Marxist reader asks who owns, who works, and who profits. | A postcolonial reader asks who is treated as foreign or inferior, and by whom. | And you can ask how the first audiences and modern ones might react differently.', ...B); }

mistake('eye-off', 'The common mistake is a reading without content.', 'A feminist reader would not like this.', 'Say what the reader would notice in the words.', 'A feminist reader might notice that Desdemona’s last act protects the man who has silenced her.');

exam('PreBac Part 3 style', 'Give two readings of this line, and a judgement.', 'Exam task. Give two readings of this line, and a judgement.');
{ const p = passage(['Commend me to my {1:kind} lord.'], { src: 'Desdemona, 5.2', size: 30, gap: 6 });
  p.read(0, 1, '«»');
  say('Reading one: Desdemona still loves Othello, and forgives him. | Reading two: society has taught her to protect her husband, even when he kills her.', [p.mark(1, 'h'), ls('**1** love and forgiveness')], ls('**2** society has **taught** her to protect him')); }
scene('Model answer');
model('Judgement', 'The word ‘kind’ supports both, but he has just attacked her, so the word also shows how completely she has accepted blame.', 'f');

remember(['Remember: one sentence of context, inside the analysis.', 'Context: **one sentence**, inside the analysis.'], ['A second reading must say what the reader notices.', 'A second reading says **what** the reader notices.'], ['After two readings, always decide.', 'After two readings, always **decide**.']);
