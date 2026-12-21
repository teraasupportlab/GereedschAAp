'use strict';
// Eerste lesopzet. Alle waarden en afbeeldingen in de demonstraties zijn illustratief.
window.GereedschapLessen=[
 {id:'schuifmaat',title:'Meten met een schuifmaat',area:'Meettechniek',tools:['MET005'],intro:'Buiten- en binnenmaten meten en de digitale waarde aflezen.',steps:[
 ['Nulcontrole','Voorbereiden','Sluit de schone buitenbekken met de schuifregelaar. In dit model wijkt de uitlezing 0,20 mm af. Druk bij gesloten bekken op ZERO: de uitlezing wordt 0,00 mm. Open en sluit opnieuw als controle.','Stel alleen bij schone, volledig gesloten bekken nul voor een gewone absolute maat. Begin niet met meten als de nulcontrole niet klopt.'],
 ['Werkstuk meten','Buitenmaat','Plaats het oefenblok tussen de grote buitenbekken. Houd de meetvlakken recht tegen het werkstuk en sluit de bewegende bek met lichte, gelijkmatige kracht.','De bekken moeten goed aanliggen, niet scheef staan of het materiaal indrukken.'],
 ['Waarde aflezen','Meetresultaat','Lees de digitale waarde en de eenheid af. Als de nulinstelling klopt, is de buitenmaat in dit model 24,00 mm. Noteer waarde én eenheid.','Een display met twee decimalen betekent niet dat de meting automatisch exact tot op 0,01 mm betrouwbaar is.'],
 ['Binnenmaat meten','Binnenbekken','Bekijk hoe de gesloten bovenbekken in de buis komen. Open ze met de schuifregelaar tot de buitenste meetvlakken tegen beide binnenwanden liggen. Na de nulinstelling lees je 32,00 mm af.','Houd de bekken recht en gebruik lichte meetkracht. De kleine bekken meten de binnenmaat; de grote bekken zijn voor buitenmaten.']
 ]},
 {id:'schroefprofiel',title:'Phillips of Pozidriv?',area:'Gereedschapstechniek',tools:['ALG004','ALG005'],intro:'Herken de kruiskop en kies een passende punt.',steps:[
 ['Profielen herkennen','Vergelijk de schroefkoppen','Een Phillips-schroef (PH) heeft een kruissleuf. Bij een gangbare Pozidriv-schroef (PZ) zie je ook vier kleine diagonale markeringen.','De schematische koppen laten het herkenningsverschil zien; controleer altijd ook de opgegeven profielcode.'],
 ['De punt kiezen','Profiel en maat','Gebruik bij een PH-kop een passende PH-punt en bij een PZ-kop een passende PZ-punt. Controleer daarnaast de maat die bij de schroef hoort.','PH2 en PZ2 zijn niet hetzelfde profiel.'],
 ['Goed aansluiten','Controleer de passing','De passende punt zit stabiel in de schroefkop. Houd de schroevendraaier in de richting van de schroef. Stop als de punt niet goed aansluit of wegglijdt.','Een verkeerde punt kan de schroefkop beschadigen.']
 ]},
 {id:'strippen',title:'Een oefenader strippen',area:'Elektrotechniek',tools:['ELT001','ELT002'],intro:'Isolatie verwijderen zonder de geleider te beschadigen.',steps:[
 ['Stripmaat kiezen','Voorbereiden','Gebruik uitsluitend een losse, niet-aangesloten oefenader. Kies een passende striptang; verander de striplengte met de schuifregelaar. De gewenste striplengte volgt uit de aangesloten component.','Laat de docent de gekozen stripmaat en striplengte controleren.'],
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
 ['Correcte verbinding','Pin voor pin','In dit oefenvoorbeeld is pin 1 verbonden met pin 1, pin 2 met pin 2, enzovoort. Kies met de schuifregelaar een pin; de twee rijen tonen de verbinding van die pin.','De weergave is een schematische wiremap, niet de interface van een specifiek merk tester.'],
 ['Onderbreking herkennen','Pin 4 ontbreekt','Kies pin 4 met de schuifregelaar: deze wordt aan de andere zijde niet gedetecteerd. Dat wijst op een onderbreking in die verbinding. De eenvoudige tester vertelt niet of stekker A, stekker B of de kabel zelf de oorzaak is.','Registreer de meetbevinding; geef geen hersteladvies op basis van deze informatie alleen.']
 ]},
 {id:'rolmaat',title:'Meten met een rolmaat',area:'Meettechniek',tools:['ALG015'],intro:'Meet een lengte vanaf het juiste referentiepunt.',steps:[
 ['Nulpunt','Meetband en haak','Controleer de band en eindhaak. Gebruik de juiste stand van de haak voor de meting en controleer waar het nulpunt ligt.','Een beschadigde of loszittende haak kan een onbetrouwbare meting geven; enige ontworpen speling kan normaal zijn.'],
 ['Lengte meten','Rechte meetlijn','Trek de meetband recht langs de rand van het oefenwerkstuk. In de demonstratie loopt de band vanaf de linkerrand naar de eindmarkering.','Laat de band niet doorhangen en trek hem niet met kracht verder dan het bereik.'],
 ['Aflezen','Lengte noteren','Lees de maat af bij het uiteinde van het werkstuk. De fictieve lengte is 60 cm. Noteer de eenheid en laat de band beheerst teruglopen.','Houd vingers vrij van de teruglopende band.']
 ]},
 {id:'waterpas',title:'Horizontaal stellen',area:'Meettechniek',tools:['ALG017'],intro:'Lees de luchtbel van een waterpas af.',steps:[
 ['Plaatsen','Meetvlak','Leg de waterpas met het juiste meetvlak op een schoon, stabiel oefenoppervlak. Bekijk de horizontale libel.','Vuil tussen waterpas en werkstuk verstoort de meting.'],
 ['Luchtbel beoordelen','Scheefstand','De libel heeft twee referentiestrepen. Als de luchtbel naar één kant beweegt, ligt het oppervlak niet horizontaal.','De luchtbel beweegt naar de hogere zijde; lees het instrument vanuit een geschikte kijkhoek af.'],
 ['Horizontaal','Controle','Verander de helling met de schuifregelaar totdat de waterpas horizontaal staat. De luchtbel komt tussen de twee referentiestrepen.','Controleer volgens de werkorder altijd de richting waarin je meet.']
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
 ['Signaal volgen','Kabelzoeker','Kies een van de drie uiteinden en breng de probe dichterbij. Alleen het bijbehorende uiteinde geeft een signaal.','Een zoektoon bewijst niet dat alle aders correct zijn aangesloten.'],
 ['Verbinding controleren','Kabeltester','De netwerkkabeltester heeft een andere functie: hij controleert het pin-naar-pin-verbindingspatroon van de losse patchkabel.','Een eenvoudige tester geeft geen automatische diagnose van de exacte plek van een onderbreking.']
 ]},
 {id:'boortypes',title:'Boren voor verschillende materialen',area:'Gereedschapstechniek',tools:['BOR001','BOR002','BOR003'],intro:'Herken hout-, metaal- en steenboren aan de vorm van de punt.',steps:[
 ['Houtboor','Centreerpunt','Draai de houtboor. Bekijk de centreerpunt, de twee voorsnijders en de snijvlakken. De spaangroeven voeren de houtspanen af.','Dit is gereedschapsherkenning, geen instructie om een boormachine te bedienen.'],
 ['Metaalboor','Spiraal en snijkant','Draai de metaalspiraalboor. In het vergrote punt- en vooraanzicht zie je de twee hoofdsnijkanten, vrijloopvlakken en doorlopende spaangroeven.','Gebruik bij praktijkwerk alleen instellingen en bevestiging die de begeleider heeft vrijgegeven.'],
 ['Steenboor','Hardmetalen punt','Draai de steenboor. De hardmetalen snijplaat zit aan de punt; de groeven daarachter helpen het boorgruis af te voeren.','Steen en beton vragen niet altijd hetzelfde boortype of dezelfde machine-instelling.']
 ]},
 {id:'hamers',title:'Hamers voor verschillende klussen',area:'Gereedschapstechniek',tools:['ALG001','ALG002','ALG024'],intro:'Vergelijk klauwhamer, moker en rubberhamer; bekijk vorm en contactvlak.',steps:[
 ['Klauwhamer','Spijkers slaan en trekken','De vlakke baan dient om een geschikte spijker te slaan; de gebogen klauw kan een spijker vasthouden bij het uittrekken. Bekijk in het model de beweging van de hamer.','Een hamer met beschadigde steel of kop gebruik je niet.'],
 ['Moker','Zwaar slagwerk','Een moker heeft een relatief zware, brede kop en korte steel. Vergroot het model en bekijk beide slagvlakken.','Gebruik alleen het juiste gewicht en een voor slagwerk geschikt werkstuk of hulpmiddel.'],
 ['Rubberhamer','Minder kans op afdrukken','De rubberen kop is geschikt voor voorzichtig positioneren van passende werkstukken. In het model komt een blok netjes tegen een aanslag.','Ook een rubberhamer kan schade veroorzaken: gebruik passende kracht.']
 ]},
 {id:'tangen',title:'Vasthouden, buigen en knippen',area:'Gereedschapstechniek',tools:['ALG007','ALG010','ELE003'],intro:'Bedien de combinatietang, punttang en precisiezijkniptang.',steps:[
 ['Combinatietang','Gekartelde grijpbekken','Sluit de bekken om het oefenonderdeel. De brede, gekartelde vlakken geven grip; dichter bij het scharnier vind je bij veel modellen de snijkanten.','Kies een tang passend bij de afmetingen en het materiaal.'],
 ['Punttang','Smal en nauwkeurig','De lange, smalle bekken kunnen bij kleine onderdelen komen. Sluit de punten om het dunne oefenonderdeel.','Gebruik de punten niet als schroevendraaier of hefboom.'],
 ['Elektronicazijkniptang','Nauwkeurig knippen','Laat de snijkanten sluiten rond de losse oefendraad. Bij het contactpunt worden de getekende draad en het reststuk gescheiden.','Uitsluitend losse, niet-aangesloten oefendraden; kies het materiaal binnen de capaciteit van de tang.']
 ]},
 {id:'scharenmetaal',title:'Metaalschaar en betonstaalschaar',area:'Metaalbewerking',tools:['MTL001','MTL003'],intro:'Vergelijk plaat knippen met staven knippen en zie de verschillende snijkanten.',steps:[
 ['Metaalschaar','Plaatmateriaal','De bladen schuiven langs elkaar zodat een geschikte dunne plaat plaatselijk wordt gescheiden. Bedien de schaar in dit doorsnedemodel.','Het materiaal en de dikte moeten passen bij het gereedschap. Randen kunnen scherp zijn.'],
 ['Betonstaalschaar','Samengestelde hefboom','De lange armen en extra draaipunten brengen de kracht naar de korte snijbekken. Sluit de bekken rond een fictieve oefenstaaf.','Kies het juiste type en de toegestane capaciteit; een echte kniphandeling vereist begeleiding.'],
 ['Vergelijking','Kies het juiste gereedschap','Selecteer een schaar. Vergroot de snijzone en vergelijk de lange, overlappende plaatbladen met de korte bekken voor geschikte staven.','Gebruik een plaatschaar niet voor betonstaal en ga nooit voorbij de opgegeven capaciteit.']
 ]},
 {id:'sleutels',title:'Steeksleutel, verstelbare sleutel en ratel',area:'Gereedschapstechniek',tools:['ALG011','ALG013','ALG044','ALG043'],intro:'Plaats een passende sleutel, verstel de bek en bedien een ratel.',steps:[
 ['Steeksleutel','Passende sleutelwijdte','Kies de maat bij de getekende zeskant van 13 mm. Plaats de sleutel op de vlakke zijden; een te kleine of te ruime sleutel geeft geen goede passing.','Gebruik de aangegeven maat en houd het gereedschap recht op de bevestiging.'],
 ['Verstelbare moersleutel','Bekken instellen','Draai in het model aan het wormwiel; de beweegbare bek schuift naar de moer. Stel de sleutelwijdte op 13 mm in.','De bekken moeten zonder noemenswaardige speling op de vlakke zijden passen.'],
 ['Ratel en dop','Aandrijving en terugslag','Kies linksom of rechtsom en beweeg de ratel door de getekende slag. In de werkende richting draait de dop mee; bij de terugslag blijft de dop staan.','Voor een voorgeschreven aanhaalmoment gebruik je een geschikte momentsleutel.']
 ]},
 {id:'micrometer',title:'Meten met een buitenmicrometer',area:'Meettechniek',tools:['MET006'],intro:'Draai de trommel, sluit de meetvlakken en lees de huls en de trommel af.',steps:[
 ['Meetvlakken sluiten','Nulcontrole','Draai de trommel van de fictieve 0–25 mm buitenmicrometer naar nul. De spindel beweegt in de richting van het vaste aambeeld.','Gebruik de door de fabrikant bedoelde ratel of meetkrachtvoorziening; forceer de spindel niet.'],
 ['Werkstuk meten','Spindel verplaatsen','Plaats het oefenblok tussen de vlakke meetvlakken. Sluit tot het beweegbare vlak aan het werkstuk van 12,35 mm raakt.','Meet uitsluitend met schone, onbeschadigde meetvlakken en passende meetkracht.'],
 ['Schaal aflezen','Huls plus trommel','Lees eerst de hele en halve millimeters op de huls. Tel de honderdsten op de trommel erbij. Dit onderwijsmodel gebruikt een spoed van 0,5 mm per omwenteling.','De maat op het scherm is een fictieve leerwaarde, geen echte meetuitkomst.']
 ]},
 {id:'voelermaat',title:'Een spleet meten met een voelermaat',area:'Meettechniek',tools:['MET007'],intro:'Kies een blad en vergelijk de bladdikte met een bekende oefenspleet.',steps:[
 ['Bladen herkennen','Dikte kiezen','Kies een blad van 0,10, 0,20 of 0,30 mm uit het setje. Klap het uit de houder en bekijk de dikteaanduiding.','Bladen moeten schoon, vlak en onbeschadigd zijn.'],
 ['Spleet controleren','Blad invoeren','Schuif het gekozen blad in de fictieve spleet van 0,20 mm. Een te dik blad kan niet worden ingevoerd.','Forceer geen blad; de werkelijke passing beoordeel je volgens de voorgeschreven methode.'],
 ['Resultaat vergelijken','Passend of te dun','Vergelijk het blad in doorsnede. Een dunner blad geeft ruimte, een passend blad vult de oefenspleet, een dikker blad stopt bij de ingang.','In de praktijk kunnen toleranties en meetkracht de beoordeling beïnvloeden.']
 ]},
 {id:'gatenboren',title:'Speedboor, Forstnerboor en zevengatenzaag',area:'Gereedschapstechniek',tools:['BOR007','BOR009','BOR013'],intro:'Draai drie verschillende gereedschappen voor grote gaten en vergelijk hun snijgeometrie.',steps:[
 ['Speedboor','Vlakke boorkop','Draai de platte houtboor. Bekijk de centreerpunt, vlakke vorm en de snijkanten langs de voorzijde.','Herkenning van het gereedschap, geen instructie voor machine-instellingen.'],
 ['Forstnerboor','Rand en binnenste snijkanten','Draai de komvormige boorkop. De snijrand en binnenste snijkanten maken een brede, relatief vlakke bodem mogelijk.','Kies het boortype op basis van materiaal, diameter en gewenste afwerking.'],
 ['Zevengatenzaag','Verwisselbare zaagring','Draai het model van de houder met één geplaatste getande ring en de centreerboor. De ring snijdt langs de omtrek; in het midden blijft een kern achter.','Gebruik alleen een goed passende ring en houder volgens de handleiding.']
 ]},
 {id:'rj45krimpen',title:'Een RJ45-stekker krimpen',area:'Netwerkbeheer',tools:['NET001','NET003'],intro:'Bekijk hoe aders, stekkercontacten en trekontlasting samenwerken.',steps:[
 ['Stekker herkennen','Acht contactposities','Vergroot de stekker. Bekijk de acht metalen contacten en de acht aansluitposities. De lip dient voor de vergrendeling in de aansluiting.','Gebruik passende stekkers, kabel en krimptang; dit is een niet-aangesloten oefenkabel.'],
 ['Kabel plaatsen','Aders tot de voorzijde','Schuif de oefenkabel in het transparante stekkermodel. De acht geordende aders lopen tot de voorzijde en de mantel komt onder de trekontlasting.','Volg de gekozen kabelstandaard en stekkerhandleiding. De kleursamenstelling in dit model is T568B.'],
 ['Krimpen','Contacten en trekontlasting','Bedien de modelbek. De contactmesjes worden naar de aders gedrukt en de trekontlasting grijpt de kabelmantel. De draadvolgorde blijft gelijk.','Controleer de gemaakte verbinding met een geschikte kabeltester; krimpen alleen garandeert geen goede kabel.']
 ]},
 {id:'popnagelen',title:'Blindklinken met een popnageltang',area:'Metaalbewerking',tools:['MTL017'],intro:'Bekijk het doorsnedemodel van een blindklinknagel, trekpen en vervorming.',steps:[
 ['Nagel plaatsen','Twee lagen verbinden','Bekijk de twee voorbereide platen en schuif de getekende blindklinknagel door de passende opening. De flenskop blijft aan de bereikbare zijde.','Gebruik het voorgeschreven type, de juiste klemlengte en diameter.'],
 ['Trekpen bewegen','Vervorming aan achterzijde','De popnageltang trekt de trekpen aan. Hierdoor vervormt de huls aan de achterzijde van de platen; in het model zie je de vorm veranderen.','Gebruik een geschikte tang en de door de fabrikant bedoelde neusstukmaat.'],
 ['Eindcontrole','Gevormde achterkop','Bekijk hoe de trekpen in het model afbreekt op het voorziene breekpunt en de gevormde kop de platen tegen elkaar houdt.','Controleer de verbinding volgens de werkorder; een animatie geeft geen sterktebewijs.']
 ]},
 {id:'spanningszoekers',title:'Spanningszoekers herkennen',area:'Elektrotechniek',tools:['ELT012','ELT013','ELT014'],intro:'Vergelijk enkelpolige, contactloze en tweepolige testers zonder aan netspanning te werken.',steps:[
 ['Enkelpolige zoekers','Herkennen aan de vorm','Vergroot het model van een enkelpolige spanningszoeker. Het instrument heeft één meetpunt en een aanraakcontact; het is geen geschikt middel om spanningsloosheid vast te stellen.','Dit is gereedschapsherkenning. Voer geen proef uit op een installatie onder spanning.'],
 ['Contactloze zoeker','Indicatie, geen bewijs','Bekijk de sensor, batterijbehuizing en indicatielamp. De keuzelijst toont alleen een gesimuleerde indicatie. Geen licht is geen bewijs dat een installatie spanningsloos is.','Een contactloze tester kan zowel een gemiste als een onterechte aanwijzing geven.'],
 ['Tweepolige tester','Gereedschap selecteren','Vergelijk de twee meetpennen en verbindingskabel. Een daarvoor geschikte tweepolige spanningstester wordt gebruikt bij een formele controle op spanningsloosheid door bevoegd personeel.','Voer geen netspanningsmeting uit met dit model. Volg de geldende werk- en veiligheidsprocedure onder begeleiding.']
 ]}


];

// Bedieningsmodel per lesstap. De waarden zijn fictieve leerwaarden:
// geen parameters voor een echte machine of een netspanningsinstallatie.
window.GereedschapBediening=(()=>{
 const r=(label,min,max,inc,unit,from,to,choices=null,choice='')=>({label,min,max,inc,unit,from,to,choices,choice});
 const ph=[['PH','PH2'],['PZ','PZ2']],hex=[['inbus','Inbus'],['torx','Torx']];
 const ab=[['0','A'],['1','B'],['2','C'],['3','D']];
 const end=[['1','1'],['2','2'],['3','3']];
 return {
  schroefprofiel:[r('Draaien',0,90,5,'°',0,45,ph,'PZ'),r('Inzetten',0,100,1,'%',0,100,ph,'PH'),r('Inzetten',0,100,1,'%',0,100,ph,'PZ')],
  strippen:[r('Striplengte',6,15,1,' mm',6,10),r('Strippen',0,100,1,'%',0,100),r('Vergroten',0,100,1,'%',0,100,[['goed','Intact'],['fout','Inkeping']],'fout')],
  veren:[r('Vergroten',0,100,1,'%',0,100,[['buig','Buigveer'],['trek','Trekveer']],'buig'),r('Bocht',0,90,1,'°',0,90),r('Doorvoeren',0,100,1,'%',0,100)],
  esd:[r('Naderen',0,100,1,'%',0,100,[['los','Onbeschermd'],['esd','ESD-werkplek']],'los'),r('Aansluiten',0,100,1,'%',0,100),r('Vasthouden',0,100,1,'%',0,100,[['rand','Randen'],['contact','Contacten']],'rand')],
  wiremap:[r('Aansluiten',0,100,1,'%',0,100),r('Pin',1,8,1,'',1,8),r('Pin',1,8,1,'',1,8)],
  rolmaat:[r('Uittrekken',0,20,1,' cm',0,12),r('Uittrekken',0,70,1,' cm',0,60),r('Aflezen',0,70,1,' cm',10,60)],
  waterpas:[r('Helling',-9,9,.5,'°',-4,0),r('Helling',-9,9,.5,'°',-8,8),r('Helling',-9,9,.5,'°',-8,0)],
  winkelhaak:[r('Draaien',-20,20,1,'°',-15,0),r('Aanschuiven',0,100,1,'%',0,100),r('Afwijking',-8,8,.5,'°',0,6)],
  profielen:[r('Draaien',0,60,5,'°',0,30,hex,'torx'),r('Inzetten',0,100,1,'%',0,100,hex,'inbus'),r('Inzetten',0,100,1,'%',0,100,hex,'torx')],
  ontbramen:[r('Vergroten',0,100,1,'%',0,100),r('Ontbramen',0,100,1,'%',0,100),r('Vergroten',0,100,1,'%',0,100,[['voor','Vóór'],['na','Na']],'na')],
  schroeven:[r('Inspectie',0,100,1,'%',0,100,ab,'0'),r('Verplaatsen',0,100,1,'%',0,100,ab,'0'),r('Inspectie',0,100,1,'%',0,100,ab,'1')],
  kabelzoeken:[r('Aansluiten',0,100,1,'%',0,100),r('Naderen',0,100,1,'%',0,100,end,'2'),r('Pin',1,8,1,'',1,8)],
  boortypes:[0,1,2].map(()=>r('Draaien',0,360,5,'°',0,360)),
  hamers:[r('Beweging',0,100,1,'%',0,100),r('Draaien',0,360,5,'°',0,360),r('Positioneren',0,100,1,'%',0,100)],
  tangen:[r('Bekken sluiten',0,100,1,'%',0,100),r('Bekken sluiten',0,100,1,'%',0,100),r('Bekken sluiten',0,100,1,'%',0,100)],
  scharenmetaal:[r('Knippen',0,100,1,'%',0,100),r('Knippen',0,100,1,'%',0,100),r('Vergroten',0,100,1,'%',0,100,[['plaat','Metaalschaar'],['staaf','Betonstaalschaar']],'staaf')],
  sleutels:[r('Plaatsen',0,100,1,'%',0,100,[['10','10 mm'],['13','13 mm'],['15','15 mm']],'13'),r('Sleutelwijdte',10,20,.5,' mm',20,13),r('Ratelslag',0,100,1,'%',0,100,[['rechts','Rechtsom'],['links','Linksom']],'rechts')],
  micrometer:[r('Opening',0,25,.05,' mm',5,0),r('Opening',12.35,25,.05,' mm',25,12.35),r('Opening',0,25,.01,' mm',11,12.35)],
  voelermaat:[0,1,2].map(i=>r(i===0?'Uitklappen':'Invoeren',0,100,1,'%',0,100,[['0.10','0,10 mm'],['0.20','0,20 mm'],['0.30','0,30 mm']],'0.20')),
  gatenboren:[0,1,2].map(()=>r('Draaien',0,360,5,'°',0,360)),
  rj45krimpen:[r('Vergroten',0,100,1,'%',0,100),r('Invoeren',0,100,1,'%',0,100),r('Bekken sluiten',0,100,1,'%',0,100)],
  popnagelen:[0,1,2].map(i=>r(['Plaatsen','Trekpen','Afronden'][i],0,100,1,'%',0,100)),
  spanningszoekers:[r('Vergroten',0,100,1,'%',0,100),r('Vergroten',0,100,1,'%',0,100,[['uit','Geen indicatie'],['aan','Indicatie']],'aan'),r('Vergroten',0,100,1,'%',0,100)]
 };
})();
