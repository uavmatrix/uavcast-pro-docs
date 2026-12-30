# UAVcast-Pro

> Referencia az UAVcast-Pro webfelületéhez: műszerfal, repülésvezérlő, repülési térkép, földi állomások, kamera, modem, VPN, Fleet Manager párosítás, felhasználók és beállítások.

Ez a rész az UAVcast-Pro webfelületének minden oldalát bemutatja, az alkalmazás oldalsávjának sorrendjében. Minden oldal megmondja, mire való a képernyő, hogyan kell beállítani, és felsorolja az összes beállítást az alapértékével. Először használja az UAVcast-Pro szoftvert? Kezdje a [Gyorsindítás](https://docs.uavmatrix.com/hu/get-started/quick-start/) oldallal.

## Működés

[MűszerfalA repülésvezérlő, a GPS, a kapcsolatok, a videó és a tápellátás állapota egy pillantásra.](https://docs.uavmatrix.com/hu/uavcast-pro/dashboard/)[AdatfolyamokSaját élő műszerfalak bármely MAVLink- vagy szenzorértékhez.](https://docs.uavmatrix.com/hu/uavcast-pro/data-streams/)[RepülésvezérlőUSB- vagy UART-kapcsolat automatikus port- és baud-ráta-felismeréssel, NTRIP/RTK-val és injektorokkal.](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/)[Repülési térképÉlő térkép, pilótafülke-HUD, élesítés és lefegyverzés, módok, missziók, rádió, vizsgáló és naplóelemzés.](https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/)[Földi állomások és videóCélok, valamint lépésről lépésre a Mission Planner, a QGroundControl, a GStreamer, az Android és a VLC beállítása.](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/)

## Kapcsolat

[ModemHiLink és hagyományos 4G/LTE modemek automatikus APN-nel.](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/)[Virtuális magánhálózatA saját Tailscale- vagy ZeroTier-hálózata, így a telemetria és a videó 4G-n is működik.](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/)[Dinamikus DNSEgy gépnév mindig a drón nyilvános IP-címére mutasson.](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/dynamic-dns/)[HálózatokHálózati felületek, valamint a Wi-Fi és a modem elsőbbsége.](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/networks/)

## Média

[KamerabeállításokCSI- és USB-kamerák, felbontás, bitráta, alacsony késleltetésű H.264 UDP-n.](https://docs.uavmatrix.com/hu/uavcast-pro/camera/)[Két kameraRC-csatornás kameraváltás vagy kettős adatfolyam.](https://docs.uavmatrix.com/hu/uavcast-pro/camera/multi-camera/)[HangMikrofonhang az előnézetben és a földi állomásoknak.](https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/)[FelvételekFedélzeti videó- és telemetriarögzítés repülés-visszanézéssel.](https://docs.uavmatrix.com/hu/uavcast-pro/camera/recordings/)

## Kezelés

[FlottakezelésDrón párosítása a UAVmatrix Fleet Managerrel.](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/)[FelhasználókRendszergazdai bejelentkezés és csak olvasható felhasználók.](https://docs.uavmatrix.com/hu/uavcast-pro/users/)[AlkalmazásPort, nyelv, naplók a támogatáshoz, adatbázis mentése és visszaállítása.](https://docs.uavmatrix.com/hu/uavcast-pro/application-settings/)

## Portok áttekintése

| Port | Irány | Használat |
| --- | --- | --- |
| TCP 80 | Böngésző → drón | Webfelület (módosítható) és HTTP-injektorok |
| UDP 14550 | Drón → földi állomás | MAVLink-telemetria (célonként, módosítható) |
| UDP 5600 | Drón → földi állomás | Videó, 1. kamera (célonként, módosítható) |
| UDP 5601 | Drón → földi állomás | Videó, 2. kamera kettős adatfolyamnál (alapértelmezés szerint Videóport + 1) |
| UDP 5602 | Drón → földi állomás | Hang (Videóport + 2) |
| TCP 8889, UDP 8189 | Böngésző → drón | Élő előnézet (WebRTC-jelzés és média) |
| TCP 8883 | Drón → Fleet Manager | Fleet Manager-kapcsolat (MQTT TLS felett) |
| TCP 2101 | Drón → NTRIP-szerver | RTK-korrekciók (a szerver portja) |
| UDP 14600 | Szenzor → drón | UDP-injektor (alapértelmezett, módosítható) |

Source: https://docs.uavmatrix.com/hu/uavcast-pro/
