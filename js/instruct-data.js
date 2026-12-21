'use strict';
// Eerste lesopzet. Alle waarden en afbeeldingen in de demonstraties zijn illustratief.
window.GereedschapLessen=[
 {id:'schuifmaat',title:'Meten met een schuifmaat',area:'Meettechniek',tools:['MET005'],intro:'Buitenmaten meten en de digitale waarde aflezen.',steps:[
 ['Nulcontrole','Voorbereiden','Controleer de meetvlakken volgens de handleiding. Breng de schone buitenbekken zonder kracht bij elkaar en controleer de nulwaarde.','Begin niet met meten als de nulcontrole niet klopt.'],
 ['Werkstuk meten','Buitenmaat','Plaats het oefenblok tussen de grote buitenbekken. Houd de meetvlakken recht tegen het werkstuk en sluit de bewegende bek met lichte, gelijkmatige kracht.','De bekken moeten goed aanliggen, niet scheef staan of het materiaal indrukken.'],
 ['Waarde aflezen','Meetresultaat','Lees de digitale waarde en de eenheid af. In dit voorbeeld is de buitenmaat 24,00 mm. Noteer waarde én eenheid.','Een display met twee decimalen betekent niet dat de meting automatisch exact tot op 0,01 mm betrouwbaar is.']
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
 ]}
];
