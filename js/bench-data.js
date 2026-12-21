'use strict';
// Fictieve opdrachten; afmetingen en instelwaarden gelden alleen voor deze simulatie.
window.BenchData=(()=>{
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const range=(id,title,tool,group,kind,min,max,step,unit,values,start,detail,hint,read=false)=>({
   id,title,tool,group,type:'range',kind,min,max,step,unit,hint,read,
   create(){const target=pick(values);return {target,value:typeof start==='function'?start(target):start,scenario:detail(target)}}});
 const choose=(id,title,tool,group,choices,variants,hint)=>({
   id,title,tool,group,type:'choose',choices,hint,
   create(){return {...pick(variants),chosen:null}}});
 return [
 range('level','Waterpas afstellen','ALG017','Meten','level',-12,12,1,'°',[0],()=>pick([-10,-8,-6,6,8,10]),()=> 'Zet de virtuele plank horizontaal.', 'De luchtbel hoort midden tussen de twee streepjes.'),
 range('ruler','Lengte meten','ALG015','Meten','ruler',0,20,.5,'cm',[6,7.5,9,10.5,12,14,16.5],1,()=> 'Meet de houten lat vanaf de nulmarkering.', 'Schuif de meetwijzer tot aan het einde van de lat en lees de waarde af.',true),
 range('outside','Schuifmaat: buitenmaat','MET005','Meten','outside',0,60,.5,'mm',[12,17.5,23,28.5,35,42.5,48],58,()=> 'Meet de breedte van het metalen oefenblok.', 'Gebruik de buitenbekken. Laat de bewegende bek aansluiten op de rand van het blok.',true),
 range('inside','Schuifmaat: binnenmaat','MET005','Meten','inside',0,60,.5,'mm',[14,19.5,26,32.5,39,45.5],2,()=> 'Meet de binnenbreedte van de opening.', 'Gebruik de binnenbekken. Vergroot de opening tot de bek de binnenwand raakt.',true),
 range('depth','Schuifmaat: diepte','MET005','Meten','depth',0,60,.5,'mm',[10,15.5,21,28.5,36,43.5],0,()=> 'Meet de diepte van de virtuele uitsparing.', 'Schuif de dieptestang tot aan de bodem van de uitsparing. De doorsnede is horizontaal weergegeven.',true),
 range('torque','Momentsleutel instellen','ALG045','Montage','torque',0,60,1,'Nm',[12,18,24,30,36,42,48],0,t=>'De fictieve werkorder vraagt een instelling van '+t+' Nm.', 'Stel alleen de waarde uit deze virtuele werkorder in. Dit is geen werkelijk aanhaalmomentadvies.'),
 range('strip','Isolatielengte markeren','ELT001','Installatie','strip',0,20,.5,'mm',[5,6.5,8,9.5,11,12.5],1,t=>'Markeer '+t.toLocaleString('nl-NL')+' mm op een spanningsloos digitaal draadmodel.', 'Plaats de markering bij de gevraagde lengte; dit oefent alleen afmeten en niet het echte stripproces.'),
 range('clamp','Lijmklem positioneren','ALG048','Montage','clamp',0,60,.5,'mm',[20,24.5,30,34.5,40,44.5],58,()=> 'Verschuif de bek tot deze het oefenblok raakt.', 'Sluit de bek alleen tot de rand van het blok. Klemkracht wordt niet gesimuleerd.'),
 range('bend','Buighoek herkennen','INS001','Installatie','bend',0,90,5,'°',[30,45,60,75,90],0,t=>'Pas de virtuele buis aan de mal van '+t+'° aan.', 'Vergelijk de hoek van het buismodel met de mal. Het digitale model toont geen echte buigmethode.'),
 {id:'route',title:'Trekveer: route volgen',tool:'INS010',group:'Installatie',type:'route',hint:'Volg de volgorde op de getekende routekaart. Klik een volgend aansluitpunt of sleep de trekveertip daarheen.',
  create(){const route=pick([['A','B','D','E'],['A','C','D','E'],['A','B','C','E']]);return {route,path:['A'],scenario:'Volg de routekaart: '+route.join(' → ')+' door de lege oefenconstructie.'}}},
 choose('bit','Bit kiezen','BOR018','Montage',[
   ['BOR018','Phillips (PH)'],['BOR019','Pozidriv (PZ)'],['BOR020','Torx (T)']
 ],[
   {answer:'BOR018',scenario:'De oefenschroef is gemarkeerd PH2. Kies het overeenkomstige bitprofiel.',object:'PH2'},
   {answer:'BOR019',scenario:'De oefenschroef is gemarkeerd PZ2. Kies het overeenkomstige bitprofiel.',object:'PZ2'},
   {answer:'BOR020',scenario:'De oefenschroef is gemarkeerd T20. Kies het overeenkomstige bitprofiel.',object:'T20'}
 ],'De profielletters op de schroef zijn leidend; controleer bij echte bits ook de maat. Illustraties zijn indicatief.'),
 choose('drill','Boor kiezen','BOR001','Montage',[
   ['BOR001','Houtboor'],['BOR002','Metaalboor'],['BOR003','Steenboor']
 ],[
   {answer:'BOR001',scenario:'Een fictieve klus vraagt een houtboor voor een houten oefenplank.',object:'Hout'},
   {answer:'BOR002',scenario:'Een fictieve klus vraagt een geschikte metaalboor voor een metalen oefenplaat.',object:'Metaal'},
   {answer:'BOR003',scenario:'Een fictieve klus vraagt een steenboor voor een stenen oefenblok.',object:'Steen'}
 ],'Kies het boortype op basis van het aangegeven materiaal. Echt boren vereist toezicht en geschikte machine-instructies.'),
 choose('pliers','Tang kiezen','ALG007','Montage',[
   ['ALG007','Combinatietang'],['ALG008','Waterpomptang'],['ALG010','Punttang']
 ],[
   {answer:'ALG010',scenario:'Je moet een klein onderdeel in een smalle ruimte vasthouden.',object:'Smalle ruimte'},
   {answer:'ALG008',scenario:'Je zoekt een verstelbare tang om een ronde oefenbuis vast te houden.',object:'Ronde buis'},
   {answer:'ALG007',scenario:'Je zoekt een tang met een grijpvlak én snijgedeelte voor algemeen werk.',object:'Grijpen en knippen'}
 ],'Vergelijk de vorm en de functie van de bekken. Sleep de gekozen tang naar het doel.'),
 choose('holes','Gatenzaag kiezen','BOR013','Montage',[
   ['BOR013','Zevengatenzaag'],['BOR014','Gatenzaag'],['BOR015','Dozenboor']
 ],[
   {answer:'BOR013',scenario:'De werkorder vraagt het systeem met meerdere verwisselbare zaagringen.',object:'Verwisselbare ringen'},
   {answer:'BOR014',scenario:'De werkorder vraagt een losse zaagkroon met centreerboor voor een vooraf gekozen diameter.',object:'Zaagkroon'},
   {answer:'BOR015',scenario:'De werkorder benoemt een speciale kroon voor een inbouwdoos.',object:'Inbouwdoos'}
 ],'Lees de specifieke omschrijving van de werkorder; de accessoirekeuze moet bij materiaal en machine passen.'),
 {id:'wireorder',title:'RJ45: adervolgorde',tool:'NET001',group:'ICT',type:'wireorder',hint:'T568B, pin 1–8: wit/oranje, oranje, wit/groen, blauw, wit/blauw, groen, wit/bruin, bruin.',
  create(){return {scenario:'Plaats de acht aders op pin 1 tot en met 8 volgens T568B (numerieke pinvolgorde).',slots:Array(8).fill(null),selected:null}}},
 {id:'crimp',title:'RJ45: krimpsimulatie',tool:'NET001',group:'ICT',type:'crimp',hint:'Plaats het voorbereide digitale RJ45-model in het vak RJ45 en simuleer daarna het krimpen. De werkelijke montage is hier niet afgebeeld.',
  create(){return {scenario:'De connector is al digitaal voorbereid. Plaats hem in de passende opening.',position:null,crimped:false}}},
 {id:'cabletest',title:'Netwerkkabeltester',tool:'NET011',group:'ICT',type:'cabletest',hint:'Sluit beide virtuele kabeluiteinden aan. Vergelijk de twee rijen pinnummers; een streepje betekent geen doorgang.',
  create(){return {scenario:'Onderzoek een losse, niet-actieve virtuele patchkabel op de wiremap.',ends:[false,false],fault:pick(['ok','swap','open']),diagnosis:''}}},
 {id:'voltage',title:'Multimeter: spanning',tool:'ELT015',group:'ICT',type:'meter',hint:'Dit is uitsluitend een virtuele batterij. Kies V DC en plaats de digitale meetpunten op + en −. Geen echte netspanningsmeting.',
  create(){return {scenario:'Lees de spanning af van een geïsoleerde gesimuleerde batterij.',voltage:pick([1.5,3,4.5,5,9]),mode:'',probes:{red:null,black:null},selected:null}}},
 {id:'continuity',title:'Continuïteit controleren',tool:'ELT017',group:'ICT',type:'meter',hint:'De digitale oefendraad is losgekoppeld en spanningsloos. Kies doorgang, plaats de twee virtuele probes op A en B en beoordeel het resultaat.',
  create(){return {scenario:'Onderzoek of de virtuele, losgekoppelde draad doorgang heeft.',closed:pick([true,false]),mode:'',probes:{red:null,black:null},selected:null,diagnosis:''}}},
 {id:'solder',title:'Virtuele soldeerverbinding',tool:'ELE010',group:'ICT',type:'solder',hint:'Kies het juiste soldeerpad uit de werkorder en simuleer de verbinding. Er is geen echte hitte, soldeertemperatuur of soldeermethode.',
  create(){const target=pick(['A','B','C']);return {scenario:'De fictieve printplaat heeft één open werkorder: verbind soldeerpad '+target+'.',target,pad:null,joined:false}}}
 ];
})();
