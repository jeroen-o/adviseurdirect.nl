# Adviseurdirect.nl

Statische website (geen build-step, geen externe afhankelijkheden). Geschikt voor GitHub Pages.

- `index.html`: consumentenpagina met uitleg en uploadwizard voor het adviesrapport (5 stappen: gegevens, rapport (PDF), risico's AO/WW/ORV/opstal, overige schadeverzekeringen, controle en verklaringen).
- `adviseurs.html`: uitleg voor adviseurs, Blinqx-koppeling (Adviseurdirect-adviesformulier + knop "Verstuur naar Adviseurdirect.nl"), NAWTE-gegevensset met JSON-voorbeeld, aanmeldformulier.

## Backend koppelen
Beide pagina's staan in **demomodus** zolang `CONFIG.ENDPOINT` leeg is (onderaan in het `<script>`). Vul een eigen HTTPS-endpoint in dat `multipart/form-data` accepteert. Uploadvelden: alle formuliervelden, `adviesrapport` (1..n PDF), `referentie`, `bron_kanaal`.

## Nog in te vullen
AFM-vergunningnummer, KvK, Kifid-nummer, privacyverklaring, klachtenregeling en dienstverleningsdocument (footer).
