// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Reading and writing', 'Linking words and style');
{ const c = stage(200); say('Linking words and style. | You will learn to choose the linking word that names the real relationship, and to write exact, formal sentences.', c.icon('link-2', 250, 100, 170, { c: 'f' })); }

scene('What a linking word does');
{ const c = stage(260), a = c.box(100, 60, 180, 90, 'Milton is ugly.', { c: 'b', fs: 22 }), b = c.box(400, 60, 180, 90, 'Margaret stays.', { c: 'h', fs: 22 }), l = c.box(250, 190, 200, 62, '', { c: 'f', solid: 1, fs: 24 });
  say('A linking word tells the reader how one idea is related to the one before it.', [a, b]);
  say('Take these two ideas. | Milton is ugly, therefore Margaret stays. The word therefore is wrong, because the first idea is not the reason.', null, [l.to({ s: 'therefore' }, .01), l, after(.6, bad('Milton is ugly, **therefore** Margaret stays.'))]);
  say('Milton is ugly. Even so, Margaret stays. | Now the link names the real relationship: a contrast.', [l.to({ s: 'even so' }, .01), l.pulse(), good('Milton is ugly. **Even so**, Margaret stays.')], null); }

scene('Choose by relationship');
{ const t = table([['same', 'similarly, likewise'], ['different', 'whereas, by contrast'], ['add', 'moreover, in addition'], ['limit', 'although, admittedly'], ['result', 'therefore, consequently'], ['judge', 'ultimately, on balance']].map(r => [`<span style="color:#ffb27a">${r[0]}</span>`, r[1]]), { size: 23 });
  say('For two things that are the same: similarly, likewise. | Different: whereas, by contrast. | To add: moreover, in addition. | To admit a limit: although, admittedly. | For a result: therefore, consequently. | For a final judgement: ultimately, on balance.', ...[0, 1, 2, 3, 4, 5].map(i => t.row(i)));
  say('In a comparison, whereas is the most useful word, | because it puts both texts in one sentence.', t.hot(1, 1, 'h'), tx('**Whereas** puts both texts in one sentence.')); }

scene('More exact than “shows”');
{ const c = stage(420), B = col3(c, ['<b>reveals</b><small>makes something hidden known</small>', '<b>implies</b><small>suggests without saying directly</small>', '<b>undermines</b><small>makes something less believable</small>', '<b>exposes</b><small>makes something shameful visible</small>', '<b>foreshadows</b><small>gives a sign of a later event</small>'], { h: 74, gap: 9, fs: 23 });
  say('Replace shows with a more exact verb. | Reveals: makes something hidden known. | Implies: suggests, without saying directly. | Undermines: makes something weaker, or less believable. | Exposes: makes something shameful visible. | Foreshadows: gives a sign of a later event.', null, ...B);
  say('For example, Brabantio’s warning in act one foreshadows Othello’s jealousy in act three.', [B[4].pulse(), tx('Brabantio’s warning **foreshadows** Othello’s jealousy.')]); }

scene('Rules of style'); art('clock:b', 'user:h', 'pen-line:v');
say('Use the present tense. | Gaskell describes. Othello believes.', null, ls('**Present tense**: Gaskell describes.', 1));
say('Do not use I, my, or in my opinion.', ls('No “I”, “my” or “in my opinion”.', 2));
say('For the voice in a poem, write the speaker.', ls('The voice in a poem: **the speaker**.', 3));
say('Underline the titles of plays and novels. | Put titles of poems and articles in quotation marks.', ls('<u>Othello</u>, <u>North and South</u>', 4), ls('“London”, “The Darkling Thrush”', 5));

mistake('thumbs-up', 'The common mistake is praise in place of analysis.', 'Gaskell brilliantly uses an amazing metaphor.', 'You explain what the writing does. | You do not say how good it is.', 'Gaskell’s comparison with lead makes the smoke seem heavy and poisonous.');

exam('Exam skill, all parts', 'Improve this sentence: “The writer showed Milton is bad and it made me sad.”', 'Exam skill. Improve this sentence. The writer showed Milton is bad, and it made me sad.');
say('First: present tense, and a name. | Gaskell shows Milton.', null, ls('The writer showed → **Gaskell shows**', 1));
say('Second: a more exact verb. | Implies.', null, ls('shows → **implies**', 2));
say('Third: a quotation in place of the word bad.', ls('bad → **‘lead-coloured’**', 3));
say('Fourth: the effect, without me.', ls('it made me sad → **the reader expects** …', 4));
scene('Model answer');
model('Improved', 'Gaskell’s first description of Milton as a ‘lead-coloured’ cloud (Ch. 7) implies that the town is unhealthy, so the reader expects Margaret to suffer there.');

remember(['Remember: choose the linking word that names the real relationship.', 'The linking word names the **real relationship**.'], ['Use an exact verb, in the present tense.', 'Exact **verb**, **present** tense.'], ['Explain the effect. Do not praise the writer.', '**Explain** the effect. Do not praise.']);
