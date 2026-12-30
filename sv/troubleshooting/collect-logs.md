# Samla in loggar till support

> Ladda ner UAVcast-Pro-loggarkivet med diagnostics.txt från Applikation, Loggning eller över SSH och skicka det till UAVmatrix support med rätt uppgifter.

Med en enda loggnedladdning får supporten svar på de flesta frågor den annars skulle ställa. Varje arkiv innehåller de tjänstloggar du väljer, plus en ögonblicksbild i `diagnostics.txt`: version, OS och kort, inställningar, den genererade konfigurationen för telemetriroutern, seriella enheter och vilka program som använder dem, samt ström- och USB-händelser från kärnan. Lösenord, nycklar och token ingår aldrig.

## Ladda ner från webbgränssnittet

1. Gå till **Applikation** och bläddra ner till **Loggning**.
2. Behåll **Alla loggar** i den första listan, eller välj den tjänst som passar problemet (se tabellen).
3. I den andra listan väljer du en tidsperiod som täcker problemet. Standardvärdet är **Senaste 2 timmarna**.
4. Tryck på **Ladda ner**. Webbläsaren sparar en `.zip`-fil.

![Sidan Applikation, kortet Loggning med loggistan inställd på Alla loggar, tidsintervallet inställt på Senaste 2 timmarna och knappen Ladda ner](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Applikation → Loggning med Alla loggar och Senaste 2 timmarna valt.*

| Problem | Välj i loggistan |
| --- | --- |
| Länk till flygkontrollen, ingen heartbeat, ingen telemetri | **Mavlink-hanterare** |
| Kamera, video, förhandsvisning | **Kameraserver** |
| Modem, mobilnät | **Modemhanterare** |
| ZeroTier, Tailscale | **VPN-hanterare** |
| RTK, NTRIP | **NTRIP-klient** |
| Licens | **Licenshantering** |
| Dynamisk DNS | **DNS-hanterare** |
| Installation | **Applikationsinstallerare** |
| Osäker | **Alla loggar** |

Bara administratörer kan ladda ner loggar. **Rensa alla loggar** tar bort alla loggfiler och kan inte ångras, så ladda ner först.

## Från kommandoraden

Om webbgränssnittet inte öppnas samlar du in loggarna över SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Kopiera båda filerna till datorn, till exempel med `scp`.

## Skicka dem till support

Skicka e-post till **[support@uavmatrix.com](mailto:support@uavmatrix.com)** och ta med:

- loggarkivet,
- din UAVcast-Pro-version (visas längst ner i sidofältet),
- kortet, OS:et, flygkontrollen, kameran och modemet du använder,
- vad du väntade dig, vad som hände och vad du redan har provat från de här sidorna.

Du kan också fråga på [UAVmatrix Discord](https://discord.gg/xwqMTXh). Lägg inte upp loggfiler offentligt: de innehåller IP-adresser och enhetsnamn.

Relaterat: [Applikationsinställningar](https://docs.uavmatrix.com/sv/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/
