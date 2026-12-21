# GereedschAAp – professionele werkbank v11

Vervangt de twintig losse v10-oefeningen door tien beroepsgerichte werkorders met 44 inhoudelijke handelingen, werksetcontrole en individuele werkbon. Gericht op mbo-praktijkleren; geen formele SBB- of examenbeoordeling.

## Installatie
Pak deze update-ZIP uit naar een tijdelijke map en upload de inhoud naar de root van de bestaande GitHub Pages-repository. Behoud de mapstructuur. Versie 9 (layout en intro), versie 4 (data en gereedschapsatlassen) en de bestaande website zijn de basis. De v10-oefenbestanden mogen blijven staan, maar worden niet meer geladen. De bestaande catalogus en alle overige modules blijven behouden.

## Werkorders
WO-101 Desktop: ventilatormelding (5)
WO-102 Laptop: opslaguitbreiding (5)
WO-103 Netwerkstoring: patchkabel (5)
WO-104 Patchkast: onbekende kabel (4)
WO-105 Oefenmodule: elektrische diagnose (4)
WO-106 Printplaat: visuele inspectie (4)
WO-107 Montagebeugel: maatcontrole (4)
WO-108 Werkplek: kabelgoot plannen (4)
WO-109 Metaalplaat: afwerkingscontrole (5)
WO-110 Leidingroute: lege oefenbuis (4)

## Werkwijze
- Selecteer Begeleid, Zelfstandig of Beoordelingsmodus, open een werkorder en lees de criteria. Begeleid toont advies, zelfstandig toont dit op verzoek, beoordelingsmodus toont geen hints. Het is geen beveiligde officiële toets.
- Stel de werkset samen uit de beschikbare gereedschappen. Vervolgens kiest de student per handeling zelf het benodigde gereedschap en voert de virtuele actie uit.
- Foto's van gereedschappen en werkstukken zijn fotorealistische AI-illustraties. De bijbehorende aparte interactieve werkstukmodellen tonen de werkelijke digitale gegevens en interacties, niet de foto's.
- Sleep met de muis op een computer of kies met klikken/tikken. Bij maatcontrole verschuif je de markering met de muis of schuifregelaar en registreer je de waarde. Werkorders en het werkstuk zijn tijdens de uitvoering te bekijken/vergroten.
- Een foute voltooide handeling leidt tot een herwerkregistratie; correctie is nodig om verder te gaan. Alle pogingen verschijnen op de werkbon.
- Afwijkingen in sommige werkorders vereisen geen herstel maar een onderbouwde afkeur- of vervolgactie.
- Na afloop schrijft de student zelf bevindingen en advies. De applicatie controleert aanwezigheid, niet de inhoudelijke kwaliteit van vrije tekst.
- De werkbon wordt lokaal als HTML-bestand gedownload en kan vanuit een browser worden afgedrukt of als PDF opgeslagen voor het portfolio. Naam is optioneel. Werkorders kunnen worden hervat in dezelfde browser; voortgang wordt lokaal opgeslagen, niet naar een server verstuurd.
- Voortgang v11 wordt naast de oude v10-voortgang opgeslagen; oude oefeningen worden niet omgerekend naar de nieuwe werkorders.

## Veiligheid en grenzen
De tien opdrachten zijn fictieve, vereenvoudigde oefenmodellen. Alle getallen, toleranties, werkorderspecificaties, object- en klantnamen zijn illustratief; alleen de gebruikte pinvolgorde T568B is een bestaande bedradingscode. De werkbank kan geen werkelijke mechanica, klemkracht, elektrische veiligheid, montagecertificering, soldeerkwaliteit of fabrikantdetails beoordelen. Geen echte netspanning, actieve netwerkinstallaties, echte hitte of machinale bewerkingen; praktijkwerk vereist passende instructie, middelen en begeleiding. De docent controleert de inhoud en de werkbon vóór inzet of beoordeling. Afbeeldingen geven geen betrouwbare echte maten, pinoriëntaties of beschermingsclassificaties weer.

Naslag:
- T568A/T568B, Fluke Networks: https://www.flukenetworks.com/knowledge-base/application-or-standards-articles-copper/differences-between-wiring-codes-t568a-vs
- Caliper measurement applications, Mitutoyo: https://www.mitutoyo.com/webfoo/wp-content/uploads/D_section.pdf
- Continuïteitsbegrip, Fluke: https://www.fluke.com/en-us/learn/blog/electrical/what-is-continuity

## Technische controle
JavaScript-syntaxis gecontroleerd. De 44 stappen in alle 10 werkorders zijn bij drie deterministische varianten doorgelopen met gesimuleerde DOM-events. Getest: werksetcontrole, toolkeuze, klikken/slepen, meetregistratie, diagnose, hervatten, herwerk, instructie- en beoordelingsmodus, deelresultaten en werkbon-download via een gesimuleerde browserinterface, plus bestaande modules. Een echte browserweergave en spraakweergave zijn nog niet getest.
