// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 2: non-fiction', 'When the text is a speech');
{ const c = stage(200); say('When the text is a speech. | You will learn how a speech differs from an article, and why the occasion matters.', c.icon('mic-vocal', 150, 100, 130, { c: 'b' }), c.icon('users', 350, 100, 130, { c: 'h' })); }

scene('Read alone, or heard once');
{ const c = stage(250), a = c.box(125, 110, 230, 200, '', { c: 'b' }), b = c.box(375, 110, 230, 200, '', { c: 'h' });
  say('A reader can stop, and read a sentence again. | A listener hears it once, in a group.', [a, c.icon('book-open-text', 125, 80, 90, { c: 'b' }), c.label(125, 168, 'article: read again', { c: 'b' })], [b, c.icon('ear', 375, 80, 90, { c: 'h' }), c.label(375, 168, 'speech: heard once', { c: 'h' })]);
  say('So a speech must be clear at the first hearing, | and easy to remember.', tx('**Clear** at first hearing.'), tx('**Easy to remember.**')); }

scene('Features to look for');
art('repeat:b', 'users:h', 'flag:f');
say('Look for five features. | Repetition of the main idea. | Lists of three. | The words we, you, tonight, and in this room. | Short sentences and pauses. | And a final line that is easy to remember.', null, li('**Repetition** of the main idea'), li('Lists of **three**'), li('“we”, “you”, “tonight”, “in this room”'), li('**Short** sentences and pauses'), li('A **final line** that is easy to remember'));

scene('The occasion');
{ const c = stage(270), B = [['mic-vocal', 'Who speaks?', 'b'], ['ear', 'Who listens?', 'h'], ['scale', 'What will be decided?', 'v']].map(([i, t, k], n) => [c.icon(i, 60, 50 + n * 86, 62, { c: k }), c.box(290, 50 + n * 86, 380, 68, t, { c: k, fs: 25 })]);
  say('The occasion is the event at which the speech is given. | Who speaks? | Who listens? | And what will be decided?', null, ...B);
  say('The phrase our town asks for votes at an election. | At a council meeting, it reminds the councillors that the town does not belong only to them.', ls('“Our town” at an election: **vote for me**'), ls('at a council: the town is **not only yours**'));
  say('And write the speaker and the audience, not the writer and the reader.', tx('Write **the speaker** and **the audience**.')); }

mistake('ear', 'The common mistake is to ignore the listeners.', 'The writer uses repetition.', 'Say what the words do to the people in the room.', 'The repeated ‘It looks like’ forces the councillors to think of real people while they listen.');

exam('Based on PreBac Part 2', 'Explain the opening and the ending of “The last bus”. A nurse speaks to a council that will vote on cancelling a late bus.', 'Exam question. Explain the opening and the ending of The last bus. A nurse speaks to a council that will vote on cancelling a late bus.');
{ const p = passage(['I have {1:eleven minutes} before I have to leave for work …', 'I have {2:a bus to catch}.'], { src: 'first and last lines, written for this course', wrap: 1, size: 27, gap: 16 });
  p.read(0, 2, '«»');
  say('Opening: the speaker has only eleven minutes. | Ending: the speaker leaves, to catch the bus. | So the speech ends because the speaker needs the bus that they are discussing.', p.mark(1, 'b'), p.mark(2, 'h'), tx('The speech ends **because of the bus**.')); }
scene('Model answer');
model('Answer', 'The final sentence, ‘I have a bus to catch’, proves the need for the service in front of the people who may cancel it.');

remember(['Remember: a speech is heard once, so it repeats.', 'A speech is **heard once**, so it repeats.'], ['Name the occasion: who speaks, who listens, and what is decided.', 'The occasion: **who speaks, who listens, what is decided**.'], ['Write the speaker and the audience.', 'Write **the speaker** and **the audience**.']);
