// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 2: non-fiction', 'Ethos, logos and pathos');
{ const c = stage(200); say('Ethos, logos and pathos. | You will learn three kinds of reason, how to recognise them, and how to explain why a writer uses one.', stag(.4, c.icon('award', 90, 100, 110, { c: 'b' }), c.icon('brain', 250, 100, 115, { c: 'h' }), c.icon('heart', 410, 100, 110, { c: 'x' }))); }

scene('Three kinds of reason');
{ const c = stage(400), R = [['award', 'Ethos', 'a reason to trust the writer', 'b'], ['brain', 'Logos', 'a reason to think that the claim is true', 'h'], ['heart', 'Pathos', 'makes the audience feel an emotion', 'x']].map(([i, a, b, k], n) => [c.icon(i, 56, 66 + n * 134, 78, { c: k }), c.box(300, 66 + n * 134, 380, 116, `<b>${a}</b><small>${b}</small>`, { c: k, fs: 29 })]);
  say('An appeal is a kind of reason that a writer gives the audience to agree.', tx('**Appeal**: a kind of reason to agree.'));
  say('Ethos is a reason to trust the writer. | Logos is a reason to think that the claim is true. | Pathos makes the audience feel an emotion.', ...R);
  say('Most texts use all three. And one sentence can use more than one.', tx('One sentence can use **more than one**.')); }

scene('How to recognise them');
{ const t = table([['[b:ethos]', 'experience, qualifications, admitting a fault, being fair'], ['[h:logos]', 'facts, numbers, examples, causes and results'], ['[x:pathos]', 'a story about one person, emotive words, humour, fear, guilt']].map(r => r.map(col)), { size: 23 });
  say('For ethos, look for experience, qualifications, admitting a fault, and being fair to the other side. | For logos: facts, numbers, examples, causes and results. | For pathos: a story about one person, emotive words, humour, fear or guilt.', t.row(0), t.row(1), t.row(2));
  say('I was wrong about this for years. | That is ethos. Admitting a mistake makes the writer look honest.', null, ls('“I was wrong about this for years.” [b:Ethos]'));
  say('Four in ten shops on the street are empty. | That is mainly logos: a figure offered as proof.', null, ls('“Four in ten shops are empty.” [h:Logos]')); }

scene('Explain the choice and the order');
{ const c = stage(250), a = c.box(120, 80, 210, 120, '<b>40%</b><small>a number: logos</small>', { c: 'h', fs: 32 }), b = c.box(380, 80, 210, 120, '<b>one person</b><small>a story: pathos</small>', { c: 'x', fs: 27 });
  say('Naming the appeal is only the start. | Ask which appeal is strongest, and why it comes at this point.', null, tx('**Why** this appeal, **here**, for **this** audience?'));
  say('For example, a writer gives a number, | and then tells the story of one person.', a, b);
  say('The reader connects the number with a person, | so the number becomes harder to ignore.', c.link(b, a, '', { c: 'k' }), c.label(250, 190, 'the number now means a person', { c: 'k' })); }

mistake('list-checks', 'The common mistake is to name the appeal, and stop.', 'The writer uses pathos here. The writer also uses logos.', 'Say what the appeal does to this audience, at this moment.', 'The story about one patient makes the listener care about the figure that follows.');

exam('Based on PreBac Part 2', 'Which appeals does the speaker use here, and why? A night nurse speaks to a council that plans to cancel a late bus.', 'Exam question. Which appeals does the speaker use here, and why? A night nurse speaks to a council that plans to cancel a late bus.');
{ const p = passage(['I would only ask what you think it {1:costs} to {2:not have a nurse}.'], { src: '“The last bus”, written for this course', wrap: 1, size: 28 });
  p.read(0, 1, '«»');
  say('Logos: the speaker answers an argument about cost, with another cost.', [p.mark(1, 'h'), ls('[h:Logos]: it answers a cost with **another cost**.')]);
  say('Ethos: the speaker is a nurse, and knows the hospital at night.', ls('[b:Ethos]: the speaker **is** a nurse.'));
  say('Pathos: the listeners imagine being ill, with nobody there.', [p.mark(2, 'x'), ls('[x:Pathos]: they imagine being ill and **alone**.')]); }
scene('Model answer');
model('Answer', 'The question uses the council’s own argument about cost, but the cost it names is a risk to patients, so the listeners feel responsible.');

remember(['Remember: ethos is trust, logos is reason, pathos is emotion.', '**Ethos**: trust. **Logos**: reason. **Pathos**: emotion.'], ['Name the appeal, then explain its effect on this audience.', 'Name it, then explain the effect on **this audience**.'], ['Ask why it comes at this point in the text.', 'Ask why it comes at **this point**.']);
