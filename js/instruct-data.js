'use strict';
// Eerste lesopzet. Alle waarden en afbeeldingen in de demonstraties zijn illustratief.
window.GereedschapLessen=[
 {id:'schuifmaat',title:'Meten met een schuifmaat',area:'Meettechniek',tools:['MET005'],intro:'Buiten- en binnenmaten meten en de digitale waarde aflezen.',steps:[
 ['Nulcontrole','Voorbereiden','Controleer de meetvlakken volgens de handleiding. Breng de schone buitenbekken zonder kracht bij elkaar en controleer de nulwaarde.','Begin niet met meten als de nulcontrole niet klopt.'],
 ['Werkstuk meten','Buitenmaat','Plaats het oefenblok tussen de grote buitenbekken. Houd de meetvlakken recht tegen het werkstuk en sluit de bewegende bek met lichte, gelijkmatige kracht.','De bekken moeten goed aanliggen, niet scheef staan of het materiaal indrukken.'],
 ['Waarde aflezen','Meetresultaat','Lees de digitale waarde en de eenheid af. In dit voorbeeld is de buitenmaat 24,00 mm. Noteer waarde én eenheid.','Een display met twee decimalen betekent niet dat de meting automatisch exact tot op 0,01 mm betrouwbaar is.'],
 ['Binnenmaat meten','Binnenbekken','Plaats de kleine bovenste bekken in de opening. Open de schuifmaat rustig tot de buitenste meetvlakken van deze bekken tegen de binnenwanden liggen. De voorbeeldopening is 32,00 mm.','Houd de bekken recht en gebruik lichte meetkracht. De kleine bekken meten de binnenmaat; de grote bekken zijn voor buitenmaten.']
 ]},
 {id:'schroefprofiel',title:'Phillips of Pozidriv?',area:'Gereedschapstechniek',tools:['ALG004','ALG005'],intro:'Herken de kruiskop en kies een passende punt.',steps:[
 ['Profielen herkennen','Vergelijk de schroefkoppen','Een Phillips-schroef (PH) heeft een kruissleuf. Bij een gangbare Pozidriv-schroef (PZ) zie je ook vier kleine diagonale markeringen.','De schematische koppen laten het herkenningsverschil zien; controleer altijd ook de opgegeven profielcode.'],
 ['De punt kiezen','Profiel en maat','Gebruik bij een PH-kop een passende PH-punt en bij een PZ-kop een passende PZ-punt. Controleer daarnaast de maat die bij de schroef hoort.','PH2 en PZ2 zijn niet hetzelfde profiel.'],
 ['Goed aansluiten','Controleer de passing','De passende punt zit stabiel in de schroefkop. Houd de schroevendraaier in de richting van de schroef. Stop als de punt niet goed aansluit of wegglijdt.','Een verkeerde punt kan de schroefkop beschadigen.']
 ]},
 {id:'strippen',title:'Een oefenader strippen',area:'Elektrotechniek',tools:['ELT001','ELT002'],intro:'Isolatie verwijderen zonder de geleider te beschadigen.',steps:[
 ['Stripmaat kiezen','Voorbereiden','Gebruik uitsluitend een losse, niet-aangesloten oefenader. Kies een striptang die bij het adertype en de diameter of doorsnede past. De gewenste striplengte volgt uit de aangesloten component.','Laat de docent de gekozen stripmaat en striplengte controleren.'],
 ['Isolatie verwijderen','Functie van de striptang','De striptang maakt de isolatie bij de ingestelde lengte los. De demonstratie toont het isolatiehulsje dat van de oefenader wordt verwijderd.','Volg bij het echte gereedschap de handleiding; knip of beschadig de geleider niet.'],
 ['Resultaat inspecteren','Controle','Controleer visueel of de isolatie netjes eindigt en de geleider niet is ingesneden of beschadigd. Vergelijk het goede en het afgekeurde voorbeeld.','Een beschadigde geleider gebruik je niet zonder overleg met de begeleider.']
 ]},
 {id:'veren',title:'Buigveer en trekveer',area:'Installatietechniek',tools:['INS001','INS010'],intro:'Begrijp het verschil tussen buigen en doorvoeren.',steps:[
 ['Twee functies','Gereedschap herkennen','Een buigveer ondersteunt een geschikte kunststofbuis tijdens het vormen van een bocht. Een trekveer dient om draad of kabel door een bestaande route te voeren.','De twee veren lijken soms op elkaar, maar hebben verschillende functies.'],
 ['Buigveer','Ondersteuning van de buis','In het doorsnedemodel zie je hoe de veer de binnenzijde van een geschikte lege buis ondersteunt. Dit helpt ongewenst knikken tijdens het buigen te voorkomen.','Kies het juiste type en formaat. De echte buighandeling hoort bij een demonstratie onder begeleiding.'],
 ['Trekveer','Een route doorvoeren','In dit lege digitale buismodel beweegt de trekveertip door de bestaande route. Zo begrijp je waarom de trekveer geschikt is voor het voorbereiden van een kabeldoorvoer.','De afbeelding is een functievoorbeeld; gebruik geschikt gereedschap en forceer de veer niet.']
 ]},
 {id:'esd',title:'ESD-veilig elektronica hanteren',area:'ICT & veilig werken',tools:['ICT017','ICT018'],intro:'Bescherm losse, spanningsloze componenten tegen statische ontlading.',steps:[
 ['ESD herkennen','Bescherming van onderdelen','Statische elektriciteit kan gevoelige elektronica beschadigen, ook als je geen vonkje merkt. In het model zie je een component op een gewone werkplek.','ESD is bescherming van componenten, niet een methode om veilig aan netspanning te werken.'],
 ['Werkplek voorbereiden','Mat en polsband','Gebruik de goedgekeurde ESD-werkplek met de daarvoor bestemde mat, polsband en aansluitvoorziening. Laat de docent de opstelling controleren.','Werk alleen met losse, uitgeschakelde en volgens de modelhandleiding losgekoppelde oefencomponenten.'],
 ['Onderdelen vasthouden','Aan de randen','Een geheugenvormige oefenmodule wordt bij de randen gehanteerd. Raak de contactstrook en de gevoelige onderdelen niet aan. Berg componenten op in geschikte ESD-verpakking.','Volg altijd de specifieke servicehandleiding en de ESD-afspraken van de werkplaats.']
 ]},
 {id:'wiremap',title:'Een kabeltester aflezen',area:'Netwerkbeheer',tools:['NET011'],intro:'Herken een normale wiremap en een onderbroken ader.',steps:[
 ['Waarom deze test?','Acht verbindingen','Een eenvoudige kabeltester controleert bij een losse, niet-actieve patchkabel welke pinnen aan beide uiteinden elektrisch zijn verbonden.','Een wiremap is geen volledige certificering van de netwerkkabel.'],
 ['Correcte verbinding','Pin voor pin','In dit oefenvoorbeeld is pin 1 verbonden met pin 1, pin 2 met pin 2, enzovoort. De twee rijen geven de gedetecteerde verbindingen aan.','De weergave is een schematische wiremap, niet de interface van een specifiek merk tester.'],
 ['Onderbreking herkennen','Pin 4 ontbreekt','Pin 4 is aan de andere zijde niet gedetecteerd. Dat wijst op een onderbreking in die verbinding. De eenvoudige tester vertelt niet of stekker A, stekker B of de kabel zelf de oorzaak is.','Registreer de meetbevinding; geef geen hersteladvies op basis van deze informatie alleen.']
 ]},
 {id:'rolmaat',title:'Meten met een rolmaat',area:'Meettechniek',tools:['ALG015'],intro:'Meet een lengte vanaf het juiste referentiepunt.',steps:[
 ['Nulpunt','Meetband en haak','Controleer de band en eindhaak. Gebruik de juiste stand van de haak voor de meting en controleer waar het nulpunt ligt.','Een beschadigde of loszittende haak kan een onbetrouwbare meting geven; enige ontworpen speling kan normaal zijn.'],
 ['Lengte meten','Rechte meetlijn','Trek de meetband recht langs de rand van het oefenwerkstuk. In de demonstratie loopt de band vanaf de linkerrand naar de eindmarkering.','Laat de band niet doorhangen en trek hem niet met kracht verder dan het bereik.'],
 ['Aflezen','Lengte noteren','Lees de maat af bij het uiteinde van het werkstuk. De fictieve lengte is 60 cm. Noteer de eenheid en laat de band beheerst teruglopen.','Houd vingers vrij van de teruglopende band.']
 ]},
 {id:'waterpas',title:'Horizontaal stellen',area:'Meettechniek',tools:['ALG017'],intro:'Lees de luchtbel van een waterpas af.',steps:[
 ['Plaatsen','Meetvlak','Leg de waterpas met het juiste meetvlak op een schoon, stabiel oefenoppervlak. Bekijk de horizontale libel.','Vuil tussen waterpas en werkstuk verstoort de meting.'],
 ['Luchtbel beoordelen','Scheefstand','De libel heeft twee referentiestrepen. Als de luchtbel naar één kant beweegt, ligt het oppervlak niet horizontaal.','De luchtbel beweegt naar de hogere zijde; lees het instrument vanuit een geschikte kijkhoek af.'],
 ['Horizontaal','Controle','In deze demonstratie wordt het oppervlak horizontaal gesteld. De luchtbel komt tussen de twee referentiestrepen.','Controleer volgens de werkorder altijd de richting waarin je meet.']
 ]},
 {id:'winkelhaak',title:'Haaksheid controleren',area:'Meettechniek',tools:['MET008'],intro:'Controleer een hoek tegen een vaste rechte hoek.',steps:[
 ['Referentie','90 graden','De winkelhaak heeft een vaste rechte hoek. Zorg dat het aanslagvlak en het werkstuk schoon zijn.','Gebruik geen beschadigde winkelhaak als maatcontrole.'],
 ['Aanslag plaatsen','Contactvlak','Plaats de aanslag tegen de referentierand en breng het andere been tegen de aangrenzende rand.','Houd de winkelhaak vlak op het oefenwerkstuk.'],
 ['Afwijking herkennen','Lichtspeling','Vergelijk de haakse en scheve voorbeelden. Een zichtbare spleet kan een afwijking aangeven; beoordeel volgens de benodigde nauwkeurigheid.','Een winkelhaak geeft zonder extra meting geen exacte hoekafwijking in graden.']
 ]},
 {id:'profielen',title:'Inbus of Torx?',area:'Gereedschapstechniek',tools:['ALG014','ALG006'],intro:'Onderscheid een inwendige zeskant van een Torx-profiel.',steps:[
 ['Vorm herkennen','Kopprofiel','Een inbusschroef heeft een inwendige zeskant. Een Torx-schroef heeft zes afgeronde lobben.','Kijk naar het profiel en de specificatie, niet alleen naar het aantal hoeken.'],
 ['Passende sleutel','Juiste maat','Kies een sleutel of punt met het overeenkomstige profiel en de juiste maat.','Een te kleine of verkeerde punt kan de bevestiging beschadigen.'],
 ['Aansluiting','Controle','De bijpassende punt ligt stabiel in de uitsparing en wordt in de richting van de schroef gehouden.','Stop als de passing niet klopt of de schroef beschadigd is.']
 ]},
 {id:'ontbramen',title:'Een boorgat ontbramen',area:'Metaalbewerking',tools:['MTL012'],intro:'Herken een braam en controleer de afwerking.',steps:[
 ['Braam herkennen','Inspectie','Na een bewerking kan aan een boorgat een scherpe, opstaande rand zitten. Bekijk de doorsnede.','Voel niet met je vinger langs een scherpe rand.'],
 ['Gereedschap kiezen','Ontbramer','Kies een ontbramer die geschikt is voor materiaal en vorm. De animatie laat zien welk deel van de rand wordt verwijderd.','Laat echte bewerking en gereedschapsgebruik vooraf instrueren; zet het oefenstuk vast.'],
 ['Eindcontrole','Afwerking','Bekijk het verschil tussen de opstaande rand en de afgewerkte opening. De gewenste maat van het gat moet behouden blijven.','Beoordeel de afwerking volgens de tekening, niet uitsluitend op het uiterlijk.']
 ]},
 {id:'schroeven',title:'Schroeven op positie bewaren',area:'ICT & veilig werken',tools:['ICT007','ICT006'],intro:'Bewaar verschillende schroeflengtes overzichtelijk.',steps:[
 ['Registreren','Posities vastleggen','Maak vóór demontage een overzicht van de bevestigingsposities volgens de servicehandleiding. De fictieve kap heeft vier bevestigingen.','Gebruik alleen een losgekoppeld oefenonderdeel; volg de servicehandleiding.'],
 ['Apart bewaren','Schroevenmat','Leg schroeven van verschillende lengtes op de overeenkomstige gemarkeerde posities van de mat.','Langere en kortere schroeven zijn niet automatisch uitwisselbaar.'],
 ['Terugvinden','Positiekoppeling','Controleer de oorspronkelijke positie en het type schroef voordat deze later wordt gebruikt.','Gebruik de opgegeven schroef; een andere lengte kan schade veroorzaken.']
 ]},
 {id:'kabelzoeken',title:'Kabelzoeker en kabeltester',area:'Netwerkbeheer',tools:['NET014','NET011'],intro:'Herken het verschil tussen lokaliseren en controleren.',steps:[
 ['Onbekende route','Kabel identificeren','Een losse, niet-actieve kabel verdwijnt in een bundel. Het doel is bepalen welk uiteinde erbij hoort.','Gebruik een voor deze kabel en omgeving geschikte kabelzoeker.'],
 ['Signaal volgen','Kabelzoeker','Het oefenmodel toont een zender op één uiteinde en een probe bij de mogelijke andere uiteinden. Alleen het bijbehorende kabeluiteinde is gemarkeerd.','Een zoektoon bewijst niet dat alle aders correct zijn aangesloten.'],
 ['Verbinding controleren','Kabeltester','De netwerkkabeltester heeft een andere functie: hij controleert het pin-naar-pin-verbindingspatroon van de losse patchkabel.','Een eenvoudige tester geeft geen automatische diagnose van de exacte plek van een onderbreking.']
 ]},
 {id:'boortypes',title:'Boren voor verschillende materialen',area:'Gereedschapstechniek',tools:['BOR001','BOR002','BOR003'],intro:'Herken hout-, metaal- en steenboren aan de vorm van de punt.',steps:[
 ['Houtboor','Centreerpunt','Een veelgebruikte houtspiraalboor heeft een centreerpunt en voorsnijders. Bekijk hoe het profiel zich onderscheidt.','Dit is gereedschapsherkenning, geen instructie om een boormachine te bedienen.'],
 ['Metaalboor','Spiraal en snijkant','Een gangbare metaalspiraalboor heeft twee snijkanten aan de geslepen punt. Kies het materiaal en de maat volgens de specificatie.','Gebruik bij praktijkwerk alleen instellingen en bevestiging die de begeleider heeft vrijgegeven.'],
 ['Steenboor','Hardmetalen punt','Een gangbare steenboor heeft een hardmetalen inzet aan de punt. Het juiste boortype hangt af van materiaal en machine.','Steen en beton vragen niet altijd hetzelfde boortype of dezelfde machine-instelling.']
 ]}

];
