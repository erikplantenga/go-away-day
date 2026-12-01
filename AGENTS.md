# GoAwayDay: samenwerken

## Project en bevoegdheden
- Werk aan erikplantenga/go-away-day. Erik en Benno mogen allebei binnen deze repository functies aanpassen en gevraagde wijzigingen publiceren.
- Dit document verleent geen technische toegang: GitHub-collaboratorrechten, de eigen accountkoppeling en Vercel bepalen die.
- Beheer geen andere repositories, accounts, medewerkers, betaalinstellingen of secrets zonder een aparte opdracht.
- Gebruik eigen accounts; neem nooit de identiteit, tokens of commit-auteursgegevens van de ander over.

## Wijzigingen
- Lees CONTRIBUTING.md en docs/2027-HANDOVER.md.
- Begin vanaf de nieuwste main en behoud bestaande lokale wijzigingen.
- Werk op een eigen branch per taak, bijvoorbeeld benno/2027-snorkelstops of erik/2027-route.
- Controleer de wijziging en maak een pull request naar main. Erik en Benno kunnen beiden samenvoegen zodra relevante controles slagen; goedkeuring door uitsluitend Erik is niet vereist.
- Meld gelijktijdige wijzigingen aan hetzelfde onderdeel. Los conflicten op met behoud van beide bedoelingen.
- Geen force-push, reset van andermans werk of verwijderen van branches zonder expliciete opdracht.
- Gebruik npm ci; controleer code met npx next typegen en npx tsc --noEmit. Controleer zichtbare wijzigingen ook in de browser, inclusief mobiel.
- Controleer na publiceren de Vercel-status en relevante live route. GitHub-upload is geen bewijs dat de live site is bijgewerkt.
- Een fout in de bestaande GitHub Pages-export is apart van Vercel; meld het verschil.
- Documentatiewijzigingen vragen geen nieuwe app-tests tenzij ze gedrag of configuratie beïnvloeden.

## 2027: nieuwe editie
- /edities is de jaarkeuze; /2027 is een volledig nieuwe editie. Houd de bestaande 2026-editie werkend.
- Behoud de goedgekeurde donkere vormgeving, warme accenten en grote jaartallen.
- Het spel kiest de reisbestemming voor 8 of 9 t/m 12 oktober 2027. Erik en Benno leveren ieder vijf bestemmingen in, geheim voor de ander. Vanaf week één beantwoorden beiden dagelijks een aantal willekeurige multiplechoicestellingen. Aan het einde van iedere afvalweek elimineert AI op basis van de gezamenlijke antwoorden één bestemming en onthult die.
- Met tien verschillende bestemmingen zijn negen afvalrondes mogelijk. Week tien als finale is een voorstel, nog samen te bevestigen. Startdatum, aantal vragen, dubbele bestemmingen en gelijkspelregels zijn nog open.
- Samen bouwen: ideeën, akkoord door de ander, een melding in de app en persoonlijke code-inlog zijn voorgestelde uitbreidingen. Het huidige ideeënbord ondersteunt al eigen inlog, ideeën en beoordelingen; verkoop beoordelingen niet als akkoord of een aangekondigde functie als werkend.
- Verzin geen vaststaande vragen, puntentelling, startdatum, afvallers of winnaar. Bouw spelmechaniek pas op basis van afgesproken regels. Geheimhouding wordt in de backend en autorisatie afgedwongen; lever geen complete kandidatenlijst aan de browser.
- De eerdere Sicilië-reis en andere reisinput zijn uitsluitend ideeën/archief, geen basis of bevestigde bestemming van het nieuwe spel.
- /preview-2027 bewaart het eerdere idee inclusief intro; /ideeen-2027 is het bestaande ideeënbord. Presenteer die preview niet als het nieuwe spel.
- Het oude intro zegt Possible destination; het zoefgeluid stopt tegelijk met de aarde. Behoud dit in het archief tenzij anders gevraagd.
- Presenteer voorstellen, beschikbaarheid en prijzen nooit als geboekt of bevestigd zonder bewijs.
- Commit geen wachtwoorden, persoonlijke toegangstokens of .env-bestanden.
