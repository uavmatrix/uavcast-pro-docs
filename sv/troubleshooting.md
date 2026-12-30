# Felsökning

> Åtgärda problem med ingen video, ingen MAVLink-heartbeat, modem och VPN, licensfel och parkoppling i Fleet Manager. Börja med det du ser och följ kontrollerna.

Börja med symptomet. Varje sida nedan listar de troliga orsakerna i den ordning de brukar uppstå ute i fält, med numrerade kontroller som använder de exakta namnen i UAVcast-Pro- och Fleet Manager-gränssnitten.

> **Kontrollera översikten först**
>
> Öppna **Översikt** i UAVcast-Pro. Statuskortet sammanfattar drönaren på en rad (**Alla system normala**, eller antalet problem och varningar) och har en rad vardera för **Flygkontroller**, **Markstation**, **Mobilnät**, **VPN**, **RTK-korrigeringar**, **Video** och **Strömförsörjning**. Den första röda raden är vanligtvis där du ska börja.

![UAVcast-Pro-översikt med statuskortet som visar 2 problem: GPS utan fix och VPN inte ansluten](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Översikt → statuskort. Rader med problem blir röda och räknas i problemmärket, här GPS (utan fix) och VPN (inte ansluten).*

## Hitta ditt symptom

| Det du ser | Trolig orsak | Gå till |
| --- | --- | --- |
| Telemetrin fungerar, men videoytan i QGroundControl eller Mission Planner är svart | **Aktivera video** är av för den markstationen, fel IP-adress eller en brandvägg | [Ingen video i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/) |
| Videon fryser, blir grynig och grå eller släpar efter flera sekunder | Bitraten är för hög för länken, eller för långt mellan nyckelbilderna | [Hackig eller fördröjd video](https://docs.uavmatrix.com/sv/troubleshooting/choppy-or-delayed-video/) |
| Sidan Flygkontroller visar **Ingen heartbeat**, **Väntar på enhet** eller **Identifierar baudhastighet** | Kabel, kabeldragning, port eller baudhastighet | [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro visar flygkontrollen som **Ansluten**, GCS väntar på en anslutning | Telemetrin skickas inte till GCS, eller GCS lyssnar inte | [Ingen telemetri i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/) |
| **Inga kameror tillgängliga** under **Markera kamera** | CSI-kamerastacken saknas, bandkabel, eller USB-kameran hittas inte | [Kameran hittas inte](https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/) |
| **Ogiltig licensnyckel**, **Maximalt antal aktiveringar är nått** eller **Licensaktiveringen misslyckades** | Fel nyckel, ingen ledig enhetsplats eller inget internet | [Licensen aktiveras inte](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/) |
| Modemet visar signal och operatör, men inget laddas | APN, nätverksprioritet eller SIM-data | [Modem anslutet, inget internet](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/) |
| Webbläsaren når inte `http://<device-ip>/` efter installationen | Fel adress, tjänsten körs inte eller porten har ändrats | [Webbgränssnittet öppnas inte](https://docs.uavmatrix.com/sv/troubleshooting/web-interface-wont-open/) |
| Installationsprogrammet avbryter med ett fel | 32-bitars OS, inget internet eller lite diskutrymme | [Installationen misslyckas](https://docs.uavmatrix.com/sv/troubleshooting/installation-fails/) |
| ZeroTier eller Tailscale visar anslutet, men du kan inte pinga eller öppna drönaren | Medlemmen är inte godkänd, fel nätverk eller GCS inte på VPN:et | [VPN anslutet men drönaren nås inte](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP-status visar inte **Strömmar korrigeringar**, eller fixen når aldrig **RTK fixed** | Casterinställningar, GGA eller en mottagare som inte klarar RTK | [RTK-korrigeringar kommer inte fram](https://docs.uavmatrix.com/sv/troubleshooting/rtk-corrections-not-arriving/) |
| **Spänningen är för låg – använd en starkare strömförsörjning** eller **Saktad ner (värme eller ström)** | Svag strömförsörjning eller kabel, överhettning | [Låg spänning och nedstrypning](https://docs.uavmatrix.com/sv/troubleshooting/undervoltage-and-throttling/) |
| Drönaren är **Offline** i Fleet Manager | Drönaren har inget internet, MQTT-porten är blockerad eller **Ny parkoppling krävs** | [Drönaren offline i Fleet Manager](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/) |
| **Ogiltig parkopplingskod**, **Parkopplingskoden har gått ut** eller **Licensen ägs inte av någon medlem i den här organisationen** | Koden är fel inskriven eller för gammal, eller licensen ägs av någon utanför organisationen | [Parkopplingskoden är ogiltig eller har gått ut](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/) |

## Fortfarande problem?

1. [Samla in loggfilerna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/). Nedladdningen innehåller en ögonblicksbild i `diagnostics.txt` med dina inställningar och din hårdvara, så supporten behöver inte fråga efter dem.
2. Skicka dem till **[support@uavmatrix.com](mailto:support@uavmatrix.com)** tillsammans med din UAVcast-Pro-version, hårdvaran du använder och vad du redan har provat. Du kan också fråga på [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Korta svar på vanliga frågor finns i [FAQ](https://docs.uavmatrix.com/sv/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/sv/troubleshooting/
