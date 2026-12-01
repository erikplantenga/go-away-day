# GoAwayDay 2027: nieuwe editie en ideeënarchief

## Actueel spelconcept
Zie [2027-GAME-CONCEPT.md](2027-GAME-CONCEPT.md) voor de actuele spelopzet en voorgestelde samenwerking. De reis is nu gepland voor 8 of 9 t/m 12 oktober 2027; eerdere reisdata hieronder zijn alleen archief. Ieder levert vijf geheime bestemmingen in, dagelijkse multiplechoicestellingen leiden tot een wekelijkse AI-afvaller. Voorstel voor tien weken: negen afvalrondes en een finale.

## Nieuwe richting (1 december 2026)
2027 begint opnieuw: tien weken spinnen op basis van antwoorden op willekeurige multiplechoicevragen. Vragen en spelregels bouwen Erik en Benno samen. De donkere vormgeving met warme accenten en grote jaartallen is goedgekeurd.

De nieuwe startpagina staat op /2027, de jaarkeuze op /edities. Startdatum, concrete vragen, aantallen en invloed van de antwoorden zijn nog niet uitgewerkt. Het uitgangspunt is dagelijkse vragen en een wekelijkse afvaller. De tien weekvakken zijn een ontwerp-overzicht; het spel werkt of draait nog niet.

Het bestaande ideeënbord /ideeen-2027 is beschikbaar voor notities. /preview-2027 bewaart het eerdere Sicilië-idee. Onderstaande reisinformatie is uitsluitend archief/inspiratie en legt geen spelregels, bestemming of reisdata voor de nieuwe editie vast.

## Eerder reisidee (archief)
Een reis van zaterdag 2 t/m woensdag 6 oktober 2027. WO2-bezoeken zijn hoofdzaak, met drie fietsdagen van maximaal 50 km per dag, slapen in stadjes en 's avonds een biertje. Snorkelen is bijzaak.

## Eerder uitgewerkt idee: Sicilië / Operation Husky
- Zaterdag: Schiphol → Catania. Vast bezoek aan Museo Storico dello Sbarco in Sicilia 1943 (Le Ciminiere); plan 1,5–2 uur. Daarna transfer naar Gela en overnachten.
- Zondag: e-bikes ontvangen in Gela, circa 35–40 km naar Scoglitti. Ponte Dirillo, landingskust; Biazza Ridge alleen indien passend binnen de afstand of apart vervoer.
- Maandag: circa 25–30 km via Punta Braccetto / Canalotti, Punta Secca en Caucana naar Marina di Ragusa. Twee snorkelmomenten, afhankelijk van zeecondities.
- Dinsdag: circa 37 km via Donnalucata en Scicli naar Modica. Museo della Memoria – Sicilia 1943 op afspraak. Voorgesteld: fietsen na afloop ophalen in Modica.
- Woensdag: transfer naar Catania en terug naar Schiphol. Catania War Cemetery uitsluitend bij ruime vluchtmarge.

Dit zijn richtafstanden. Definitieve GPX-tracks met alle bezoeken moeten nog worden gecontroleerd. De limiet van 50 km is een planningseis, geen reeds bewezen afstand voor iedere omweg.

## Verhuur en avonden
Inspiring Tours is kandidaat voor e-bikes: eerder gecontroleerde richtprijs €40 per fiets per dag, €120 per persoon / €240 voor twee personen voor drie dagen, exclusief transport en extra's. Prijzen en beschikbaarheid voor 2027, bezorgen in Gela en ophalen in Modica moeten nog worden bevestigd.
https://inspiringtours.it/en/bike-rental/

Avondvoorstellen: La Mandragola da Tino (Gela), Bar del Porto of CLAD indien seizoensopening bevestigd (Scoglitti), SODO Bar (Marina di Ragusa), Al Vico Birreria Indipendente (Modica). Opening voor oktober 2027 nog controleren.

## Alternatieven besproken
- West-Kreta: Operation Merkur / Slag om Kreta (1941), Chania, Souda, Galatas, Platanias, Maleme; Cretan Brewery bij Zounaki.
- Salerno / Paestum: Operation Avalanche (1943).
- Anzio / Nettuno: Operation Shingle (1944).
Normandië kennen jullie al. Sicilië is het uitgewerkte voorstel, geen definitief geboekte bestemming.

## Waar wijzigen?
- app/edities/page.tsx: hoofdpagina met jaarkeuze; 2026 blijft op het bestaande hoofdadres.
- app/2027/page.tsx: eigen startpagina voor de gezamenlijke 2027-editie.
- components/EditionLanding.tsx en EditionLanding.module.css: gedeelde vormgeving van de twee nieuwe startpagina's.
- components/GlobeScene2027.tsx: intro, wereldbol, vlucht, stem en geluid.
- components/PossibleDestination2027.tsx: routeweergave en kaarten met bezoeken/verhuur.
- lib/possibleDestination2027.ts: volgorde, afstanden, dagteksten en kaartpunten.
- lib/sicilyPlaces2027.ts: musea, battlefield-stops, snorkelen, bier en e-bikeprijs.
- app/preview-2027/page.tsx: ingang van de preview.
- app/ideeen-2027/page.tsx en components/Ideas2027.tsx: ideeën.
- public/possible-destination.mp3: stemclip.

## Openstaande keuzes
Vluchten en tijden; verblijven; veilige definitieve GPX; toegang en gidsen; museumafspraken; verhuur- en bagagelogistiek; totaalprijs; toegang voor Benno en een geslaagde Vercel-test met zijn eigen account.

De reisposter is in de eerdere chat als afbeelding gemaakt; deze handleiding voegt die niet automatisch toe aan de app of repository. Bewaar een kopie in het gedeelde ChatGPT-project zodat Benno hem ook heeft.

Niets in dit document betekent dat een reisproduct is geboekt.
