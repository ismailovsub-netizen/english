// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 3: the essay', 'Understanding the question');
{ const c = stage(200); say('Understanding the question. | You will learn the two kinds of question, and three steps that turn a question into a thesis.', c.icon('circle-question-mark', 150, 100, 120, { c: 'f' }), c.icon('search', 350, 100, 110, { c: 'b' })); }

scene('Two kinds of question');
{ const c = stage(240), a = c.box(125, 120, 236, 220, '<b>To what extent …?<br>Discuss</b><small>someone makes a claim: you decide how far it is true</small>', { c: 'b', fs: 24 }), b = c.box(375, 120, 236, 220, '<b>How do the writers present …?</b><small>you make the claim and explain the methods</small>', { c: 'h', fs: 24 });
  say('In the first kind, someone makes a claim, and you decide how far it is true. | In the second kind, you make the claim, and you explain the writers’ methods.', a, b);
  const s = stage(110), W = ['hardly', 'partly', 'largely', 'completely'].map((t, i) => s.box(66 + i * 123, 55, 114, 60, t, { c: 'xfbh'[i], fs: 18 }));
  say('To what extent asks for an amount: hardly, partly, largely, or completely. | State the amount in your thesis.', stag(.3, ...W), tx('State the **amount** in your thesis.')); }

scene('Three steps');
{ const c = stage(340), B = flow(c, ['<b>1  Underline the key word</b><small>it is usually not “belonging”</small>', '<b>2  Define it</b><small>can it mean two different things?</small>', '<b>3  Find the disagreement</b><small>what could two sensible people argue about?</small>'], { h: 84, gap: 34, cs: 'bhf', fs: 24 });
  say('One: underline the key word. It is usually not belonging. | Two: define it. Ask if it can mean two different things. | Three: find the disagreement. What could two sensible people argue about?', ...B);
  say('Your answer to the disagreement is your thesis.', tx('Your answer to the disagreement = your **thesis**.')); }

scene('Hidden assumptions');
{ const c = stage(110), W = ['always', 'must', 'only'].map((t, i) => c.box(88 + i * 162, 55, 146, 70, t, { c: 'x', fs: 28 }));
  say('Look for the words always, must and only. | They make a claim absolute. | One good exception is enough to question it.', stag(.3, ...W), tx('These words make a claim **absolute**.'), tx('**One** good exception questions it.')); }

mistake('shuffle', 'The common mistake is to answer a different question.', 'I revised gender, so I will write about gender.', 'Use what you know to answer this question.', 'I will use my examples about gender to answer **this** question about attitudes.');

exam('PreBac 2026, Part 3 (a), adapted', 'To what extent must characters change their attitudes in order to belong?', 'Exam question. To what extent must characters change their attitudes, in order to belong?');
say('Key word: attitudes. It can mean how you see others, and how you see yourself. | Hidden assumption: must suggests that the newcomer has to change. What about the people who already live there? | Disagreement: Margaret changes, and belongs. Othello also changes, and it destroys him.', ls('[b:attitudes]: to **others**, and to **yourself**'), ls('[x:must]: only the newcomer?'), ls('[f:Disagreement]: Margaret changes and belongs; Othello changes and is destroyed'));
scene('Model thesis');
model('Answer', 'Change is necessary, but it is not enough if only the outsider changes.');

remember(['Remember: find the key word first, and define it.', '**Key word** first. Define it.'], ['Look for always, must and only.', 'Look for **always, must, only**.'], ['Your thesis states how far you agree.', 'Your thesis states **how far** you agree.']);
