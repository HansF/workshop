# Kerstworkshop voor agentic delivery

Start met `npm ci` en `npm run dev`. Met `npm run build` maak je in `dist/` een statische site voor een HTTPS-host. De genummerde principes komen bij het bouwen rechtstreeks uit het Markdown-bestand.

Open de basis-URL voor een nieuwe sessie. Deel via **Link kopiëren** de volledige URL, inclusief het deel na het hekje. Een localhost-link werkt alleen op je eigen computer. Gebruik voor een lokale proef zonder publieke relays `/?local`.

1. **Zelf lezen** toont per principe je eigen duim of bewerkbare reactie. Met **Nieuw principe voorstellen** voeg je een titel en toelichting toe aan de sessie. Iedereen kan hierop stemmen of reageren. Voorstellen komen meteen op de groepsagenda en wijzigen het manifest zelf niet. Je naam is optioneel en geldt ook voor eerdere reacties uit hetzelfde tabblad in deze sessie. Laat het veld leeg voor ‘Anoniem’. Gebruik tijdens de workshop hetzelfde tabblad. Een nieuw tabblad kan een nieuwe deelnemer zijn.
2. **Samen bespreken** toont standaard de principes met openstaande reacties. Vink **Alle principes tonen** aan om ook de duimen en onbeantwoorde principes te zien. Iedereen kan een punt als besproken markeren. Een nieuwe of gewijzigde reactie opent het opnieuw.

De rondes zijn weergaven. Iedereen met de link kan meteen beide bekijken. Er is geen beheerdersrol. Deel geen vertrouwelijke gegevens. De sessielink bevat het geheim waarmee de browser de berichten ontsleutelt.

De synchronisatie in `src/crypto.ts` en `src/nostrSync.ts` is aangepast uit [Standup Stick](https://github.com/hansf/standup). Browsers bewaren lokaal een kopie. Publieke Nostr-relays ontvangen versleutelde berichten en kunnen verbindingsmetadata zien. De app vraagt de relays om momentopnames na zeven dagen te verwijderen. Beschikbaarheid en verwijdering zijn niet gegarandeerd. Een verbinding met een relay bevestigt nog geen aflevering.
