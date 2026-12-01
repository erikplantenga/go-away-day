# Spelconcept editie 2027

## Afgesproken richting
- Reis: vertrek 8 of 9 oktober 2027, terug 12 oktober 2027; vertrekdag nog kiezen.
- Erik en Benno leveren ieder vijf bestemmingen in. De invoer is geheim voor de ander.
- Vanaf week één dagelijks een aantal willekeurige multiplechoicestellingen.
- Aan het einde van een afvalweek gebruikt AI de antwoorden van beiden om één bestemming te elimineren. Die afvaller wordt onthuld.
- Het spel duurt tien weken. Vragen en spelregels worden gezamenlijk uitgewerkt.
- Tien bestemmingen geven negen eliminaties tot één winnaar. Voorstel: negen afvalweken en een finale in week tien; nog geen definitieve regel.

## Samen bouwen: voorstel
1. Een speler voegt een idee toe; status wacht op de ander.
2. De andere speler krijgt een melding in de app en reageert: akkoord of aanpassing gevraagd.
3. Akkoord geldt uitsluitend voor de actuele versie. Inhoudelijke wijzigingen vragen opnieuw akkoord; je kunt je eigen voorstel niet namens de ander goedkeuren.
4. Goedgekeurde ideeën worden om de beurt opgepakt. Status in uitvoering, daarna klaar na controle. Dit app-akkoord is iets anders dan een GitHub pull request.
5. Bewaar auteur, versie, reacties, status, goedkeurder, tijdstip en wie aan zet is. Verwerk dubbele acties idempotent.
6. Begin met een melding/badge in de app. E-mail/push alleen als later afgesproken en ingesteld.

## Eigen inlog: voorstel
Het bestaande ideeënbord heeft Erik/Benno-login, opmerkingen als ideeën, bewerken en cijfers. Het heeft nog geen expliciete goedkeuring, versiegebonden akkoord of bijbehorende meldingen.
Voor het nieuwe spel stellen we een tijdelijke eenmalige code per e-mail voor, met een beperkte geldigheid, begrensde pogingen en server-side verificatie. Bewaar codes niet leesbaar; gebruik een beveiligde HttpOnly/SameSite-sessie. Geen gedeelde code of eenvoudig publiek standaardwachtwoord voor geheime invoer. Persoonlijke adressen en sleutels horen in de beveiligde configuratie, niet in de publieke repository.
De nieuwe sessie bepaalt de speler; vertrouw niet op alleen een meegestuurd gebruikersveld. Versterk de bestaande eenvoudige inlog voordat die het geheime spel beschermt.

## Geheimhouding en AI
- Bestemmingen en beslissingen worden server-side opgeslagen; een speler ontvangt uitsluitend eigen invoer en vrijgegeven afvallers.
- Autorisatie geldt voor ieder lees- en schrijfendpoint; geen kandidatenlijst in HTML, clientbundels, openbare bestanden, meldingen of logs.
- Trek dagelijkse vragen centraal uit een gezamenlijk opgebouwde vragenbank en leg de uitgegeven set vast; bepaal nog of beiden dezelfde vragen krijgen.
- Spreek de beoordelingscriteria vooraf af. Leg antwoordset, relevante regelversie en eliminatie vast, zodat refresh of dubbele triggers niet opnieuw een andere bestemming verwijderen.
- Voer de weekafsluiting atomair uit en publiceer alleen de afvaller en afgesproken uitleg.
- Bouw of activeer geen periodieke taken zolang startdatum, tijdzone, gemiste antwoorden en beslisregels niet afgesproken zijn.

## Openstaande keuzes
Startdatum van de tien weken; dagelijkse aantallen; vraagsets; gelijke scores; gemiste antwoorden; dubbele bestemmingen zonder de ander te verklappen; invloed van antwoorden; uitleg en eventuele menselijke controle van de AI-afvaller; finale in week tien.
De publieke /2027-pagina beschrijft het concept en markeert voorgestelde functies als nog te bouwen. Er is hiermee nog geen inlogcode verstuurd, notificatie ingesteld of werkend geheim spel gemaakt.

## Bouwvolgorde
1. Persoonlijke accounts en beveiligde opslag.
2. Ideeën, reacties en versiegebonden goedkeuring.
3. Meldingen in de app.
4. Geheime bestemmingen, vragenbank en dagelijkse antwoorden.
5. Geteste weekafsluiting, AI-beoordeling en onthullingen.
6. Samen een proefronde draaien voor de echte tien weken.
