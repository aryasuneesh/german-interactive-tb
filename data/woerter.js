/* Wörter — the most common A1 words: nouns with gender + plural, opposites, adverbs.
 * Rendered by the "Wörter" tab; exported to docs/Woerter_A1.pdf.
 * Noun line: g Wort, Plural = English   (g = m/n/f/pl, plural '-' = none) */
(() => {
const parse = (txt) => txt.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
  const [left, en] = l.split(' = '); const g = left.split(' ')[0]; const [w, pl] = left.slice(g.length).split(',').map((x) => x && x.trim());
  return { g, w, pl: pl === '-' ? '' : pl, en };
});
const pairs = (txt) => txt.trim().split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const [a, b, en] = l.split(' | '); return { a, b, en }; });

DE.woerter = {
  genderRules: [
    ['der', 'm', ['male people & animals (der Mann, der Vater, der Hund)', 'days, months, seasons (der Montag, der Mai, der Sommer)', 'weather & directions (der Regen, der Wind, der Norden)', 'most -er nouns for people/tools (der Lehrer, der Computer)', '-ling, -ismus, -ig, -ich, -or (der Frühling, der Honig, der Teppich, der Motor)', 'most cars & alcoholic drinks (der BMW, der Wein; but: das Bier)']],
    ['das', 'n', ['-chen, -lein (das Mädchen, das Brötchen): ALWAYS', '-um, -ment, -o (das Museum, das Dokument, das Büro, das Auto)', 'verbs used as nouns (das Essen, das Schwimmen)', 'most Ge-… nouns (das Gemüse, das Geschenk, das Getränk)', 'young beings (das Kind, das Baby)', 'metals, hotels, cafés, cinemas (das Gold, das Hotel, das Café, das Kino)']],
    ['die', 'f', ['-ung, -heit, -keit, -schaft: ALWAYS (die Wohnung, die Freiheit, die Freundschaft)', '-ion, -tät, -ik, -ie, -ur (die Station, die Universität, die Musik, die Familie, die Natur)', 'most nouns ending in -e (die Lampe, die Tasche; exceptions: der Name, der Käse, das Auge, das Ende)', 'female people (die Frau, die Lehrerin) and -in (ALWAYS)', 'numbers as nouns (die Eins, die Zehn)', 'every plural: the article is ALWAYS die (die Tische, die Kinder)']],
  ],
  nouns: [
    ['Menschen', parse(`
m Mann, Männer = man; husband
f Frau, Frauen = woman; wife; Mrs
n Kind, Kinder = child
m Junge, Jungen = boy
n Mädchen, Mädchen = girl
n Baby, Babys = baby
m Mensch, Menschen = human being
pl Leute = people
m Freund, Freunde = friend; boyfriend
f Freundin, Freundinnen = friend; girlfriend
m Nachbar, Nachbarn = neighbour
m Kollege, Kollegen = colleague
m Gast, Gäste = guest
m Herr, Herren = Mr; gentleman
m Name, Namen = name
`)],
    ['Familie', parse(`
f Familie, Familien = family
pl Eltern = parents
f Mutter, Mütter = mother
m Vater, Väter = father
m Sohn, Söhne = son
f Tochter, Töchter = daughter
m Bruder, Brüder = brother
f Schwester, Schwestern = sister
pl Geschwister = siblings
f Oma, Omas = grandma
m Opa, Opas = grandpa
m Onkel, Onkel = uncle
f Tante, Tanten = aunt
`)],
    ['Zeit', parse(`
f Zeit, Zeiten = time
f Uhr, Uhren = clock; o'clock
f Stunde, Stunden = hour
f Minute, Minuten = minute
m Tag, Tage = day
f Woche, Wochen = week
m Monat, Monate = month
n Jahr, Jahre = year
n Wochenende, Wochenenden = weekend
m Morgen, Morgen = morning
m Mittag, Mittage = noon
m Nachmittag, Nachmittage = afternoon
m Abend, Abende = evening
f Nacht, Nächte = night
m Montag, Montage = Monday
m Januar, - = January
m Sommer, Sommer = summer
m Winter, Winter = winter
m Geburtstag, Geburtstage = birthday
m Termin, Termine = appointment
f Pause, Pausen = break
`)],
    ['Wohnen & Dinge', parse(`
n Haus, Häuser = house
f Wohnung, Wohnungen = flat
n Zimmer, Zimmer = room
f Küche, Küchen = kitchen
n Bad, Bäder = bathroom
f Tür, Türen = door
n Fenster, Fenster = window
m Tisch, Tische = table
m Stuhl, Stühle = chair
n Bett, Betten = bed
n Sofa, Sofas = sofa
f Lampe, Lampen = lamp
m Schrank, Schränke = cupboard
n Bild, Bilder = picture
m Schlüssel, Schlüssel = key
n Handy, Handys = mobile phone
m Computer, Computer = computer
n Buch, Bücher = book
f Tasche, Taschen = bag
f Brille, Brillen = glasses
m Stift, Stifte = pen
n Papier, Papiere = paper
f Zeitung, Zeitungen = newspaper
n Geld, - = money
n Geschenk, Geschenke = present
`)],
    ['Essen & Trinken', parse(`
n Essen, Essen = food; meal
n Frühstück, Frühstücke = breakfast
n Mittagessen, Mittagessen = lunch
n Abendessen, Abendessen = dinner
n Brot, Brote = bread
n Brötchen, Brötchen = roll
f Butter, - = butter
m Käse, - = cheese
f Wurst, Würste = sausage
n Ei, Eier = egg
n Fleisch, - = meat
m Fisch, Fische = fish
n Obst, - = fruit
n Gemüse, - = vegetables
m Apfel, Äpfel = apple
f Kartoffel, Kartoffeln = potato
m Salat, Salate = salad
f Suppe, Suppen = soup
m Kuchen, Kuchen = cake
m Zucker, - = sugar
n Salz, - = salt
n Wasser, - = water
m Kaffee, Kaffees = coffee
m Tee, Tees = tea
f Milch, - = milk
m Saft, Säfte = juice
n Bier, Biere = beer
m Wein, Weine = wine
n Getränk, Getränke = drink
f Rechnung, Rechnungen = bill
`)],
    ['Stadt & Verkehr', parse(`
f Stadt, Städte = city
n Land, Länder = country
n Dorf, Dörfer = village
f Straße, Straßen = street
m Platz, Plätze = square; seat
m Weg, Wege = way, path
m Bahnhof, Bahnhöfe = station
m Flughafen, Flughäfen = airport
f Haltestelle, Haltestellen = stop
m Bus, Busse = bus
m Zug, Züge = train
f U-Bahn, U-Bahnen = underground
n Auto, Autos = car
n Fahrrad, Fahrräder = bicycle
n Taxi, Taxis = taxi
f Fahrkarte, Fahrkarten = ticket
n Hotel, Hotels = hotel
n Restaurant, Restaurants = restaurant
n Café, Cafés = café
n Kino, Kinos = cinema
n Museum, Museen = museum
f Bank, Banken = bank
f Post, - = post office
m Supermarkt, Supermärkte = supermarket
f Apotheke, Apotheken = pharmacy
n Krankenhaus, Krankenhäuser = hospital
m Park, Parks = park
`)],
    ['Arbeit & Lernen', parse(`
f Arbeit, Arbeiten = work
m Beruf, Berufe = job, profession
f Firma, Firmen = company
n Büro, Büros = office
m Chef, Chefs = boss
f Schule, Schulen = school
f Universität, Universitäten = university
m Kurs, Kurse = course
f Prüfung, Prüfungen = exam
f Sprache, Sprachen = language
n Wort, Wörter = word
m Satz, Sätze = sentence
f Frage, Fragen = question
f Antwort, Antworten = answer
f Aufgabe, Aufgaben = task, exercise
f Hausaufgabe, Hausaufgaben = homework
n Formular, Formulare = form
f Adresse, Adressen = address
f Telefonnummer, Telefonnummern = phone number
f E-Mail, E-Mails = e-mail
`)],
    ['Freizeit, Körper & Natur', parse(`
f Freizeit, - = free time
n Hobby, Hobbys = hobby
m Sport, - = sport
f Musik, - = music
n Spiel, Spiele = game
m Film, Filme = film
n Fest, Feste = celebration
f Party, Partys = party
m Urlaub, Urlaube = holiday
f Reise, Reisen = trip
n Wetter, - = weather
f Sonne, Sonnen = sun
m Regen, - = rain
m Schnee, - = snow
n Meer, Meere = sea
m See, Seen = lake
m Berg, Berge = mountain
m Kopf, Köpfe = head
f Hand, Hände = hand
m Fuß, Füße = foot
n Auge, Augen = eye
m Arzt, Ärzte = doctor
`)],
  ],
  opposites: [
    ['Adjektive', pairs(`
groß | klein | big – small
alt | neu | old – new (things)
alt | jung | old – young (people)
gut | schlecht | good – bad
schön | hässlich | beautiful – ugly
teuer | billig / günstig | expensive – cheap
lang | kurz | long – short
hoch | niedrig | high – low
schwer | leicht | heavy / difficult – light / easy
schwierig | einfach | difficult – easy
schnell | langsam | fast – slow
warm | kalt | warm – cold
heiß | kühl | hot – cool
hell | dunkel | bright – dark
laut | leise | loud – quiet
voll | leer | full – empty
offen / geöffnet | geschlossen / zu | open – closed
richtig | falsch | right – wrong
früh | spät | early – late
nah | weit | near – far
dick | dünn / schlank | fat – thin
stark | schwach | strong – weak
reich | arm | rich – poor
gesund | krank | healthy – ill
glücklich | traurig | happy – sad
fröhlich | traurig | cheerful – sad
müde | wach | tired – awake
satt | hungrig | full – hungry
sauber | schmutzig | clean – dirty
nass | trocken | wet – dry
weich | hart | soft – hard
breit | schmal / eng | wide – narrow
interessant | langweilig | interesting – boring
wichtig | unwichtig | important – unimportant
möglich | unmöglich | possible – impossible
freundlich | unfreundlich | friendly – unfriendly
höflich | unhöflich | polite – rude
praktisch | unpraktisch | practical – impractical
bequem | unbequem | comfortable – uncomfortable
pünktlich | unpünktlich | punctual – late
frei | besetzt | free – occupied
ledig | verheiratet | single – married
lustig | ernst | funny – serious
fleißig | faul | hard-working – lazy
ruhig | nervös | calm – nervous
süß | sauer / salzig | sweet – sour / salty
viel | wenig | much – little
`)],
    ['Adverbien', pairs(`
immer | nie | always – never
oft | selten | often – rarely
hier | dort | here – there
oben | unten | up – down
links | rechts | left – right
vorne | hinten | in front – at the back
drinnen | draußen | inside – outside
heute | morgen / gestern | today – tomorrow / yesterday
früher | heute / jetzt | in the past – today / now
vorher | nachher | before – afterwards
zuerst | zuletzt | first – last
schon | noch nicht | already – not yet
gern | ungern | gladly – reluctantly
mehr | weniger | more – less
alles | nichts | everything – nothing
jemand | niemand | somebody – nobody
irgendwo | nirgendwo | somewhere – nowhere
auch | auch nicht | also – not … either
`)],
    ['Verben', pairs(`
kommen | gehen | to come – to go
ankommen | abfahren | to arrive – to depart
einsteigen | aussteigen | to get on – to get off
kaufen | verkaufen | to buy – to sell
geben | nehmen | to give – to take
fragen | antworten | to ask – to answer
öffnen / aufmachen | schließen / zumachen | to open – to close
anfangen / beginnen | aufhören / enden | to begin – to stop / end
einschalten | ausschalten | to switch on – to switch off
anziehen | ausziehen | to put on – to take off
einpacken | auspacken | to pack – to unpack
suchen | finden | to look for – to find
gewinnen | verlieren | to win – to lose
lachen | weinen | to laugh – to cry
sitzen | stehen | to sit – to stand
schlafen | aufwachen | to sleep – to wake up
mieten | vermieten | to rent – to rent out
leihen | zurückgeben | to borrow – to give back
lieben | hassen | to love – to hate
vergessen | sich erinnern | to forget – to remember
zusagen | absagen | to accept – to decline (an invitation)
leben | sterben | to live – to die
`)],
    ['Nomen', pairs(`
der Anfang | das Ende | beginning – end
die Frage | die Antwort | question – answer
der Tag | die Nacht | day – night
der Morgen | der Abend | morning – evening
der Sommer | der Winter | summer – winter
der Eingang | der Ausgang | entrance – exit
die Abfahrt | die Ankunft | departure – arrival
der Mann | die Frau | man – woman
der Junge | das Mädchen | boy – girl
der Freund | der Feind | friend – enemy
die Arbeit | die Freizeit | work – free time
der Hunger | der Durst | hunger – thirst
die Zusage | die Absage | acceptance – refusal
die Liebe | der Hass | love – hate
der Sieg | die Niederlage | victory – defeat
`)],
  ],
  adverbs: [
    ['Zeit: wann?', 'pos. 1 or right after the verb/subject', [
      ['jetzt', 'now', 'Ich habe jetzt Zeit.'], ['heute', 'today', 'Heute arbeite ich nicht.'], ['morgen', 'tomorrow', 'Morgen fahre ich nach Köln.'], ['übermorgen', 'the day after tomorrow', 'Übermorgen ist Freitag.'],
      ['gestern', 'yesterday', 'Gestern war ich krank.'], ['vorgestern', 'the day before yesterday', 'Vorgestern habe ich ihn gesehen.'], ['bald', 'soon', 'Bis bald!'], ['gleich / sofort', 'right away', 'Ich komme sofort.'],
      ['gerade', 'just now, at the moment', 'Ich esse gerade.'], ['später', 'later', 'Ich rufe dich später an.'], ['früher', 'in the past; earlier', 'Früher habe ich in Indien gewohnt.'], ['damals', 'back then', 'Damals war ich 10.'],
      ['schon', 'already', 'Bist du schon fertig?'], ['noch', 'still', 'Ich habe noch Zeit.'], ['noch nicht', 'not yet', 'Er ist noch nicht da.'], ['erst', 'only (not until)', 'Der Film beginnt erst um 9.'],
      ['morgens', 'in the mornings', 'Morgens trinke ich Kaffee.'], ['abends', 'in the evenings', 'Abends lese ich.'], ['heute Abend', 'this evening', 'Heute Abend gehe ich aus.'], ['am Wochenende', 'at the weekend', 'Am Wochenende schlafe ich lange.'],
    ]],
    ['Häufigkeit: wie oft?', 'after the verb (or pos. 1 for emphasis)', [
      ['immer', 'always', 'Ich frühstücke immer.'], ['fast immer', 'almost always', 'Er kommt fast immer pünktlich.'], ['meistens', 'mostly', 'Meistens fahre ich mit dem Rad.'], ['oft', 'often', 'Wir gehen oft ins Kino.'],
      ['manchmal', 'sometimes', 'Manchmal koche ich.'], ['selten', 'rarely', 'Ich sehe selten fern.'], ['fast nie', 'hardly ever', 'Sie trinkt fast nie Bier.'], ['nie', 'never', 'Ich rauche nie.'],
      ['täglich / jeden Tag', 'daily, every day', 'Ich lerne jeden Tag Deutsch.'], ['einmal / zweimal', 'once / twice', 'Ich jogge zweimal pro Woche.'], ['wieder', 'again', 'Komm bald wieder!'], ['noch einmal', 'once more', 'Noch einmal, bitte.'],
    ]],
    ['Reihenfolge: zuerst, dann …', 'position 1 → inversion!', [
      ['zuerst', 'first', 'Zuerst frühstücke ich.'], ['dann', 'then', 'Dann fahre ich zur Uni.'], ['danach', 'after that', 'Danach habe ich Kurs.'], ['später', 'later', 'Später gehe ich einkaufen.'],
      ['zum Schluss / zuletzt', 'finally, last', 'Zum Schluss sehe ich fern.'], ['vorher', 'before (that)', 'Vorher muss ich einkaufen.'], ['nachher', 'afterwards', 'Nachher rufe ich dich an.'],
    ]],
    ['Ort & Richtung: wo? wohin?', 'end of the middle field (time before place)', [
      ['hier', 'here', 'Hier wohne ich.'], ['da / dort', 'there', 'Dort ist der Bahnhof.'], ['links', 'on the left', 'Die Post ist links.'], ['rechts', 'on the right', 'Gehen Sie rechts!'],
      ['geradeaus', 'straight on', 'Gehen Sie geradeaus.'], ['oben', 'upstairs, at the top', 'Das Bad ist oben.'], ['unten', 'downstairs, below', 'Die Küche ist unten.'], ['vorne / hinten', 'at the front / back', 'Ich sitze hinten.'],
      ['drinnen / draußen', 'inside / outside', 'Die Kinder spielen draußen.'], ['zu Hause', 'at home', 'Ich bin heute zu Hause.'], ['nach Hause', '(to) home', 'Ich gehe nach Hause.'], ['überall', 'everywhere', 'Ich habe überall gesucht.'],
      ['hierher / dahin', 'to here / to there', 'Komm hierher!'],
    ]],
    ['Grad & Menge: wie sehr?', 'directly before the adjective / adverb', [
      ['sehr', 'very', 'Das ist sehr schön.'], ['zu', 'too', 'Der Tisch ist zu groß.'], ['ganz', 'quite; completely', 'Das ist ganz einfach.'], ['ziemlich', 'fairly, rather', 'Es ist ziemlich kalt.'],
      ['ein bisschen / etwas', 'a little', 'Ich spreche ein bisschen Deutsch.'], ['so', 'so', 'Das ist so teuer!'], ['wirklich', 'really', 'Du kochst wirklich gut.'], ['besonders', 'especially', 'Besonders der Abend war toll.'],
      ['gar nicht', 'not at all', 'Ich kann gar nicht singen.'], ['fast', 'almost', 'Es ist fast 8 Uhr.'], ['genug', 'enough', 'Ich habe genug Geld.'], ['mehr / weniger', 'more / less', 'Ich möchte mehr Zeit.'],
      ['viel / wenig', 'a lot / little', 'Er arbeitet viel.'],
    ]],
    ['Einstellung & Art: wie?', 'pos. 1 or after the verb', [
      ['gern', 'gladly (like doing)', 'Ich tanze gern.'], ['lieber', 'rather, prefer', 'Ich trinke lieber Tee.'], ['am liebsten', 'most of all', 'Am liebsten esse ich Pizza.'], ['leider', 'unfortunately', 'Leider habe ich keine Zeit.'],
      ['vielleicht', 'maybe', 'Vielleicht komme ich morgen.'], ['natürlich', 'of course', 'Natürlich helfe ich dir.'], ['zum Glück', 'luckily', 'Zum Glück war der Zug pünktlich.'], ['hoffentlich', 'hopefully', 'Hoffentlich regnet es nicht.'],
      ['sicher', 'certainly', 'Er kommt sicher.'], ['zusammen', 'together', 'Wir kochen zusammen.'], ['allein', 'alone', 'Ich wohne allein.'], ['auch', 'also, too', 'Ich komme auch.'],
      ['nur', 'only', 'Das kostet nur 5 Euro.'], ['so', 'like this', 'Mach das so!'], ['anders', 'differently', 'Das sehe ich anders.'],
    ]],
    ['Fragewörter (Frage-Adverbien)', 'position 1 of a W-question', [
      ['wo?', 'where?', 'Wo wohnst du?'], ['woher?', 'where from?', 'Woher kommst du?'], ['wohin?', 'where to?', 'Wohin fährst du?'], ['wann?', 'when?', 'Wann kommst du?'],
      ['wie?', 'how?', 'Wie geht es dir?'], ['wie oft?', 'how often?', 'Wie oft joggst du?'], ['wie lange?', 'how long?', 'Wie lange dauert der Film?'], ['wie viel?', 'how much?', 'Wie viel kostet das?'],
      ['warum?', 'why?', 'Warum lernst du Deutsch?'],
    ]],
    ['Partikeln (klein, aber wichtig)', 'middle field, never position 1', [
      ['denn', '(softens a question)', 'Wo ist denn mein Schlüssel?'], ['doch', '(but, come on; contradiction)', 'Komm doch mit! · Das ist doch klar.'], ['mal', '(casual, softens requests)', 'Kann ich mal telefonieren?'],
      ['ja', '(as you know; surprise)', 'Du kannst ja toll tanzen!'], ['aber', '(really! surprise)', 'Das ist aber teuer!'], ['eigentlich', 'actually', 'Was machst du eigentlich beruflich?'],
    ]],
  ],
};
})();
