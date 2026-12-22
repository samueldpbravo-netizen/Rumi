# Rumi, nieuwe website (voorstel)

Demo door Samuel. Staat op `noindex` en toont een demobalk tot Rumi akkoord geeft.

## Wat de site doet

- **Laadscherm** (`js/laad.js`, `css/laad.css`): de gouden handtekening wordt geschreven en glijdt naar haar plaats in de hero. Duurt minstens anderhalve seconde en hoogstens 6,5 seconden. Niet bij "minder beweging", bij een link met # of als je van een andere pagina van deze site komt.
- **Hero**: gebouwd op het eigen naamkaartje van Rumi. Groen papier, de grote "Rumi" in een klassieke schreefletter, het gouden handschrift dat zichzelf schrijft en daaronder "Afghan Soulfood". Rechts de zaal met de lampen. Geen effecten die niets met Rumi te maken hebben.
- **Logo opnieuw opgebouwd in vector**: het kaartje bestond enkel als foto. Nu scherp op elk scherm en drukklaar:
  - `img/logo-volledig.svg` (donker op licht), `img/logo-volledig-licht.svg` (licht op donker), `img/logo-kaart.svg` (het hele kaartje op groen);
  - `img/logo.svg` (enkel het gouden handschrift), `img/afghan-soulfood.svg`, `img/favicon.svg`.
- **De kaart in drie talen**: NL, EN en FR met één tik. De hele kaart staat op één blad, met veel op één scherm, ook op gsm.
- **Eigen reservatie** (vervangt het simpele Wix-formulier van nu): met hoeveel, welke dag, welk uur, welke naam. Meer vragen we niet. De dag kies je in een kalender, tot vier maanden vooruit.
  - Maandag, dinsdag en gesloten dagen kan je niet aantikken.
  - De tafel op het scherm groeit mee met het aantal personen. De gerechten in het midden zijn getekend (`js/gerechten.js`): rijst met wortel en rozijnen, aubergine met yoghurt, salade, kababs, brood en yoghurt. Vraag of dit past bij wat ze opdienen.
  - Rumi krijgt een mail met twee links: **bevestigen** of **geen plaats meer**. Eén tik opent WhatsApp met het bericht al geschreven. Zo is een aanvraag op een paar seconden afgehandeld.
  - Vanaf 5 personen: een groep (hun eigen regel). Dan verschijnt ook lunch als keuze.
- **Uren**: een gewone tabel, vandaag gemarkeerd. In de hero staat of Rumi nu open is of wanneer het weer opengaat.
- **Foto's**: vier op de pagina, alle twaalf achter één klik, met kleine foto's om te bladeren en vegen op gsm.
- Catering en feesten: knop die een mail met de juiste vragen klaarzet.

## Waarom Rumi dit wil

1. Hun reservatie is nu een kaal Wix-formulier, op een aparte pagina. Hier vraag je je tafel aan op dezelfde pagina als de kaart, en Rumi bevestigt met één tik.
2. Groepen vanaf 5 moeten nu mailen of bellen. Hier komt elke groepsaanvraag volledig binnen.
3. De kaart staat nu enkel in het Nederlands. Gent heeft veel toeristen en studenten.
4. Geen Wix meer nodig. Vraag wat ze nu per maand betalen.

## Nog te bevestigen met Rumi

| Wat | Bron of status |
|---|---|
| Ondernemingsnummer en officiële naam | Niet gevonden. Invullen in `juridische-info.html` |
| Uren: wo tot zo 18u tot 22u, ma en di dicht | rumirestaurant.be |
| Feestdagen of sluitingsweken | Niet bekend. In te vullen in `special` in `js/data.js` |
| Huidig reservatiesysteem: naam, kost per maand, contract, opzegtermijn | Samuel hoorde "Smart Target", op hun site staat een Wix-formulier. Vragen bij het bezoek |
| Hoeveel tafels en hoeveel personen per avond? | Nodig als ze later automatisch willen bevestigen |
| Logo: is de vectorversie goed genoeg om ook te drukken? | Nagetekend van het kaartje, laten goedkeuren |
| Vertaling EN en FR van de kaart | Door Samuel en Claude gemaakt, laten nalezen |
| Fotobijschriften (gerechten op de foto's) | Enkel beschreven wat zichtbaar is |
| Bewaartermijn aanvragen (1 maand) in `privacy.html` | Voorstel, Rumi beslist |

Alle prijzen en gerechten komen letterlijk van rumirestaurant.be (december 2026).

## Lanceren

1. In `js/data.js`: `demo: false` en een gratis Web3Forms-sleutel bij `web3formsKey` (aangemaakt met info@rumirestaurant.be). Zonder sleutel opent het mailprogramma van de klant.
2. In `index.html` en de drie juridische pagina's: de regel met `noindex` weg en de demobalk weg.
3. Ondernemingsnummer invullen.
4. Hosten op Cloudflare Pages of Netlify (gratis), daarna het domein rumirestaurant.be omzetten.
5. Testen: een tafelaanvraag sturen, kijken of de mail aankomt en op beide WhatsApp-links tikken.

## Prijs

€1.100 eenmalig + €35 per maand (hosting, domein, aanpassingen aan kaart, uren en foto's).

Lettertypes: Bodoni Moda en Karla (SIL Open Font License, zie `fonts/`). Bodoni Moda komt het dichtst bij de letter op het kaartje.
