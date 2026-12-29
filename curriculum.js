/* Lehrplan. Eine Zeile je Eintrag, IDs entstehen aus der Zeilennummer: nur unten anhängen, nie umsortieren.
   Wörter: en=de   Sätze: en mit [Lücke] | weitere richtige Lösung = de   Tipp: Zeilen mit ">" sind Beispiele */
const RAW = [
['a1-1','A1','Hallo!','Dich vorstellen mit am, is, are',
`Das Verb „sein“ heißt „to be“ und hat in der Gegenwart drei Formen: I am, you/we/they are, he/she/it is.
Beim Sprechen verkürzt man fast immer: I'm, you're, he's, we're.
> I'm Anna. = Ich bin Anna.
> Are you tired? = Bist du müde?
Für die Frage tauschst du einfach Verb und Person.`,
`hello=hallo
name=Name
friend=Freund, Freundin
happy=glücklich
tired=müde
from=aus, von
teacher=Lehrer, Lehrerin
student=Schüler, Studentin
here=hier`,
`I [am] tired.=Ich bin müde.
My name [is] Anna.=Mein Name ist Anna.
You [are] my friend.=Du bist mein Freund.
She [is] a teacher.=Sie ist Lehrerin.
We [are] from Austria. | We come from Austria.=Wir sind aus Österreich.
[Are] you happy?=Bist du glücklich?
He [is] not here. | He isn't here.=Er ist nicht hier.
They [are] students.=Sie sind Studenten.
Where [are] you from? | Where do you come from?=Woher kommst du?
I [am] not a teacher.=Ich bin kein Lehrer.`],
['a1-2','A1','Familie','have, has und my, your, his, her',
`„Haben“ heißt have. Nur bei he, she, it wird daraus has.
Berufe und Dinge brauchen a. Vor einem Vokal-Laut steht an.
> I have a sister. = Ich habe eine Schwester.
> She has an old dog. = Sie hat einen alten Hund.
his = sein, her = ihr, our = unser, their = ihr (mehrere).`,
`mother=Mutter
father=Vater
brother=Bruder
sister=Schwester
child=Kind
dog=Hund
cat=Katze
old=alt
young=jung`,
`I [have] a brother. | I've got a brother.=Ich habe einen Bruder.
She [has] two children. | She's got two children.=Sie hat zwei Kinder.
My father [has] an old car.=Mein Vater hat ein altes Auto.
We [have] a dog and a cat.=Wir haben einen Hund und eine Katze.
[Her] name is Julia.=Ihr Name ist Julia.
[His] sister is very young.=Seine Schwester ist sehr jung.
This is [my] mother.=Das ist meine Mutter.
[Our] children are happy.=Unsere Kinder sind glücklich.
How old is [your] brother?=Wie alt ist dein Bruder?
They [have] a young son.=Sie haben einen jungen Sohn.`],
['a1-3','A1','Essen und Trinken','Wünsche und Verneinung mit don\'t',
`Verneint wird mit don't vor dem Verb. Ein „kein“ wie im Deutschen gibt es so nicht.
> I don't eat meat. = Ich esse kein Fleisch.
Höflich bestellen: I would like ..., kurz I'd like ...
> I'd like a coffee, please. = Ich hätte gerne einen Kaffee, bitte.
like = mögen, would like = hätte gerne.`,
`water=Wasser
coffee=Kaffee
bread=Brot
milk=Milch
apple=Apfel
breakfast=Frühstück
meat=Fleisch
to drink=trinken
to eat=essen`,
`I [drink] coffee every morning. | Every morning I drink coffee.=Ich trinke jeden Morgen Kaffee.
We [don't eat] meat.=Wir essen kein Fleisch.
I [would like] a glass of water, please.=Ich hätte gerne ein Glas Wasser, bitte.
Do you [like] tea?=Magst du Tee?
They [eat] bread for breakfast.=Sie essen Brot zum Frühstück.
I [don't like] milk.=Ich mag keine Milch.
[Would you like] an apple? | Do you want an apple?=Möchtest du einen Apfel?
You [don't drink] enough water.=Du trinkst nicht genug Wasser.
We [need] eggs and cheese.=Wir brauchen Eier und Käse.
The soup [is] very good.=Die Suppe ist sehr gut.`],
['a1-4','A1','Mein Alltag','he, she, it: das s muss mit',
`In der Gegenwart bekommt das Verb bei he, she, it ein -s.
> I work. She works. = Ich arbeite. Sie arbeitet.
Nach -o, -sh, -ch, -s kommt -es: goes, watches.
Verneint mit doesn't, dann fällt das -s am Verb weg:
> He doesn't work. = Er arbeitet nicht.`,
`to work=arbeiten
to live=wohnen, leben
to sleep=schlafen
to get up=aufstehen
to go=gehen
to read=lesen
home=nach Hause
early=früh
late=spät`,
`She [works] in a hospital.=Sie arbeitet in einem Krankenhaus.
He [lives] in London.=Er wohnt in London.
I [get up] at seven o'clock. | I get up at seven.=Ich stehe um sieben Uhr auf.
My brother [goes] to school by bus. | My brother takes the bus to school.=Mein Bruder fährt mit dem Bus zur Schule.
She [doesn't work] on Sunday. | She doesn't work on Sundays.=Sie arbeitet am Sonntag nicht.
He [reads] a book every week.=Er liest jede Woche ein Buch.
We [go] home late.=Wir gehen spät nach Hause.
My father [watches] TV in the evening.=Mein Vater sieht am Abend fern.
The dog [sleeps] in the kitchen.=Der Hund schläft in der Küche.
He [doesn't like] coffee.=Er mag keinen Kaffee.`],
['a1-5','A1','Fragen stellen','do, does und die Fragewörter',
`Fragen mit normalen Verben brauchen do oder does (bei he, she, it) am Anfang.
> Do you speak English? = Sprichst du Englisch?
> Where does she live? = Wo wohnt sie?
Das Fragewort steht ganz vorne. Das Verb bleibt in der Grundform, also nie „does she lives“.`,
`what=was
where=wo
when=wann
who=wer
why=warum
how=wie
to speak=sprechen
to know=wissen, kennen
to mean=bedeuten, meinen`,
`[Do] you speak English?=Sprichst du Englisch?
Where [does] she live?=Wo wohnt sie?
What [do] you do? | What's your job?=Was machst du beruflich?
[Does] he know your sister?=Kennt er deine Schwester?
When [does] the film start?=Wann beginnt der Film?
Why [are] you sad?=Warum bist du traurig?
What [does] this word mean?=Was bedeutet dieses Wort?
How [do] you spell your name?=Wie buchstabierst du deinen Namen?
Who [is] that man?=Wer ist dieser Mann?
[Do] they have children?=Haben sie Kinder?`],
['a1-6','A1','Zuhause','there is, there are und Ortsangaben',
`„Es gibt“ heißt there is (eins) oder there are (mehrere).
> There is a table in the kitchen. = Es gibt einen Tisch in der Küche.
Orte: in (in), on (auf), under (unter), next to (neben), behind (hinter), between (zwischen).`,
`house=Haus
flat=Wohnung
kitchen=Küche
bedroom=Schlafzimmer
table=Tisch
chair=Stuhl
window=Fenster
garden=Garten
door=Tür`,
`There [is] a table in the kitchen.=In der Küche gibt es einen Tisch.
There [are] four chairs.=Es gibt vier Stühle.
The cat is [under] the table.=Die Katze ist unter dem Tisch.
Your keys are [on] the chair.=Deine Schlüssel sind auf dem Stuhl.
The bathroom is [next to] the bedroom.=Das Badezimmer ist neben dem Schlafzimmer.
[Is there] a garden?=Gibt es einen Garten?
There [are] no windows in this room. | There aren't any windows in this room.=In diesem Zimmer gibt es keine Fenster.
The car is [behind] the house.=Das Auto ist hinter dem Haus.
Our flat is small but nice.=Unsere Wohnung ist klein, aber schön.
Please close the door. | Close the door, please.=Bitte mach die Tür zu.`],
['a1-7','A1','Zeit und Gewohnheit','always, often, never und at, on, in',
`Uhrzeit mit at, Tage mit on, Monate und Jahreszeiten mit in.
> at six, on Monday, in July = um sechs, am Montag, im Juli
Wörter wie always, often, never stehen vor dem Verb, aber nach „be“.
> I often read. I am never late. = Ich lese oft. Ich bin nie zu spät.`,
`always=immer
often=oft
sometimes=manchmal
never=nie
today=heute
tomorrow=morgen
week=Woche
weekend=Wochenende
month=Monat`,
`I [always] drink tea in the morning.=Ich trinke am Morgen immer Tee.
She is [never] late.=Sie ist nie zu spät.
The meeting is [on] Monday.=Die Besprechung ist am Montag.
My birthday is [in] July.=Mein Geburtstag ist im Juli.
We eat [at] six o'clock. | We eat at six.=Wir essen um sechs Uhr.
He [often] goes to the gym.=Er geht oft ins Fitnessstudio.
What time is it? | What's the time?=Wie spät ist es?
I [sometimes] work [at] the weekend. | Sometimes I work at the weekend. | I sometimes work on the weekend.=Ich arbeite manchmal am Wochenende.
See you [tomorrow]!=Bis morgen!
It is cold [in] winter. | It's cold in the winter.=Im Winter ist es kalt.`],
['a1-8','A1','Einkaufen','Mehrzahl, how much und this, these',
`Mehrzahl meist mit -s: one shirt, two shirts. Unregelmäßig: man, men; woman, women; child, children.
this = dieses hier, these = diese hier. that = das dort, those = die dort.
how much für Preise und Unzählbares, how many für Zählbares.
> How much is this? = Wie viel kostet das?`,
`shop=Geschäft
money=Geld
price=Preis
cheap=billig
expensive=teuer
shoe=Schuh
shirt=Hemd
to buy=kaufen
to pay=bezahlen`,
`How [much] is this shirt? | How much does this shirt cost?=Wie viel kostet dieses Hemd?
[These] shoes are too expensive.=Diese Schuhe sind zu teuer.
How [many] apples do you need?=Wie viele Äpfel brauchst du?
Can I pay by card? | Can I pay with card?=Kann ich mit Karte bezahlen?
[This] bag is very cheap.=Diese Tasche ist sehr billig.
I want to buy a new phone.=Ich möchte ein neues Handy kaufen.
Do you have this in blue?=Haben Sie das in Blau?
[Those] women are my colleagues.=Die Frauen dort sind meine Kolleginnen.
I don't have [much] money. | I haven't got much money.=Ich habe nicht viel Geld.
Where is the supermarket?=Wo ist der Supermarkt?`],
['a2-1','A2','Gerade jetzt','Verlaufsform mit am, is, are + -ing',
`Was genau jetzt passiert, steht in der Verlaufsform: am/is/are + Verb-ing.
> I'm cooking. = Ich koche gerade.
Gewohnheiten bleiben in der einfachen Form:
> I cook every day. = Ich koche jeden Tag.
Verben wie know, like, want stehen fast nie in der -ing-Form.`,
`to wait=warten
to cook=kochen
to rain=regnen
to listen=zuhören
to look for=suchen
to learn=lernen
now=jetzt
at the moment=im Moment
loud=laut`,
`I [am learning] English.=Ich lerne gerade Englisch.
She [is cooking] dinner. | She's making dinner.=Sie kocht gerade das Abendessen.
It [is raining] again.=Es regnet schon wieder.
What [are] you [doing]?=Was machst du gerade?
We [are waiting] for the bus.=Wir warten auf den Bus.
He [is not listening]. | He isn't listening.=Er hört nicht zu.
I [am looking] for my glasses.=Ich suche meine Brille.
They [are sleeping] at the moment. | They are sleeping right now. | They are asleep at the moment.=Sie schlafen im Moment.
She usually works, but today she [is reading].=Normalerweise arbeitet sie, aber heute liest sie.
Why [are] you [laughing]?=Warum lachst du?`],
['a2-2','A2','Können und müssen','can, have to, must und die Falle mustn\'t',
`can = können, must und have to = müssen. Nach can und must folgt das Verb ohne „to“.
Achtung, Falle: mustn't heißt „nicht dürfen“. „Nicht müssen“ ist don't have to.
> You mustn't smoke here. = Du darfst hier nicht rauchen.
> You don't have to come. = Du musst nicht kommen.`,
`to help=helfen
to swim=schwimmen
to leave=gehen, verlassen
to wear=tragen, anhaben
to finish=beenden, fertig werden
allowed=erlaubt
important=wichtig
to forget=vergessen
rule=Regel`,
`[Can] you help me?=Kannst du mir helfen?
She [can't] swim.=Sie kann nicht schwimmen.
I [have to] leave now. | I must leave now. | I have to go now. | I must go now.=Ich muss jetzt gehen.
You [mustn't] smoke here. | You can't smoke here. | You are not allowed to smoke here.=Du darfst hier nicht rauchen.
You [don't have to] wait. | You don't need to wait.=Du musst nicht warten.
He [has to] work tomorrow. | He must work tomorrow.=Er muss morgen arbeiten.
[Do] we [have to] wear a uniform?=Müssen wir eine Uniform tragen?
You [mustn't] forget your passport.=Du darfst deinen Pass nicht vergessen.
[Can] I open the window?=Kann ich das Fenster aufmachen?
We [have to] finish this today. | We must finish this today.=Wir müssen das heute fertig machen.`],
['a2-3','A2','Gestern','was, were und Vergangenheit mit -ed',
`Vergangenheit von „be“: I/he/she/it was, you/we/they were.
Regelmäßige Verben bekommen -ed, für alle Personen gleich.
> We watched a film. = Wir haben einen Film gesehen.
Das deutsche Perfekt („habe gespielt“) ist im Englischen meist diese einfache Form, sobald eine Zeit wie yesterday genannt ist.`,
`yesterday=gestern
last week=letzte Woche
ago=vor (zeitlich)
to visit=besuchen
to stay=bleiben
to clean=putzen
to call=anrufen
weather=Wetter
boring=langweilig`,
`I [was] at home yesterday. | Yesterday I was at home.=Ich war gestern zu Hause.
The weather [was] beautiful.=Das Wetter war wunderschön.
We [were] very tired.=Wir waren sehr müde.
She [called] me last night. | She called me yesterday evening.=Sie hat mich gestern Abend angerufen.
They [visited] their grandmother last week. | Last week they visited their grandmother.=Sie haben letzte Woche ihre Großmutter besucht.
I [cleaned] the kitchen.=Ich habe die Küche geputzt.
The film [was] boring.=Der Film war langweilig.
We [stayed] in a small hotel.=Wir haben in einem kleinen Hotel übernachtet.
[Were] you at work on Friday?=Warst du am Freitag in der Arbeit?
He [moved] to Vienna two years ago. | Two years ago he moved to Vienna.=Er ist vor zwei Jahren nach Wien gezogen.`],
['a2-4','A2','Was ist passiert?','Die wichtigsten unregelmäßigen Verben',
`Viele häufige Verben sind unregelmäßig. Diese Formen musst du dir merken:
> go → went, see → saw, buy → bought = gehen, sehen, kaufen
> eat → ate, take → took, give → gave = essen, nehmen, geben
> find → found, think → thought, write → wrote = finden, denken, schreiben
Lerne sie am besten in ganzen Sätzen, laut gesprochen.`,
`went=ging
saw=sah
bought=kaufte
ate=aß
took=nahm
gave=gab
found=fand
thought=dachte
wrote=schrieb`,
`We [went] to the cinema yesterday. | Yesterday we went to the cinema.=Wir sind gestern ins Kino gegangen.
I [saw] your brother in town.=Ich habe deinen Bruder in der Stadt gesehen.
She [bought] a new car.=Sie hat ein neues Auto gekauft.
He [ate] the whole cake.=Er hat den ganzen Kuchen gegessen.
They [took] the train to Paris.=Sie haben den Zug nach Paris genommen.
My parents [gave] me a watch.=Meine Eltern haben mir eine Uhr geschenkt.
I [found] ten euros on the street. | I found ten euros in the street.=Ich habe zehn Euro auf der Straße gefunden.
I [thought] you were ill. | I thought that you were ill.=Ich dachte, du wärst krank.
She [wrote] me a long letter. | She wrote a long letter to me.=Sie hat mir einen langen Brief geschrieben.
We [had] a lot of fun.=Wir hatten viel Spaß.`],
['a2-5','A2','Nachfragen','did und didn\'t',
`Fragen und Verneinung in der Vergangenheit brauchen did. Das Hauptverb steht dann wieder in der Grundform.
> Did you see him? = Hast du ihn gesehen?
> I didn't see him. = Ich habe ihn nicht gesehen.
Typischer Fehler: „Did you saw“ oder „I didn't saw“. Die Vergangenheit steckt schon in did.`,
`to happen=passieren
to lose=verlieren
to win=gewinnen
to understand=verstehen
to say=sagen
to meet=treffen
question=Frage
answer=Antwort
anything=irgendetwas`,
`[Did] you sleep well?=Hast du gut geschlafen?
I [didn't] understand the question.=Ich habe die Frage nicht verstanden.
What [did] he say?=Was hat er gesagt?
Where [did] you meet your wife?=Wo hast du deine Frau kennengelernt?
We [didn't] win the game.=Wir haben das Spiel nicht gewonnen.
What [happened]?=Was ist passiert?
She [didn't] come to the party.=Sie ist nicht zur Party gekommen.
Why [did] you leave so early?=Warum bist du so früh gegangen?
[Did] they find the keys?=Haben sie die Schlüssel gefunden?
I [didn't] eat anything today. | I haven't eaten anything today.=Ich habe heute nichts gegessen.`],
['a2-6','A2','Pläne','going to und Termine',
`Für Pläne: am/is/are going to + Verb.
> I'm going to change my job. = Ich werde meinen Job wechseln.
Für feste Termine nimmt man oft die Verlaufsform:
> I'm meeting Tom at eight. = Ich treffe Tom um acht.`,
`plan=Plan
next year=nächstes Jahr
soon=bald
to travel=reisen
to move=umziehen
to change=ändern, wechseln
to invite=einladen
wedding=Hochzeit
tonight=heute Abend`,
`I [am going to] buy a house. | I'm gonna buy a house.=Ich werde ein Haus kaufen.
We [are going to] travel to Scotland next year. | Next year we are going to travel to Scotland.=Wir werden nächstes Jahr nach Schottland reisen.
What [are] you [going to] do tonight? | What are you doing tonight?=Was wirst du heute Abend machen?
She [is going to] change her job.=Sie wird ihren Job wechseln.
I [am meeting] a friend at eight. | I'm meeting a friend at eight o'clock.=Ich treffe um acht einen Freund.
They [are not going to] invite him. | They aren't going to invite him.=Sie werden ihn nicht einladen.
[Is] he [going to] sell his car?=Wird er sein Auto verkaufen?
We [are going to] have a baby. | We're having a baby.=Wir bekommen ein Baby.
Look at the clouds! It [is going to] rain.=Schau dir die Wolken an! Es wird regnen.
I [am not going to] wait any longer.=Ich werde nicht länger warten.`],
['a2-7','A2','Vergleichen','bigger, more expensive, the best',
`Kurze Adjektive: -er und the -est. Lange: more und the most.
> big, bigger, the biggest = groß, größer, am größten
> more interesting = interessanter
Unregelmäßig: good, better, the best. bad, worse, the worst.
„als“ heißt beim Vergleich than, nie „as“ oder „then“. „so ... wie“ ist as ... as.`,
`big=groß
better=besser
worse=schlechter
fast=schnell
easy=einfach
difficult=schwierig
than=als (Vergleich)
the best=das beste
city=Stadt`,
`London is [bigger] than Vienna.=London ist größer als Wien.
My English is [better] than last year.=Mein Englisch ist besser als letztes Jahr.
This is the [best] pizza in town. | This is the best pizza in the city.=Das ist die beste Pizza der Stadt.
The train is [faster] than the bus.=Der Zug ist schneller als der Bus.
This book is [more interesting] than the film.=Dieses Buch ist interessanter als der Film.
She is as [tall] as her brother.=Sie ist so groß wie ihr Bruder.
It was the [worst] day of my life.=Es war der schlimmste Tag meines Lebens.
Is German [more difficult] than English? | Is German harder than English?=Ist Deutsch schwieriger als Englisch?
He is the [youngest] in our family.=Er ist der Jüngste in unserer Familie.
I feel much [better] today. | Today I feel much better.=Ich fühle mich heute viel besser.`],
['a2-8','A2','Unterwegs','Höflich bitten mit could, spontan mit will',
`Höfliche Bitten beginnen mit Could you ...? oder Could I ...?
> Could you help me, please? = Könnten Sie mir bitte helfen?
Spontane Entscheidungen, Versprechen und Vorhersagen: will, kurz 'll.
> I'll take it. = Ich nehme es.
Hier nie die einfache Gegenwart verwenden, obwohl man es im Deutschen tut.`,
`station=Bahnhof
ticket=Fahrkarte
left=links
right=rechts
straight on=geradeaus
airport=Flughafen
luggage=Gepäck
to book=buchen
delay=Verspätung`,
`[Could] you help me, please? | Could you please help me?=Könnten Sie mir bitte helfen?
How do I get to the station? | How can I get to the station?=Wie komme ich zum Bahnhof?
I [will] take the next train.=Ich nehme den nächsten Zug.
[Could] I have the bill, please? | Can I have the bill, please?=Könnte ich bitte die Rechnung haben?
Turn left and go straight on.=Biegen Sie links ab und gehen Sie geradeaus.
I [would like] to book a room.=Ich möchte gerne ein Zimmer buchen.
Don't worry, I [will] carry your luggage.=Keine Sorge, ich trage dein Gepäck.
The flight has a delay of two hours. | The flight is delayed by two hours.=Der Flug hat zwei Stunden Verspätung.
[Could] you say that again, please? | Could you repeat that, please?=Könnten Sie das bitte noch einmal sagen?
I think it [will] be a great trip.=Ich glaube, es wird eine tolle Reise.`],
['b1-1','B1','Erfahrungen','Present perfect: have + dritte Form',
`Zählt das Ergebnis oder die Erfahrung und nicht der Zeitpunkt, nimmst du have/has + dritte Form.
> I've lost my key. = Ich habe meinen Schlüssel verloren. (Er ist jetzt weg.)
> Have you ever been to Rome? = Warst du schon einmal in Rom?
Steht yesterday, last year oder ago dabei, gilt immer die einfache Vergangenheit.`,
`ever=jemals
already=schon, bereits
yet=noch, schon (in Fragen)
just=gerade eben
been=gewesen
abroad=im Ausland
to try=versuchen, probieren
to break=brechen, kaputt machen
twice=zweimal`,
`I [have lost] my key.=Ich habe meinen Schlüssel verloren.
[Have] you ever [been] to London?=Warst du schon einmal in London?
She [has] already [finished]. | She has finished already.=Sie ist schon fertig.
We [haven't] eaten yet.=Wir haben noch nicht gegessen.
He [has] just [left]. | He has just gone.=Er ist gerade gegangen.
I [have] never [tried] sushi.=Ich habe noch nie Sushi probiert.
[Have] you done your homework yet?=Hast du deine Hausaufgaben schon gemacht?
They [have seen] this film twice.=Sie haben diesen Film zweimal gesehen.
Someone [has broken] the window. | Somebody has broken the window.=Jemand hat das Fenster kaputt gemacht.
She [has] never [lived] abroad.=Sie hat noch nie im Ausland gelebt.`],
['b1-2','B1','Seit wann?','for, since und die Dauerform',
`„Seit“ hat zwei Übersetzungen: for für eine Dauer, since für einen Startpunkt.
> for three years, since 2020 = seit drei Jahren, seit 2020
Was bis jetzt andauert, steht im present perfect, auch wenn im Deutschen Gegenwart steht.
> I've lived here for ten years. = Ich wohne seit zehn Jahren hier.
Falsch wäre: „I live here since ten years.“`,
`since=seit (Zeitpunkt)
for=seit (Dauer), für
how long=wie lange
company=Firma
to wait for=warten auf
recently=vor Kurzem
childhood=Kindheit
married=verheiratet
to play=spielen`,
`I have lived here [for] ten years. | I have been living here for ten years.=Ich wohne seit zehn Jahren hier.
She has worked here [since] 2020. | She has been working here since 2020.=Sie arbeitet seit 2020 hier.
How long [have] you known him?=Wie lange kennst du ihn schon?
We have been married [for] five years.=Wir sind seit fünf Jahren verheiratet.
I have been waiting [for] an hour.=Ich warte seit einer Stunde.
It has been raining [since] this morning.=Es regnet seit heute Morgen.
He has played the piano [since] his childhood. | He has been playing the piano since his childhood.=Er spielt seit seiner Kindheit Klavier.
I haven't seen her [for] weeks. | I haven't seen her in weeks.=Ich habe sie seit Wochen nicht gesehen.
How long [have] you been learning English? | How long have you learned English?=Wie lange lernst du schon Englisch?
They have had the dog [since] Christmas.=Sie haben den Hund seit Weihnachten.`],
['b1-3','B1','Mitten im Geschehen','Past progressive mit when und while',
`was/were + -ing beschreibt, was gerade lief, als etwas anderes passierte.
> I was sleeping when you called. = Ich habe gerade geschlafen, als du angerufen hast.
Die laufende Handlung steht in der -ing-Form, das plötzliche Ereignis in der einfachen Vergangenheit.
while = während, when = als.`,
`while=während
suddenly=plötzlich
accident=Unfall
to drive=fahren (Auto)
to fall=fallen
to knock=klopfen
noise=Lärm, Geräusch
to hurt=verletzen, wehtun
dark=dunkel`,
`I [was sleeping] when you called. | I was asleep when you called. | When you called, I was sleeping.=Ich habe geschlafen, als du angerufen hast.
What [were] you [doing] at nine?=Was hast du um neun gerade gemacht?
She [was driving] home when it happened.=Sie fuhr gerade nach Hause, als es passierte.
We met while we [were studying] in Graz.=Wir haben uns kennengelernt, während wir in Graz studierten.
It [was raining] when we arrived. | When we arrived, it was raining.=Es regnete, als wir ankamen.
He [hurt] his leg while he was skiing.=Er hat sich beim Skifahren das Bein verletzt.
They [were having] dinner when someone knocked. | They were eating dinner when someone knocked.=Sie aßen gerade zu Abend, als jemand klopfte.
Suddenly the lights [went] out.=Plötzlich ging das Licht aus.
I [wasn't] listening. Sorry!=Ich habe nicht zugehört. Entschuldigung!
While I [was cooking], he set the table.=Während ich kochte, deckte er den Tisch.`],
['b1-4','B1','Wenn, dann','If-Sätze für echte Möglichkeiten',
`Echte Möglichkeit: if + Gegenwart, dann will + Verb.
> If it rains, we'll stay at home. = Wenn es regnet, bleiben wir zu Hause.
Merksatz: im if-Teil steht kein will.
if = falls, wenn. when = sobald, wenn es sicher passiert. unless = außer wenn.`,
`if=wenn, falls
unless=außer wenn
to miss=verpassen, vermissen
to hurry=sich beeilen
to pass=bestehen
exam=Prüfung
angry=wütend
enough=genug
to let someone know=Bescheid geben`,
`If it [rains], we will stay at home. | We will stay at home if it rains.=Wenn es regnet, bleiben wir zu Hause.
If you [hurry], you will catch the bus.=Wenn du dich beeilst, erwischst du den Bus.
You [will miss] the train if you don't leave now.=Du verpasst den Zug, wenn du jetzt nicht gehst.
If I have time, I [will call] you. | I will call you if I have time.=Wenn ich Zeit habe, rufe ich dich an.
She [will be] angry if you forget it.=Sie wird wütend sein, wenn du es vergisst.
You won't pass the exam unless you [study].=Du bestehst die Prüfung nicht, außer du lernst.
What will you do if he [says] no?=Was machst du, wenn er Nein sagt?
I will let you know when I [arrive].=Ich gebe dir Bescheid, wenn ich ankomme.
If you [need] help, just ask me.=Wenn du Hilfe brauchst, frag mich einfach.
If we save enough money, we [will buy] a boat.=Wenn wir genug Geld sparen, kaufen wir ein Boot.`],
['b1-5','B1','Rat geben','should, might, had better',
`should = sollte: ein Rat. might = könnte vielleicht: eine Möglichkeit.
> You should see a doctor. = Du solltest zum Arzt gehen.
> It might snow. = Es könnte schneien.
had better klingt dringender. Danach steht das Verb ohne to.
„advice“ und „information“ haben keine Mehrzahl.`,
`advice=Rat, Ratschlag
headache=Kopfschmerzen
fever=Fieber
medicine=Medikament
to rest=sich ausruhen
healthy=gesund
to worry=sich Sorgen machen
maybe=vielleicht
to avoid=vermeiden`,
`You [should] see a doctor. | You should go to the doctor. | You should go to a doctor.=Du solltest zum Arzt gehen.
It [might] snow tonight. | It may snow tonight. | It could snow tonight.=Es könnte heute Abend schneien.
You [shouldn't] work so much.=Du solltest nicht so viel arbeiten.
I have a headache.=Ich habe Kopfschmerzen.
You [had better] stay in bed.=Du bleibst besser im Bett.
What [should] I do?=Was soll ich tun?
Can you give me some advice?=Kannst du mir einen Rat geben?
We [might] be late. | We may be late. | We might be a bit late.=Wir kommen vielleicht zu spät.
You [should] avoid sugar.=Du solltest Zucker vermeiden.
She [might] not know it yet. | She may not know it yet.=Sie weiß es vielleicht noch nicht.`],
['b1-6','B1','Früher war alles anders','used to und be used to',
`used to + Verb: was früher regelmäßig so war und jetzt nicht mehr.
> I used to smoke. = Ich habe früher geraucht.
In Fragen und Verneinung mit did: Did you use to ...?
Nicht verwechseln: be used to + -ing heißt „gewohnt sein“.
> I'm used to getting up early. = Ich bin es gewohnt, früh aufzustehen.`,
`village=Dorf
to grow up=aufwachsen
to believe=glauben
shy=schüchtern
nowadays=heutzutage
to spend=ausgeben, verbringen
neighbour=Nachbar
to share=teilen
quiet=ruhig, leise`,
`I [used to] live in a small village.=Ich habe früher in einem kleinen Dorf gewohnt.
She [used to] be very shy.=Sie war früher sehr schüchtern.
We [used to] play outside every day.=Früher haben wir jeden Tag draußen gespielt.
[Did] you [use to] have long hair?=Hattest du früher lange Haare?
He [didn't use to] like vegetables.=Er mochte früher kein Gemüse.
I [am used to] getting up early.=Ich bin es gewohnt, früh aufzustehen.
There [used to] be a cinema here.=Hier gab es früher ein Kino.
Where did you grow up?=Wo bist du aufgewachsen?
I [used to] share a room with my sister.=Ich habe mir früher ein Zimmer mit meiner Schwester geteilt.
She [is not used to] the noise. | She isn't used to the noise.=Sie ist den Lärm nicht gewohnt.`],
['b1-7','B1','Genauer beschreiben','who, which, that, where, whose',
`Relativsätze verbinden zwei Gedanken. who für Personen, which für Dinge, that geht oft für beides.
> The man who lives next door ... = Der Mann, der nebenan wohnt ...
Ist das Relativwort das Objekt, darfst du es weglassen:
> The film (that) we saw ... = Der Film, den wir gesehen haben ...
Anders als im Deutschen steht hier kein Komma. Das Verb bleibt an seinem Platz.`,
`who=der, die (Person)
which=der, die, das (Sache)
whose=dessen, deren
place=Ort, Platz
person=Person
to recommend=empfehlen
useful=nützlich
to borrow=ausleihen
owner=Besitzer`,
`The man [who] lives next door is a doctor. | The man that lives next door is a doctor.=Der Mann, der nebenan wohnt, ist Arzt.
This is the book [that] I told you about. | This is the book which I told you about. | This is the book I told you about.=Das ist das Buch, von dem ich dir erzählt habe.
That is the hotel [where] we stayed.=Das ist das Hotel, in dem wir übernachtet haben.
I know a woman [whose] son is a pilot.=Ich kenne eine Frau, deren Sohn Pilot ist.
Where is the money [that] I gave you? | Where is the money I gave you? | Where is the money which I gave you?=Wo ist das Geld, das ich dir gegeben habe?
She is the best teacher I have ever had. | She is the best teacher that I have ever had.=Sie ist die beste Lehrerin, die ich je hatte.
I need an app [that] works offline. | I need an app which works offline.=Ich brauche eine App, die offline funktioniert.
Can you recommend a place [where] we can eat? | Can you recommend a place where we can eat something?=Kannst du einen Ort empfehlen, wo wir essen können?
People [who] exercise are healthier. | People that exercise are healthier.=Menschen, die Sport machen, sind gesünder.
The car [that] he borrowed was broken. | The car he borrowed was broken. | The car which he borrowed was broken.=Das Auto, das er sich ausgeliehen hat, war kaputt.`],
['b1-8','B1','to oder -ing?','Welche Form nach welchem Verb',
`Nach manchen Verben steht to: want, decide, hope, promise, plan.
> I decided to leave. = Ich beschloss zu gehen.
Nach anderen steht -ing: enjoy, avoid, finish, mind, suggest.
> I enjoy cooking. = Ich koche gerne.
Nach Präpositionen steht immer -ing: good at cooking, look forward to seeing you.`,
`to enjoy=genießen
to decide=entscheiden
to hope=hoffen
to promise=versprechen
to suggest=vorschlagen
to give up=aufgeben
to look forward to=sich freuen auf
instead of=anstatt
to mind=etwas dagegen haben`,
`I enjoy [cooking] for friends.=Ich koche gerne für Freunde.
She decided [to study] medicine.=Sie hat beschlossen, Medizin zu studieren.
He gave up [smoking] last year. | He stopped smoking last year.=Er hat letztes Jahr mit dem Rauchen aufgehört.
I am looking forward to [seeing] you.=Ich freue mich darauf, dich zu sehen.
We hope [to see] you soon.=Wir hoffen, dich bald zu sehen.
Would you mind [opening] the window?=Würde es dir etwas ausmachen, das Fenster zu öffnen?
She is good at [explaining] things.=Sie kann gut Dinge erklären.
He promised [to help] us.=Er hat versprochen, uns zu helfen.
I want you [to be] honest.=Ich möchte, dass du ehrlich bist.
They went home instead of [waiting].=Sie sind nach Hause gegangen, anstatt zu warten.`],
['b2-1','B2','Es wird gemacht','Passiv in allen wichtigen Zeiten',
`Passiv: eine Form von be + dritte Form. Nur be ändert sich mit der Zeit.
> is made, was made, has been made, will be made
Wer es tut, steht mit by dahinter.
> The house was built by my grandfather. = Das Haus wurde von meinem Großvater gebaut.
„man“ übersetzt du im Englischen sehr oft mit dem Passiv.`,
`to build=bauen
to repair=reparieren
to steal=stehlen
to deliver=liefern
to invent=erfinden
to publish=veröffentlichen
bridge=Brücke
century=Jahrhundert
to cancel=absagen, stornieren`,
`The bridge [was built] in 1890.=Die Brücke wurde 1890 gebaut.
English [is spoken] all over the world.=Englisch wird auf der ganzen Welt gesprochen.
My bike [has been stolen]. | My bicycle has been stolen. | My bike was stolen.=Mein Fahrrad ist gestohlen worden.
The parcel [will be delivered] tomorrow. | The package will be delivered tomorrow.=Das Paket wird morgen geliefert.
The car [is being repaired] at the moment. | The car is currently being repaired.=Das Auto wird gerade repariert.
The concert [was cancelled].=Das Konzert wurde abgesagt.
This book [was written] by a friend of mine. | This book was written by one of my friends.=Dieses Buch wurde von einem Freund von mir geschrieben.
The mistakes [must be corrected]. | The mistakes have to be corrected.=Die Fehler müssen korrigiert werden.
[Were] you [invited] to the wedding?=Wurdest du zur Hochzeit eingeladen?
I [was told] to wait here.=Mir wurde gesagt, ich solle hier warten.`],
['b2-2','B2','Was wäre, wenn','If-Sätze für Gedankenspiele',
`Unwirkliche Gegenwart: if + Vergangenheit, dann would + Verb.
> If I had more time, I would travel. = Wenn ich mehr Zeit hätte, würde ich reisen.
Im if-Teil steht kein would. Bei be nimmt man gern were für alle Personen.
> If I were you, I'd accept it. = An deiner Stelle würde ich es annehmen.`,
`lottery=Lotterie
to accept=annehmen, akzeptieren
offer=Angebot
to quit=kündigen, aufhören
rich=reich
truth=Wahrheit
decision=Entscheidung
to imagine=sich vorstellen
instead=stattdessen`,
`If I [had] more time, I would travel more. | I would travel more if I had more time.=Wenn ich mehr Zeit hätte, würde ich mehr reisen.
If I [were] you, I would accept the offer. | If I was you, I would accept the offer.=An deiner Stelle würde ich das Angebot annehmen.
What [would] you do if you won the lottery?=Was würdest du tun, wenn du im Lotto gewinnen würdest?
She [would be] happier if she quit her job.=Sie wäre glücklicher, wenn sie ihren Job kündigen würde.
If we [lived] closer, we could meet more often. | If we lived nearer, we could meet more often.=Wenn wir näher wohnen würden, könnten wir uns öfter treffen.
I [wouldn't] say that if it weren't true. | I wouldn't say that if it wasn't true.=Ich würde das nicht sagen, wenn es nicht wahr wäre.
If he [knew] the truth, he would be furious.=Wenn er die Wahrheit wüsste, wäre er wütend.
Imagine you [could] fly.=Stell dir vor, du könntest fliegen.
Would you help me if I [asked] you?=Würdest du mir helfen, wenn ich dich fragen würde?
If it [weren't] so cold, we would eat outside. | If it wasn't so cold, we would eat outside.=Wenn es nicht so kalt wäre, würden wir draußen essen.`],
['b2-3','B2','Er sagte, dass','Gesagtes wiedergeben',
`Steht das Einleitungsverb in der Vergangenheit (said, told), rückt die Zeit meist eine Stufe zurück.
> „I am tired.“ → She said she was tired. = Sie sagte, sie sei müde.
> „I will call.“ → He said he would call. = Er sagte, er werde anrufen.
say ohne Person, tell mit Person: He said ..., He told me ...
Indirekte Fragen haben normale Satzstellung: I asked where he lived.`,
`to tell=erzählen, sagen
to ask=fragen
whether=ob
to explain=erklären
to claim=behaupten
to admit=zugeben
to reply=antworten
message=Nachricht
rumour=Gerücht`,
`She said she [was] tired. | She said that she was tired.=Sie sagte, sie sei müde.
He told me he [would] call. | He told me that he would call.=Er sagte mir, er werde anrufen.
They asked me where I [lived].=Sie fragten mich, wo ich wohne.
I asked him if he [had] time. | I asked him whether he had time.=Ich fragte ihn, ob er Zeit habe.
She said she [had] never [been] there. | She said that she had never been there.=Sie sagte, sie sei noch nie dort gewesen.
He admitted that he [had made] a mistake. | He admitted he had made a mistake. | He admitted making a mistake.=Er gab zu, dass er einen Fehler gemacht hatte.
My boss [told] me to come earlier.=Mein Chef hat mir gesagt, ich soll früher kommen.
Do you know what time it [is]?=Weißt du, wie spät es ist?
She explained why she [couldn't] come.=Sie erklärte, warum sie nicht kommen konnte.
He [said] nothing about it. | He didn't say anything about it.=Er hat nichts darüber gesagt.`],
['b2-4','B2','Noch davor','Past perfect: had + dritte Form',
`Liegt etwas noch vor einem Zeitpunkt in der Vergangenheit, steht had + dritte Form.
> The train had left when I arrived. = Der Zug war abgefahren, als ich ankam.
Häufige Begleiter: before, after, already, by the time.
Erzählst du der Reihe nach, genügt die einfache Vergangenheit.`,
`before=bevor
after=nachdem
by the time=bis, als
to realise=merken, erkennen
wallet=Geldbörse
to arrive=ankommen
to notice=bemerken
relieved=erleichtert
finally=endlich, schließlich`,
`The train [had] already [left] when I arrived. | When I arrived, the train had already left.=Der Zug war schon abgefahren, als ich ankam.
I realised that I [had forgotten] my wallet. | I realised I had forgotten my wallet.=Ich merkte, dass ich meine Geldbörse vergessen hatte.
She [had] never [seen] the sea before.=Sie hatte das Meer noch nie zuvor gesehen.
After we [had eaten], we went for a walk. | We went for a walk after we had eaten.=Nachdem wir gegessen hatten, gingen wir spazieren.
By the time we got there, the shop [had closed].=Als wir dort ankamen, hatte das Geschäft schon zu.
He was nervous because he [had] not [prepared]. | He was nervous because he hadn't prepared.=Er war nervös, weil er sich nicht vorbereitet hatte.
I [had known] her for years before we married. | I had known her for years before we got married.=Ich hatte sie schon jahrelang gekannt, bevor wir heirateten.
[Had] you ever [flown] before that day?=Warst du vor diesem Tag schon einmal geflogen?
We were relieved that nothing [had happened].=Wir waren erleichtert, dass nichts passiert war.
She noticed that someone [had moved] her chair. | She noticed that somebody had moved her chair.=Sie bemerkte, dass jemand ihren Stuhl verschoben hatte.`],
['b2-5','B2','Hätte ich nur','Bedauern: would have, should have, wish',
`Unwirkliche Vergangenheit: if + had + dritte Form, dann would have + dritte Form.
> If I had known, I would have come. = Hätte ich es gewusst, wäre ich gekommen.
should have = hätte sollen. wish + Vergangenheit = ich wünschte.
> I should have asked. = Ich hätte fragen sollen.
> I wish I had a garden. = Ich wünschte, ich hätte einen Garten.`,
`to regret=bereuen
to wish=wünschen
mistake=Fehler
to warn=warnen
otherwise=sonst
chance=Chance, Gelegenheit
to behave=sich benehmen
fault=Schuld
to waste=verschwenden`,
`If I [had known], I would have come. | I would have come if I had known.=Wenn ich es gewusst hätte, wäre ich gekommen.
You [should have] told me. | You should have told me that.=Du hättest es mir sagen sollen.
I wish I [had] more time.=Ich wünschte, ich hätte mehr Zeit.
If we had left earlier, we [would have] caught the train.=Wenn wir früher gegangen wären, hätten wir den Zug erwischt.
I [shouldn't have] said that.=Ich hätte das nicht sagen sollen.
She wishes she [had studied] harder.=Sie wünschte, sie hätte mehr gelernt.
It [could have] been worse.=Es hätte schlimmer sein können.
He [would have] helped you if you had asked. | If you had asked, he would have helped you.=Er hätte dir geholfen, wenn du gefragt hättest.
I regret [wasting] so much time. | I regret having wasted so much time.=Ich bereue es, so viel Zeit verschwendet zu haben.
It wasn't your fault.=Es war nicht deine Schuld.`],
['b2-6','B2','Wie die Leute reden','Phrasal verbs für den Alltag',
`Verb + kleines Wort ergibt oft eine ganz neue Bedeutung: give up, find out, put off.
Mit Pronomen steht das Objekt in der Mitte:
> Turn it off! Pick me up. = Schalt es aus! Hol mich ab.
Lerne sie wie eigene Vokabeln, mit einem Beispielsatz im Kopf.`,
`to find out=herausfinden
to put off=aufschieben
to run out of=ausgehen, nicht mehr haben
to get along with=auskommen mit
to pick up=abholen, aufheben
to turn down=ablehnen, leiser machen
to look after=sich kümmern um
to work out=klappen, trainieren
to come up with=sich ausdenken`,
`Can you pick me [up] at the airport? | Can you pick me up from the airport?=Kannst du mich am Flughafen abholen?
We have run [out of] milk. | We ran out of milk. | We are out of milk.=Uns ist die Milch ausgegangen.
Stop putting it [off]!=Hör auf, es aufzuschieben!
I get [along with] my colleagues very well. | I get along very well with my colleagues. | I get on very well with my colleagues.=Ich verstehe mich sehr gut mit meinen Kollegen.
She turned [down] the job.=Sie hat die Stelle abgelehnt.
Who is looking [after] the kids? | Who is looking after the children?=Wer passt auf die Kinder auf?
I hope everything works [out].=Ich hoffe, alles klappt.
How did you find [out]? | How did you find that out? | How did you find it out?=Wie hast du es herausgefunden?
He came [up with] a brilliant idea.=Er hatte eine geniale Idee.
Please turn the music [down]. | Please turn down the music.=Bitte mach die Musik leiser.`],
['b2-7','B2','Im Beruf','Formell schreiben und höflich verhandeln',
`Formelle E-Mails: Dear Ms Smith, am Ende Kind regards oder Best regards.
Keine Kurzformen: I am writing to ..., nicht I'm writing.
> I would appreciate it if you could ... = Ich wäre Ihnen dankbar, wenn Sie ... könnten.
Kritik klingt weicher mit I'm afraid ... oder Would it be possible to ...?
„bis“: by Friday = spätestens Freitag, until Friday = die ganze Zeit bis Freitag.`,
`deadline=Frist, Abgabetermin
attachment=Anhang
to apply for=sich bewerben um
experience=Erfahrung
to postpone=verschieben
invoice=Rechnung
to confirm=bestätigen
regarding=bezüglich
to appreciate=schätzen, dankbar sein`,
`I am writing [regarding] your invoice.=Ich schreibe Ihnen bezüglich Ihrer Rechnung.
Please find the document [attached]. | Please find attached the document.=Das Dokument finden Sie im Anhang.
Could you please [confirm] the appointment?=Könnten Sie den Termin bitte bestätigen?
I would like to apply [for] the position.=Ich möchte mich um die Stelle bewerben.
Would it be possible to [postpone] the meeting?=Wäre es möglich, die Besprechung zu verschieben?
We need your answer [by] Friday.=Wir brauchen Ihre Antwort bis spätestens Freitag.
I have five years of [experience] in sales. | I have five years' experience in sales.=Ich habe fünf Jahre Erfahrung im Verkauf.
I look forward to [hearing] from you. | I am looking forward to hearing from you.=Ich freue mich darauf, von Ihnen zu hören.
I am [afraid] we cannot accept this price. | I am afraid that we cannot accept this price.=Leider können wir diesen Preis nicht akzeptieren.
Thank you for your quick [reply]. | Thank you for your quick response. | Thank you for your quick answer.=Danke für Ihre schnelle Antwort.`],
['b2-8','B2','Gut argumentieren','although, despite, however, therefore',
`although + ganzer Satz, despite + Nomen oder -ing. Beides: obwohl, trotz.
> Although it rained, we went out. = Obwohl es regnete, gingen wir raus.
> Despite the rain, we went out. = Trotz des Regens gingen wir raus.
however (jedoch) und therefore (deshalb) beginnen meist einen neuen Satz.
in order to = um zu.`,
`although=obwohl
despite=trotz
however=jedoch
therefore=deshalb
in order to=um zu
on the other hand=andererseits
to agree=zustimmen
opinion=Meinung
advantage=Vorteil`,
`[Although] it was raining, we went out. | We went out although it was raining. | Although it rained, we went out. | Even though it was raining, we went out.=Obwohl es regnete, gingen wir raus.
[Despite] the rain, we had a good time. | We had a good time despite the rain. | In spite of the rain, we had a good time.=Trotz des Regens hatten wir eine gute Zeit.
In my [opinion], it is too expensive.=Meiner Meinung nach ist es zu teuer.
I [agree] with you.=Ich stimme dir zu.
It is expensive. [However], the quality is excellent.=Es ist teuer. Die Qualität ist jedoch ausgezeichnet.
He was ill and [therefore] stayed at home.=Er war krank und blieb deshalb zu Hause.
She is learning English [in order to] work abroad. | She is learning English to work abroad.=Sie lernt Englisch, um im Ausland zu arbeiten.
The biggest [advantage] is the price.=Der größte Vorteil ist der Preis.
On the one hand it is practical, on the other [hand] it is ugly.=Einerseits ist es praktisch, andererseits ist es hässlich.
It depends [on] the situation.=Es kommt auf die Situation an.`]
];

/* Themen für freies Schreiben */
const TOPICS = {
A1:['Stell dich vor: Name, Wohnort, Familie.','Was isst und trinkst du gerne?','Beschreibe deine Wohnung.','Wie sieht dein normaler Montag aus?'],
A2:['Was hast du am letzten Wochenende gemacht?','Schreib einer Freundin von deinen Urlaubsplänen.','Vergleiche zwei Städte, die du kennst.','Schreib eine Nachricht an ein Hotel und bitte um ein ruhiges Zimmer.'],
B1:['Welche Reise hat dich am meisten beeindruckt und warum?','Was war früher in deinem Leben anders?','Gib jemandem Rat, der besser schlafen möchte.','Beschreibe eine Person, die dir wichtig ist.'],
B2:['Sollte jeder nur vier Tage pro Woche arbeiten? Argumentiere.','Was würdest du ändern, wenn du Bürgermeister wärst?','Schreib eine höfliche Beschwerde an einen Onlineshop.','Eine Entscheidung, die du heute anders treffen würdest.'],
Endlos:['Macht Technik uns freier oder abhängiger?','Erzähle eine Geschichte, die mit „It was already too late“ beginnt.','Überzeuge deinen Chef von einer neuen Idee.','Was bedeutet für dich ein gutes Leben?']
};
