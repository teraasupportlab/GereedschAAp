'use strict';
// Fictieve servicedesk-/werkplaatsorders. Alle meetwaarden, toleranties, labels
// en werkorderspecificaties horen uitsluitend bij de virtuele oefencasus.
window.WerkordersData=(()=>{
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const place=(title,task,tool,targets,correct,feedback,hint)=>({type:'place',title,task,tool,targets,correct,feedback,hint});
 const choice=(title,task,options,correct,feedback,hint)=>({type:'choice',title,task,options,correct,feedback,hint});
 const measure=(title,task,tool,kind,target,min,max,step,unit,feedback,hint)=>({type:'measure',title,task,tool,kind,target,min,max,step,unit,feedback,hint});
 const inspect=(title,task,tool,points,defect,feedback,hint)=>({type:'inspect',title,task,tool,points,defect,feedback,hint});
 const orders=[
 {
 id:'WO-101',title:'Desktop: ventilatormelding',area:'ICT-support',client:'Administratie',asset:'PC-014',scene:['ict',0],category:'Hardware',
 ticket:'Bij het opstarten verschijnt een ventilatormelding. De gebruiker vraagt een diagnose en een onderbouwd herstelvoorstel.',
 specs:['Oefen-pc is virtueel uitgeschakeld. ESD-werkplek is beschikbaar.','De storingsregistratie noemt CPU_FAN, niet SYS_FAN.','Eindcontrole: een virtuele POST zonder ventilatormelding.'],
 required:['ALG004','ICT017','ICT007'],extras:['ALG015','ALG013','NET001','ELE010','ALG002'],
 kitHint:'Kies gereedschap voor de PH-behuizingsschroeven, ESD-bescherming van de fictieve werkplek en registratie van schroefposities.',
 build(){
 const zone=pick(['A','B','C']),points=[['A','CPU_FAN-connector'],['B','SYS_FAN-connector'],['C','SATA-aansluiting']];
 // The asset identifier in the work order is fixed; the zone labels are varied in the exercise.
 const assigned=points.map((p,i)=>[(['A','B','C'].map((_,j)=>['A','B','C'][(j+['A','B','C'].indexOf(zone))%3]))[i],p[1]]);
 return [
 choice('Werkplek veiligstellen','De virtuele pc is binnengekomen. Welke registratie past vóór de inspectie?', [['safe','Werkorder controleren; virtueel uitgeschakelde pc en ESD-werkplek bevestigen'],['live','Direct visuele inspectie boeken en werkordergegevens achteraf controleren'],['guess','Reserveventilator uitgeven op basis van de melding, zonder diagnose']],'safe','De voorbereiding is vastgelegd. De oefencasus is vrijgegeven voor inspectie.','Controleer de opdracht en de afgesproken veilige oefenomgeving vóór de diagnose.'),
 place('Behuizing en schroeven','De werkorder vermeldt PH-behuizingsschroeven. Selecteer een gereedschap en plaats het op de bevestiging.','ALG004',[['A','PH-schroef'],['B','Ventilatierooster'],['C','Kabeldoorvoer']],'A','Behuizing virtueel geopend; schroeven zijn geregistreerd.','De gemarkeerde schroef is de bevestiging, niet het rooster.'),
 place('Storing lokaliseren','De registratie noemt CPU_FAN. De ESD-voorbereiding is al vastgelegd. Wijs de bijbehorende zone in het model aan.',null,assigned,zone,'De aangewezen connector is in het oefenmodel gecontroleerd. De virtuele aansluiting bleek los.','Vergelijk de connectornaam met de werkorder; de zones zijn schematisch.'),
 choice('Herstelvoorstel','De virtuele controle toont een losse aansluiting en geen zichtbare schade. Wat rapporteer je?', [['restore','Aansluiting laten herstellen volgens de modelhandleiding; daarna POST controleren'],['replace','Ventilator vervangen op basis van alleen de melding, zonder een tweede controle'],['ignore','Melding als softwareprobleem registreren zonder hardwarecontrole']],'restore','Virtueel herstel uitgevoerd volgens de werkorder.','Een diagnose hoort bij de waargenomen fout; onnodig vervangen is geen passende eerste stap.'),
 choice('Eindcontrole','Na het gesimuleerde herstel toont de testlog: POST OK, CPU_FAN gedetecteerd, melding verdwenen.', [['ok','Herstel geslaagd; testresultaat registreren'],['bad','Storing nog aanwezig'],['untested','Alleen het onderdeelnummer registreren; de POST-controle open laten']],'ok','POST-controle vastgelegd; de werkorder kan worden afgemeld.','Vergelijk het testlog met het acceptatiecriterium.')
 ]},
 },
 {
 id:'WO-102',title:'Laptop: opslaguitbreiding',area:'ICT-support',client:'Studentenservice',asset:'LT-027',scene:['ict',1],category:'Hardware',
 ticket:'De beschikbare opslag is onvoldoende. Bereid de voorgeschreven uitbreiding voor en controleer of de nieuwe opslag wordt herkend.',
 specs:['Fictieve servicehandleiding: M.2-sleuf, opslagmodule formaat 2280, NVMe.','De virtuele laptop is uitgeschakeld; ESD-werkplek gereed.','Eindtest: opslag zichtbaar in de virtuele firmware, daarna inventaris bijwerken.'],
 required:['ELE001','ICT004','ICT017','ICT007'],extras:['ALG002','ALG008','ALG045','MTL007'],
 kitHint:'De fictieve servicehandleiding schrijft precisieschroeven en kunststof openingsgereedschap voor; leg schroeven overzichtelijk weg en gebruik de ESD-werkplek.',
 build(){return [
 place('Behuizing openen','De servicehandleiding markeert een kunststof servicenaad. Plaats het geschikte openingsgereedschap op de juiste zone.','ICT004',[['A','Servicenaad'],['B','Beeldscherm'],['C','Toetsenbord']],'A','Servicepaneel in het oefenmodel vrijgegeven.','Gebruik de servicenaad en het voor deze fictieve behuizing voorgeschreven hulpmiddel.'),
 place('Bevestiging vrijgeven','De module heeft een kleine precisieschroef. Kies de passende gereedschapsfunctie.','ELE001',[['A','Bevestigingsschroef'],['B','Accu'],['C','Luidspreker']],'A','De digitale modulebevestiging is bereikbaar.','Werk uitsluitend aan de gemarkeerde bevestiging.'),
 choice('Vervangingsonderdeel selecteren','Vergelijk voorraadlabels met de werkorderspecificatie. Welke module wordt uitgegeven?', [['nvme','M.2 2280 NVMe'],['short','M.2 2230 NVMe'],['sata','2,5-inch SATA-schijf']],'nvme','Het voorgeschreven onderdeel is uitgegeven.','Kijk naar zowel maat als interface in deze fictieve servicehandleiding.'),
 place('Onderdeel registreren en plaatsen','Plaats de digitale opslagmodule bij de gemarkeerde M.2-opslagpositie; bevestig de virtuele registratie.','ELE001',[['A','M.2-opslagpositie'],['B','Geheugenbank'],['C','Wi-Fi-module']],'A','De voorgeschreven module is virtueel geplaatst en geregistreerd.','De werkorder noemt de opslagpositie, niet een andere module.'),
 choice('Oplevercontrole','De virtuele firmware toont de nieuwe NVMe-opslag en de inventaris bevat het nieuwe onderdeelnummer.', [['ok','Oplevering gereed: herkenning en inventaris vermelden'],['os','Dataoverdracht als afgerond registreren op basis van de firmwaretest'],['fail','Onderdeel niet herkend melden']],'ok','Herkenning en inventaris gecontroleerd; gebruikersdata-overdracht is buiten scope.','Rapporteer alleen wat de test bevestigt.')
 ]},
 },
 {
 id:'WO-103',title:'Netwerkstoring: patchkabel',area:'Netwerkbeheer',client:'Leslokaal B2.14',asset:'PATCH-B214',scene:['ict',2],category:'Netwerk',
 ticket:'Een losse patchkabel is als mogelijke oorzaak van een netwerkstoring aangemerkt. Controleer de kabel, herstel de virtuele aansluiting en lever een wiremaprapport op.',
 specs:['Geen actieve netwerkverbinding; losse oefenkabel.','Werkorder eist T568B aan beide uiteinden; pinvolgorde 1–8.','Acceptatie: de eindtest toont pin 1–8 één-op-één zonder onderbreking.'],
 required:['NET011','NET001','NET003'],extras:['ALG002','ELT015','INS001','ALG017','ICT004'],
 kitHint:'Je hebt een wiremaptester, kabelvoorbereidingsgereedschap en het passende RJ45-krimpgereedschap nodig.',
 build(){const fault=pick(['swap','open']);return [
 {type:'wiremap',title:'Foutdiagnose',task:'Verbind beide digitale kabeluiteinden met de virtuele tester. Analyseer de twee pinrijen.',tool:'NET011',fault,feedback:'Foutdiagnose opgeslagen in de werkbon.',hint:'Vergelijk de nummers in Main en Remote. Een streepje geeft een onderbreking aan.'},
 place('Connector voorbereiden','Na goedkeuring wordt de virtuele defecte connector vervangen. Wijs de aangewezen kabelvoorbereidingszone aan.','NET003',[['A','Buitenmantel oefenkabel'],['B','RJ45-testpoort'],['C','Andere kabel']],'A','De oefenconnector is digitaal voorbereid; er is geen echte snijhandeling.','De kabelvoorbereidingszone is de buitenmantel van de losse oefenkabel.'),
 {type:'wire',title:'Connector coderen',task:'Plaats de acht virtuele aders in de numerieke pinvolgorde 1–8 volgens T568B.',tool:'NET001',feedback:'De digitale adervolgorde is correct geregistreerd.',hint:'T568B: wit/oranje · oranje · wit/groen · blauw · wit/blauw · groen · wit/bruin · bruin.'},
 place('Connector bevestigen','Plaats het passende gereedschap bij de voorgeschreven RJ45-opening van het virtuele oefenmodel.','NET001',[['A','RJ45-opening'],['B','RJ11-opening'],['C','Meetcircuit']],'A','De connector is virtueel bevestigd; het oefenmodel maakt de kabel beschikbaar voor de eindtest.','De opdracht betreft een RJ45-connector.'),
 {type:'wiremap',title:'Hertest',task:'Sluit de herstelde virtuele kabel opnieuw aan en beoordeel de nieuwe wiremap.',tool:'NET011',fault:'ok',feedback:'De hertest voldoet aan de werkorderspecificatie.',hint:'De acceptatievoorwaarde is één-op-één doorgang op pin 1 tot en met 8.'}
 ]},
 },
 {
 id:'WO-104',title:'Patchkast: onbekende kabel',area:'Netwerkbeheer',client:'Facilitair ICT',asset:'RK-B2',scene:['ict',3],category:'Netwerk',
 ticket:'In de oefenpatchkast is een losse kabel niet gelabeld. Herleid de aansluiting, registreer het eindpunt en maak een gecontroleerd label.',
 specs:['Fictieve patchkast; alle onderzochte oefenkabels zijn los en niet actief.','Beschikbare poorten: P11, P12, P13 en P14.','Eindcontrole: gevonden poort en label moeten overeenkomen; wiremap correct.'],
 required:['NET014','NET010','NET011'],extras:['ELT015','ALG013','ALG045','BOR001','ELE010'],
 kitHint:'Zoeken, labelen en controleren zijn drie verschillende functies.',
 build(){const port=pick(['P11','P12','P13','P14']);return [
 {type:'trace',title:'Kabel lokaliseren',task:'Gebruik de virtuele kabelzoeker. Onderzoek de vier poorten en bevestig het gevonden eindpunt.',tool:'NET014',ports:['P11','P12','P13','P14'],correct:port,feedback:'Het juiste eindpunt is gelokaliseerd en geregistreerd.',hint:'Test de poorten afzonderlijk; alleen de poort met het bevestigde signaal hoort bij deze oefenkabel.'},
 choice('Labeltekst bepalen','Het gelokaliseerde eindpunt is '+port+'. Kies een eenduidige labeltekst volgens deze werkorder.',[['correct','RK-B2 / '+port],['other','RK-B2 / '+(port==='P11'?'P12':'P11')],['generic','Netwerkkabel']],'correct','De gekozen labeltekst is gekoppeld aan het eindpunt.','Gebruik kastcode en gevonden poort; een generiek label is onvoldoende.'),
 place('Label aanbrengen','Plaats het label in het virtuele werkvlak op de gevonden poort.','NET010',[['P11','P11'],['P12','P12'],['P13','P13'],['P14','P14']],port,'Het digitale label staat bij de geregistreerde poort.','De poortcode moet overeenkomen met de zoekmeting.'),
 {type:'wiremap',title:'Verbindingscontrole',task:'Voer de virtuele wiremaptest uit voor de gelabelde oefenkabel.',tool:'NET011',fault:'ok',feedback:'De gelabelde kabel is correct bevonden in het digitale testmodel.',hint:'Controleer alle pinnen in Main en Remote.'}
 ]},
 },
 {
 id:'WO-105',title:'Oefenmodule: elektrische diagnose',area:'Elektrotechniek',client:'Praktijklokaal',asset:'LV-SIM-05',scene:['ict',4],category:'Metingen',
 ticket:'Een geïsoleerde digitale batterijmodule levert geen signaal aan een virtuele oefenindicator. Onderzoek de module en de losse oefendraad zonder echte spanning of installatie te benaderen.',
 specs:['Alleen het digitale model; geen netspanning en geen echte meetprocedure.','Fictieve batterijspecificatie: 5,0 V, acceptatie 4,8–5,2 V.','Losgekoppelde virtuele verbindingsdraad onderzoeken op doorgang.'],
 required:['ELT015','ELT017'],extras:['ELT001','ALG002','ELM017','NET011','ELE010','ALG015'],
 kitHint:'De werkorder vraagt een digitale spanningsmeting, doorgangscontrole en registratie van de fictieve verbindingsdraad.',
 build(){const voltage=pick([4.3,5,5.1]),closed=pick([true,false]);const accept=voltage>=4.8&&voltage<=5.2;return [
 {type:'probe',title:'Batterijmodel uitlezen',task:'Selecteer de passende meetstand en plaats de virtuele probes op de twee modelpunten. Registreer de afgelezen waarde.',tool:'ELT015',kind:'voltage',voltage,feedback:'De gesimuleerde spanningswaarde is geregistreerd.',hint:'Dit is een geïsoleerd digitaal batterijmodel. Gebruik in de simulatie de stand V DC en de aangegeven plus- en minpunten.'},
 choice('Meetwaarde beoordelen','De gemeten digitale waarde is '+String(voltage).replace('.',',')+' V. De acceptatiegrens is 4,8–5,2 V.',[['pass','Binnen de werkorderspecificatie'],['fail','Buiten de werkorderspecificatie'],['unknown','Geen vergelijking mogelijk']],accept?'pass':'fail','De meetwaarde is correct vergeleken met de criteriumgrenzen.','Vergelijk de meetwaarde met zowel de minimale als de maximale grens.'),
 {type:'probe',title:'Losse draad controleren',task:'Test de virtuele, losgekoppelde en spanningsloze draad. Beoordeel of deze doorgang heeft.',tool:'ELT017',kind:'continuity',closed,feedback:'De doorgangscontrole is geregistreerd.',hint:'Het model geeft doorgang of OL. Dit oefent uitsluitend een digitale, niet-actieve verbinding.'},
 choice('Werkorderadvies','Combineer beide testresultaten: batterij '+(accept?'binnen':'buiten')+' specificatie; draad '+(closed?'heeft doorgang':'is onderbroken')+'.',
 [['good','Beide controles voldoen; nader onderzoek van de indicator'],['battery','Batterijmodel afkeuren; draad is in orde'],['wire','Draad afkeuren; batterijmodel is in orde'],['both','Beide onderdelen afkeuren op basis van de twee metingen']],accept?(closed?'good':'wire'):(closed?'battery':'both'),'Het advies komt overeen met de geregistreerde meetresultaten.','Beoordeel ieder onderdeel afzonderlijk. Neem geen conclusies over andere onderdelen zonder test.')
 ]},
 },
 {
 id:'WO-106',title:'Printplaat: visuele inspectie',area:'Elektronica',client:'Reparatielab',asset:'PCB-DEMO-06',scene:['ict',5],category:'Inspectie',
 ticket:'Een oefenprintplaat is retour gekomen. Inspecteer de gemarkeerde aansluitpunten, registreer een zichtbare afwijking en bepaal de passende vervolgstap.',
 specs:['Virtuele, volledig losgekoppelde printplaat. ESD-werkplek gereed.','Inspectiepunten A, B, C en D. De vereiste afwerking is een volledig aansluitvlak in het oefenmodel.','Een fysieke reworkhandeling is buiten scope; registreer advies en test na gesimuleerd herstel.'],
 required:['ELE007','ICT017','ELT017'],extras:['ALG002','ELM017','ALG008','NET001','ALG015'],
 kitHint:'Kies een vergrootmiddel, de bescherming van de ESD-werkplek en een instrument voor de digitale doorgangscontrole.',
 build(){const defect=pick(['A','B','C','D']);return [
 place('Inspectie voorbereiden','Wijs de ESD-werkpositie aan voordat de virtuele print wordt beoordeeld.','ICT017',[['A','ESD-werkpositie'],['B','Opslagbak'],['C','Afvalpunt']],'A','De digitale inspectiewerkplek is gereed.','De fictieve werkorder vereist de aangewezen ESD-werkplek.'),
 inspect('Afwijking onder vergroting','Onderzoek alle vier de punten met het vergrootmiddel. Bevestig het punt met het onderbroken aansluitvlak.','ELE007',['A','B','C','D'],defect,'Het afwijkende digitale aansluitpunt is vastgelegd.','Open elk inspectiepunt. Het oefenmodel toont een onderbreking als een zichtbare opening; dit is geen echte solderingsbeoordeling.'),
 choice('Reworkadvies','Het digitale inspectiepunt '+defect+' vertoont een open aansluiting. Het uitvoeren van echt soldeerwerk valt buiten de opdracht.',[['supervised','Afwijking registreren en rework door bevoegd begeleider aanvragen'],['random','Uitgebreide rework van alle aansluitingen aanvragen'],['release','Alleen een nieuwe visuele controle aanvragen; geen hersteladvies registreren']],'supervised','Reworkverzoek geregistreerd; het model geeft een gesimuleerd gerepareerd aansluitpunt vrij.','Kies een vervolgstap die de afwijking adresseert en binnen jouw opdracht valt.'),
 {type:'probe',title:'Controle na digitaal herstel',task:'Controleer het virtuele herstelde en losgekoppelde punt op doorgang.',tool:'ELT017',kind:'continuity',closed:true,feedback:'De virtuele doorgangscontrole is met goed gevolg geregistreerd.',hint:'De doorgangscontrole toont in het oefenmodel doorgang of OL. Er is geen echte spanning aanwezig.'}
 ]},
 },
 {
 id:'WO-107',title:'Montagebeugel: maatcontrole',area:'Techniek',client:'Assemblage',asset:'BEUGEL-107',scene:['tech',0],category:'Kwaliteit',
 ticket:'Een beugel ligt klaar voor montage. Controleer de productmaten tegen de technische specificatie en besluit of vrijgave verantwoord is.',
 specs:['Fictieve tekening: buitenbreedte 40,0 ± 0,5 mm; binnenopening 12,0 ± 0,5 mm.','Beide maten moeten binnen de tolerantie zijn.','Afwijkende onderdelen apart houden en afwijking melden, niet zelf corrigeren.'],
 required:['MET005','MET008'],extras:['ALG015','ALG002','NET001','INS010','ELM017','ELT015'],
 kitHint:'Gebruik de digitale schuifmaat voor maatdetails en de winkelhaak voor de visuele haaksheidscontrole.',
 build(){const a=pick([39,40,40.5,41]),b=pick([11,12,12.5,13]);let ok=a>=39.5&&a<=40.5&&b>=11.5&&b<=12.5;return [
 measure('Buitenmaat controleren','Meet de breedte van het virtuele blok. Plaats de beweegbare buitenbek bij de rand en noteer de afgelezen maat.','MET005','outside',a,0,60,.5,'mm','Buitenmaat opgeslagen in de meetregistratie.','Gebruik de buitenbekken, plaats de beweegbare bek tegen de rand en lees de waarde af.'),
 measure('Binnenopening meten','Meet de binnenopening van het virtuele werkstuk.','MET005','inside',b,0,25,.5,'mm','Binnenmaat opgeslagen in de meetregistratie.','Gebruik de binnenbekken op de weergegeven opening.'),
 place('Haaksheid visueel verifiëren','Wijs de hoek aan waarop de fictieve tekening een haaksheidscontrole vermeldt.','MET008',[['A','Aanslaghoek'],['B','Midden van de plaat'],['C','Openingsvlak']],'A','De aangegeven haaksheidscontrole is geregistreerd als visuele modelcontrole.','Controleer de aangegeven hoek, niet het midden van het werkvlak.'),
 choice('Vrijgavebesluit','Meetrapport: buiten '+String(a).replace('.',',')+' mm, binnen '+String(b).replace('.',',')+' mm. Vergelijk met de toleranties op de werkorder.',[['accept','Voldoet aan beide maatgrenzen; vrijgeven'],['reject','Ten minste één maat wijkt af; apart houden en melden'],['round','Vrijgeven op basis van alleen de buitenmaat']],ok?'accept':'reject','Het vrijgavebesluit is passend onderbouwd met de meetwaarden.','Beide maten moeten onafhankelijk binnen hun tolerantie vallen.')
 ]},
 },
 {
 id:'WO-108',title:'Werkplek: kabelgoot plannen',area:'Installatie',client:'Facilitair',asset:'WK-2.08',scene:['tech',1],category:'Installatie',
 ticket:'Er wordt een extra werkplek geplaatst. Bereid de route van een lege kabelgoot op het virtuele installatiepaneel voor en registreer de benodigde lengte.',
 specs:['Fictieve paneeltekening met één rechte goot; geen bestaande leidingen in de modelroute.','Gootelementen uit voorraad: 60, 100 en 150 cm. Kies de kortste passende lengte.','Acceptatie: gemeten lengte, waterpaslijn en de juiste montagelijn geregistreerd. Niet werkelijk boren.'],
 required:['ALG015','ALG017','MET014'],extras:['ALG002','NET001','ELT015','ELE010','MTL007'],
 kitHint:'De voorbereiding vereist meten, horizontaal uitlijnen en aftekenen. Er wordt niet geboord.',
 build(){const len=pick([55,85,125]),stock=len<=60?'60':len<=100?'100':'150';return [
 measure('Route opmeten','Meet de rechte route op de virtuele paneeltekening en noteer de gemeten lengte.','ALG015','ruler',len,0,150,5,'cm','Routelengte geregistreerd.','Gebruik de maatverdeling vanaf de nulmarkering tot het uiteinde van de route.'),
 choice('Voorraadstuk kiezen','De digitale route is '+len+' cm. Kies de kortste passende lengte uit de beschikbare gootelementen.',[['60','60 cm'],['100','100 cm'],['150','150 cm']],stock,'Het gekozen voorraadstuk past bij de gemeten lengte.','Het voorraadstuk mag niet korter zijn dan de route. Kies de kleinste passende maat.'),
 {type:'measure',title:'Montagelijn uitlijnen',task:'Stel de virtuele montagelijn horizontaal af.',tool:'ALG017',kind:'level',target:0,min:-10,max:10,step:1,unit:'°',feedback:'De digitale montagelijn is horizontaal.',hint:'De virtuele luchtbel hoort tussen de twee referentiestrepen.'},
 place('Aftekening registreren','Wijs de montagelijn op de paneeltekening aan. Er wordt in dit model niet werkelijk geboord.','MET014',[['A','Horizontale montagelijn'],['B','Kabelbundel buiten scope'],['C','Stopcontactmodel']],'A','De aftekening is digitaal geregistreerd.','De werkorder noemt de horizontale montagelijn.')
 ]},
 },
 {
 id:'WO-109',title:'Metaalplaat: afwerkingscontrole',area:'Techniek',client:'Werkplaats',asset:'PLAAT-109',scene:['tech',2],category:'Montage',
 ticket:'Een afgewerkte metalen proefplaat moet vóór assemblage gecontroleerd worden op maat en randafwerking. Beoordeel het digitale werkstuk en registreer een herwerkbesluit.',
 specs:['Fictieve productmaat 30,0 ± 0,5 mm.','Inspectiepunten R1, R2 en R3: één digitale randafwijking.','Geen echte machinale bewerking; herwerk is een gesimuleerd, gecontroleerd resultaat.'],
 required:['MET005','MTL007','ALG049','ELE007'],extras:['ALG002','ELM017','NET011','INS001'],
 kitHint:'Een maatcontrole, veilige bevestiging in het oefenmodel en het voorgeschreven handgereedschap voor de rand horen bij deze werkorder.',
 build(){const a=pick([29,30,30.5,31]),defect=pick(['R1','R2','R3']);return [
 measure('Maat controleren','Meet de buitenbreedte van de plaat in het digitale meetmodel.','MET005','outside',a,0,50,.5,'mm','De buitenmaat is geregistreerd.','Lees af wanneer de bekken aansluiten op de buitenranden.'),
 place('Werkstuk positioneren','Selecteer het bevestigingshulpmiddel en wijs de gemarkeerde klempositie aan.','ALG049',[['A','Klempositie'],['B','Vrije rand'],['C','Meetrand']],'A','Werkstuk is in het virtuele model gepositioneerd.','De werkorder geeft de klempositie aan.'),
 inspect('Randafwijking lokaliseren','Inspecteer de drie gemarkeerde randzones. Wijs de afwijkende zone aan.','ELE007',['R1','R2','R3'],defect,'De digitale randafwijking is geregistreerd.','Het oefenmodel onderscheidt een onderbroken rand van een gelijkmatige rand.'),
 place('Herwerk simuleren','De afwijking is vastgesteld bij '+defect+'. Plaats het voorgeschreven handgereedschap bij die zone om het digitale herwerk te registreren.','MTL007',[['R1','Randzone R1'],['R2','Randzone R2'],['R3','Randzone R3']],defect,'De randafwijking is in het digitale model hersteld; de virtuele maat blijft ongewijzigd.','Werk uitsluitend aan de eerder gevonden zone. Dit simuleert niet de echte vijlbeweging.'),
 choice('Vrijgave na herwerk','De randcontrole is digitaal in orde. De gemeten productmaat blijft '+String(a).replace('.',',')+' mm. Vergelijk met de tolerantie.',[['pass','Maat en rand voldoen; vrijgeven'],['reject','Maat wijkt af; onderdeel apart houden en melden'],['ignore','Vrijgeven op basis van uitsluitend de herwerkcontrole van de rand']],a>=29.5&&a<=30.5?'pass':'reject','Het vrijgavebesluit houdt rekening met maat én randafwerking.','De maatgrens blijft gelden nadat een rand is hersteld.')
 ]},
 },
 {
 id:'WO-110',title:'Leidingroute: lege oefenbuis',area:'Installatie',client:'Techniekproject',asset:'BUIS-110',scene:['tech',3],category:'Installatie',
 ticket:'Bereid een lege oefenbuis voor een fictieve datakabelroute voor. Controleer de routekaart, selecteer het juiste hulpgereedschap en registreer de voortgang.',
 specs:['Alleen een lege, niet-actieve digitale oefenbuis. Geen werkzaamheden aan bestaande installaties.','De routekaart geeft het verplichte traject aan; geen geforceerde bochten.','Acceptatie: juiste route, positie van het bochthulpmiddel en routecontrole geregistreerd.'],
 required:['INS010','INS001','ALG015'],extras:['ALG002','ELM017','NET001','ELT015','ELE010'],
 kitHint:'Kies hulpmiddelen voor virtuele routecontrole, bochtvoorbereiding en lengteregistratie.',
 build(){const route=pick([['A','B','D','E'],['A','C','D','E'],['A','B','C','E']]);const len=pick([75,100,125]);return [
 measure('Lengte registreren','Meet de gemarkeerde rechte oefenbuis op de digitale maatstrook.','ALG015','ruler',len,0,150,5,'cm','Buislengte geregistreerd.','Lees de maat af vanaf de nulmarkering.'),
 place('Bochtvoorbereiding','De tekening markeert de bochtzone voor een buigveer. Wijs de bedoelde zone aan.','INS001',[['A','Bochtzone'],['B','Eindpunt'],['C','Kabelpaneel']],'A','De virtuele bochtvoorbereiding is geregistreerd.','De werkorder wijst de bochtzone aan; echte buigmethoden worden niet gesimuleerd.'),
 {type:'route',title:'Routecontrole met trekveer',task:'Volg de digitale routekaart '+route.join(' → ')+'. Plaats de trekveertip bij de opeenvolgende knooppunten.',tool:'INS010',route,feedback:'De digitale route is correct gevolgd tot het eindpunt.',hint:'Gebruik de volgorde op de routekaart; forceer geen niet-aangegeven digitale route.'},
 choice('Opdracht afmelden','De eindpositie is bereikt volgens de digitale routekaart. Welke registratie hoort hierbij?', [['report','Lengte en gevolgde route vastleggen; melden dat de digitale routecontrole is geslaagd'],['claim','Routecontrole als elektrische eindtest registreren'],['skip','Werkorder sluiten met alleen de lengteregistratie']],'report','De werkorderregistratie is compleet.','Rapporteer alleen wat in het model is gecontroleerd.')
 ]},
 }
 ];
 return orders;
})();
