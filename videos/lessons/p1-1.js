// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 1: poetry', 'Imagery');
{ const c = stage(210); say('Imagery. | You will learn the main kinds of image, and how to explain what an image means.', stag(.4, c.icon('snowflake', 90, 105, 110, { c: 'b' }), c.icon('flame', 250, 105, 120, { c: 'x' }), c.icon('bird', 410, 105, 120, { c: 'h' }))); }

scene('What imagery is');
{ const c = stage(400), a = c.box(125, 80, 220, 116, 'the winter stems<small>the thing described</small>', { c: 'b', fs: 24 }), b = c.box(375, 80, 220, 116, 'a broken lyre<small>compared with this</small>', { c: 'v', fs: 24 });
  say('Imagery is language that makes the reader imagine something with the senses.', tx('**Imagery**: language that makes the reader imagine something with the senses.'));
  say('Many images are comparisons. They describe one thing | by means of another.', a, b);
  const q = ['broken', 'silent', 'no music'].map((s, i) => c.box(375, 190 + i * 66, 180, 54, s, { c: 'v', solid: 1, fs: 23 }));
  say('The second thing has qualities. | A broken lyre is broken, | it is silent, | and it makes no more music.', null, ...q);
  say('The comparison transfers these qualities to the first thing.', stag(.45, ...q.map(i => i.to({ x: 125 }, 1.3))));
  say('Now the stems seem broken and silent too. | Your task is to name those qualities.', null, tx('A comparison **transfers qualities**. Name them.')); }

scene('Simile and metaphor');
{ const c = stage(270), A = c.icon('smile', 100, 80, 120, { c: 'b' }), B = c.icon('door-closed', 400, 80, 120, { c: 'v' }), L = c.box(250, 80, 110, 60, 'is like', { c: 'm', fs: 24 }), M = c.box(250, 80, 110, 60, 'is', { c: 'f', solid: 1, fs: 26 });
  say('A simile compares two things with like, or as. | Her smile was like a locked door.', [stag(.4, A, L, B)], tx('**Simile**: Her smile was [b:like] a locked door.'));
  say('A metaphor says that one thing is another, without like or as. | Her smile was a locked door.', [L.off(), M], tx('**Metaphor**: Her smile [f:was] a locked door.'));
  say('The claim is stronger in a metaphor. | Both say that she looks friendly, but is keeping people out.', null, c.label(250, 200, 'looks friendly, keeps people out', { c: 'k' })); }

scene('Extended metaphor');
{ const p = passage(['The land’s sharp features seemed to be', 'The Century’s {1:corpse} outleant,', 'His {2:crypt} the cloudy canopy,', 'The wind his {3:death-lament}.'], { src: '“The Darkling Thrush”, 9–12', gap: [4, 40, 40, 40] });
  p.read(0, 4, '❝❞', 'In an extended metaphor, the same comparison continues over several lines.');
  say('The land is a corpse, a dead body. | The clouds are its crypt, the room where the body lies. | The wind is the song of mourning.', p.tag(1, 'land = dead body', 'x'), p.tag(2, 'clouds = burial room', 'b'), p.tag(3, 'wind = funeral song', 'v'));
  say('Every image belongs to one funeral, | so the whole landscape seems to mourn the end of the century.', null, tx('One comparison, three images: a **funeral** for the century.')); }

scene('Personification and symbol');
{ const c = stage(330), w = c.icon('wind', 110, 90, 130, { c: 'b' });
  say('Personification gives human actions or feelings to something that is not human. | The wind muttered at the window. | Only people mutter, so the wind seems to have a mood.', [w, c.box(330, 90, 300, 120, '<b>Personification</b><small>human actions for something that is not human</small>', { c: 'b', fs: 25 })], tx('The wind [b:muttered] at the window.'), w.pulse());
  const k = c.icon('spool', 110, 250, 110, { c: 'x' });
  say('A symbol is an object that exists in the text, and also stands for an idea. | In Othello, the handkerchief is a real piece of cloth, | and it stands for trust in the marriage.', c.box(330, 250, 300, 120, '<b>Symbol</b><small>a real object that also stands for an idea</small>', { c: 'x', fs: 25 }), k, tx('The [x:handkerchief] stands for trust in the marriage.')); }

scene('How to analyse an image');
{ const c = stage(390), f = flow(c, ['What is <b>compared</b> with what?', 'Which <b>qualities</b> are transferred?', 'What does this <b>show</b> about the subject?'], { h: 100, gap: 36, cs: 'bvh', box: { fs: 27 } });
  say('Use three questions. | One: what is compared with what? | Two: which qualities are transferred? | Three: what does this show about the subject of the poem?', null, ...f);
  say('The third answer is the one that earns the marks, | because it explains why the poet chose this image.', f.boxes[2].pulse(), tx('Question 3 earns the marks.')); }

scene('Common mistake');
{ const c = stage(150);
  say('The common mistake is to explain what a simile is.', [c.icon('book-open-text', 250, 70, 120, { c: 'x' }), bad('This is a simile because it uses “like”, which compares two things.')]);
  say('The examiner knows the definition. | Explain what this comparison means, in this poem.', null, good('The simile suggests that the music has stopped, because the strings are broken.')); }

exam('Based on PreBac 2026, Part 1', 'Explain the effect of the simile in lines 5 and 6 of “The Darkling Thrush”.', 'Exam question. Explain the effect of the simile in lines five and six of The Darkling Thrush.');
{ const p = passage(['The tangled {1:bine-stems} scored the sky', 'Like strings of {2:broken lyres}'], { src: 'Thomas Hardy, 5–6', gap: [38, 38] });
  p.read();
  say('What is compared? Bine-stems are the stems of a climbing plant. | A lyre is an old instrument with strings. It was played while poetry was sung.', p.tag(1, 'stems of a climbing plant', 'b'), p.tag(2, 'instrument of poetry', 'v'));
  say('Which qualities are transferred? | Broken. Silent. Once able to make music.', null, ls('Transferred: **broken**, **silent**, once able to make music.', 1));
  say('What does this show? | Winter has silenced music and poetry, so the speaker sees no source of comfort.', null, ls('Shows: winter has silenced poetry. **No comfort** is left.', 2));
  scene('Model answer'); say('Now the answer. Name the comparison with a short quotation, then explain it.', tx('Name it, quote it, **explain** it.')); model('Compare', 'Hardy’s simile compares the winter stems to ‘broken lyres’ (6).', 'b'); model('Explain', 'Because the lyre is connected with poetry, the image suggests that poets have nothing left to sing.'); }

remember(['Remember: a comparison transfers qualities. Name them.', 'A comparison **transfers qualities**. Name them.'], ['Ask what is compared, which qualities move across, and what this shows.', 'What is **compared**? Which **qualities**? What does it **show**?'], ['Do not define the device. Explain this image in this poem.', 'Do not define the device. Explain **this** image.']);
