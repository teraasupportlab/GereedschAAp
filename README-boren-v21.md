# GereedschAAp v21 — doorlopende spaangroeven en draaibare snijvlakken

## Installatie
Plaats deze update over v20, in de hoofdmap van de bestaande GitHub Pages-repository. Overschrijf menu.html en de drie JS-bestanden, met behoud van hun mapstructuur. De overige instructies, CSS, database en afbeeldingen zijn ongewijzigd.

## Controle
Open Instructieruimte → Boren voor verschillende materialen. Boven de demonstratie staat **Interactieve demonstratie · v21**. Draai de schuifregelaar van 0° naar 360°. Het grote zijaanzicht, het vooraanzicht en de vergrote boorpunt draaien gelijktijdig.

## Wijzigingen
- Voor hout-, metaal- en steenboren worden drie aanzichten van één parametrisch 3D-model getekend.
- De spaangroeven zijn verdiept in het boorlichaam en volgen de helices tot aan de boorpunt; het zijn geen geschilderde lijnen.
- De houtboor heeft een centreerpunt, twee lippen en herkenbare voorsnijders bij de buitenrand.
- De metaalboor toont de twee hoofdsnijkanten, vrijloopvlakken, spaangroeven en de centrale dwarssnijkant.
- Bij de steenboor sluiten de groeven aan achter een afzonderlijk gemodelleerde, tweesnijdende hardmetalen inzet.
- De schuifregelaar en opnieuw afspelen werken op dezelfde manier als in v20.

Dit zijn illustratieve, benaderde technische modellen van veelvoorkomende vormen; geen merk- of productexacte CAD-tekeningen en geen simulatie van een draaiende boormachine. 

## Tests
De lokale test controleert de gesloten boorlichaam-geometrie, aansluiting van de spaangroeven op de puntring, 20.400 eindige polygonen over zes meshvarianten (twee detailleringen per boortype), 30 gerenderde rotatieaanzichten en de zichtbare puntrotatie. De regressietests voor de andere instructies, schuifmaat, Gereedschapswijzer en Werkbank zijn behouden. De uiteindelijke GitHub Pages-weergave en prestaties op de computers van studenten zijn niet live getest.

## Technische achtergrond
- Salama & ElSawy, The dynamic geometry of a twist drill point: https://www.sciencedirect.com/science/article/pii/0924013695018190
- Bosch Professional, PRO Wood HSS Brad Point Drill Bit: https://www.bosch-professional.com/gb/en/pro-wood-hss-brad-point-drill-bit-3089818-ocs-ac/
- Bosch Professional, CYL-1 masonry drill bits: https://www.bosch-professional.com/africa/en/cyl-1-masonry-drill-bits-2868178-ocs-ac/
