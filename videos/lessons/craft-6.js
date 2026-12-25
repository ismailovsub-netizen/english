// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Reading and writing', 'Introduction and conclusion');
{ const c = stage(200); say('Introduction and conclusion. | You will learn what each one must contain, and what to leave out.', stag(.5, c.icon('door-open', 140, 100, 140, { c: 'b' }), c.icon('flag', 360, 100, 130, { c: 'v' }))); }

scene('What each one must do');
{ const c = stage(400), a = c.poly([[20, 20], [480, 20], [330, 180], [170, 180]], { c: 'b', op: .2 }), b = c.poly([[170, 220], [330, 220], [480, 380], [20, 380]], { c: 'v', op: .2 });
  say('The introduction begins with the general idea, | then it names the texts, | and it ends with your thesis.', [a, c.label(250, 48, 'general idea', { c: 'k' })], c.label(250, 100, 'the two texts', { c: 'k' }), c.label(250, 152, 'thesis', { c: 'b' }));
  say('The conclusion goes in the other direction. | It begins with your final answer, | then what each writer shows, | then why it matters outside the books.', b, c.label(250, 248, 'answer', { c: 'v' }), c.label(250, 300, 'what each writer shows', { c: 'k' }), c.label(250, 352, 'why it matters', { c: 'k' }));
  say('So the introduction moves from general to exact, and the conclusion from exact to general.', tx('Introduction: general → exact. Conclusion: exact → general.')); }

scene('The introduction'); art('lightbulb:b', 'book-open:f', 'target:h');
say('Write three sentences. | One: state the idea in the question. | Two: name both writers in full, both titles, and the situation that you will discuss. | Three: give your thesis.', null, ls('The **idea** in the question', 1), ls('Both **writers** and **titles**, and the situation', 2), ls('Your **thesis**', 3));
say('Do not analyse a quotation here. | Write William Shakespeare once, and then Shakespeare. Never William.', bad('a quotation with analysis'), tx('First **William Shakespeare**, then **Shakespeare**.'));

scene('The conclusion'); art('check:h', 'split:f', 'users:v');
say('Answer the question again, in new words. | Say what the difference between the texts shows. | Say what this means for people in general.', ls('**Answer** again, in new words', 1), ls('What the **difference** shows', 2), ls('What it means for **people**', 3));
say('Leave out new evidence, the word I, and a list of your paragraphs. | New evidence cannot be analysed here, and a list says nothing new.', [bad('new evidence'), after(.8, bad('“I think”')), after(1.6, bad('a list of your paragraphs'))], null);

mistake('megaphone', 'The common mistake is to announce the essay.', 'In this essay I am going to talk about belonging in two texts.', 'The examiner knows that it is an essay. | Begin with the idea.', 'People often assume that they belong in the place where they were born.');

exam('Based on PreBac Part 3', 'Do people or places matter more for belonging? Write an introduction and a conclusion.', 'Exam question. Do people, or places, matter more for belonging? Write an introduction and a conclusion.');
say('First decide your answer. | In both books, a new place starts the change, | but other people decide whether it lasts.', null, ls('Place **begins** belonging.'), ls('People **decide** whether it lasts.'));
scene('Model introduction');
model('Idea', 'People often assume that they belong in the place where they were born.', 'b');
model('Texts', 'William Shakespeare’s Othello and Elizabeth Gaskell’s North and South test this idea by moving their main characters to a new place.', 'f');
model('Thesis', 'Both writers suggest that people matter more than places, but Othello finds nobody he can safely trust, while Margaret slowly gains friends.', 'h');
scene('Model conclusion');
model('Answer', 'Place can begin belonging, but other people decide whether it lasts.', 'h');
model('Both texts', 'Othello is employed without being accepted, and Margaret is accepted because she and Milton’s people learn to understand each other.', 'f');
model('Why it matters', 'The difference still matters wherever a community needs workers but does not welcome them.', 'v');

remember(['Remember the introduction: idea, texts, thesis.', 'Introduction: **idea, texts, thesis**.'], ['The conclusion: answer, difference, why it matters.', 'Conclusion: **answer, difference, why it matters**.'], ['No announcement at the beginning, and no new evidence at the end.', 'No announcement. No new evidence at the end.']);
