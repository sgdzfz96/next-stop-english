/* Wortschatz, Geschichten, Aussprache. IDs entstehen aus der Position: nur unten anhängen, nie umsortieren. */
/* Paket: [Titel, Niveau, Zeilen "Wort=Übersetzung=Beispiel mit [Lücke]=Übersetzung"] */
const VOC = [
['Körper und Gesundheit','A1',`head=Kopf=My [head] hurts.=Mein Kopf tut weh.
hand=Hand=Wash your [hands], please.=Wasch dir bitte die Hände.
back=Rücken=I have pain in my [back].=Ich habe Schmerzen im Rücken.
tooth=Zahn=The dentist pulled out a [tooth].=Der Zahnarzt hat einen Zahn gezogen.
stomach=Magen, Bauch=My [stomach] is empty.=Mein Magen ist leer.
sick=krank=She stayed at home because she was [sick].=Sie blieb zu Hause, weil sie krank war.
pain=Schmerz=The [pain] is getting worse.=Der Schmerz wird schlimmer.
cold=Erkältung=I think I have a [cold].=Ich glaube, ich habe eine Erkältung.
pharmacy=Apotheke=Is there a [pharmacy] near here?=Gibt es hier in der Nähe eine Apotheke?
appointment=Termin=I have an [appointment] at nine.=Ich habe um neun einen Termin.
to breathe=atmen=Please [breathe] slowly.=Bitte atmen Sie langsam.
to feel=sich fühlen=How do you [feel] today?=Wie fühlst du dich heute?`],
['Kleidung','A1',`trousers=Hose=These [trousers] are too long.=Diese Hose ist zu lang.
dress=Kleid=She is wearing a red [dress].=Sie trägt ein rotes Kleid.
coat=Mantel=Take your [coat], it is cold.=Nimm deinen Mantel, es ist kalt.
hat=Hut=He never wears a [hat].=Er trägt nie einen Hut.
size=Größe=Do you have this in a smaller [size]?=Haben Sie das in einer kleineren Größe?
sock=Socke=I can't find my other [sock].=Ich finde meine andere Socke nicht.
glasses=Brille=I need new [glasses].=Ich brauche eine neue Brille.
gloves=Handschuhe=My [gloves] are in the car.=Meine Handschuhe sind im Auto.
to try on=anprobieren=Can I [try on] this jacket?=Kann ich diese Jacke anprobieren?
to fit=passen=The shoes don't [fit] me.=Die Schuhe passen mir nicht.
wool=Wolle=This jumper is made of [wool].=Dieser Pullover ist aus Wolle.
pocket=Tasche (an der Kleidung)=The keys are in my [pocket].=Die Schlüssel sind in meiner Tasche.`],
['In der Küche','A1',`plate=Teller=Put the [plates] on the table.=Stell die Teller auf den Tisch.
knife=Messer=Be careful with that [knife].=Sei vorsichtig mit dem Messer.
spoon=Löffel=I need a clean [spoon].=Ich brauche einen sauberen Löffel.
cup=Tasse=This [cup] is broken.=Diese Tasse ist kaputt.
fridge=Kühlschrank=The milk is in the [fridge].=Die Milch ist im Kühlschrank.
butter=Butter=There is no [butter] left.=Es ist keine Butter mehr da.
salt=Salz=Can you pass me the [salt], please?=Kannst du mir bitte das Salz geben?
potato=Kartoffel=We need two kilos of [potatoes].=Wir brauchen zwei Kilo Kartoffeln.
fresh=frisch=The bread is still [fresh].=Das Brot ist noch frisch.
sweet=süß=This cake is too [sweet].=Dieser Kuchen ist zu süß.
to cut=schneiden=Can you [cut] the onions?=Kannst du die Zwiebeln schneiden?
to taste=schmecken=The soup [tastes] great.=Die Suppe schmeckt großartig.`],
['Wetter und Jahreszeiten','A1',`sun=Sonne=The [sun] is shining.=Die Sonne scheint.
rain=Regen=I love walking in the [rain].=Ich gehe gerne im Regen spazieren.
snow=Schnee=There is a lot of [snow] in the mountains.=In den Bergen liegt viel Schnee.
wind=Wind=The [wind] is very strong today.=Der Wind ist heute sehr stark.
cloud=Wolke=There isn't a [cloud] in the sky.=Am Himmel ist keine Wolke.
warm=warm=It is [warm] enough to eat outside.=Es ist warm genug, um draußen zu essen.
spring=Frühling=Everything is green in [spring].=Im Frühling ist alles grün.
summer=Sommer=Last [summer] was very hot.=Der letzte Sommer war sehr heiß.
autumn=Herbst=The leaves fall in [autumn].=Im Herbst fallen die Blätter.
storm=Sturm=The [storm] destroyed the roof.=Der Sturm hat das Dach zerstört.
umbrella=Regenschirm=Don't forget your [umbrella].=Vergiss deinen Regenschirm nicht.
degree=Grad=It is thirty [degrees] today.=Heute hat es dreißig Grad.`],
['Berufe','A2',`nurse=Krankenpfleger, Krankenschwester=My sister works as a [nurse].=Meine Schwester arbeitet als Krankenschwester.
engineer=Ingenieur=He wants to become an [engineer].=Er möchte Ingenieur werden.
lawyer=Anwalt=You should talk to a [lawyer].=Du solltest mit einem Anwalt sprechen.
cook=Koch=The [cook] burned the sauce.=Der Koch hat die Soße anbrennen lassen.
salary=Gehalt=She is not happy with her [salary].=Sie ist mit ihrem Gehalt nicht zufrieden.
colleague=Kollege=I have lunch with my [colleagues].=Ich esse mit meinen Kollegen zu Mittag.
employee=Mitarbeiter=The company has fifty [employees].=Die Firma hat fünfzig Mitarbeiter.
staff=Personal=The hotel [staff] were very friendly.=Das Hotelpersonal war sehr freundlich.
to earn=verdienen=How much do you [earn]?=Wie viel verdienst du?
to retire=in Pension gehen=My father [retired] last year.=Mein Vater ist letztes Jahr in Pension gegangen.
training=Ausbildung, Schulung=The [training] takes three years.=Die Ausbildung dauert drei Jahre.
self-employed=selbstständig=She has been [self-employed] since May.=Sie ist seit Mai selbstständig.`],
['Auf Reisen','A2',`suitcase=Koffer=My [suitcase] is too heavy.=Mein Koffer ist zu schwer.
passport=Reisepass=May I see your [passport]?=Darf ich Ihren Reisepass sehen?
journey=Reise, Fahrt=The [journey] took five hours.=Die Fahrt dauerte fünf Stunden.
platform=Bahnsteig=The train leaves from [platform] two.=Der Zug fährt von Bahnsteig zwei ab.
border=Grenze=We crossed the [border] at midnight.=Wir haben um Mitternacht die Grenze überquert.
abroad=ins Ausland, im Ausland=They go [abroad] every summer.=Sie fahren jeden Sommer ins Ausland.
map=Landkarte, Stadtplan=Can you show me that on the [map]?=Können Sie mir das auf dem Stadtplan zeigen?
sight=Sehenswürdigkeit=We want to see all the famous [sights].=Wir wollen alle berühmten Sehenswürdigkeiten sehen.
to pack=packen=I haven't [packed] yet.=Ich habe noch nicht gepackt.
to land=landen=The plane [landed] on time.=Das Flugzeug ist pünktlich gelandet.
beach=Strand=The hotel is close to the [beach].=Das Hotel ist nahe am Strand.
return ticket=Hin- und Rückfahrkarte=A [return ticket] to Oxford, please.=Eine Hin- und Rückfahrkarte nach Oxford, bitte.`],
['Gefühle','A2',`proud=stolz=I am very [proud] of you.=Ich bin sehr stolz auf dich.
afraid=ängstlich=She is [afraid] of the dark.=Sie hat Angst vor der Dunkelheit.
surprised=überrascht=I was [surprised] to see him.=Ich war überrascht, ihn zu sehen.
lonely=einsam=He often feels [lonely].=Er fühlt sich oft einsam.
jealous=eifersüchtig=Are you [jealous] of your brother?=Bist du auf deinen Bruder eifersüchtig?
excited=aufgeregt, voller Vorfreude=The children are [excited] about the trip.=Die Kinder freuen sich schon sehr auf den Ausflug.
disappointed=enttäuscht=We were [disappointed] with the food.=Wir waren vom Essen enttäuscht.
embarrassed=verlegen, peinlich berührt=He was [embarrassed] by his mistake.=Sein Fehler war ihm peinlich.
to laugh=lachen=We [laughed] all evening.=Wir haben den ganzen Abend gelacht.
to cry=weinen=Why is the baby [crying]?=Warum weint das Baby?
to miss=vermissen=I [miss] my family.=Ich vermisse meine Familie.
mood=Stimmung, Laune=She is in a good [mood] today.=Sie hat heute gute Laune.`],
['Haushalt','A2',`to tidy up=aufräumen=Please [tidy up] your room.=Bitte räum dein Zimmer auf.
rubbish=Müll=Who takes out the [rubbish]?=Wer bringt den Müll hinaus?
washing machine=Waschmaschine=The [washing machine] is broken.=Die Waschmaschine ist kaputt.
key=Schlüssel=I left my [key] at work.=Ich habe meinen Schlüssel in der Arbeit gelassen.
rent=Miete=The [rent] is too high.=Die Miete ist zu hoch.
light=Licht=Turn off the [light], please.=Mach bitte das Licht aus.
blanket=Decke=Do you need another [blanket]?=Brauchst du noch eine Decke?
towel=Handtuch=There are clean [towels] in the bathroom.=Im Badezimmer sind saubere Handtücher.
dirty=schmutzig=The windows are really [dirty].=Die Fenster sind wirklich schmutzig.
stairs=Treppe=He fell down the [stairs].=Er ist die Treppe hinuntergefallen.
floor=Boden, Stockwerk=We live on the third [floor].=Wir wohnen im dritten Stock.
to fix=reparieren=Can you [fix] the tap?=Kannst du den Wasserhahn reparieren?`],
['In der Stadt','B1',`crowded=überfüllt=The tube is always [crowded] in the morning.=Die U-Bahn ist am Morgen immer überfüllt.
traffic jam=Stau=We were stuck in a [traffic jam].=Wir steckten im Stau.
crossing=Übergang, Kreuzung=Turn right at the next [crossing].=Biegen Sie an der nächsten Kreuzung rechts ab.
town hall=Rathaus=They got married in the [town hall].=Sie haben im Rathaus geheiratet.
suburb=Vorort=We moved to a quiet [suburb].=Wir sind in einen ruhigen Vorort gezogen.
pavement=Gehsteig=Please don't park on the [pavement].=Bitte parken Sie nicht auf dem Gehsteig.
public transport=öffentliche Verkehrsmittel=I use [public transport] every day.=Ich benutze jeden Tag öffentliche Verkehrsmittel.
to get lost=sich verirren=We [got lost] in the old town.=Wir haben uns in der Altstadt verirrt.
distance=Entfernung=The hotel is within walking [distance].=Das Hotel ist zu Fuß erreichbar.
corner=Ecke=There is a bakery around the [corner].=Um die Ecke gibt es eine Bäckerei.
safe=sicher=This part of town is quite [safe].=Dieser Stadtteil ist ziemlich sicher.
resident=Bewohner=The [residents] complained about the noise.=Die Bewohner beschwerten sich über den Lärm.`],
['Im Büro','B1',`meeting=Besprechung=The [meeting] lasted two hours.=Die Besprechung dauerte zwei Stunden.
schedule=Zeitplan=We are behind [schedule].=Wir sind im Verzug.
task=Aufgabe=This [task] is urgent.=Diese Aufgabe ist dringend.
customer=Kunde=The [customer] is always right.=Der Kunde hat immer recht.
department=Abteilung=She works in another [department].=Sie arbeitet in einer anderen Abteilung.
to attend=teilnehmen an=I can't [attend] the meeting.=Ich kann an der Besprechung nicht teilnehmen.
to improve=verbessern=We have to [improve] our service.=Wir müssen unseren Service verbessern.
to deal with=sich kümmern um=I will [deal with] it tomorrow.=Ich kümmere mich morgen darum.
overtime=Überstunden=He works a lot of [overtime].=Er macht viele Überstunden.
sick leave=Krankenstand=She has been on [sick leave] for a week.=Sie ist seit einer Woche im Krankenstand.
goal=Ziel=We have reached our [goal].=Wir haben unser Ziel erreicht.
to hire=einstellen=They want to [hire] two more people.=Sie wollen noch zwei Leute einstellen.`],
['Technik und Internet','B1',`password=Passwort=I have forgotten my [password].=Ich habe mein Passwort vergessen.
screen=Bildschirm=The [screen] is cracked.=Der Bildschirm hat einen Sprung.
to charge=aufladen=I need to [charge] my phone.=Ich muss mein Handy aufladen.
battery=Akku, Batterie=The [battery] is almost empty.=Der Akku ist fast leer.
to download=herunterladen=You can [download] the app for free.=Du kannst die App gratis herunterladen.
to delete=löschen=I [deleted] the photo by mistake.=Ich habe das Foto versehentlich gelöscht.
to save=speichern=Did you [save] the document?=Hast du das Dokument gespeichert?
device=Gerät=The app works on every [device].=Die App funktioniert auf jedem Gerät.
to connect=verbinden=I can't [connect] to the internet.=Ich kann keine Verbindung zum Internet herstellen.
search engine=Suchmaschine=Type the word into a [search engine].=Gib das Wort in eine Suchmaschine ein.
privacy=Privatsphäre=I care about my [privacy].=Meine Privatsphäre ist mir wichtig.
to turn off=ausschalten=Please [turn off] your phones.=Bitte schalten Sie Ihre Handys aus.`],
['Geld','B1',`account=Konto=I would like to open an [account].=Ich möchte ein Konto eröffnen.
cash=Bargeld=I don't have any [cash] on me.=Ich habe kein Bargeld dabei.
to save up=sparen=We are [saving up] for a house.=Wir sparen auf ein Haus.
to owe=schulden=You still [owe] me ten euros.=Du schuldest mir noch zehn Euro.
to lend=verleihen, leihen=Can you [lend] me some money?=Kannst du mir etwas Geld leihen?
debt=Schulden=He is in [debt].=Er hat Schulden.
tax=Steuer=[Taxes] are going up again.=Die Steuern steigen schon wieder.
receipt=Kassenbon, Beleg=Do you need a [receipt]?=Brauchen Sie einen Beleg?
discount=Rabatt=Students get a [discount].=Studenten bekommen einen Rabatt.
loan=Kredit=The bank refused the [loan].=Die Bank hat den Kredit abgelehnt.
insurance=Versicherung=The [insurance] paid for the damage.=Die Versicherung hat den Schaden bezahlt.
to afford=sich leisten=I can't [afford] a new car.=Ich kann mir kein neues Auto leisten.`],
['Natur und Umwelt','B1',`forest=Wald=We went for a walk in the [forest].=Wir sind im Wald spazieren gegangen.
lake=See=You can swim in this [lake].=In diesem See kann man schwimmen.
river=Fluss=The [river] is very deep here.=Der Fluss ist hier sehr tief.
mountain=Berg=They climbed the highest [mountain].=Sie haben den höchsten Berg bestiegen.
environment=Umwelt=We must protect the [environment].=Wir müssen die Umwelt schützen.
pollution=Verschmutzung=Air [pollution] is a serious problem.=Luftverschmutzung ist ein ernstes Problem.
waste=Abfall, Verschwendung=That is a [waste] of time.=Das ist Zeitverschwendung.
to recycle=recyceln=We [recycle] paper and glass.=Wir recyceln Papier und Glas.
species=Art, Spezies=Many [species] are in danger.=Viele Arten sind in Gefahr.
climate=Klima=The [climate] is changing quickly.=Das Klima verändert sich schnell.
to grow=wachsen, anbauen=We [grow] our own vegetables.=Wir bauen unser eigenes Gemüse an.
energy=Energie=This lamp uses less [energy].=Diese Lampe verbraucht weniger Energie.`],
['Charakter','B2',`reliable=zuverlässig=She is the most [reliable] person I know.=Sie ist der zuverlässigste Mensch, den ich kenne.
selfish=egoistisch=Don't be so [selfish].=Sei nicht so egoistisch.
ambitious=ehrgeizig=He is young and [ambitious].=Er ist jung und ehrgeizig.
stubborn=stur=My father is as [stubborn] as a mule.=Mein Vater ist stur wie ein Esel.
polite=höflich=Try to be [polite], even when you are angry.=Versuch höflich zu sein, auch wenn du wütend bist.
rude=unhöflich=It is [rude] to interrupt people.=Es ist unhöflich, Leute zu unterbrechen.
sensitive=sensibel, empfindlich=He is very [sensitive] to criticism.=Er ist sehr empfindlich gegenüber Kritik.
confident=selbstbewusst=You should be more [confident].=Du solltest selbstbewusster sein.
modest=bescheiden=She is too [modest] to say it.=Sie ist zu bescheiden, um es zu sagen.
lazy=faul=I was too [lazy] to cook.=Ich war zu faul zum Kochen.
to trust=vertrauen=You can [trust] me.=Du kannst mir vertrauen.
sense of humour=Sinn für Humor=I like her [sense of humour].=Ich mag ihren Sinn für Humor.`],
['Freizeit und Kultur','B2',`audience=Publikum=The [audience] loved the show.=Das Publikum liebte die Show.
performance=Aufführung, Leistung=It was a brilliant [performance].=Es war eine großartige Aufführung.
exhibition=Ausstellung=The [exhibition] opens on Friday.=Die Ausstellung eröffnet am Freitag.
novel=Roman=I have just finished her new [novel].=Ich habe gerade ihren neuen Roman ausgelesen.
plot=Handlung=The [plot] was hard to follow.=Der Handlung war schwer zu folgen.
to entertain=unterhalten=He knows how to [entertain] people.=Er weiß, wie man Leute unterhält.
to relax=sich entspannen=I need some time to [relax].=Ich brauche etwas Zeit, um mich zu entspannen.
to join=mitmachen, beitreten=Would you like to [join] us?=Möchtest du dich uns anschließen?
competition=Wettbewerb=She won the [competition].=Sie hat den Wettbewerb gewonnen.
review=Kritik, Bewertung=The film got terrible [reviews].=Der Film bekam schreckliche Kritiken.
leisure time=Freizeit=I have very little [leisure time].=Ich habe sehr wenig Freizeit.
worth=wert=The museum is [worth] a visit.=Das Museum ist einen Besuch wert.`],
['Nachrichten und Gesellschaft','B2',`government=Regierung=The [government] has announced new measures.=Die Regierung hat neue Maßnahmen angekündigt.
election=Wahl=The [election] takes place in May.=Die Wahl findet im Mai statt.
law=Gesetz=The new [law] is controversial.=Das neue Gesetz ist umstritten.
society=Gesellschaft=We live in a modern [society].=Wir leben in einer modernen Gesellschaft.
survey=Umfrage=According to a [survey], most people agree.=Laut einer Umfrage stimmen die meisten Leute zu.
to increase=steigen, erhöhen=Prices have [increased] sharply.=Die Preise sind stark gestiegen.
to decrease=sinken, verringern=The number of accidents has [decreased].=Die Zahl der Unfälle ist gesunken.
issue=Thema, Problem=This is an important [issue].=Das ist ein wichtiges Thema.
crime=Verbrechen, Kriminalität=The police solved the [crime].=Die Polizei hat das Verbrechen aufgeklärt.
to affect=betreffen, beeinflussen=The strike [affects] thousands of travellers.=Der Streik betrifft Tausende Reisende.
source=Quelle=Always check the [source].=Überprüfe immer die Quelle.
to claim=behaupten=He [claims] to know nothing.=Er behauptet, nichts zu wissen.`]
];
/* Geschichte: [Titel, Niveau, Sätze "en=de", Fragen "Frage|richtig|falsch|falsch"] */
const STORIES = [
['Der falsche Bus','A1',`Tom is on the bus.=Tom ist im Bus.
He is going to work.=Er fährt zur Arbeit.
He reads a book and drinks his coffee.=Er liest ein Buch und trinkt seinen Kaffee.
After twenty minutes he looks out of the window.=Nach zwanzig Minuten schaut er aus dem Fenster.
He sees the sea.=Er sieht das Meer.
His office is not near the sea!=Sein Büro ist nicht in der Nähe des Meeres!
He is on the wrong bus.=Er ist im falschen Bus.
Tom calls his boss and says: I am working from the beach today.=Tom ruft seine Chefin an und sagt: Ich arbeite heute vom Strand aus.`,`Where does Tom want to go?|To work|To the beach|Home
What does he see from the window?|The sea|His office|A school
What is the problem?|He is on the wrong bus|He has no ticket|He is ill`],
['Der neue Nachbar','A1',`Anna has a new neighbour.=Anna hat einen neuen Nachbarn.
His name is Ben and he has a big dog.=Er heißt Ben und hat einen großen Hund.
Anna is afraid of dogs.=Anna hat Angst vor Hunden.
Every morning the dog waits at her door.=Jeden Morgen wartet der Hund vor ihrer Tür.
One day Anna gives him some cheese.=Eines Tages gibt Anna ihm etwas Käse.
Now they are good friends.=Jetzt sind sie gute Freunde.
Ben says: My dog likes you more than me.=Ben sagt: Mein Hund mag dich lieber als mich.`,`Who is Ben?|The new neighbour|Anna's brother|A dog
How does Anna feel about dogs at first?|She is afraid of them|She loves them|She has two dogs
What does she give the dog?|Cheese|Meat|Water`],
['Die Überraschung','A2',`Last Saturday was Julia's birthday.=Letzten Samstag hatte Julia Geburtstag.
Nobody called her in the morning.=Am Morgen rief sie niemand an.
She was sad and decided to go for a walk.=Sie war traurig und beschloss, spazieren zu gehen.
When she came home, the door was open.=Als sie nach Hause kam, war die Tür offen.
She heard strange noises in the kitchen.=Sie hörte seltsame Geräusche in der Küche.
She took an umbrella and went in slowly.=Sie nahm einen Regenschirm und ging langsam hinein.
Suddenly all her friends shouted: Happy birthday!=Plötzlich riefen alle ihre Freunde: Alles Gute zum Geburtstag!
Her brother said: Please put the umbrella down.=Ihr Bruder sagte: Bitte leg den Regenschirm weg.`,`Why was Julia sad?|Nobody called her|She lost her keys|It was raining
Why did she take the umbrella?|She thought someone had broken in|It was raining|She wanted to go out again
Who was in the kitchen?|Her friends|A thief|Nobody`],
['Das verlorene Handy','A2',`David couldn't find his phone.=David konnte sein Handy nicht finden.
He looked under the bed, in the car and even in the fridge.=Er schaute unter dem Bett, im Auto und sogar im Kühlschrank nach.
He was getting more and more nervous.=Er wurde immer nervöser.
So he called his wife and told her about the problem.=Also rief er seine Frau an und erzählte ihr von dem Problem.
Can you call my number, he asked.=Kannst du meine Nummer anrufen, fragte er.
There was a long silence.=Es gab eine lange Stille.
David, she said, what are you holding in your hand?=David, sagte sie, was hältst du in der Hand?`,`Where was the phone?|In his hand|In the fridge|In the car
Who did David call?|His wife|His boss|The police
How did he feel?|Nervous|Happy|Bored`],
['Ein Job in London','B1',`Emma had always dreamed of working in London.=Emma hatte immer davon geträumt, in London zu arbeiten.
After years of hesitation, she finally sent an application.=Nach Jahren des Zögerns schickte sie endlich eine Bewerbung ab.
Two weeks later she was invited to an interview.=Zwei Wochen später wurde sie zu einem Gespräch eingeladen.
On the way there, she helped an old man who had dropped his shopping.=Auf dem Weg dorthin half sie einem alten Mann, dem sein Einkauf hinuntergefallen war.
Because of this, she arrived ten minutes late.=Deshalb kam sie zehn Minuten zu spät.
She was sure that she had lost her chance.=Sie war sicher, dass sie ihre Chance vertan hatte.
Then the door opened and the old man walked in.=Dann ging die Tür auf und der alte Mann kam herein.
He smiled and said: I think we have already met.=Er lächelte und sagte: Ich glaube, wir kennen uns schon.`,`Why was Emma late?|She helped someone|She missed the train|She got lost
What did she think?|That she had lost her chance|That she would get the job|That the man was rude
Who was the old man, most likely?|Someone from the company|Her grandfather|A taxi driver`],
['Ohne Internet','B1',`Last winter our internet stopped working for a whole week.=Letzten Winter funktionierte unser Internet eine ganze Woche lang nicht.
At first the children were furious.=Zuerst waren die Kinder wütend.
They didn't know what to do with themselves.=Sie wussten nichts mit sich anzufangen.
On the second evening my daughter found an old board game.=Am zweiten Abend fand meine Tochter ein altes Brettspiel.
We played until midnight and laughed a lot.=Wir spielten bis Mitternacht und lachten viel.
When the technician finally came, nobody was in a hurry.=Als der Techniker endlich kam, hatte es niemand eilig.
My son asked him if he could come back next week.=Mein Sohn fragte ihn, ob er nächste Woche wiederkommen könnte.`,`How long was the internet down?|A week|A day|A month
What did the daughter find?|A board game|A book|A phone
What does the son's question show?|He enjoyed the time without internet|He doesn't like the technician|He wants a new computer`],
['Der ehrliche Finder','B2',`While cleaning a train, Paul came across an envelope full of cash.=Beim Reinigen eines Zuges stieß Paul auf einen Umschlag voller Bargeld.
He could have kept it without anyone noticing.=Er hätte ihn behalten können, ohne dass es jemand bemerkt hätte.
Instead, he handed it in at the lost property office.=Stattdessen gab er ihn im Fundbüro ab.
Months went by and he had almost forgotten about it.=Monate vergingen, und er hatte es fast vergessen.
Then he received a letter from an elderly woman.=Dann erhielt er einen Brief von einer älteren Frau.
The money had been meant for her grandson's operation.=Das Geld war für die Operation ihres Enkels bestimmt gewesen.
Thanks to him, the boy was able to walk again.=Dank ihm konnte der Junge wieder gehen.
Paul still keeps the letter in his wallet.=Paul bewahrt den Brief noch immer in seiner Geldbörse auf.`,`What did Paul do with the money?|He handed it in|He kept it|He gave it to a friend
What was the money for?|An operation|A holiday|A new train
What does he keep in his wallet?|The letter|The cash|A photo`],
['Vier Tage Arbeit','B2',`A small company decided to introduce a four-day week.=Eine kleine Firma beschloss, die Viertagewoche einzuführen.
Many people doubted whether it would work.=Viele bezweifelten, ob das funktionieren würde.
However, the results surprised even the critics.=Die Ergebnisse überraschten jedoch sogar die Kritiker.
Although the staff worked fewer hours, they achieved more.=Obwohl das Personal weniger Stunden arbeitete, erreichte es mehr.
Meetings became shorter because nobody wanted to waste time.=Besprechungen wurden kürzer, weil niemand Zeit verschwenden wollte.
On the other hand, some customers complained about slower replies.=Andererseits beschwerten sich manche Kunden über langsamere Antworten.
The manager admitted that the solution was not perfect.=Die Chefin gab zu, dass die Lösung nicht perfekt war.
Still, no one would like to go back.=Trotzdem möchte niemand zurück.`,`What surprised the critics?|The staff achieved more|The company closed|People quit their jobs
Why did meetings become shorter?|Nobody wanted to waste time|There were fewer customers|The manager was ill
What did some customers complain about?|Slower replies|Higher prices|Rude staff`]
];
/* Aussprache: [Laut, Erklärung, Wortpaare, Sätze] */
const SOUNDS = [
['th wie in think','Leg die Zungenspitze leicht zwischen die Zähne und blase Luft. Kein s!','think/sink thick/sick mouth/mouse path/pass','I [think] it is Thursday.=Ich glaube, es ist Donnerstag.\nThank you for [everything].=Danke für alles.\nMy [birthday] is on the third of March.=Mein Geburtstag ist am dritten März.'],
['th wie in this','Gleiche Zungenstellung, aber mit Stimme: Es muss summen. Kein d und kein s!','they/day then/den those/doze there/dare','[This] is my mother.=Das ist meine Mutter.\nThey are [there] now.=Sie sind jetzt dort.\nThe weather is better than [the] other day.=Das Wetter ist besser als neulich.'],
['w und v','Beim w formst du runde Lippen wie bei u, die Zähne berühren nichts. Beim v berühren die oberen Zähne die Unterlippe.','wine/vine west/vest wet/vet while/vile','We [want] warm water.=Wir wollen warmes Wasser.\nWhat a [very] wonderful view!=Was für eine wunderbare Aussicht!\nWe [visited] a village in Wales.=Wir haben ein Dorf in Wales besucht.'],
['Weiches Wortende','Deutsch macht b, d, g am Ende hart. Im Englischen bleiben sie weich, und der Vokal davor wird länger.','bad/bat bag/back cab/cap road/wrote','My [dad] had a bad day.=Mein Papa hatte einen schlechten Tag.\nThe [bag] is on the bed.=Die Tasche ist auf dem Bett.\nI read a [good] book.=Ich habe ein gutes Buch gelesen.'],
['a wie in cat','Mund weit auf, ein Laut zwischen a und ä. Nicht wie das e in Bett.','man/men bad/bed sat/set pan/pen','That [man] has a black cat.=Dieser Mann hat eine schwarze Katze.\nI am [glad] you came back.=Ich bin froh, dass du zurückgekommen bist.\nThe [bank] is next to the station.=Die Bank ist neben dem Bahnhof.'],
['Kurz und lang: ship, sheep','Das kurze i ist locker und offen, das lange ee gespannt, mit Lächeln.','ship/sheep live/leave sit/seat fill/feel','I [live] near the beach.=Ich wohne in der Nähe des Strandes.\nPlease take a [seat] and sit down.=Nehmen Sie bitte Platz und setzen Sie sich.\nI [feel] a bit ill this week.=Ich fühle mich diese Woche etwas krank.'],
['Das englische r','Die Zunge berührt nichts, die Spitze zeigt nach hinten oben. Kein Rollen und kein Rachenlaut.','right/light road/load wrong/long rice/lice','The [red] car is on the right.=Das rote Auto ist rechts.\nI [really] like brown bread.=Ich mag dunkles Brot wirklich gerne.\nTomorrow it will [rain] in Rome.=Morgen wird es in Rom regnen.'],
['j und ch','Bei j wie in job klingt die Stimme mit, bei ch wie in cheap nicht. Aus job wird sonst schnell „tschob“.','joke/choke jeep/cheap Jane/chain large/larch','My [job] is great.=Mein Job ist toll.\nJohn and Jane are [just] friends.=John und Jane sind nur Freunde.\nI usually have orange [juice] for breakfast.=Ich trinke normalerweise Orangensaft zum Frühstück.']
];
DLG.push(
['Nach dem Weg fragen','Dich in der Stadt zurechtfinden',[
['Hello! You look a bit lost.','Hallo! Sie sehen aus, als hätten Sie sich verirrt.','Frag, wie du zum Bahnhof kommst.','How do I get to the station?|How can I get to the station?|Where is the station, please?','Wie komme ich zum Bahnhof?','how/where,station'],
['Go straight on and turn left at the bank.','Gehen Sie geradeaus und bei der Bank links.','Frag, ob es weit ist.','Is it far?|Is it far from here?|How far is it?','Ist es weit?','far'],
['About ten minutes on foot.','Etwa zehn Minuten zu Fuß.','Frag, ob es auch einen Bus gibt.','Is there a bus?|Is there also a bus?|Is there a bus as well?','Gibt es auch einen Bus?','is/are,bus'],
['Yes, number twelve stops over there.','Ja, die Nummer zwölf hält dort drüben.','Bitte darum, das noch einmal zu wiederholen.','Could you say that again, please?|Could you repeat that, please?|Can you repeat that, please?','Könnten Sie das bitte wiederholen?','again/repeat'],
['Number twelve. It stops over there.','Nummer zwölf. Sie hält dort drüben.','Bedank dich für die Hilfe.','Thank you for your help.|Thanks for your help.|Thank you very much for your help.','Danke für Ihre Hilfe.','thank/thanks']]],
['Im Restaurant','Etwas stimmt nicht',[
['Good evening. Do you have a reservation?','Guten Abend. Haben Sie reserviert?','Du hast einen Tisch für zwei reserviert.','I have booked a table for two.|Yes, I booked a table for two.|I have reserved a table for two.','Ich habe einen Tisch für zwei reserviert.','table,two'],
['Here you are. Would you like to order?','Bitte sehr. Möchten Sie bestellen?','Frag, was die Kellnerin empfiehlt.','What do you recommend?|What can you recommend?|What would you recommend?','Was empfehlen Sie?','what,recommend'],
['The fish is excellent today.','Der Fisch ist heute ausgezeichnet.','Du nimmst den Fisch.','I will have the fish.|I will take the fish, please.|I would like the fish, please.','Ich nehme den Fisch.','fish'],
['Is everything all right?','Ist alles in Ordnung?','Sag höflich, dass dein Essen leider kalt ist.','I am afraid my food is cold.|I am sorry, but my food is cold.','Leider ist mein Essen kalt.','food/fish/it,cold'],
['I am so sorry. I will bring you a new one.','Das tut mir sehr leid. Ich bringe Ihnen ein neues.','Bitte um die Rechnung, wenn du fertig bist.','Could I have the bill, please?|Can I have the bill, please?|The bill, please.','Könnte ich bitte die Rechnung haben?','bill']]],
['Am Telefon','Einen Termin verschieben',[
['Good morning, Smith and Partners. How can I help you?','Guten Morgen, Smith und Partner. Wie kann ich Ihnen helfen?','Du möchtest mit Frau Brown sprechen.','I would like to speak to Ms Brown, please.|Could I speak to Ms Brown, please?|Can I speak to Ms Brown, please?','Ich möchte bitte mit Frau Brown sprechen.','speak/talk,brown'],
['I am afraid she is in a meeting. Can I take a message?','Leider ist sie in einer Besprechung. Kann ich etwas ausrichten?','Du musst deinen Termin verschieben.','I need to postpone my appointment.|I have to postpone my appointment.|I need to change my appointment.','Ich muss meinen Termin verschieben.','postpone/change/move,appointment/meeting'],
['No problem. When would suit you?','Kein Problem. Wann würde es Ihnen passen?','Donnerstagnachmittag wäre gut.','Thursday afternoon would be good.|Thursday afternoon would be great.|Would Thursday afternoon be possible?','Donnerstagnachmittag wäre gut.','thursday,afternoon'],
['Is three o\'clock all right?','Passt drei Uhr?','Ja, das passt dir perfekt.','Yes, that is perfect.|Yes, that suits me perfectly.|Yes, three is perfect.','Ja, das ist perfekt.','yes/perfect/great/fine/good'],
['Great. I will let her know.','Gut. Ich gebe ihr Bescheid.','Bitte um eine Bestätigung per E-Mail.','Could you confirm it by email, please?|Could you please confirm that by email?|Can you confirm it by email, please?','Könnten Sie es bitte per E-Mail bestätigen?','confirm/send,email/mail']]],
['Meinungen austauschen','Höflich zustimmen und widersprechen',[
['I think everyone should learn to cook at school.','Ich finde, jeder sollte in der Schule kochen lernen.','Stimm zu und sag, dass es sehr nützlich ist.','I agree. It is very useful.|I agree with you. It is very useful.|You are right. It is very useful.','Ich stimme zu. Es ist sehr nützlich.','agree/right,useful'],
['But is it more important than maths?','Aber ist es wichtiger als Mathematik?','Deiner Meinung nach ist beides wichtig.','In my opinion, both are important.|I think both are important.','Meiner Meinung nach ist beides wichtig.','both,important'],
['Some people say it is a waste of time.','Manche sagen, es sei Zeitverschwendung.','Widersprich höflich.','I am not sure I agree.|I see your point, but I disagree.|I am afraid I disagree.','Ich bin nicht sicher, ob ich zustimme.','agree/disagree/not'],
['Why not?','Warum nicht?','Begründe: Wer kocht, lebt gesünder.','People who cook are healthier.|Because people who cook are healthier.|Because people who cook live healthier lives.','Menschen, die kochen, sind gesünder.','cook,healthier/healthy'],
['Good point. What would you cook first?','Gutes Argument. Was würdest du zuerst kochen?','Du würdest mit einer Suppe anfangen.','I would start with a soup.|I would start with soup.|I would cook a soup first.','Ich würde mit einer Suppe anfangen.','would,soup']]]
);
const PACKS = VOC.map(([title, level, t], i) => { const r = t.split('\n').map(l => l.split('=')); return { id: 'v-' + (i + 1), title, level, sub: r.length + ' Wörter', tip: [], words: r.map(x => ({ kind: 'w', en: x[0], de: x[1], alts: [], gap: [], ex: x[2] })), sents: r.map(x => sentence(x[2], [], x[3])) }; });
const TALES = STORIES.map(([title, level, t, q], i) => ({ id: 'st-' + (i + 1), title, level, sub: 'Geschichte', tip: [], words: [], sents: t.split('\n').map(l => { const [e, d] = l.split('='); return sentence(e, [], d); }), quiz: q.split('\n').map(l => { const [de, en, ...no] = l.split('|'); return { kind: 'q', de, en, opts: [en, ...no] }; }) }));
const SAYS = SOUNDS.map(([title, tip, p, s], i) => ({ id: 'p-' + (i + 1), title, level: '', sub: 'Aussprache', tip: [tip, ...p.split(' ').slice(0, 2).map(x => '> ' + x.replace('/', ' klingt anders als '))], words: [], sents: s.split('\n').map(l => { const [e, d] = l.split('='); return sentence(e, [], d); }), quiz: p.split(' ').flatMap(x => { const [a, b] = x.split('/'); return [[a, b], [b, a]].map(([en, no]) => ({ kind: 'q', en, de: `Verwechselbar mit: ${no}`, opts: [a, b] })); }) }));
const EXTRA = [...PACKS, ...TALES, ...SAYS];
PACKS.forEach(u => [...u.words, ...u.sents].forEach(c => norm(c.en).forEach(w => LEX.add(w))));
/* Vier Runden je Wortpaket */
const ROUNDS = ['Wörter 1 bis 4', 'Wörter 5 bis 8', 'Wörter 9 bis 12', 'Alles frei schreiben'];
function packPlan(u, k) {
  const w = i => u.id + ':w' + i, s = i => u.id + ':s' + i, q = [], add = (id, type) => q.push({ id, type });
  if (k === 3) { shuffle([...u.words.keys()]).forEach((i, n) => add(n % 3 ? w(i) : s(i), n % 3 ? 'typew' : ['type', 'say', 'listen', 'type'][n / 3])); return q; }
  const ix = [0, 1, 2, 3].map(i => k * 4 + i);
  ix.forEach((i, n) => { add(w(i), 'intro'); if (n % 2) { add(w(i), 'pickde'); add(w(ix[n - 1]), 'pick'); add(s(i), 'gap'); add(s(ix[n - 1]), 'gap'); } });
  q.push({ id: w(ix[0]), type: 'match', ids: ix.map(w) });
  add(s(ix[0]), 'bank'); add(s(ix[1]), 'listenbank'); add(s(ix[2]), 'read'); add(s(ix[3]), 'bank'); shuffle(ix).forEach(i => add(w(i), 'typew'));
  return q;
}
const talePlan = u => { const id = u.id + ':', ss = shuffle([...u.sents.keys()].filter(i => u.sents[i].en.split(' ').length < 11)); return [{ id: id + 'tale', type: 'tale' }, ...u.quiz.map((_, i) => ({ id: id + 'q' + i, type: 'quiz' })), { id: id + 's' + ss[0], type: 'listenbank' }, { id: id + 's' + ss[1], type: 'bank' }, { id: id + 's' + ss[2], type: 'read' }]; };
const soundPlan = u => { const id = u.id + ':', r = []; for (let i = 0; i < u.quiz.length; i += 2) r.push(i + (Math.random() * 2 | 0), i + (Math.random() * 2 | 0)); return [{ id: id + 'tip', type: 'tip' }, ...shuffle(r).map(i => ({ id: id + 'q' + i, type: 'hear' })), ...u.sents.map((_, i) => ({ id: id + 's' + i, type: 'read' })), { id: id + 's0', type: 'say' }]; };
