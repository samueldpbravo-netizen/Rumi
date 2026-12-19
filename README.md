# Rumi, nieuwe website (voorstel)

Demo door Samuel. Staat op `noindex` en toont een demobalk tot Rumi akkoord geeft.

## Wat de site doet

- **Hero**: gebouwd op het eigen naamkaartje van Rumi. Groen papier, de grote "Rumi" in een klassieke schreefletter, het gouden handschrift dat zichzelf schrijft en daaronder "Afghan Soulfood". Rechts de zaal met de lampen. Geen effecten die niets met Rumi te maken hebben.
- **Logo opnieuw opgebouwd in vector**: het kaartje bestond enkel als foto. Nu scherp op elk scherm en drukklaar:
  - `img/logo-volledig.svg` (donker op licht), `img/logo-volledig-licht.svg` (licht op donker), `img/logo-kaart.svg` (het hele kaartje op groen);
  - `img/logo.svg` (enkel het gouden handschrift), `img/afghan-soulfood.svg`, `img/favicon.svg`.
- **De kaart in drie talen**: NL, EN en FR met één tik. De foto naast de kaart wisselt mee per rubriek.
- **Tafelplanner**: kies Watani, Rumi of à la carte, het aantal personen en tik op een bord voor vegetarisch of vegan. De tafel groeit mee (rond tot 8, lange tafel vanaf 9). Je ziet meteen de richtprijs.
  - Tot 4 personen: knop naar de online reservatie, plus een aanvraag als alternatief.
  - Vanaf 5 personen: de regel van Rumi zelf (telefoon of mail). Het formulier stuurt die mail met alles erin: datum, uur, aantal, rijsttafel, hoeveel vlees, vegetarisch en vegan, telefoon.
  - Maandag en dinsdag kunnen niet gekozen worden. Lunch verschijnt als optie vanaf 5 personen.
- **Kerstmenu om af te halen**: 5 van de 10 gerechtjes kiezen, personen, afhaaldag, rijstpap erbij, totaal. Na de deadline sluit de module vanzelf. In de demo kan je ze toch openen met de knop "Toon de bestelmodule (demo)".
- **Uren**: een gewone tabel, vandaag gemarkeerd. In de hero staat of Rumi nu open is of wanneer het weer opengaat.
- **Foto's**: binnen, de tuin en gerechten, met een vergrootvenster.
- Catering en feesten: knop die een mail met de juiste vragen klaarzet.

## Waarom Rumi dit wil

1. Groepen vanaf 5 moeten nu mailen of bellen, zonder structuur. Met de planner komt elke groepsaanvraag compleet binnen. Minder heen en weer.
2. De kaart staat nu enkel in het Nederlands. Gent heeft veel toeristen en studenten.
3. Het kerstmenu stond in een pop-up. Bestellingen kwamen per telefoon of mail, zonder vaste vorm. De module zet elke bestelling in dezelfde vorm, met het totaal erbij. Bij het volgende seizoensmenu past Samuel enkel `js/data.js` aan.
4. Geen Wix meer nodig. Vraag wat ze nu per maand betalen.

## Nog te bevestigen met Rumi

| Wat | Bron of status |
|---|---|
| Ondernemingsnummer en officiële naam | Niet gevonden. Invullen in `juridische-info.html` |
| Uren: wo tot zo 18u tot 22u, ma en di dicht | rumirestaurant.be |
| Feestdagen of sluitingsweken | Niet bekend. In te vullen in `special` in `js/data.js` |
| Online reservatie blijft via de huidige pagina? | `booking` in `js/data.js`. Bij verhuis weg van Wix: op `null` zetten, dan loopt alles via het formulier |
| Logo: is de vectorversie goed genoeg om ook te drukken? | Nagetekend van het kaartje, laten goedkeuren |
| Vertaling EN en FR van de kaart | Door Samuel en Claude gemaakt, laten nalezen |
| Fotobijschriften (gerechten op de foto's) | Enkel beschreven wat zichtbaar is |
| Bewaartermijn aanvragen (1 maand) in `privacy.html` | Voorstel, Rumi beslist |
| Kerstmenu volgend jaar: zelfde gerechten en prijs? | Nu de versie van december 2026 |

Alle prijzen, gerechten en de kerstlijst komen letterlijk van rumirestaurant.be (december 2026).

## Lanceren

1. In `js/data.js`: `demo: false` en een gratis Web3Forms-sleutel bij `web3formsKey` (aangemaakt met info@rumirestaurant.be). Zonder sleutel opent het mailprogramma van de klant.
2. In `index.html` en de drie juridische pagina's: de regel met `noindex` weg en de demobalk weg.
3. Ondernemingsnummer invullen.
4. Hosten op Cloudflare Pages of Netlify (gratis), daarna het domein rumirestaurant.be omzetten.
5. Testen: een tafelaanvraag en een bestelling sturen en kijken of de mail aankomt.

## Prijs

€1.100 eenmalig + €35 per maand (hosting, domein, aanpassingen aan kaart, uren en seizoensmenu's).

Lettertypes: Bodoni Moda en Karla (SIL Open Font License, zie `fonts/`). Bodoni Moda komt het dichtst bij de letter op het kaartje.
