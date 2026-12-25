// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 1: poetry', 'Sound');
{ const c = stage(200); say('Sound. | You will learn how consonants, vowels and rhyme work, and how to connect a sound with a meaning.', stag(.4, c.icon('audio-lines', 140, 100, 140, { c: 'b' }), c.icon('ear', 360, 100, 130, { c: 'h' }))); }

scene('How sound creates effect');
{ const c = stage(230), a = c.box(120, 60, 220, 90, '<b>sound</b><small>s, s, s</small>', { c: 'b', fs: 26 }), b = c.box(380, 60, 220, 90, '<b>meaning</b><small>depends on the words</small>', { c: 'h', fs: 26 }), e = c.box(250, 185, 260, 70, 'effect', { c: 'f', solid: 1, fs: 26 });
  say('Poets choose words for their sound, as well as their meaning.', [a, b]);
  say('A sound has no fixed meaning. | It makes a meaning stronger that the words already have.', tx('A sound has **no fixed meaning**.'), [c.link(a, e, '', { c: 'b' }), c.link(b, e, '', { c: 'h' }), after(.4, e)]);
  say('An s can be soft in a poem about sleep, | and threatening in a poem about a snake. So always explain the sound and the sense together.', ls('sleep, soft, sea: **calm**'), ls('snake, hiss, seize: **threat**')); }

scene('Consonants');
{ const c = stage(400), S = [['air stops, then is released', 'b  p  d  t  g  k', 'Plosives: sudden, hard', 'b'], ['air passes through a narrow gap', 's  sh', 'Sibilance: soft or threatening', 'h'], ['same first sound, nearby words', 'marks … marks', 'Alliteration: links the words', 'v']].map(([a, b, d, k], i) => c.box(250, 66 + i * 134, 480, 120, `<b style="letter-spacing:2px">${b}</b><small>${a}</small><small><b>${d}</b></small>`, { c: k, fs: 28 }));
  say('Plosives are the sounds b, p, d, t, g and k. | Your mouth stops the air, and then releases it. They sound sudden and hard.', null, S[0]);
  say('Sibilance is a repeated s or sh. | The air passes through a narrow gap. It can sound soft, or threatening.', null, S[1]);
  say('Alliteration is the same consonant sound at the start of nearby words. | It links those words in the reader’s mind.', null, S[2]); }

scene('Vowels and imitation');
{ const p = passage(['The {1:slow} {2:cold} {3:road} {4:rolls} home.'], { src: 'example', gap: 0 }), c = stage(170), w = [0, 1, 2, 3, 4].map(i => c.add('raw', { path: `M${20 + i * 94} 80q23 -70 47 0t47 0`, c: 'b', w: 5, op: 0 }, .8));
  say('Assonance is the same vowel sound in nearby words.', [p.all(1.5), tx('**Assonance**: the same **vowel** sound.')]);
  say('Slow, cold, road, rolls. | Long vowels take more time to say, so the line becomes slower.', [p.mark(1), after(.5, p.mark(2)), after(1, p.mark(3)), after(1.5, p.mark(4))], [stag(.5, ...w), tx('Long vowels make the line **slower**.')]);
  say('Onomatopoeia is a word that imitates the noise it names, | such as hiss, buzz or crash.', null, tx('**Onomatopoeia**: hiss, buzz, crash.')); }

scene('Rhyme');
{ const p = passage(['I wander thro’ each charter’d {1:street},', 'Near where the charter’d Thames does {2:flow},', 'And mark in every face I {3:meet}', 'Marks of weakness, marks of {4:woe}.'], { src: 'William Blake, “London”, 1–4', gap: 8 });
  p.read();
  say('A full rhyme matches exactly: street, meet. | It sounds complete.', [p.mark(1, 'b'), after(.6, p.mark(3, 'b'))], ls('**Full rhyme**: street / meet. Complete.'));
  say('To find the rhyme scheme, give each new end sound a new letter. | Street is A. Flow is B. Meet is A again. Woe is B again. | The scheme is A, B, A, B.', null, [p.mark(2, 'v'), after(1.4, p.mark(4, 'v'))], tx('Rhyme scheme: [b:A] [v:B] [b:A] [v:B]'));
  say('In a half rhyme, only part of the sound matches: crumb, home. | It sounds unfinished.', null, ls('**Half rhyme**: crumb / home. Unfinished.')); }

mistake('waves-horizontal', 'The common mistake is to say that a sound makes the poem flow.', 'The alliteration makes it flow.', 'Which words are linked, and why does the link matter? | Write that.', 'The alliteration links ‘weakness’ and ‘woe’, so weakness and misery seem to belong together.');

exam('Based on PreBac Part 1', 'How does Blake use sound in line 4 of “London”?', 'Exam question. How does Blake use sound in line four of London?');
{ const p = passage(['{1:Marks} of {2:weakness}, {3:marks} of {4:woe}.'], { src: 'William Blake, line 4', gap: 44 });
  p.read();
  say('The sound: marks is repeated, | and weakness and woe begin with the same sound.', [p.mark(1, 'b'), p.mark(3, 'b'), ls('Sound: ‘marks’ **twice**, and **w … w**.', 1)], [p.mark(2, 'h'), p.mark(4, 'h')]);
  say('The meaning: the speaker sees suffering in every face.', ls('Meaning: he sees **suffering** in every face.', 2));
  say('Together: the two halves of the line sound almost equal, | so the suffering seems the same everywhere.', null, ls('Together: two **equal** halves, so the suffering is the same everywhere.', 3)); }
scene('Model answer');
model('Answer', 'The repetition of ‘marks’ and the alliteration of ‘weakness’ and ‘woe’ (4) make the two halves of the line almost equal, so that suffering seems the same in every face.');

remember(['Remember: no sound has one fixed meaning.', 'No sound has **one fixed meaning**.'], ['Name the words that the sound links.', 'Name the **words** that the sound links.'], ['Explain the sound together with the sense.', 'Explain **sound and sense** together.']);
