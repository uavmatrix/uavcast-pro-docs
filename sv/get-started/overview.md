# Vad är UAVcast-Pro?

> UAVcast-Pro gör en Raspberry Pi eller Linux-följedator till en 4G/LTE-länk för MAVLink-telemetri och H.264-video. Se hur det fungerar med Fleet Manager.

UAVcast-Pro är programvara för en följedator på din drönare, oftast en Raspberry Pi. Den läser MAVLink från valfri MAVLink-flygkontroll (ArduPilot eller PX4), strömmar H.264-video från en eller två kameror och skickar båda till din markstation över Wi-Fi, Ethernet eller ett 4G/LTE-modem. Du konfigurerar och övervakar den från ett webbgränssnitt som körs på drönaren.

UAVmatrix Fleet Manager är molninstrumentpanelen som hör till. Parkoppla en drönare med UAVcast-Pro med Fleet Manager så ser du hela flottan på en karta, öppnar en fjärrterminal, planerar uppdrag och skickar video och telemetri till markstationer utan portvidarebefordran. Fleet Manager ingår i varje UAVcast-Pro-licens.

## Så hänger delarna ihop

```text
 Flygkontroll      ──USB/UART──►  Följedator som kör UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink-router, kameraserver, modem,
 Kamera(s) ──CSI/USB────────────►  │  VPN, NTRIP-klient, inspelare, webbgränssnitt
                                   │
                                   ├── UDP 14550 (telemetri) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   över LAN, VPN eller 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (valfri)
```

- **På drönaren**: UAVcast-Pro äger flygkontrollens seriella port och vidarebefordrar MAVLink till varje markstation du lägger till. Kameraservern kodar H.264 och skickar RTP över UDP till samma markstationer. Ingenting lyssnar efter inkommande telemetrianslutningar om du inte lägger till det.
- **Mellan drönare och mark**: på ett lokalt nätverk räcker markstationens egen IP-adress. Över 4G har drönaren ingen publik adress, så du sätter båda ändarna på ett VPN. [Fleet Manager-VPN:et](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/), som ingår i varje licens, gör detta åt dig. UAVcast-Pro kan också ansluta till ditt eget Tailscale- eller ZeroTier-nätverk.
- **I molnet**: när drönaren är parkopplad håller den en utgående, certifikatautentiserad MQTT-anslutning till Fleet Manager. Se [Parkoppla en drönare med Fleet Manager](https://docs.uavmatrix.com/sv/uavcast-pro/fleet-pairing/).

## Vad du kan göra med den

| Område | Vad den gör | Sida |
| --- | --- | --- |
| Telemetri | Identifierar automatiskt flygkontrollens port och baudhastighet, vidarebefordrar MAVLink till valfritt antal markstationer, valfria mål med endast läsning | [Flygkontroll](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/), [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) |
| Video | Raspberry Pi CSI- och USB-kameror, två kameror med RC-växling eller dubbel ström, ljud, anpassade GStreamer-pipelines | [Kamera och video](https://docs.uavmatrix.com/sv/uavcast-pro/camera/) |
| Inspelning | Spelar in varje flygnings video och telemetri på drönaren, med en uppspelare för flyggranskning | [Inspelningar](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/) |
| Flygkarta | Karta i realtid, cockpit-HUD, armera/avarmera, RTL och loiter, uppdragsplanerare, MAVLink-inspektör, logganalys | [Flygkarta](https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/) |
| Anslutning | 4G/LTE-modem med automatisk APN, Fleet Manager-VPN eller ditt eget Tailscale- eller ZeroTier-nätverk, dynamisk DNS, prioritet mellan Wi-Fi och modem | [Anslutning](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/) |
| RTK | NTRIP-klient som skickar RTCM3-korrigeringar till flygkontrollen | [NTRIP / RTK](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/ntrip-rtk/) |
| Egna data | Koppla sensorer och skript till MAVLink och rita upp dem i diagram | [Injektorer](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/injectors/), [Dataströmmar](https://docs.uavmatrix.com/sv/uavcast-pro/data-streams/) |

## Vad du behöver

- En 64-bitars Linux-följedator (arm64 eller amd64). Raspberry Pi 3, 4, 5 och Zero 2 W är det vanligaste valet. x86-minidatorer fungerar också, och även NVIDIA Jetson, Orange Pi och andra arm64-kort från UAVcast-Pro 6.5.3. Se [Hårdvarukrav](https://docs.uavmatrix.com/sv/get-started/hardware-requirements/).
- En MAVLink-flygkontroll: ArduPilot eller PX4. Knapparna för flygläge följer ArduPilots lägesnamn.
- En UAVcast-Pro-licens från [UAVmatrix-butiken](https://uavmatrix.com/products/). Se [Licens och aktivering](https://docs.uavmatrix.com/sv/get-started/license-activation/).
- För flygningar bortom Wi-Fi-räckvidd: ett 4G/LTE-modem och ett SIM-kort med data.

## Nästa steg

[SnabbstartFrån en ny Raspberry Pi till telemetri och video i Mission Planner eller QGroundControl.](https://docs.uavmatrix.com/sv/get-started/quick-start/)[Installera UAVcast-ProEtt kommando på Raspberry Pi OS, Debian eller Ubuntu (arm64 och amd64).](https://docs.uavmatrix.com/sv/get-started/installation/)[Aktivera din licensAktivera på en enhet, kontrollera enhetsplatser och flytta licensen till ny hårdvara.](https://docs.uavmatrix.com/sv/get-started/license-activation/)

Source: https://docs.uavmatrix.com/sv/get-started/overview/
