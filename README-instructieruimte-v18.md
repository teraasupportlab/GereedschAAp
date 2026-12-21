# GereedschAAp v18 — Instructieruimte

## Installatie
Pak deze update uit in de hoofdmap van de bestaande GereedschAAp-repository.
Overschrijf de vijf bestaande HTML-, CSS- en JS-bestanden, met behoud van de mappen.
De bestaande database en afbeeldingen zijn nodig en hoeven niet opnieuw geüpload te worden.
Open GereedschAAp via de bekende startpagina. Laat indien nodig GitHub Pages opnieuw publiceren en ververs de browser.

## Wijzigingen
- 14 lessen met 43 stappen.
- Twee vaste horizontale balken zoals de Gereedschapswijzer: categorieën helemaal onderaan, les-thumbnails direct daarboven. Beide balken hebben een vorige- en volgknop. Met 'Alle lessen' hef je het categoriefilter op.
- Selecteer een thumbnail om de afbeelding en lesinhoud te zien; 'Open les' opent de grote demonstratie. 'Lessen' keert terug naar het gekozen overzicht.
- Schuifmaat: gecorrigeerde kleine bovenbekken, vier stappen, nulcontrole, buitenmaat van 24 mm, digitale aflezing, binnenmaat van 32 mm en uitvergrote displayweergave. Bij de binnenmaat bewegen de bovenbekken uiteen tot de buitenste meetvlakken tegen de binnenwanden komen.
- Acht nieuwe lessen: rolmaat, waterpas, winkelhaak, Inbus/Torx, ontbramen, schroeven op positie bewaren, kabelzoeker/kabeltester en drie boortypes.
- Eerder afgeronde lessen blijven behouden; de schuifmaatles moet opnieuw afgerond worden om ook de nieuwe stap te bekijken.
- De werkbank, gereedschapswijzer en overige modules zijn niet aangepast.

## Controle
De 43 verschillende scènes zijn met een canvas-renderer gecontroleerd, op vijf animatieposities per scène (215 tekenaanroepen). De lokale JS-tests controleren selectie, paginering, categorieën, afrondingsvoorwaarden, beeldbestanden en voortgang. De regressietests voor de Gereedschapswijzer (280 tools) en werkbank (48 werkorders) slagen. De uiteindelijke GitHub Pages-weergave en browsergebonden spraaksynthese zijn niet live getest.
De animaties zijn technische modellen, geen echte metingen of merkgebonden afbeeldingen. Praktijkwerk vindt plaats volgens de werkplaatsafspraken.

## Referenties voor de techniek
- Mitutoyo, Quick Guide to Precision Measuring Instruments: https://dev.mitutoyo.com/webfoo/wp-content/uploads/E11003_7_Quick_Guide_DB.pdf
- Stanley, bewegende eindhaak van een rolmaat: https://support.stanleytools.com/hc/en-us/articles/360012682938-Why-does-the-hook-on-the-end-of-the-Stanley-tape-rule-move
- Bosch Professional, houtboor met centreerpunt: https://www.bosch-professional.com/gb/en/pro-wood-brad-point-drill-bit-set-3089817-ocs-ac/
- Fluke Networks, tone generator: https://www.flukenetworks.com/knowledge-base/dtx-cableanalyzer/tone-generator-dtx-cableanalyzer
