# Fleet Manager felsökning

> Åtgärda vanliga problem i Fleet Manager: parkopplingsfel, drönare som fastnar på PARKOPPLAR eller är offline, Ny parkoppling krävs, saknade strömmar och misslyckade kommandon.

Börja med det du ser. Varje rad länkar till åtgärden, antingen nedan eller på de gemensamma [felsökningssidorna](https://docs.uavmatrix.com/sv/troubleshooting/).

| Vad du ser | Trolig orsak | Gå till |
| --- | --- | --- |
| **Ogiltig parkopplingskod**, **Parkopplingskoden har gått ut**, **Parkopplingskoden har redan använts** | Skrivfel, kod som är äldre än 5 minuter, eller koden har redan tagits i bruk | [Parkopplingskod ogiltig eller har gått ut](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/) |
| **Licensen ägs inte av någon medlem i den här organisationen** | Licensen köptes med en e-postadress som inte är medlem | [Licenser köpta med en annan e-postadress](https://docs.uavmatrix.com/sv/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Drönaren är redan parkopplad med en organisation** | Drönaren tillhör fortfarande en annan organisation | [Flytta en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro visar **Ingen giltig licens hittades** eller **Ogiltig eller inaktiv licens** | Licensen är inte aktiverad på drönaren, har gått ut eller återbetalats | [Licensen aktiveras inte](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/) |
| Ingen knapp **Parkoppla enhet** | Du är Betraktare | [Roller och behörigheter](https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/) |
| Drönaren fastnar på **PARKOPPLAR** | Drönaren har inte anslutit till brokern än | [Fastnat på PARKOPPLAR](https://docs.uavmatrix.com/sv/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drönaren är **OFFLINE** | Ingen internetanslutning, port 8883 blockerad eller UAVcast-Pro körs inte | [Drönare offline i Fleet Manager](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/) |
| **Ny parkoppling krävs** | Gammalt anslutningscertifikat | [Gör en ny parkoppling av drönaren](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **INGEN MAVLINK** på kartan | UAVcast-Pro har inga data från flygkontrollen | [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/) |
| Ingen telemetri eller video i markstationen | Brandvägg, fel port eller att strömmen är avstängd | [Inga strömmar i markstationen](https://docs.uavmatrix.com/sv/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Markstationen på VPN:et kan inte nå drönaren | Drönaren inte på VPN, fel adress, eller UDP blockerad | [VPN ansluten men kan inte nå drönaren](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/) |
| Kommandon fungerar inte, **UAVcast måste uppgraderas** | Drönaren är offline, Betraktare-roll, eller äldre UAVcast-Pro | [Kommandon misslyckas](https://docs.uavmatrix.com/sv/fleet-manager/troubleshooting/#commands-fail) |
| **Tidsgränsen för begäran gick ut. UAVcast kanske inte går att nå.** när du öppnar UAVcast-Pro på distans | Långsam länk via proxyn | [Proxyn är långsam eller ofullständig](https://docs.uavmatrix.com/sv/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Inbjudningen via e-post kom aldrig fram | Skräppostfilter, eller fel adress | [Inbjudan har inte kommit fram](https://docs.uavmatrix.com/sv/fleet-manager/troubleshooting/#invitation-not-received) |

## Fastnat på PARKOPPLAR

**PARKOPPLAR** betyder att Fleet Manager har godkänt koden och väntar på drönarens första heartbeat via MQTT.

1. Titta på UAVcast-Pro:s sida **Flotthantering**. Om den fortfarande säger **Väntar på att Manager ska bekräfta parkopplingen...**, har drönaren inte hämtat sitt certifikat. Kontrollera att den har internetanslutning.

2. Kontrollera utgående TCP 8883 från drönaren:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Om du angav en **äldre** kod från samma drönare (till exempel efter att du valt **Anslut till Fleet Manager** två gånger), väntar UAVcast-Pro inte på den. Välj **Koppla från Fleet** om den visas, hämta en ny kod och parkoppla igen i samma organisation. Drönaren behåller sin post.

Drönaren har 15 minuter efter kodens utgång på sig att hämta sitt certifikat. Efter det parkopplar du igen.

## Inga strömmar i markstationen

1. I UAVcast-Pro på drönaren öppnar du **Ground Control Stations** och kontrollerar att markstationens mål har **Video** och **Telemetri** påslagna, och noterar dess portar.
2. Kontrollera att markstationsprogrammet lyssnar på exakt de portarna. Standardvärdena är 5600 för video och 14550 för telemetri; en andra drönare på samma laptop behöver egna portar.
3. Tillåt inkommande UDP på de portarna i laptopens brandvägg. På Windows tillåter du QGroundControl eller Mission Planner på **Privata** och **Offentliga** nätverk.
4. Om du ansluter över din egen VPN, kör `tailscale status` (eller kontrollera ZeroTier) på laptopen och bekräfta att drönaren finns med.

Mer information: [Ingen telemetri i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/) och [Ingen video i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/).

## Kommandon misslyckas

- Drönaren måste vara **ONLINE**.
- Bara Ägare och Admin kan skicka kommandon. Betraktare får inga kommandoknappar, och servern avvisar kommandon från dem.
- Armering, avarmering och förflygningskalibrering kräver UAVcast-Pro 6.3.0_rc13 eller senare. [Uppdatera UAVcast-Pro](https://docs.uavmatrix.com/sv/get-started/updating/).
- Flygkontrollen kan vägra ett kommando, till exempel armering när pre-arm-kontrollerna misslyckas. Läs dess meddelande i kartans popup eller på fliken **Loggar**.

## Proxyn är långsam eller ofullständig

**Open via Proxy** skickar varje sidbegäran över drönarens datalänk, med 30 sekunder per begäran, och bär inte live-funktioner (WebSocket). På en svag mobil datalänk väntar du tills sidan har laddats klart. Se [Öppna UAVcast-Pro på distans](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-uavcast/).

## Inbjudan har inte kommit fram

Be personen kolla skräpposten. Under **Team** kontrollerar du e-postinbjudan under **Väntande inbjudningar**. Om adressen är fel väljer du **Återkalla** och bjuder in igen. Inbjudningar går ut efter 7 dagar.

## Fortfarande fast

Öppna ett ärende från supportknappen med en skärmbild, eller skicka e-post till [support@uavmatrix.com](mailto:support@uavmatrix.com). Ange drönarens namn och enhets-ID (på dess drönarsida). Skicka UAVcast-Pro-loggpaketet (en ZIP) till [support@uavmatrix.com](mailto:support@uavmatrix.com) med ditt ärendenummer, eftersom ärenden bara tar emot en bild. Se [Support](https://docs.uavmatrix.com/sv/fleet-manager/support/) och [Samla in loggar](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/sv/fleet-manager/troubleshooting/
