COURSE.day({
n: 4, icon: '🏫',
title: 'Schule & MYP',
de: 'Was hast du heute?',
theme: 'School subjects, classroom objects, the MYP school day, opinions',
grammarFocus: 'Gender & articles (der/die/das, ein/eine); gender tips; plurals; negation: nicht vs kein',
cando: [
 'I can name school subjects and classroom objects with the right article and plural.',
 'I can say what I have today and what my favourite subject is: Mein Lieblingsfach ist …',
 'I can give an opinion: Wie findest du Mathe? – Ich finde Mathe super / schwer.',
 'I can say no in two ways: Das ist nicht mein Heft. Ich habe kein Lineal.'
],
warmup: `<p><b>Hobby speed-round:</b> Read each prompt, answer out loud in a full sentence (verb in 2nd position!), then press 🔊.</p>
<div class="row" style="margin:8px 0">
<span class="tag" data-say="Am Samstag spiele ich Fußball.">Saturday – football</span>
<span class="tag" data-say="Ich höre gern Musik.">like – music</span>
<span class="tag" data-say="Ich tanze nicht gern.">not like – dance</span>
<span class="tag" data-say="Manchmal koche ich.">sometimes – cook</span></div>`,
fact: 'In most German states school starts very early – often at <b>7:45 or 8:00</b> – and many students go home at lunchtime. Grades go from <b>1 (sehr gut)</b> to <b>6 (ungenügend)</b> – so a 1 is the best! In Switzerland it’s the opposite: 6 is the best grade.',
vocab: `
die|Schule|Schulen|school|Die Schule beginnt um acht.|School starts at eight.
die|Klasse|Klassen|class; year group|Ich bin in der Klasse 8.|I’m in Year 8 / Grade 8.
das|Fach|Fächer|(school) subject|Welche Fächer hast du heute?|Which subjects do you have today?
das|Lieblingsfach|Lieblingsfächer|favourite subject|Mein Lieblingsfach ist Sport.|My favourite subject is PE.
-|Mathe|subject (das)|maths|Mathe ist schwer.|Maths is hard.
-|Deutsch|subject (das)|German (language, subject)|Deutsch macht Spaß.|German is fun.
-|Englisch|subject (das)|English|Ich habe heute Englisch.|I have English today.
pl|Naturwissenschaften|–|sciences|Naturwissenschaften sind interessant.|Sciences are interesting.
-|Geschichte|subject (die)|history|Geschichte finde ich spannend.|I find history exciting.
-|Kunst|subject (die)|art|Kunst ist mein Lieblingsfach.|Art is my favourite subject.
-|Musik|subject (die)|music (subject)|In Musik singen wir.|In music we sing.
-|Informatik|subject (die)|computer science|Informatik ist cool.|Computer science is cool.
das|Design|–|design (MYP subject)|In Design machen wir ein Projekt.|In design we’re doing a project.
der|Stundenplan|Stundenpläne|timetable|Der Stundenplan ist voll.|The timetable is full.
die|Stunde|Stunden|lesson; hour|Die Stunde dauert 45 Minuten.|The lesson lasts 45 minutes.
die|Pause|Pausen|break|Die Pause ist um zehn.|Break is at ten.
die|Hausaufgabe|Hausaufgaben|homework (task)|Ich mache Hausaufgaben.|I’m doing homework.
der|Test|Tests|test|Morgen haben wir einen Test.|Tomorrow we have a test.
das|Projekt|Projekte|project|Das Projekt ist für das MYP.|The project is for the MYP.
die|Note|Noten|grade, mark|Ich habe eine gute Note.|I have a good grade.
der|Schüler|Schüler|(male) student, pupil|Der Schüler ist neu.|The student is new.
die|Schülerin|Schülerinnen|(female) student, pupil|Die Schülerin heißt Mia.|The student is called Mia.
das|Klassenzimmer|Klassenzimmer|classroom|Das Klassenzimmer ist groß.|The classroom is big.
die|Tafel|Tafeln|board|Der Lehrer schreibt an die Tafel.|The teacher writes on the board.
der|Tisch|Tische|table, desk|Das Buch liegt auf dem Tisch.|The book is on the table.
der|Stuhl|Stühle|chair|Der Stuhl ist kaputt.|The chair is broken.
der|Kuli|Kulis|ballpoint pen|Hast du einen Kuli?|Do you have a pen?
der|Bleistift|Bleistifte|pencil|Ich brauche einen Bleistift.|I need a pencil.
das|Heft|Hefte|exercise book|Das ist mein Heft.|That is my exercise book.
das|Lineal|Lineale|ruler|Hast du ein Lineal?|Do you have a ruler?
die|Schere|Scheren|scissors|Die Schere ist hier.|The scissors are here.
der|Radiergummi|Radiergummis|rubber, eraser|Mein Radiergummi ist weg.|My rubber is gone.
die|Tasche|Taschen|bag|Meine Tasche ist schwer.|My bag is heavy.
der|Laptop|Laptops|laptop|Wir arbeiten mit dem Laptop.|We work with the laptop.
das|Wörterbuch|Wörterbücher|dictionary|Ich brauche ein Wörterbuch.|I need a dictionary.
-|brauchen|ich brauche, du brauchst|to need|Ich brauche eine Schere.|I need scissors.
-|lernen|ich lerne, du lernst|to learn; to study|Wir lernen Deutsch.|We’re learning German.
-|finden|ich finde, du findest, er findet|to find; to think (opinion)|Wie findest du Mathe?|What do you think of maths?
-|beginnen|ich beginne, du beginnst|to begin|Die Schule beginnt um acht.|School begins at eight.
-|schreiben|ich schreibe, du schreibst|to write|Wir schreiben einen Test.|We’re writing a test.
-|einfach|adjective|easy, simple|Englisch ist einfach.|English is easy.
-|schwer|adjective|difficult; heavy|Physik ist schwer.|Physics is difficult.
-|interessant|adjective|interesting|Geschichte ist interessant.|History is interesting.
-|neu|adjective|new|Ich bin neu hier.|I’m new here.
-|kein / keine|negative article|no, not a, not any|Ich habe kein Lineal.|I don’t have a ruler.
`,
vocabNote: 'School subjects are usually used <b>without an article</b> (Ich habe Mathe). Their gender is shown in brackets just for reference.',
grammar: [
{ title: 'der, die, das – and ein, eine', html: `
<div class="tablewrap"><table><tr><th></th><th class="art-der">masculine</th><th class="art-die">feminine</th><th class="art-das">neuter</th><th class="art-pl">plural</th></tr>
<tr><td>the</td><td data-say="der Stuhl">der Stuhl</td><td data-say="die Tasche">die Tasche</td><td data-say="das Heft">das Heft</td><td data-say="die Stühle">die Stühle</td></tr>
<tr><td>a / an</td><td data-say="ein Stuhl">ein Stuhl</td><td data-say="eine Tasche">eine Tasche</td><td data-say="ein Heft">ein Heft</td><td>– Stühle</td></tr>
<tr><td>not a / no</td><td>kein Stuhl</td><td>keine Tasche</td><td>kein Heft</td><td>keine Stühle</td></tr></table></div>
<p><b>Gender clues</b> (they work most of the time):</p>
<ul><li><span class="art-die">die</span>: words ending in <b>-e</b> (Tasche, Schere, Pause), <b>-ung, -heit, -keit, -schaft, -ion, -tät, -in</b> (Schülerin)</li>
<li><span class="art-der">der</span>: male people, days, months, seasons, words ending in <b>-er</b> for people (Lehrer, Schüler)</li>
<li><span class="art-das">das</span>: <b>-chen, -lein</b> (Mädchen!), <b>-um</b> (Museum), most words from verbs (das Essen, das Lernen)</li>
<li>In compound words the <b>last word</b> decides: der Stunde<b>nplan</b> (der Plan), das Klassen<b>zimmer</b> (das Zimmer).</li></ul>` },
{ title: 'Plurals – 5 main patterns', html: `
<div class="tablewrap"><table><tr><th>pattern</th><th>examples</th></tr>
<tr><td><b>-e</b> (often + umlaut)</td><td>der Tisch → die Tisch<b>e</b> · der Stuhl → die St<b>ü</b>hl<b>e</b></td></tr>
<tr><td><b>-(e)n</b> (most feminine words)</td><td>die Tasche → die Tasche<b>n</b> · die Schülerin → die Schülerin<b>nen</b></td></tr>
<tr><td><b>-er</b> (+ umlaut where possible)</td><td>das Fach → die F<b>ä</b>ch<b>er</b> · das Buch → die B<b>ü</b>ch<b>er</b></td></tr>
<tr><td><b>no ending</b> (often -er, -el, -en words; sometimes umlaut)</td><td>der Lehrer → die Lehrer · das Zimmer → die Zimmer · der Vater → die V<b>ä</b>ter</td></tr>
<tr><td><b>-s</b> (foreign words, words ending in a vowel)</td><td>der Laptop → die Laptop<b>s</b> · der Kuli → die Kuli<b>s</b></td></tr></table></div>
<div class="tip">The plural article is <b>always die</b>. Learn every noun as a set of three: <i>der Stuhl, die Stühle</i>.</div>` },
{ title: 'nicht or kein?', html: `
<p><b>kein</b> negates a noun that would have <b>ein</b> or <b>no article</b>:</p>
<p data-say="Ich habe kein Lineal.">Ich habe ein Lineal. → Ich habe <b>kein</b> Lineal.</p>
<p data-say="Wir haben keine Hausaufgaben.">Wir haben Hausaufgaben. → Wir haben <b>keine</b> Hausaufgaben.</p>
<p><b>nicht</b> negates everything else – verbs, adjectives, names, nouns with der/die/das or mein:</p>
<p data-say="Mathe ist nicht schwer.">Mathe ist <b>nicht</b> schwer. · Das ist <b>nicht</b> mein Heft. · Ich tanze <b>nicht</b>.</p>
<div class="tip">With <b>haben</b> and masculine nouns: <i>Ich habe <b>einen</b> Kuli → Ich habe <b>keinen</b> Kuli</i> (accusative – tomorrow’s topic!).</div>` }
],
conj: [
 ['brauchen', 'to need', 'brauche|brauchst|braucht|brauchen|braucht|brauchen', 'Regular verb.'],
 ['finden', 'to find / think', 'finde|findest|findet|finden|findet|finden', 'Stem ends in d → extra e: du findest, er findet, ihr findet.'],
 ['lernen', 'to learn', 'lerne|lernst|lernt|lernen|lernt|lernen', 'Regular verb.']
],
fill: [
 ['___ Stuhl ist kaputt. (the)', 'Der', 'der Stuhl.'],
 ['___ Tasche ist schwer. (the)', 'Die', 'Words ending in -e are mostly feminine: die Tasche.'],
 ['___ Mädchen heißt Lea. (the)', 'Das', '-chen words are always neuter: das Mädchen.'],
 ['Das ist ___ Lineal. (a)', 'ein', 'das Lineal → ein.'],
 ['Das ist ___ Schere. (a)', 'eine', 'die Schere → eine.'],
 ['Plural: der Tisch → die ___', 'Tische', 'der Tisch – die Tische.'],
 ['Plural: das Fach → die ___', 'Fächer', 'das Fach – die Fächer (umlaut + er).'],
 ['Plural: die Schülerin → die ___', 'Schülerinnen', '-in → -innen.'],
 ['Wir haben heute ___ Hausaufgaben. (no)', 'keine', 'Plural noun without article → keine.'],
 ['Mathe ist ___ einfach. (not)', 'nicht', 'Adjective → nicht.'],
 ['Das ist ___ Heft. (not a)', 'kein', 'ein Heft → kein Heft.'],
 ['Wie ___ du Kunst? (finden)', 'findest', 'du findest – extra e after d.']
],
order: [
 ['Mein|^Lieblingsfach|ist|^Kunst.', 'Simple statement: subject – verb – rest.'],
 ['Wie|findest|du|^Mathe?', 'W-question: verb in position 2.'],
 ['Heute|habe|ich|^Englisch|und|^Sport.', 'Heute first → verb → subject.'],
 ['Ich|habe|kein|^Lineal.', 'kein replaces ein.'],
 ['Die|^Pause|beginnt|um|zehn.', 'Subject – verb – time.'],
 ['Das|ist|nicht|mein|^Heft.', 'nicht before mein + noun.']
],
pron: { title: 'Umlauts ä, ö, ü', html: `
<div class="tablewrap"><table><tr><th>letter</th><th>how to make it</th><th>examples</th></tr>
<tr><td>ä</td><td>like “e” in <i>bed</i> (or long like <i>air</i>)</td><td data-say="Fächer, Väter, Mädchen">Fächer, Väter, Mädchen</td></tr>
<tr><td>ö</td><td>say “e” (as in <i>day</i>) but round your lips like for “o”</td><td data-say="hören, schön, Töchter">hören, schön, Töchter</td></tr>
<tr><td>ü</td><td>say “ee” but round your lips like for “oo”</td><td data-say="Stühle, Bücher, Schüler, fünf">Stühle, Bücher, Schüler, fünf</td></tr></table></div>
<div class="tip">Minimal pairs – listen and repeat: <span data-say="schon">schon</span> / <span data-say="schön">schön</span> · <span data-say="Stuhl">Stuhl</span> / <span data-say="Stühle">Stühle</span> · <span data-say="Buch">Buch</span> / <span data-say="Bücher">Bücher</span>. No keyboard? Write ae, oe, ue.</div>`,
 words: ['die Fächer', 'die Stühle', 'die Bücher', 'Der Schüler hört Musik.', 'Das ist schön.', 'fünf Schülerinnen', 'Mein Lieblingsfach ist Kunst.', 'Ich habe kein Wörterbuch.'] },
reading: { title: 'Ein Tag an der Internationalen Schule', intro: 'An article from a school magazine.',
 text: `Die Internationale Schule in Hamburg hat 800 Schülerinnen und Schüler aus 50 Ländern. Die Schüler lernen im MYP acht Fächer: zum Beispiel Sprachen, Mathe, Naturwissenschaften, Kunst, Design und Sport.

Der Unterricht beginnt um acht Uhr. Eine Stunde dauert 50 Minuten. Um zehn Uhr ist die große Pause. Viele Schüler spielen dann Basketball oder sie sitzen in der Cafeteria.

Die Klassenzimmer sind modern: Jeder Schüler hat einen Laptop. Es gibt keine Tafeln – die Lehrer haben ein Smartboard. Aber Hefte und Kulis brauchen die Schüler trotzdem!

Die Schule ist um halb vier aus. Dann gibt es AGs: Theater, Robotik, Chor oder Fußball.`,
 glossary: 'der Unterricht = lessons · dauern = to last · es gibt = there is/are · trotzdem = anyway · die AG = after-school club',
 qs: [
  ['How many subjects do MYP students have?', ['five', 'eight', 'fifty'], 1, '„… lernen im MYP acht Fächer.“'],
  ['How long is a lesson?', ['45 minutes', '50 minutes', 'one hour'], 1, '„Eine Stunde dauert 50 Minuten.“'],
  ['What is NOT in the classrooms?', ['laptops', 'boards (Tafeln)', 'smartboards'], 1, '„Es gibt keine Tafeln.“'],
  ['When does school finish?', ['at 3:30', 'at 4:30', 'at 3:00'], 0, '„halb vier“ = half (an hour) to four = 3:30!'],
  ['What is an „AG“?', ['a test', 'an after-school club', 'a break'], 1, 'Theater, Robotik, Chor oder Fußball – clubs after school.']
 ]},
writing: { task: '<b>Meine Schule.</b> Write a message to a new German pen-friend about your school: which year you are in, which subjects you have, your favourite subject and why, one subject you don’t like, and what you need for school. Use <i>kein/keine</i> once and <i>nicht</i> once.', words: '50–70',
 model: 'Hallo Jan! Ich bin in Klasse 8 an einer internationalen Schule. Wir haben viele Fächer: Mathe, Englisch, Deutsch, Naturwissenschaften, Geschichte, Design und Sport. Mein Lieblingsfach ist Informatik. Ich finde Informatik spannend. Geschichte finde ich nicht so interessant. Wir haben viele Hausaufgaben, aber am Freitag haben wir keine Tests. Ich brauche immer meinen Laptop. Und du?',
 checklist: ['Every noun has a capital letter.', 'kein + noun; nicht + adjective/verb.', 'Opinions: Ich finde … interessant / schwer / einfach.', 'Verb in position 2.'] },
speaking: [
 ['Was ist dein Lieblingsfach?', 'Mein Lieblingsfach ist Sport.'],
 ['Wie findest du Mathe?', 'Ich finde Mathe schwer, aber interessant.'],
 ['Was hast du am Montag?', 'Am Montag habe ich Englisch, Mathe und Kunst.'],
 ['Hast du viele Hausaufgaben?', 'Ja, ich habe jeden Tag Hausaufgaben.'],
 ['Was brauchst du für die Schule?', 'Ich brauche einen Laptop, ein Heft und einen Kuli.'],
 ['Wann beginnt deine Schule?', 'Meine Schule beginnt um acht Uhr.']
],
say: ['Mein Lieblingsfach ist Kunst.', 'Ich finde Mathe schwer.', 'Ich habe kein Lineal.', 'Die Stühle und die Tische.', 'Wir haben heute keine Hausaufgaben.', 'Das ist nicht mein Heft.'],
quiz: [
 ['Which article? ___ Tasche', ['der', 'die', 'das'], 1, 'Words in -e are usually feminine: die Tasche.'],
 ['Which article? ___ Mädchen', ['der', 'die', 'das'], 2, '-chen → always das.'],
 ['Which article? ___ Stundenplan', ['der', 'die', 'das'], 0, 'The last part decides: der Plan → der Stundenplan.'],
 ['Plural of „der Stuhl“:', ['die Stuhls', 'die Stühle', 'die Stuhlen'], 1, 'der Stuhl – die Stühle.'],
 ['Plural of „die Pause“:', ['die Pausen', 'die Pauses', 'die Päuse'], 0, 'Feminine in -e → -n.'],
 ['The plural article is always…', ['der', 'die', 'das'], 1, 'All plurals use die.'],
 ['“I don’t have a ruler.”', ['Ich habe nicht Lineal.', 'Ich habe kein Lineal.', 'Ich nicht habe ein Lineal.'], 1, 'ein + noun → kein.'],
 ['“German is not hard.”', ['Deutsch ist kein schwer.', 'Deutsch ist nicht schwer.', 'Deutsch nicht ist schwer.'], 1, 'Adjectives are negated with nicht.'],
 ['Wie ___ du Geschichte?', ['findst', 'findest', 'finden'], 1, 'Stem ends in d → du findest.'],
 ['„halb vier“ is…', ['4:30', '3:30', '3:04'], 1, 'halb vier = half way to four = 3:30.'],
 ['„schwer“ can mean…', ['easy and light', 'difficult and heavy', 'new'], 1, 'schwer = difficult / heavy.'],
 ['Which word has the ü sound?', ['Schule', 'Schüler', 'Stuhl'], 1, 'Schüler has ü; Schule and Stuhl have a plain u.']
]
});
