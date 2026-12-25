# Ingen telemetri i QGroundControl eller Mission Planner

> Flygkontrollen är ansluten i UAVcast-Pro men QGroundControl eller Mission Planner väntar hela tiden? Kontrollera Aktivera telemetri, IP-adressen, UDP 14550 och VPN.

UAVcast-Pro visar flygkontrollen som **Ansluten**, men QGroundControl säger *Waiting for vehicle connection* eller Mission Planner får tidsgräns med *No heartbeat packets received*. Drönaren hör flygkontrollen, men telemetrin når bara inte din markstation.

Om UAVcast-Pro själv visar **Ingen heartbeat** åtgärdar du det först: [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/).

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Översikt: Markstation Ingen konfigurerad, eller Skickar inte | Inget mål, eller Aktivera telemetri är av | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Översikten säger att den skickar, men GCS ser ingenting | Fel IP, brandvägg, eller GCS lyssnar på en annan port | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Fungerade på Wi-Fi, men inget över 4G | Målet är en lokal IP-adress i stället för VPN-adressen | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Anslöt tidigare över TCP 5760, slutade fungera efter en uppdatering | TCP 5760 stängdes i v6.5.0 | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetrin visas, men kommandon och lägesbyten gör ingenting | Endast läsning är på för det här målet | [Kontroll 5](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Skickas telemetrin?

1. Öppna **Översikt** och läs raden **Markstation** på statuskortet.

   - **Ingen konfigurerad**: det finns inget mål. Lägg till ett i steg 2.
   - **Skickar inte**: ett mål finns men ingenting skickas.
   - **Skickar till … · n paket/s**: telemetrin lämnar drönaren. Gå till kontroll 2.

2. Gå till **Markstationer**. Tryck på **Lägg till mål** om listan är tom.

3. På kortet för din dator slår du på **Aktivera slutpunkt** och **Aktivera telemetri**. Både video och telemetri är av på ett nytt mål.

4. Ange datorns IPv4-adress i **Mål-IP eller värd** och behåll **Telemetriport** på `14550`.

![Telemetridelen av ett mål med Aktivera telemetri på och Endast läsning av](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Markstationer: ett mål med Aktivera telemetri på.*

> **Ogiltiga adresser hoppas över**
>
> UAVcast-Pro accepterar bara IPv4-adresser, till exempel `192.168.1.10`. Om du försöker spara ett värdnamn får du meddelandet *Ange en giltig IPv4-adress, till exempel 192.168.1.10.* En adress som saknas eller är ogiltig tas bort från telemetriroutern, och **Anslutningskontroll** på sidan Flygkontroller visar den.

## Kontrollera att markstationen lyssnar

UAVcast-Pro skickar MAVLink över UDP till den adress och port du angav. Markstationen måste lyssna på den porten.

- **QGroundControl** lyssnar på UDP 14550 som standard. Om du ändrade **Telemetriport** lägger du till en UDP-comm link på samma port under **Application Settings → Comm Links**.
- **Mission Planner**: välj **UDP** i listrutan för anslutning uppe till höger, tryck på **Connect** och godkänn port `14550`.
- Bara ett program kan lyssna på en port. Stäng MAVProxy, en andra QGroundControl eller något annat verktyg som kan använda 14550.
- Tillåt inkommande UDP 14550 i brandväggen. Kommandona finns i [Ingen video, kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-3).

## Använd VPN-adressen över mobilnätet

Över 4G når inte drönaren en lokal adress som `192.168.1.20`. Lägg in datorns VPN-adress (Fleet Manager VPN, Tailscale eller ZeroTier) i **Mål-IP eller värd**.

Pinga drönarens VPN-adress från datorn. Om pingen misslyckas är det VPN:et som är problemet: se [VPN anslutet men drönaren nås inte](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/).

## TCP 5760 fungerar inte längre

Från och med v6.5.0 tar telemetriroutern inte emot TCP-anslutningar på port 5760, så bara de markstationer du lägger till och slår på får data. Om du tidigare anslöt Mission Planner över TCP 5760 lägger du till din dator som mål och ansluter i stället över UDP.

## Kommandon ignoreras

Om telemetrin visas men armering, lägesbyten eller uppladdning av uppdrag inte gör något, kontrollera **Endast läsning** för det målet. Endast läsning blockerar allt som skulle ändra farkosten (kommandon, lägesbyten, skrivningar av parametrar och uppdrag), så markstationen kan bara titta. Detta gäller från UAVcast-Pro 6.5.3. I tidigare versioner blockerar Endast läsning inte skrivningar av parametrar. Vissa markstationer visar varningar i det här läget eftersom en del av deras förfrågningar inte får svar.

## Fortfarande inget?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **Mavlink-hanterare** valt och skicka dem till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Berätta vilken markstation du använder och dess IP-adress.

Relaterat: [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) · [Portar och protokoll](https://docs.uavmatrix.com/sv/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/
