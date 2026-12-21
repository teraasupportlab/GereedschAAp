# GereedschAAp – website update v2

Pak alle vier update-archieven uit naar dezelfde tijdelijke map en upload de inhoud naar de root van de bestaande GitHub Pages-repository. Behoud de mapstructuur. Bij vragen over overschrijven: ja voor de bestanden die in deze updates zitten. De eerdere bestanden die niet in de updates zitten, blijven bestaan.

De site gebruikt dezelfde data-ID's als versie 2. Het nieuwe codepakket bevat de introductie, het hoofdmenu, vaste desktopweergave 1000 × 500, de bestaande logo-afbeelding uit ICTMCC, mAArtin plus de eenmalige Killroy-reeks, catalogus en instructies, kennis- en afbeeldingsquiz, gereedschapskoffer, magazijn en lokale voortgang. De werkbank bevat drie vereenvoudigde virtuele meetoefeningen.

De fotoatlassen hebben een raster van 3 × 3. js/tool-photos.js koppelt de gereedschap-ID's aan de juiste tegel. data/afbeeldingen.json bevat dezelfde verwijzingen. Toekomstige losse afbeeldingen kunnen via de database worden toegevoegd: zet dan afbeelding_status op 'bestand' en geef het pad op in afbeelding. Bij een atlas heeft de bestaande koppeling voorrang.

Foto's zijn AI-productillustraties, niet foto's van echte gecertificeerde producten. Enkele sterk gelijkende profielen zijn buiten de herkenningsquiz gehouden. Gebruik echte gereedschappen en bronmateriaal om exacte maten, markeringen en veiligheidsclassificaties te controleren.

De website is syntactisch gecontroleerd en de functies zijn door een gesimuleerde DOM-test doorlopen. Een echte browserweergave en Nederlandse spraakweergave zijn niet in deze omgeving getest. Controleer bij plaatsing op GitHub Pages: 1000 × 500, alle knoppen, afbeeldingen en atlasposities, eenmalige Killroy, spraak, quiz en werkbank.
