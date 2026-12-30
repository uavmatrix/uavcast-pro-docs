# UAVcast-Pro

> Referens för UAVcast-Pro:s webbgränssnitt: översikt, flygkontroller, flygkarta, markstationer, kamera, modem, VPN, parkoppling med Fleet Manager, användare och inställningar.

Det här avsnittet förklarar varje sida i UAVcast-Pro:s webbgränssnitt, i samma ordning som appens sidofält. Varje sida berättar vad skärmen är till för, hur du ställer in den och listar varje inställning med sitt standardvärde. Ny på UAVcast-Pro? Börja med [snabbstarten](https://docs.uavmatrix.com/sv/get-started/quick-start/).

## Drift

[ÖversiktFlygkontrollens, GPS:ens, länkarnas, videons och strömmens hälsa i en blick.](https://docs.uavmatrix.com/sv/uavcast-pro/dashboard/)[DataströmmarEgna livepaneler för valfritt MAVLink- eller sensorvärde.](https://docs.uavmatrix.com/sv/uavcast-pro/data-streams/)[FlygkontrollerUSB- eller UART-länk med automatisk identifiering av port och baudhastighet, NTRIP/RTK och injektorer.](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/)[FlygkartaLivekarta, cockpit-HUD, armering och avarmering, flygläge, uppdrag, radio, inspektör och logganalys.](https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/)[Markstationer och videoMål, med steg-för-steg-guider för Mission Planner, QGroundControl, GStreamer, Android och VLC.](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/)

## Anslutning

[ModemHiLink- och vanliga 4G/LTE-modem med automatisk APN.](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/)[Virtuellt privat nätverkDitt eget Tailscale- eller ZeroTier-nätverk, så att telemetri och video fungerar över 4G.](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/)[Dynamisk DNSHåll ett värdnamn pekat mot drönarens publika IP-adress.](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/dynamic-dns/)[NätverkGränssnitt och prioritet mellan Wi-Fi och modem.](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/networks/)

## Media

[KamerainställningarCSI- och USB-kameror, upplösning, bitrate och H.264 med låg latens över UDP.](https://docs.uavmatrix.com/sv/uavcast-pro/camera/)[Två kamerorKamerabyte via RC-kanal eller dubbel ström.](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/)[LjudMikrofonljud i förhandsvisningen och till markstationer.](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/)[InspelningarInspelning av video och telemetri på drönaren, med flyggranskning.](https://docs.uavmatrix.com/sv/uavcast-pro/camera/recordings/)

## Hantering

[FlotthanteringParkoppla drönaren med UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/sv/uavcast-pro/fleet-pairing/)[AnvändareAdminkonto och användare med endast läsning.](https://docs.uavmatrix.com/sv/uavcast-pro/users/)[ApplikationPort, språk, loggar för support, säkerhetskopiering och återställning av databasen.](https://docs.uavmatrix.com/sv/uavcast-pro/application-settings/)

## Portar i korthet

| Port | Riktning | Används till |
| --- | --- | --- |
| TCP 80 | Webbläsare → drönare | Webbgränssnitt (kan ändras) och HTTP-injektorer |
| UDP 14550 | Drönare → markstation | MAVLink-telemetri (per mål, kan ändras) |
| UDP 5600 | Drönare → markstation | Video, kamera 1 (per mål, kan ändras) |
| UDP 5601 | Drönare → markstation | Video, kamera 2 vid dubbel ström (Videoport + 1 som standard) |
| UDP 5602 | Drönare → markstation | Ljud (Videoport + 2) |
| TCP 8889, UDP 8189 | Webbläsare → drönare | Live-förhandsvisning (WebRTC-signalering och media) |
| TCP 8883 | Drönare → Fleet Manager | Anslutning till Fleet Manager (MQTT över TLS) |
| TCP 2101 | Drönare → NTRIP-caster | RTK-korrigeringar (casterns port) |
| UDP 14600 | Sensor → drönare | UDP-injektor (standard, kan ändras) |

Source: https://docs.uavmatrix.com/sv/uavcast-pro/
