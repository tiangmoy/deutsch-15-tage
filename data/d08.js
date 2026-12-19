COURSE.day({
n: 8, icon: '🏅',
title: 'Uhrzeit & A1-Test',
de: 'Wie spät ist es?',
theme: 'Telling the time, making plans, the cinema – plus a full A1 review and mock test',
grammarFocus: 'Time: um, am, im, von … bis; word order review: V2, inversion, time – manner – place',
blocks: [
 { id: 'warm', min: 15 },
 { id: 'vocab', min: 25 },
 { id: 'gram', min: 30 },
 { id: 'listen', min: 20 },
 { id: 'mock', icon: '🏅', name: 'A1 mock test (Lesen, Hören, Schreiben, Sprechen)', min: 75 },
 { id: 'quiz', min: 15 }
],
cando: [
 'I can ask and tell the time, formally (15:45 Uhr) and informally (Viertel vor vier).',
 'I can make, accept and refuse an invitation: Hast du Lust? – Ja, gern! / Leider habe ich keine Zeit.',
 'I can build sentences with time – manner – place in the correct order.',
 'I can pass an A1-style test in reading, listening, writing and speaking (target: 60 %+).'
],
warmup: `<p><b>Halfway there!</b> 🎉 Today is review day. Do the spaced-repetition cards below carefully – then today’s short new topic (time), and then the <b>A1 mock test</b>.</p>
<p><b>Modal warm-up</b> – say a full sentence:</p>
<div class="row" style="margin:8px 0">
<span class="tag" data-say="Ich möchte eine Cola bestellen.">möchte – Cola – bestellen</span>
<span class="tag" data-say="Kannst du gut schwimmen?">kannst – gut schwimmen?</span>
<span class="tag" data-say="Wir müssen jetzt gehen.">müssen – jetzt – gehen</span></div>`,
fact: 'Germans are famous for being <b>pünktlich</b> (on time) – being 5 minutes late to a meeting with a teacher is already “late”. Trains are a different story: in 2024 only about <b>62 %</b> of long-distance trains in Germany were on time, while Swiss trains manage over 90 %!',
vocab: `
die|Uhr|Uhren|clock, watch; o’clock|Es ist drei Uhr.|It’s three o’clock.
die|Uhrzeit|Uhrzeiten|(clock) time|Wie ist die Uhrzeit?|What’s the time?
die|Zeit|Zeiten|time|Hast du Zeit?|Do you have time?
die|Minute|Minuten|minute|Der Film dauert 90 Minuten.|The film lasts 90 minutes.
die|Sekunde|Sekunden|second|Warte eine Sekunde!|Wait a second!
das|Viertel|Viertel|quarter|Es ist Viertel nach fünf.|It’s quarter past five.
-|halb|adjective|half (halb vier = 3:30)|Es ist halb vier.|It’s half past three.
-|nach / vor|prepositions (time)|past / to|zehn nach acht · zehn vor acht|ten past eight · ten to eight
der|Tag|Tage|day|Der Tag ist lang.|The day is long.
die|Woche|Wochen|week|Die Woche hat sieben Tage.|The week has seven days.
der|Monat|Monate|month|Der Monat Januar ist kalt.|The month of January is cold.
der|Vormittag|Vormittage|(late) morning|Am Vormittag habe ich Schule.|In the morning I have school.
der|Mittag|Mittage|midday, noon|Um zwölf ist Mittag.|At twelve it’s noon.
der|Nachmittag|Nachmittage|afternoon|Am Nachmittag habe ich Zeit.|In the afternoon I’m free.
die|Nacht|Nächte|night|Gute Nacht!|Good night!
-|morgens / abends|adverbs|in the morning(s) / evening(s)|Abends sehe ich fern.|In the evenings I watch TV.
-|heute|adverb|today|Heute habe ich keine Zeit.|Today I don’t have time.
-|morgen|adverb|tomorrow|Bis morgen!|See you tomorrow!
-|gestern|adverb|yesterday|Gestern war Sonntag.|Yesterday was Sunday.
-|übermorgen|adverb|the day after tomorrow|Übermorgen ist Silvester.|The day after tomorrow is New Year’s Eve.
-|jetzt|adverb|now|Ich muss jetzt gehen.|I have to go now.
-|später|adverb|later|Bis später!|See you later!
-|früh|adjective|early|Ich stehe früh auf.|I get up early.
-|spät|adjective|late|Wie spät ist es?|What time is it?
-|pünktlich|adjective|on time|Sei bitte pünktlich!|Please be on time!
-|wann?|question word|when?|Wann beginnt der Film?|When does the film start?
-|um|preposition (+ clock time)|at|Um acht Uhr.|At eight o’clock.
-|von … bis|prepositions|from … to|Von neun bis fünf.|From nine to five.
-|leider|adverb|unfortunately|Leider kann ich nicht.|Unfortunately I can’t.
-|schade|interjection|what a pity|Schade!|What a pity!
das|Kino|Kinos|cinema|Wir gehen ins Kino.|We’re going to the cinema.
der|Actionfilm|Actionfilme|action film|Der Actionfilm ist spannend.|The action film is exciting.
die|Komödie|Komödien|comedy|Die Komödie ist lustig.|The comedy is funny.
das|Ticket|Tickets|ticket|Ich kaufe zwei Tickets.|I’m buying two tickets.
das|Popcorn|–|popcorn|Popcorn ist im Kino teuer.|Popcorn is expensive at the cinema.
der|Termin|Termine|appointment|Ich habe um drei einen Termin.|I have an appointment at three.
die|Lust|–|desire (Lust haben = to feel like)|Hast du Lust auf Kino?|Do you feel like going to the cinema?
-|dauern|es dauert|to last|Wie lange dauert der Film?|How long does the film last?
-|treffen|ich treffe, du triffst, er trifft|to meet|Wir treffen uns um drei.|We’re meeting at three.
-|warten|ich warte, du wartest|to wait|Ich warte vor dem Kino.|I’m waiting in front of the cinema.
-|laufen|ich laufe, du läufst, er läuft|to run; to be showing (film)|Der Film läuft um acht.|The film is on at eight.
-|schlafen|ich schlafe, du schläfst, er schläft|to sleep|Am Sonntag schlafe ich lange.|On Sunday I sleep in.
-|mitkommen|ich komme mit|to come along|Kommst du mit?|Are you coming along?
`,
grammar: [
{ title: 'Telling the time', html: `
<div class="tablewrap"><table><tr><th>clock</th><th>informal (everyday)</th><th>formal (timetables, 24 h)</th></tr>
<tr><td>8:00</td><td data-say="acht Uhr">acht (Uhr)</td><td>acht Uhr</td></tr>
<tr><td>8:10</td><td data-say="zehn nach acht">zehn <b>nach</b> acht</td><td>acht Uhr zehn</td></tr>
<tr><td>8:15</td><td data-say="Viertel nach acht">Viertel <b>nach</b> acht</td><td>acht Uhr fünfzehn</td></tr>
<tr><td>8:30</td><td data-say="halb neun">⚠ <b>halb neun</b> (half <i>to</i> nine!)</td><td>acht Uhr dreißig</td></tr>
<tr><td>8:45</td><td data-say="Viertel vor neun">Viertel <b>vor</b> neun</td><td>acht Uhr fünfundvierzig</td></tr>
<tr><td>8:50</td><td data-say="zehn vor neun">zehn <b>vor</b> neun</td><td>acht Uhr fünfzig</td></tr>
<tr><td>20:20</td><td data-say="zwanzig nach acht">zwanzig nach acht (abends)</td><td data-say="zwanzig Uhr zwanzig">zwanzig Uhr zwanzig</td></tr></table></div>
<p>Questions: <i data-say="Wie spät ist es?">Wie spät ist es?</i> / <i>Wie viel Uhr ist es?</i> → Es ist … · <i data-say="Um wie viel Uhr beginnt der Film?">Wann / Um wie viel Uhr beginnt der Film?</i> → <b>Um</b> …</p>` },
{ title: 'Time prepositions: um, am, im, von … bis', html: `
<div class="tablewrap"><table><tr><th>um</th><td>clock times</td><td>um 8 Uhr, um halb vier, um Mitternacht</td></tr>
<tr><th>am</th><td>days, parts of the day, dates</td><td>am Montag, am Wochenende, am Abend, am 24. Dezember (⚠ <b>in der Nacht</b>)</td></tr>
<tr><th>im</th><td>months, seasons</td><td>im Januar, im Sommer, im Winter</td></tr>
<tr><th>von … bis</th><td>from … until</td><td>von 9 bis 17 Uhr, von Montag bis Freitag</td></tr></table></div>` },
{ title: 'Word order review: V2 and time – manner – place', html: `
<p><b>1. The verb is always in position 2</b> in statements (if something else is first, the subject follows the verb).</p>
<p><b>2. In the middle of the sentence the order is: time → manner → place</b> (<i>wann? – wie? – wo/wohin?</i>):</p>
<div class="tablewrap"><table><tr><th>1</th><th>verb</th><th>subject</th><th>time</th><th>manner</th><th>place</th></tr>
<tr><td>Ich</td><td><b>fahre</b></td><td>–</td><td>morgen</td><td>mit dem Bus</td><td>ins Kino.</td></tr>
<tr><td>Morgen</td><td><b>fahre</b></td><td>ich</td><td>–</td><td>mit dem Bus</td><td>ins Kino.</td></tr>
<tr><td>Wir</td><td><b>treffen</b></td><td>uns</td><td>um drei</td><td>–</td><td>vor dem Kino.</td></tr></table></div>
<div class="tip">English says “I go to the cinema by bus tomorrow” (place – manner – time). German turns it around: <b>Te – Ka – Mo – Lo</b> (temporal, kausal, modal, lokal) = <b>when – why – how – where</b>.</div>
<p><b>3. Questions:</b> W-question → verb in position 2 (<i>Wann <b>kommst</b> du?</i>) · yes/no → verb first (<i><b>Kommst</b> du mit?</i>) · modal → infinitive at the end (<i>Kannst du morgen <b>kommen</b>?</i>).</p>` }
],
conj: [
 ['treffen', 'to meet', 'treffe|triffst|trifft|treffen|trefft|treffen', 'e → i, and double f: du triffst, er trifft.'],
 ['schlafen', 'to sleep', 'schlafe|schläfst|schläft|schlafen|schlaft|schlafen', 'a → ä in du / er forms.'],
 ['laufen', 'to run', 'laufe|läufst|läuft|laufen|lauft|laufen', 'au → äu: du läufst, er läuft.']
],
fill: [
 ['8:30 – Es ist ___ neun.', 'halb', 'halb neun = half to nine = 8:30.'],
 ['7:45 – Es ist Viertel ___ acht.', 'vor', 'Viertel vor acht = 7:45.'],
 ['6:20 – Es ist zwanzig ___ sechs.', 'nach', 'zwanzig nach sechs.'],
 ['Der Film beginnt ___ acht Uhr.', 'um', 'Clock time → um.'],
 ['Wir treffen uns ___ Samstag.', 'am', 'Days → am.'],
 ['___ Sommer fahren wir nach Italien.', 'Im', 'Seasons → im.'],
 ['Die Schule ist von acht ___ drei.', 'bis', 'von … bis.'],
 ['Er ___ seine Freunde im Park. (treffen)', 'trifft', 'er trifft.'],
 ['Am Sonntag ___ ich lange. (schlafen)', 'schlafe', 'ich schlafe (no change with ich).'],
 ['Hast du ___ auf Kino? (desire)', 'Lust', 'Lust haben auf = to feel like.'],
 ['___ habe ich keine Zeit. (unfortunately)', 'Leider', 'leider = unfortunately.'],
 ['Wie ___ ist es? (late)', 'spät', 'Wie spät ist es? = What time is it?']
],
order: [
 ['Ich|fahre|morgen|mit|dem|^Bus|ins|^Kino.', 'Time (morgen) – manner (mit dem Bus) – place (ins Kino).'],
 ['Morgen|fahre|ich|mit|dem|^Bus|ins|^Kino.', 'Time first → inversion: verb – subject.'],
 ['Wir|treffen|uns|um|drei|vor|dem|^Kino.', 'Time before place.'],
 ['Wann|beginnt|der|^Film?', 'W-question: verb in position 2.'],
 ['Kommst|du|am|^Samstag|mit?', 'Yes/no question; mit goes to the end.'],
 ['Leider|habe|ich|heute|keine|^Zeit.', 'Leider (1) – habe (2) – ich.']
],
pron: { title: 'Word stress & long compound words', html: `
<p>German words are usually stressed on the <b>first syllable</b>: <span data-say="Nachmittag, Viertel, Minute, Kino">NACHmittag, VIERtel, KIno</span> (but: Mi<b>NU</b>te).</p>
<p>In compound words the stress goes on the <b>first part</b>: <span data-say="Kinoticket, Lieblingsfach, Weihnachtsmarkt">KInoticket, LIEBlingsfach, WEIHnachtsmarkt</span>.</p>
<p>Words with <b>be-, ge-, ver-, er-</b> are stressed <i>after</i> the prefix: <span data-say="beginnen, bezahlen, verstehen, erklären">be<b>GIN</b>nen, be<b>ZAH</b>len, ver<b>STE</b>hen</span>.</p>`,
 words: ['Es ist Viertel nach fünf.', 'Wann beginnt der Film?', 'Um halb acht.', 'Am Nachmittag habe ich Zeit.', 'Hast du Lust auf Kino?', 'Leider kann ich nicht.', 'Wir treffen uns um drei.', 'Bis morgen!'] },
mock: {
 intro: '<b>A1 mock test (≈ 75 min).</b> Like the Goethe-Zertifikat A1 (original content). Work without help, then check your score. <b>Pass mark: 60 %.</b> Take short breaks between the parts. You can retake it later – your best score is saved.',
 lesenMin: 20, hoerenMin: 15, schreibenMin: 20, sprechenMin: 15,
 lesen: [
  { title: 'Text 1 – Eine Nachricht', text: '<p>Hi Jonas, morgen spielen wir nicht um vier Uhr Fußball, sondern schon um halb drei – der Platz ist ab vier Uhr besetzt. Kannst du deinen Ball mitbringen? Meiner ist kaputt. Wir treffen uns am Eingang vom Sportpark. Bis morgen, Ali</p>',
    qs: [
     ['When is the football game now?', ['at 4:00', 'at 2:30', 'at 3:30'], 1, '„schon um halb drei“ = 2:30.'],
     ['What should Jonas bring?', ['a ball', 'drinks', 'his brother'], 0, '„Kannst du deinen Ball mitbringen?“'],
     ['Where do they meet?', ['at Ali’s house', 'at the entrance of the sports park', 'at school'], 1, '„am Eingang vom Sportpark“.']
    ]},
  { title: 'Text 2 – Schild an der Bibliothek', text: '<p><b>Stadtbibliothek – Öffnungszeiten in den Ferien</b><br>Mo–Fr: 10:00–16:00 Uhr · Sa: geschlossen · 24.–26.12. und 31.12.–1.1.: geschlossen<br>Bücher bitte am Automaten im Eingang zurückgeben. Computer-Raum nur mit Bibliotheksausweis!</p>',
    qs: [
     ['Is the library open on Saturdays in the holidays?', ['yes, 10–16', 'no', 'only in the morning'], 1, '„Sa: geschlossen“.'],
     ['Is it open on 28 December (Monday)?', ['yes', 'no'], 0, 'Only 24–26 and 31 Dec – 1 Jan are closed.'],
     ['What do you need for the computer room?', ['nothing', 'a library card', 'a teacher'], 1, '„nur mit Bibliotheksausweis“.']
    ]},
  { title: 'Text 3 – E-Mail', text: '<p>Liebe Oma, vielen Dank für das Geschenk! Die Mütze ist sehr warm und die Farbe ist super. Ich trage sie jeden Tag. Weihnachten war schön, aber mein Bruder war krank und musste im Bett bleiben. Am Samstag fahren wir mit dem Zug zu dir. Ich freue mich! Dein Max</p>',
    qs: [
     ['What did Max get from his grandma?', ['a scarf', 'a hat', 'a book'], 1, 'die Mütze = woolly hat.'],
     ['Who was ill?', ['Max', 'his brother', 'his grandma'], 1, '„mein Bruder war krank“.'],
     ['How will they travel on Saturday?', ['by car', 'by train', 'by plane'], 1, '„mit dem Zug“.']
    ]}
 ],
 hoeren: [
  { title: 'Am Bahnhof', lines: [['f', 'Achtung an Gleis drei: Der Zug nach München fährt heute nicht um vierzehn Uhr zehn, sondern um vierzehn Uhr vierzig. Wir bitten um Entschuldigung.']],
    qs: [['When does the train to Munich leave today?', ['14:10', '14:40', '13:40'], 1, '„… sondern um vierzehn Uhr vierzig“.'], ['Which platform?', ['2', '3', '13'], 1, '„an Gleis drei“.']] },
  { title: 'Im Café', lines: [['f', 'Hallo, was bekommst du?'], ['m', 'Ein Stück Apfelkuchen und eine Cola, bitte.'], ['f', 'Tut mir leid, Apfelkuchen haben wir heute nicht mehr. Wir haben noch Schokoladenkuchen.'], ['m', 'Okay, dann nehme ich den Schokoladenkuchen. Was kostet das zusammen?'], ['f', 'Sechs Euro zwanzig.']],
    qs: [['What does he eat?', ['apple cake', 'chocolate cake', 'nothing'], 1, 'There is no more apple cake, so he takes chocolate cake.'], ['How much does he pay?', ['6,20 €', '2,60 €', '6,02 €'], 0, 'Sechs Euro zwanzig = 6,20 €.']] },
  { title: 'Eine Nachricht auf dem Handy', lines: [['m', 'Hallo Mia, hier ist Paul. Wir gehen am Freitag nicht ins Kino, sondern am Donnerstag. Der Film beginnt um Viertel nach sieben. Ich kaufe die Tickets. Bring bitte Geld mit – das Ticket kostet neun Euro. Tschüss!']],
    qs: [['Which day do they go to the cinema?', ['Friday', 'Thursday', 'Tuesday'], 1, '„nicht am Freitag, sondern am Donnerstag“.'], ['When does the film start?', ['7:15', '6:45', '7:45'], 0, 'Viertel nach sieben = 7:15.'], ['What should Mia bring?', ['tickets', 'money', 'popcorn'], 1, '„Bring bitte Geld mit“.']] }
 ],
 schreiben: {
  task: 'Your German friend Lukas invites you to his birthday party on Saturday at 4 pm. Write an e-mail (30–50 words): 1) thank him and say yes, 2) ask what you can bring, 3) ask how you can get there (bus?).',
  model: 'Lieber Lukas,\nvielen Dank für die Einladung! Ich komme gern am Samstag um vier Uhr. Was kann ich mitbringen? Möchtest du einen Kuchen oder Getränke? Und wie komme ich zu dir? Kann ich mit dem Bus fahren? Welcher Bus fährt zu dir?\nViele Grüße\nSam',
  words: '30–50',
  points: ['Thank him and say yes', 'Ask what to bring', 'Ask how to get there', 'Greeting + ending (Lieber … / Viele Grüße)']
 },
 sprechen: [
  ['<b>Introduce yourself</b> (name, age, country, where you live, languages, hobbies).', 'Ich heiße Sam. Ich bin dreizehn Jahre alt. Ich komme aus England und wohne in Berlin. Ich spreche Englisch und ein bisschen Deutsch. Ich spiele gern Fußball.'],
  ['Ask a question with the card <b>„Wochenende“</b> and answer it.', 'Was machst du am Wochenende? – Am Wochenende spiele ich Fußball und treffe Freunde.'],
  ['Ask a question with the card <b>„Geschwister“</b> and answer it.', 'Hast du Geschwister? – Ja, ich habe eine Schwester. Sie ist zehn.'],
  ['Make a polite request with the picture <b>🥤 (Getränk)</b>.', 'Kann ich bitte ein Glas Wasser haben?'],
  ['Make a polite request with the picture <b>🪟 (Fenster)</b>.', 'Können Sie bitte das Fenster öffnen?']
 ]
},
say: ['Wie spät ist es?', 'Es ist Viertel vor vier.', 'Der Film beginnt um halb acht.', 'Hast du Lust auf Kino?', 'Leider habe ich keine Zeit.', 'Ich fahre morgen mit dem Bus ins Kino.'],
quiz: [
 ['9:30 is…', ['halb neun', 'halb zehn', 'neun halb'], 1, 'halb zehn = half to ten.'],
 ['10:45 is…', ['Viertel vor elf', 'Viertel nach zehn', 'Viertel vor zehn'], 0, '15 minutes before eleven.'],
 ['___ Montag habe ich Sport.', ['Um', 'Am', 'Im'], 1, 'Days → am.'],
 ['___ Juli habe ich Ferien.', ['Am', 'Um', 'Im'], 2, 'Months → im.'],
 ['Correct order:', ['Ich fahre ins Kino morgen mit dem Bus.', 'Ich fahre morgen mit dem Bus ins Kino.', 'Ich fahre mit dem Bus morgen ins Kino.'], 1, 'Time – manner – place.'],
 ['Correct:', ['Morgen ich habe keine Zeit.', 'Morgen habe ich keine Zeit.', 'Morgen habe keine Zeit ich.'], 1, 'Verb in position 2, subject right after.'],
 ['Er ___ seine Freundin. (treffen)', ['treft', 'trifft', 'trefft'], 1, 'er trifft.'],
 ['Du ___ zu lange! (schlafen)', ['schlafst', 'schläfst', 'schläft'], 1, 'du schläfst.'],
 ['„Hast du Lust auf Kino?“ is…', ['an invitation', 'a refusal', 'a price'], 0, 'Do you feel like the cinema?'],
 ['A polite refusal:', ['Nein!', 'Leider kann ich nicht.', 'Ich will nicht.'], 1, 'leider = unfortunately – polite.'],
 ['What does „übermorgen“ mean?', ['yesterday', 'the day after tomorrow', 'in the morning'], 1, 'über + morgen.'],
 ['Kommst du ___? (along)', ['mit', 'zu', 'an'], 0, 'mitkommen: Kommst du mit?']
]
});
