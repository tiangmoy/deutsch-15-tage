/* 15 daily listening dialogues. Speaker codes: f = female voice, m = male voice. */
window.DIALOGUES = {
1: { title: "Der erste Schultag", place: "In the school yard of an international school in Berlin",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Hallo! Ich bin Lena. Wie heißt du?", "Hello! I'm Lena. What's your name?"],
  ["B", "Hi, ich heiße Ben. Freut mich!", "Hi, my name is Ben. Nice to meet you!"],
  ["L", "Freut mich auch. Woher kommst du, Ben?", "Nice to meet you too. Where are you from, Ben?"],
  ["B", "Ich komme aus England, aus London. Und du?", "I'm from England, from London. And you?"],
  ["L", "Ich komme aus Deutschland, aus Hamburg. Aber ich wohne jetzt hier in Berlin.", "I'm from Germany, from Hamburg. But I live here in Berlin now."],
  ["B", "Cool! Wie geht's dir?", "Cool! How are you?"],
  ["L", "Gut, danke. Und dir?", "Good, thanks. And you?"],
  ["B", "Es geht. Ich bin ein bisschen müde.", "So-so. I'm a bit tired."],
  ["L", "Wie ist deine Handynummer?", "What's your mobile number?"],
  ["B", "Null, eins, sieben, vier, neun, zwei, fünf, acht, drei.", "Zero, one, seven, four, nine, two, five, eight, three."],
  ["L", "Danke! Bis morgen, Ben!", "Thanks! See you tomorrow, Ben!"],
  ["B", "Tschüss, Lena!", "Bye, Lena!"]
 ],
 qs: [
  ["Where does Ben come from?", ["Hamburg", "London", "Berlin"], 1, "Ben: „Ich komme aus England, aus London.“"],
  ["Where does Lena live now?", ["in Hamburg", "in London", "in Berlin"], 2, "„Aber ich wohne jetzt hier in Berlin.“ – jetzt = now."],
  ["How is Ben?", ["very good", "so-so, a bit tired", "ill"], 1, "„Es geht“ means so-so; „müde“ = tired."]
 ]},
2: { title: "Das Familienfoto", place: "Lena and Ben look at a photo on Ben's phone",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Ben, wer ist das auf dem Foto?", "Ben, who is that in the photo?"],
  ["B", "Das ist meine Familie. Das ist mein Vater. Er heißt Mark und ist vierundvierzig Jahre alt.", "That's my family. That's my father. His name is Mark and he is 44 years old."],
  ["L", "Und die Frau?", "And the woman?"],
  ["B", "Das ist meine Mutter. Sie ist Ärztin.", "That's my mother. She is a doctor."],
  ["L", "Hast du Geschwister?", "Do you have brothers or sisters?"],
  ["B", "Ja, ich habe eine Schwester. Sie heißt Emma und ist zehn. Und du?", "Yes, I have a sister. Her name is Emma and she is ten. And you?"],
  ["L", "Ich habe zwei Brüder. Sie sind sechzehn und neunzehn Jahre alt.", "I have two brothers. They are 16 and 19 years old."],
  ["B", "Hast du ein Haustier?", "Do you have a pet?"],
  ["L", "Ja, wir haben eine Katze. Sie heißt Mausi.", "Yes, we have a cat. Her name is Mausi."],
  ["B", "Wie alt bist du eigentlich?", "How old are you, by the way?"],
  ["L", "Ich bin dreizehn. Und du?", "I'm thirteen. And you?"],
  ["B", "Ich bin auch dreizehn! Mein Geburtstag ist im Mai.", "I'm thirteen too! My birthday is in May."]
 ],
 qs: [
  ["How old is Ben's father?", ["34", "44", "40"], 1, "vierundvierzig = vier + und + vierzig = 44 (the units come first!)."],
  ["What does Ben's mother do?", ["She is a teacher.", "She is a doctor.", "She is a student."], 1, "„Sie ist Ärztin.“ – die Ärztin = female doctor."],
  ["Which pet does Lena's family have?", ["a dog", "a cat", "no pet"], 1, "„Wir haben eine Katze.“"]
 ]},
3: { title: "Was machst du gern?", place: "After school, Lena and Ben talk about free time",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["B", "Lena, was machst du gern in der Freizeit?", "Lena, what do you like doing in your free time?"],
  ["L", "Ich spiele gern Fußball. Ich spiele im Verein, dreimal pro Woche. Und du?", "I like playing football. I play in a club, three times a week. And you?"],
  ["B", "Ich spiele gern Computerspiele. Am Wochenende spiele ich oft online mit Freunden.", "I like playing computer games. At the weekend I often play online with friends."],
  ["L", "Welche Spiele spielst du?", "Which games do you play?"],
  ["B", "Meistens Minecraft und FIFA. Und ich schaue gern YouTube-Videos.", "Mostly Minecraft and FIFA. And I like watching YouTube videos."],
  ["L", "Ich höre gern Musik und ich tanze auch.", "I like listening to music and I also dance."],
  ["B", "Tanzt du wirklich?", "Do you really dance?"],
  ["L", "Ja, ich tanze Hip-Hop. Das macht Spaß!", "Yes, I dance hip-hop. It's fun!"],
  ["B", "Ich schwimme gern, aber ich tanze nicht gern.", "I like swimming, but I don't like dancing."],
  ["L", "Spielst du am Samstag mit uns Fußball?", "Will you play football with us on Saturday?"],
  ["B", "Ja, gern! Wann?", "Yes, I'd love to! When?"],
  ["L", "Um zehn Uhr im Park.", "At ten o'clock in the park."]
 ],
 qs: [
  ["How often does Lena play football in the club?", ["twice a week", "three times a week", "every day"], 1, "„dreimal pro Woche“ = three times a week."],
  ["What does Ben NOT like doing?", ["swimming", "gaming", "dancing"], 2, "„ich tanze nicht gern“ = I don't like dancing."],
  ["When do they meet on Saturday?", ["at 10:00", "at 2:00", "at 12:00"], 0, "„Um zehn Uhr im Park.“"]
 ]},
4: { title: "Der Stundenplan", place: "In the school corridor",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Ben, wie findest du die Schule hier?", "Ben, what do you think of the school here?"],
  ["B", "Super! Die Lehrer sind nett. Aber der Stundenplan ist voll.", "Great! The teachers are nice. But the timetable is full."],
  ["L", "Was hast du heute?", "What do you have today?"],
  ["B", "Heute habe ich Mathe, Englisch, Deutsch und Naturwissenschaften. Und du?", "Today I have maths, English, German and sciences. And you?"],
  ["L", "Ich habe Kunst und Sport. Sport ist mein Lieblingsfach.", "I have art and PE. PE is my favourite subject."],
  ["B", "Mein Lieblingsfach ist Design. Wir machen ein Projekt für das MYP.", "My favourite subject is design. We're doing a project for the MYP."],
  ["L", "Oh, cool. Hast du ein Lineal? Ich brauche ein Lineal.", "Oh, cool. Do you have a ruler? I need a ruler."],
  ["B", "Ja, hier. Brauchst du auch eine Schere?", "Yes, here. Do you need scissors too?"],
  ["L", "Nein, danke. Wann ist die Pause?", "No, thanks. When is the break?"],
  ["B", "Um zehn nach zehn. Die Pause ist zwanzig Minuten lang.", "At ten past ten. The break is twenty minutes long."],
  ["L", "Und wann ist die Schule aus?", "And when does school finish?"],
  ["B", "Um Viertel nach drei. Dann habe ich frei!", "At quarter past three. Then I'm free!"]
 ],
 qs: [
  ["What is Lena's favourite subject?", ["art", "PE", "design"], 1, "„Sport ist mein Lieblingsfach.“ – Sport = PE at school."],
  ["What does Lena need?", ["a ruler", "scissors", "a pen"], 0, "„Ich brauche ein Lineal.“ – das Lineal = ruler."],
  ["How long is the break?", ["10 minutes", "15 minutes", "20 minutes"], 2, "„zwanzig Minuten lang“."]
 ]},
5: { title: "Heiligabend", place: "On 24 December, at the Christmas market",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["B", "Frohe Weihnachten, Lena!", "Merry Christmas, Lena!"],
  ["L", "Frohe Weihnachten, Ben! Was macht ihr heute Abend?", "Merry Christmas, Ben! What are you doing this evening?"],
  ["B", "Wir essen zusammen. In England öffnen wir die Geschenke am fünfundzwanzigsten Dezember, am Morgen.", "We're eating together. In England we open the presents on the 25th of December, in the morning."],
  ["L", "Bei uns in Deutschland öffnen wir die Geschenke heute Abend, am Heiligabend.", "Here in Germany we open the presents this evening, on Christmas Eve."],
  ["B", "Habt ihr einen Weihnachtsbaum?", "Do you have a Christmas tree?"],
  ["L", "Ja, einen großen Baum mit Kerzen. Und wir singen Lieder. Habt ihr auch einen Baum?", "Yes, a big tree with candles. And we sing songs. Do you have a tree too?"],
  ["B", "Ja, aber er ist klein. Wir haben keinen Platz für einen großen Baum.", "Yes, but it's small. We have no room for a big tree."],
  ["L", "Singst du gern?", "Do you like singing?"],
  ["B", "Nein, nicht wirklich. Ich singe nicht gut! Hast du schon ein Geschenk für deinen Bruder?", "No, not really. I don't sing well! Do you already have a present for your brother?"],
  ["L", "Nein, ich habe noch kein Geschenk! Oh nein!", "No, I don't have a present yet! Oh no!"],
  ["B", "Kein Problem. Der Weihnachtsmarkt ist heute bis vierzehn Uhr offen.", "No problem. The Christmas market is open until 2 p.m. today."],
  ["L", "Super, dann kaufe ich jetzt schnell etwas!", "Great, then I'll quickly buy something now!"]
 ],
 qs: [
  ["When do German families usually open presents?", ["on 24 December in the evening", "on 25 December in the morning", "on 6 January"], 0, "„heute Abend, am Heiligabend“ – Heiligabend = 24 December."],
  ["Why is Ben's tree small?", ["They have no money.", "They have no room.", "He doesn't like trees."], 1, "„Wir haben keinen Platz“ – kein = no/not a."],
  ["What does Lena not have yet?", ["a tree", "a present for her brother", "candles"], 1, "„ich habe noch kein Geschenk“."]
 ]},
6: { title: "Das Weihnachtsessen", place: "Ben is a guest at Lena's family lunch on 25 December",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Ben, möchtest du noch etwas essen?", "Ben, would you like something more to eat?"],
  ["B", "Ja, gern! Was ist das?", "Yes, please! What's that?"],
  ["L", "Das ist Gans mit Rotkohl und Knödeln. Das essen wir am ersten Weihnachtstag.", "That's goose with red cabbage and dumplings. We eat that on Christmas Day."],
  ["B", "Mmm, lecker! Ich esse gern Fleisch. Und was trinkt ihr?", "Mmm, delicious! I like eating meat. And what do you drink?"],
  ["L", "Wasser, Apfelsaft oder Tee. Möchtest du einen Saft?", "Water, apple juice or tea. Would you like a juice?"],
  ["B", "Nein, danke. Ich möchte ein Glas Wasser, bitte.", "No, thanks. I'd like a glass of water, please."],
  ["L", "Hier, bitte. Und zum Nachtisch gibt es Stollen und Plätzchen.", "Here you go. And for dessert there's stollen and Christmas biscuits."],
  ["B", "Ich liebe Plätzchen! Machst du die Plätzchen selbst?", "I love Christmas biscuits! Do you make the biscuits yourself?"],
  ["L", "Ja, mit meiner Mutter. Wir backen jedes Jahr fünf Sorten.", "Yes, with my mother. We bake five kinds every year."],
  ["B", "Die Plätzchen sind fantastisch. Ich brauche das Rezept!", "The biscuits are fantastic. I need the recipe!"],
  ["L", "Kein Problem. Ich schicke dir das Rezept.", "No problem. I'll send you the recipe."]
 ],
 qs: [
  ["What do they eat on Christmas Day?", ["fish with potatoes", "goose with red cabbage and dumplings", "pizza"], 1, "„Gans mit Rotkohl und Knödeln“."],
  ["What does Ben want to drink?", ["apple juice", "tea", "a glass of water"], 2, "„Ich möchte ein Glas Wasser.“"],
  ["How many kinds of biscuits do they bake?", ["three", "four", "five"], 2, "„fünf Sorten“ – die Sorte = kind/type."]
 ]},
7: { title: "Im Café", place: "Ben orders in a café; the waitress takes his order",
 cast: { K: ["Kellnerin", "f"], B: ["Ben", "m"] },
 lines: [
  ["K", "Guten Tag! Was möchtest du trinken?", "Hello! What would you like to drink?"],
  ["B", "Hallo! Ich hätte gern eine heiße Schokolade, bitte.", "Hello! I'd like a hot chocolate, please."],
  ["K", "Mit Sahne?", "With cream?"],
  ["B", "Ja, bitte. Und was empfehlen Sie zum Essen?", "Yes, please. And what do you recommend to eat?"],
  ["K", "Der Apfelkuchen ist heute sehr gut. Viele Gäste nehmen ihn mit Vanilleeis.", "The apple cake is very good today. Many guests have it with vanilla ice cream."],
  ["B", "Dann nehme ich ein Stück Apfelkuchen mit Eis. Meine Freundin kommt gleich. Sie nimmt einen Tee.", "Then I'll have a piece of apple cake with ice cream. My friend is coming soon. She'll have a tea."],
  ["K", "Gut. Eine heiße Schokolade, ein Apfelkuchen mit Eis und ein Tee. Sonst noch etwas?", "Fine. A hot chocolate, an apple cake with ice cream and a tea. Anything else?"],
  ["B", "Nein, danke.", "No, thanks."],
  ["B", "Entschuldigung, wir möchten bitte zahlen.", "Excuse me, we'd like to pay, please."],
  ["K", "Zusammen oder getrennt?", "Together or separately?"],
  ["B", "Zusammen, bitte. Was kostet das?", "Together, please. How much is it?"],
  ["K", "Das macht elf Euro achtzig.", "That comes to eleven euros eighty."],
  ["B", "Hier sind dreizehn Euro. Stimmt so.", "Here are thirteen euros. Keep the change."],
  ["K", "Vielen Dank! Schönen Tag noch!", "Thank you very much! Have a nice day!"]
 ],
 qs: [
  ["What does Ben drink?", ["tea", "hot chocolate with cream", "coffee"], 1, "„eine heiße Schokolade“ … „Mit Sahne? – Ja, bitte.“"],
  ["How much is the bill?", ["€11.80", "€13.00", "€8.11"], 0, "„elf Euro achtzig“ = €11.80. Ben gives €13 – the rest is a tip („Stimmt so“)."],
  ["Who has the tea?", ["Ben", "the waitress", "Ben's friend"], 2, "„Meine Freundin … Sie nimmt einen Tee.“"]
 ]},
8: { title: "Wann beginnt der Film?", place: "Saturday afternoon: making plans for the cinema",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Ben, wie spät ist es?", "Ben, what time is it?"],
  ["B", "Es ist halb vier. Warum?", "It's half past three. Why?"],
  ["L", "Der Film beginnt um Viertel nach fünf. Kommst du mit?", "The film starts at quarter past five. Are you coming along?"],
  ["B", "Welcher Film?", "Which film?"],
  ["L", "Ein Actionfilm. Er ist zwei Stunden lang.", "An action film. It's two hours long."],
  ["B", "Heute habe ich leider keine Zeit. Um sieben Uhr essen wir zu Hause.", "Unfortunately I have no time today. At seven o'clock we're eating at home."],
  ["L", "Kein Problem. Morgen läuft der Film um drei Uhr und um zwanzig nach sechs.", "No problem. Tomorrow the film is on at three o'clock and at twenty past six."],
  ["B", "Um drei Uhr ist gut. Am Sonntag schlafe ich lange, aber nachmittags habe ich Zeit.", "Three o'clock is good. On Sunday I sleep late, but in the afternoon I have time."],
  ["L", "Super. Wir treffen uns um Viertel vor drei vor dem Kino, okay?", "Great. We'll meet at quarter to three in front of the cinema, okay?"],
  ["B", "Okay! Und ich kaufe das Popcorn. Bis morgen!", "Okay! And I'll buy the popcorn. See you tomorrow!"]
 ],
 qs: [
  ["What time is it now?", ["3:30", "2:30", "4:30"], 0, "„halb vier“ = half (way) to four = 3:30. Careful: not 4:30!"],
  ["When do they meet on Sunday?", ["14:45", "15:15", "15:45"], 0, "„Viertel vor drei“ = quarter to three = 2:45 p.m."],
  ["What will Ben buy?", ["the tickets", "popcorn", "drinks"], 1, "„ich kaufe das Popcorn“."]
 ]},
9: { title: "Mein Alltag", place: "Lena interviews Ben for a school project",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Ben, ich mache ein Projekt über den Alltag. Wann stehst du auf?", "Ben, I'm doing a project about daily life. When do you get up?"],
  ["B", "An Schultagen stehe ich um halb sieben auf. Aber ich bin dann oft noch müde.", "On school days I get up at half past six. But I'm often still tired then."],
  ["L", "Und dann?", "And then?"],
  ["B", "Dann dusche ich, ziehe mich an und frühstücke. Ich esse meistens Müsli.", "Then I shower, get dressed and have breakfast. I mostly eat muesli."],
  ["L", "Wie kommst du zur Schule?", "How do you get to school?"],
  ["B", "Ich fahre mit dem Bus. Der Bus fährt um Viertel nach sieben ab.", "I go by bus. The bus leaves at quarter past seven."],
  ["L", "Was machst du nach der Schule?", "What do you do after school?"],
  ["B", "Zuerst ruhe ich mich aus. Dann mache ich Hausaufgaben. Am Abend sehe ich fern oder spiele online.", "First I relax. Then I do homework. In the evening I watch TV or play online."],
  ["L", "Wann gehst du ins Bett?", "When do you go to bed?"],
  ["B", "Um zehn. Aber am Wochenende schlafe ich lange!", "At ten. But at the weekend I sleep late!"],
  ["L", "Ich auch! Am Samstag stehe ich erst um elf auf.", "Me too! On Saturday I don't get up until eleven."],
  ["B", "Um elf? Wow, du bist ja eine Langschläferin!", "At eleven? Wow, you really are a late sleeper!"]
 ],
 qs: [
  ["When does Ben get up on school days?", ["6:30", "7:15", "7:30"], 0, "„um halb sieben“ = 6:30."],
  ["How does Ben get to school?", ["on foot", "by bike", "by bus"], 2, "„Ich fahre mit dem Bus.“"],
  ["What does Ben do first after school?", ["homework", "he relaxes", "he watches TV"], 1, "„Zuerst ruhe ich mich aus.“ – sich ausruhen = to relax/rest."]
 ]},
10: { title: "Beim Arzt", place: "Ben is ill and sees a doctor",
 cast: { A: ["Ärztin", "f"], B: ["Ben", "m"] },
 lines: [
  ["A", "Guten Tag! Was fehlt dir denn?", "Hello! What's the matter?"],
  ["B", "Ich habe Kopfschmerzen und mein Hals tut weh.", "I have a headache and my throat hurts."],
  ["A", "Hast du auch Fieber?", "Do you have a temperature too?"],
  ["B", "Ja, ein bisschen. Achtunddreißig Grad.", "Yes, a bit. Thirty-eight degrees."],
  ["A", "Mach bitte den Mund auf und sag „Aaah“.", "Please open your mouth and say 'Aaah'."],
  ["B", "Aaah.", "Aaah."],
  ["A", "Du hast eine Erkältung. Du musst drei Tage zu Hause bleiben.", "You have a cold. You must stay at home for three days."],
  ["B", "Drei Tage? Aber am Samstag will ich Fußball spielen!", "Three days? But on Saturday I want to play football!"],
  ["A", "Das darfst du leider nicht. Du sollst viel schlafen. Trink viel Tee und iss Obst.", "Unfortunately you're not allowed to. You should sleep a lot. Drink lots of tea and eat fruit."],
  ["B", "Darf ich Videospiele spielen?", "Am I allowed to play video games?"],
  ["A", "Ja, das darfst du. Aber nicht zu lange!", "Yes, you may. But not for too long!"],
  ["B", "Okay. Vielen Dank. Auf Wiedersehen!", "Okay. Thank you very much. Goodbye!"],
  ["A", "Gute Besserung!", "Get well soon!"]
 ],
 qs: [
  ["What hurts?", ["his head and throat", "his stomach", "his leg"], 0, "„Kopfschmerzen“ (headache) and „mein Hals tut weh“ (my throat hurts)."],
  ["How long must Ben stay at home?", ["one day", "three days", "a week"], 1, "„Du musst drei Tage zu Hause bleiben.“ – müssen = must."],
  ["What is he NOT allowed to do?", ["play video games", "drink tea", "play football on Saturday"], 2, "„Das darfst du leider nicht.“ refers to football. Video games: „Ja, das darfst du.“"]
 ]},
11: { title: "Wo ist das Museum?", place: "Ben asks a woman in the street for directions",
 cast: { F: ["Frau", "f"], B: ["Ben", "m"] },
 lines: [
  ["B", "Entschuldigung, wo ist das Museum, bitte?", "Excuse me, where is the museum, please?"],
  ["F", "Das Museum? Das ist nicht weit. Geh hier geradeaus bis zur Ampel.", "The museum? It's not far. Go straight ahead here as far as the traffic lights."],
  ["F", "Dann geh nach links in die Bergstraße.", "Then go left into Bergstraße."],
  ["B", "Muss ich mit dem Bus fahren?", "Do I have to take the bus?"],
  ["F", "Nein, du kannst zu Fuß gehen. Es sind nur zehn Minuten.", "No, you can walk. It's only ten minutes."],
  ["B", "Und wo genau ist das Museum?", "And where exactly is the museum?"],
  ["F", "In der Bergstraße ist ein Park. Das Museum ist gegenüber vom Park, neben der Bank.", "In Bergstraße there's a park. The museum is opposite the park, next to the bank."],
  ["B", "Gibt es dort auch ein Café? Ich treffe meine Freundin.", "Is there a café there too? I'm meeting my friend."],
  ["F", "Ja, im Museum gibt es ein Café, im Erdgeschoss.", "Yes, there's a café in the museum, on the ground floor."],
  ["B", "Super. Und wie komme ich danach zum Bahnhof?", "Great. And how do I get to the station afterwards?"],
  ["F", "Vom Museum fährst du mit der Straßenbahn. Die Haltestelle ist direkt vor dem Museum.", "From the museum you take the tram. The stop is right in front of the museum."],
  ["B", "Vielen Dank!", "Thank you very much!"],
  ["F", "Gern geschehen! Viel Spaß im Museum!", "You're welcome! Have fun in the museum!"]
 ],
 qs: [
  ["Where is the museum?", ["next to the station", "opposite the park, next to the bank", "behind the school"], 1, "„gegenüber vom Park, neben der Bank“ – dative after von and neben (wo?)."],
  ["How does Ben get to the museum?", ["by bus", "on foot", "by tram"], 1, "„du kannst zu Fuß gehen“ = you can walk."],
  ["Where is the tram stop?", ["in front of the museum", "behind the park", "at the traffic lights"], 0, "„direkt vor dem Museum“."]
 ]},
12: { title: "Silvester", place: "31 December: Lena and Ben talk on a video call",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Hallo Ben! Was hast du heute gemacht?", "Hi Ben! What did you do today?"],
  ["B", "Ich habe lange geschlafen. Dann habe ich mit meinem Vater Käse für Raclette gekauft.", "I slept late. Then I bought cheese for raclette with my father."],
  ["L", "Raclette an Silvester? Das ist typisch! Wir machen Fondue.", "Raclette on New Year's Eve? That's typical! We're making fondue."],
  ["B", "Und was hast du gemacht?", "And what did you do?"],
  ["L", "Ich bin in die Stadt gefahren und habe Wunderkerzen gekauft. Und ich habe mit meiner Oma telefoniert.", "I went into town and bought sparklers. And I phoned my grandma."],
  ["B", "Was war dein Highlight in diesem Jahr?", "What was your highlight this year?"],
  ["L", "Im Sommer bin ich nach Österreich gefahren. Wir sind in den Bergen gewandert. Das war toll!", "In summer I went to Austria. We went hiking in the mountains. That was great!"],
  ["B", "Mein Highlight: Ich bin nach Berlin gekommen und habe dich kennengelernt!", "My highlight: I came to Berlin and got to know you!"],
  ["L", "Oh, wie nett! Schaust du heute „Dinner for One“?", "Oh, how nice! Are you watching 'Dinner for One' today?"],
  ["B", "Was ist das?", "What's that?"],
  ["L", "Ein alter Sketch auf Englisch. In Deutschland schauen ihn fast alle an Silvester.", "An old sketch in English. In Germany almost everyone watches it on New Year's Eve."],
  ["B", "Lustig! Um Mitternacht gibt es dann Feuerwerk. Guten Rutsch, Lena!", "Funny! Then at midnight there are fireworks. Happy New Year, Lena!"],
  ["L", "Guten Rutsch, Ben!", "Happy New Year, Ben!"]
 ],
 qs: [
  ["What did Ben buy?", ["sparklers", "cheese for raclette", "a present"], 1, "„habe … Käse für Raclette gekauft“ – Perfekt: haben + gekauft."],
  ["Where did Lena go in summer?", ["to Switzerland", "to Austria", "to England"], 1, "„bin ich nach Österreich gefahren“ – fahren uses sein in the Perfekt."],
  ["What is „Dinner for One“?", ["a German film", "an old English sketch", "a restaurant"], 1, "„Ein alter Sketch auf Englisch.“"]
 ]},
13: { title: "Frohes neues Jahr!", place: "1 January: Lena and Ben meet for a walk",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["B", "Frohes neues Jahr, Lena!", "Happy New Year, Lena!"],
  ["L", "Frohes neues Jahr! Wie war deine Silvesterparty?", "Happy New Year! How was your New Year's Eve party?"],
  ["B", "Super! Wir hatten viel Spaß. Aber ich war sehr müde. Ich konnte erst um zwei Uhr schlafen.", "Great! We had a lot of fun. But I was very tired. I couldn't sleep until two o'clock."],
  ["L", "Ich auch! Heute ist das Wetter so schön. Die Sonne scheint, aber es ist kalt: minus drei Grad.", "Me too! The weather is so nice today. The sun is shining, but it's cold: minus three degrees."],
  ["B", "Hat es gestern geschneit?", "Did it snow yesterday?"],
  ["L", "Nein, aber morgen soll es schneien.", "No, but it's supposed to snow tomorrow."],
  ["B", "Hast du gute Vorsätze für das neue Jahr?", "Do you have any good resolutions for the new year?"],
  ["L", "Ja! Ich will mehr Sport machen und weniger am Handy sein. Und du?", "Yes! I want to do more sport and spend less time on my phone. And you?"],
  ["B", "Ich will besser Deutsch sprechen. Letztes Jahr konnte ich nur „Hallo“ sagen!", "I want to speak German better. Last year I could only say 'Hallo'!"],
  ["L", "Und jetzt sprichst du schon sehr gut! Wann hast du eigentlich Geburtstag?", "And now you already speak very well! When is your birthday, by the way?"],
  ["B", "Am zwölften Mai. Und du?", "On the twelfth of May. And you?"],
  ["L", "Am dritten Februar. Also bald!", "On the third of February. So soon!"],
  ["B", "Dann machen wir eine Party!", "Then we'll have a party!"]
 ],
 qs: [
  ["What is the weather like today?", ["sunny but cold", "snowy", "rainy and warm"], 0, "„Die Sonne scheint, aber es ist kalt.“"],
  ["What is Ben's resolution?", ["more sport", "less phone time", "to speak German better"], 2, "„Ich will besser Deutsch sprechen.“"],
  ["When is Lena's birthday?", ["12 May", "3 February", "2 March"], 1, "„Am dritten Februar.“ – ordinal number: der dritte."]
 ]},
14: { title: "Eine neue Jacke", place: "Lena and Ben go shopping for a winter jacket",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Ben, wie findest du die Jacke hier?", "Ben, what do you think of this jacket?"],
  ["B", "Die blaue Jacke? Sie ist schön, aber zu teuer. Sie kostet neunzig Euro.", "The blue jacket? It's nice, but too expensive. It costs ninety euros."],
  ["L", "Hier ist eine schwarze Jacke. Sie ist billiger als die blaue. Nur sechzig Euro.", "Here's a black jacket. It's cheaper than the blue one. Only sixty euros."],
  ["B", "Die schwarze Jacke ist auch wärmer. Die nehme ich!", "The black jacket is warmer too. I'll take it!"],
  ["L", "Probier sie doch zuerst an! Die Umkleidekabine ist dort hinten.", "Try it on first! The changing room is back there."],
  ["B", "Hmm, sie ist ein bisschen zu klein. Gibt es sie auch in Größe M?", "Hmm, it's a bit too small. Is there one in size M too?"],
  ["L", "Ja, hier ist Größe M.", "Yes, here's size M."],
  ["B", "Perfekt, die passt! Ich brauche auch neue Schuhe für den Urlaub.", "Perfect, it fits! I also need new shoes for the holiday."],
  ["L", "Wohin fährst du denn?", "Where are you going, then?"],
  ["B", "Im Februar fahren wir in die Schweiz zum Skifahren. Die Berge dort sind höher als in Deutschland.", "In February we're going skiing in Switzerland. The mountains there are higher than in Germany."],
  ["L", "Dann brauchst du warme Stiefel! Die besten Stiefel gibt es im Sportgeschäft.", "Then you need warm boots! The best boots are in the sports shop."],
  ["B", "Gute Idee. Gehen wir!", "Good idea. Let's go!"]
 ],
 qs: [
  ["How much is the black jacket?", ["€90", "€60", "€16"], 1, "„Nur sechzig Euro.“ – billiger als = cheaper than."],
  ["Why does Ben need size M?", ["The jacket is too big.", "The jacket is too small.", "He doesn't like the colour."], 1, "„sie ist ein bisschen zu klein“."],
  ["Where is Ben going in February?", ["to Austria", "to Switzerland", "to the sea"], 1, "„in die Schweiz zum Skifahren“ – die Schweiz always has the article."]
 ]},
15: { title: "Eine E-Mail nach Wien", place: "Lena finds Ben writing an e-mail on his laptop",
 cast: { L: ["Lena", "f"], B: ["Ben", "m"] },
 lines: [
  ["L", "Ben, was machst du da am Laptop?", "Ben, what are you doing on the laptop?"],
  ["B", "Ich schreibe eine E-Mail an meine Brieffreundin in Wien.", "I'm writing an e-mail to my pen friend in Vienna."],
  ["L", "Cool! Was schreibst du?", "Cool! What are you writing?"],
  ["B", "Ich schreibe, dass ich jetzt in Berlin wohne. Und ich frage sie: Kommst du im Sommer nach Berlin?", "I'm writing that I live in Berlin now. And I ask her: Are you coming to Berlin in the summer?"],
  ["L", "Ich schreibe lieber Nachrichten, weil das schneller ist.", "I prefer writing messages, because that's quicker."],
  ["B", "Ich auch, aber meine Brieffreundin hat kein Handy, weil sie erst zwölf ist.", "Me too, but my pen friend has no mobile phone, because she's only twelve."],
  ["L", "Ah, verstehe. Wie viele Stunden bist du am Tag online?", "Ah, I see. How many hours a day are you online?"],
  ["B", "Wenn ich Schule habe, nur zwei Stunden. Am Wochenende mehr, weil ich mit Freunden spiele.", "When I have school, only two hours. At the weekend more, because I play with friends."],
  ["L", "Meine Eltern sagen, dass ich zu viel am Handy bin.", "My parents say that I'm on my phone too much."],
  ["B", "Meine auch! Aber ich lerne auch mit dem Handy, zum Beispiel Deutsch mit Apps und Podcasts.", "Mine too! But I also learn with my phone, for example German with apps and podcasts."],
  ["L", "Das merkt man. Dein Deutsch ist wirklich super!", "You can tell. Your German is really great!"],
  ["B", "Danke! Das Lernen hat viel Spaß gemacht.", "Thanks! The learning was a lot of fun."]
 ],
 qs: [
  ["Where does Ben's pen friend live?", ["in Berlin", "in Vienna", "in Zurich"], 1, "„meine Brieffreundin in Wien“ – Wien = Vienna."],
  ["Why doesn't the pen friend have a phone?", ["She is only twelve.", "It is broken.", "Her parents are strict."], 0, "„weil sie erst zwölf ist“ – after weil the verb goes to the end."],
  ["How long is Ben online on school days?", ["one hour", "two hours", "five hours"], 1, "„Wenn ich Schule habe, nur zwei Stunden.“"]
 ]}
};
