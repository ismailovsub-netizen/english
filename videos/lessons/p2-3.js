// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 2: non-fiction', 'Tone and structure');
{ const c = stage(200); say('Tone and structure. | You will learn why these two come first, and what to look for in each.', stag(.4, c.icon('drama', 120, 100, 120, { c: 'b' }), c.icon('layers', 370, 100, 120, { c: 'v' }))); }

scene('Begin with the whole text');
{ const c = stage(300), F = col3(c, ['<b>1  Tone</b><small>and where it changes</small>', '<b>2  Structure</b><small>from the opening to the ending</small>', '<b>3 and 4  Techniques</b><small>the two or three most important groups</small>'], { h: 88, gap: 12, fs: 25 });
  say('Tone is the attitude of the writer. | Structure is the order of the parts.', tx('**Tone**: the writer’s attitude.'), tx('**Structure**: the order of the parts.'));
  say('Paragraph one is about tone, and where it changes. | Paragraph two is about structure. | Paragraphs three and four are about the most important techniques.', ...F);
  say('This order works, because tone and structure describe the whole text. A single technique is one detail inside it.', null); }

scene('Six things in a structure');
{ const c = stage(500), B = col3(c, ['<b>Opening</b><small>a question, a joke, a scene, a fact</small>', '<b>Shift</b><small>a change of subject, time, tone or person</small>', '<b>Widening</b><small>from one case to a general problem</small>', '<b>Circular</b><small>the ending returns to the beginning</small>', '<b>Delayed information</b><small>something important comes late</small>', '<b>Short sentence</b><small>after several long ones</small>'], { h: 73, gap: 10, fs: 23, cs: 'bhvxfb' });
  say('Look for six things. | The opening: a question, a joke, a scene, or a surprising fact. | A shift: a change of subject, time, tone or person. | Widening: the text moves from one case to a general problem. | A circular structure: the ending returns to the beginning. | Delayed information: something important is given late. | And a short sentence after several long ones, which makes the reader notice it.', null, ...B); }

scene('Tone can change');
{ const c = stage(270), I = [['smile', 'teasing', 'b'], ['eye', 'honest', 'h'], ['meh', 'serious', 'x'], ['heart', 'warm', 'f']].map(([n, t, k], i) => { const b = c.box(65 + i * 123, 110, 106, 150, '', { c: k }); return [b, c.icon(n, 65 + i * 123, 90, 58, { c: k }), c.label(65 + i * 123, 158, t, { c: k })]; });
  say('In the column Nobody gets lost any more, there are four tones. | First the writer teases a teenager. | Then the writer confesses the same fault. | Then the writer is briefly serious. | And the ending is warm.', null, ...I);
  say('The serious point comes only after the jokes, when the reader already likes the writer. | That is the kind of sentence that explains tone.', tx('The serious point comes **after** the jokes, when the reader already likes the writer.')); }

mistake('list-checks', 'The common mistake is to go through the text in order.', 'In paragraph 1 … in paragraph 2 … in paragraph 3 …', 'Following the order of the text leads to summary. | Group your points by idea.', 'The writer gives the serious point only after several jokes, when the reader already likes the speaker.');

exam('Based on PreBac 2026, Part 2', 'Explain how the structure of the column “Nobody gets lost any more” supports its argument.', 'Exam question. Explain how the structure of the column, Nobody gets lost any more, supports its argument.');
{ const c = stage(250), a = c.box(125, 90, 220, 150, '<b>Beginning</b><small>The nephew asks what the sun is for.</small>', { c: 'b', fs: 25 }), b = c.box(375, 90, 220, 150, '<b>End</b><small>The nephew walks without a phone and finds a river.</small>', { c: 'h', fs: 25 });
  say('Step one: compare the first and the last part. | At the start, the nephew does not know what the sun is for. | At the end, he walks without his phone, and finds a river.', null, a, b);
  say('Step two: name the structure. It is circular. | Step three: the effect. The nephew has changed, so the writer’s point is proved by an example.', [c.link(a, b, '', { c: 'f' }), c.label(250, 205, 'circular: the same person returns', { c: 'f' })], tx('Effect: the change **proves the point** by example.')); }
scene('Model answer');
model('Structure', 'The column begins and ends with the nephew. Because he has changed by the end, the reader sees a result and does not have to accept the claim on trust.');

remember(['Remember: tone first, then structure, then techniques.', '**Tone**, then **structure**, then techniques.'], ['Compare the opening with the ending.', 'Compare the **opening** with the **ending**.'], ['Explain why this order works on the reader.', 'Explain **why this order** works on the reader.']);
