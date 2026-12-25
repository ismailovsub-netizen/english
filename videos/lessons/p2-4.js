// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 2: non-fiction', 'Persuasive techniques');
{ const c = stage(200); say('Persuasive techniques. | You will learn fourteen techniques in three groups, and how to explain their effect.', stag(.4, c.icon('repeat', 90, 100, 105, { c: 'b' }), c.icon('users', 250, 100, 115, { c: 'h' }), c.icon('quote', 410, 100, 105, { c: 'v' }))); }

scene('Technique, effect, purpose');
{ const c = stage(330), F = flow(c, ['<b>Technique</b><small>What is it called?</small>', '<b>Effect</b><small>What does it do to this audience?</small>', '<b>Purpose</b><small>How does it help the writer’s aim?</small>'], { h: 84, gap: 32, cs: 'bhv' });
  say('A technique is a deliberate way of using language. | Naming it is only the first step. | Then explain the effect on this audience. | Then explain how that helps the writer’s aim.', null, F[0], F[1], F[2]); }

scene('Repetition and order');
{ const p = passage(['{1:No} warning. {1:No} reason. {1:No} apology.'], { src: 'anaphora', gap: 10, size: 27 }), q = passage(['They promised {1:nothing}, and gave {1:nothing}.'], { src: 'epistrophe', gap: 10, size: 27 });
  say('Anaphora is the same words at the start of several sentences or phrases. | No warning. No reason. No apology.', p.in, [p.all(), p.mark(1, 'b')]);
  say('Epistrophe is the same words at the end.', [q.all(), q.mark(1, 'v')]);
  say('The rule of three is three items in a row. | Antithesis puts two opposites in the same sentence structure. | Climax arranges items from the least to the most important.', ls('**Rule of three**: three items in a row'), ls('**Antithesis**: two opposites, one structure'), ls('**Climax**: from least to most important')); }

scene('Involving the reader');
{ const c = stage(460), B = col3(c, ['<b>Direct address</b><small>“you”: the reader is not a neutral observer</small>', '<b>Inclusive “we”</b><small>writer and reader are one group</small>', '<b>Rhetorical question</b><small>expects no answer; the reader thinks of one</small>', '<b>Imperative</b><small>a verb that gives an instruction: “Ask”</small>', '<b>Answering an objection early</b><small>removes a reason to disagree</small>'], { h: 80, gap: 10, fs: 23 });
  say('The second group involves the reader. | Direct address, with the word you. | Inclusive we, which presents writer and reader as one group. | A rhetorical question, which expects no answer, but makes the reader think of one. | An imperative, which gives an instruction. | And answering an objection early, which removes a reason to disagree.', null, ...B); }

scene('Examples and word choice');
{ const t = table([['[b:anecdote]', 'a short account of one real event'], ['[h:hyperbole]', 'deliberate exaggeration'], ['[v:irony]', 'the words say one thing and mean another'], ['[x:emotive words]', '“abandoned” in place of “left”']].map(r => r.map(col)), { size: 25 });
  say('The third group is examples and word choice. | An anecdote is a short account of one real event. | Hyperbole is deliberate exaggeration. | Irony means that the words say one thing, and mean another. | Emotive language is chosen to cause a feeling, such as abandoned, in place of left.', t.in, t.row(0), t.row(1), t.row(2), t.row(3)); }

mistake('book-open-text', 'The common mistake is to choose the rarest name.', 'The writer uses epistrophe, hypophora and polysyndeton.', 'A simple name with a clear effect earns more | than a rare name without one.', 'The repeated ending ‘nothing’ makes every promise sound empty.');

exam('Based on PreBac Part 2', 'Explain one technique in this extract from “The last bus”. A night nurse answers the phrase “low demand”.', 'Exam question. Explain one technique in this extract from The last bus. A night nurse answers the council’s phrase, low demand.');
{ const p = passage(['{1:It looks like} Danny, who empties the bins …', '{1:It looks like} the hands that stocked the shop …', '{1:It looks like} the last face your father saw …'], { src: 'written for this course', size: 24, gap: 12 });
  p.read(0, 3, '«»');
  say('Technique: anaphora. It looks like begins three sentences. | Effect: each one adds a real person to the phrase low demand. | Purpose: the councillors can no longer treat the passengers as a number.', [p.mark(1, 'b'), ls('[b:Technique]: anaphora')], ls('[h:Effect]: adds a **real person** each time'), ls('[v:Purpose]: the passengers are no longer **a number**')); }
scene('Model answer');
model('Answer', 'Through the anaphora of ‘It looks like’, the speaker adds a real person to the phrase ‘low demand’ each time, so it becomes harder for the councillors to cancel the bus.');

remember(['Remember: technique, effect, purpose.', '**Technique, effect, purpose.**'], ['Choose the clearest technique, and not the rarest name.', 'Choose the **clearest** technique, not the rarest name.'], ['Say what it does to this audience.', 'Say what it does to **this** audience.']);
