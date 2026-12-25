# Mikä on UAVcast-Pro?

> UAVcast-Pro muuttaa Raspberry Pi:n tai Linux-aputietokoneen 4G/LTE-yhteydeksi MAVLink-telemetrialle ja H.264-videolle. Katso, miten se toimii Fleet Managerin kanssa.

UAVcast-Pro on ohjelmisto dronen aputietokoneelle, yleensä Raspberry Pi:lle. Se lukee MAVLink-tietoa mistä tahansa MAVLink-lentokontrollerista (ArduPilot tai PX4), striimaa H.264-videota yhdestä tai kahdesta kamerasta ja lähettää molemmat maa-asemallesi Wi-Fi-, Ethernet- tai 4G/LTE-modeemin kautta. Asetat ja valvot sitä dronella olevasta verkkokäyttöliittymästä.

UAVmatrix Fleet Manager on siihen kuuluva pilvikojelauta. Kun paritat UAVcast-Pro:lla varustetun dronen Fleet Managerin kanssa, näet koko laivaston yhdellä kartalla, avaat etäterminaalin, suunnittelet tehtäviä ja ohjaat videon ja telemetrian maa-asemille ilman porttiohjausta. Fleet Manager kuuluu jokaiseen UAVcast-Pro-lisenssiin.

## Miten osat kytkeytyvät yhteen

```text
 Lentokontrolleri ──USB/UART──►  Aputietokone, jossa UAVcast-Pro toimii
 (ArduPilot, PX4)                  │  MAVLink-reititin, kameran palvelin, modeemi,
 Kamera(t) ──CSI/USB────────────►  │  VPN, NTRIP-asiakas, tallennin, verkkokäyttöliittymä
                                   │
                                   ├── UDP 14550 (telemetria) ─┐
                                   ├── UDP 5600  (video)      ─┼─► Mission Planner / QGroundControl
                                   │                          │   LAN-verkon, VPN:n tai 4G:n yli
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (valinnainen)
```

- **Dronella**: UAVcast-Pro hallitsee lentokontrollerin sarjaporttia ja välittää MAVLinkin jokaiselle lisäämällesi maa-asemalle. Kameran palvelin koodaa H.264:n ja lähettää sen RTP-muodossa UDP:llä samoille maa-asemille. Mikään ei kuuntele saapuvia telemetriayhteyksiä, ellet lisää sellaista.
- **Dronen ja maan välillä**: paikallisverkossa maa-aseman oma IP-osoite riittää. 4G-yhteydellä dronella ei ole julkista osoitetta, joten laitat molemmat päät VPN:ään. [Fleet Manager VPN](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/), joka kuuluu jokaiseen lisenssiin, hoitaa tämän puolestasi. UAVcast-Pro voi myös liittyä omaan Tailscale- tai ZeroTier-verkkoosi.
- **Pilvessä**: paritettuna drone pitää yllä ulospäin suuntautuvaa, varmennettua MQTT-yhteyttä Fleet Manageriin. Katso [Parita drone Fleet Manageriin](https://docs.uavmatrix.com/fi/uavcast-pro/fleet-pairing/).

## Mitä kaikkea voit tehdä

| Alue | Mitä se tekee | Sivu |
| --- | --- | --- |
| Telemetria | Tunnistaa lentokontrollerin portin ja siirtonopeuden automaattisesti, reitittää MAVLinkin mihin tahansa määrään maa-asemia ja valinnaisesti vain luku -kohteisiin | [Lentokontrolleri](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/), [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) |
| Video | Raspberry Pi:n CSI- ja USB-kamerat, kaksi kameraa RC-vaihdolla tai kaksoisvirralla, ääni, mukautetut GStreamer-putket | [Kamera ja video](https://docs.uavmatrix.com/fi/uavcast-pro/camera/) |
| Tallennus | Tallentaa jokaisen lennon videon ja telemetrian dronelle, ja mukana on lennon tarkastelun toistin | [Tallenteet](https://docs.uavmatrix.com/fi/uavcast-pro/camera/recordings/) |
| Lentokartta | Live-kartta, ohjaamon HUD, armaus ja disarmaus, RTL ja Loiter, tehtävien suunnittelu, MAVLink-tarkastelu, lokien analyysi | [Lentokartta](https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/) |
| Yhteydet | 4G/LTE-modeemit automaattisella APN:llä, Fleet Managerin VPN tai oma Tailscale- tai ZeroTier-verkko, dynaaminen DNS, Wi-Fi- ja modeemin prioriteetti | [Yhteydet](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/) |
| RTK | NTRIP-asiakas, joka lähettää RTCM3-korjaukset lentokontrollerille | [NTRIP / RTK](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/ntrip-rtk/) |
| Omat tiedot | Yhdistää anturit ja skriptit MAVLinkiin ja piirtää niistä kaaviot | [Injektorit](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/injectors/), [Datavirrat](https://docs.uavmatrix.com/fi/uavcast-pro/data-streams/) |

## Mitä tarvitset

- 64-bittinen Linux-aputietokone (arm64 tai amd64). Yleisin valinta on Raspberry Pi 3, 4, 5 tai Zero 2 W. Myös x86-mini-PC:t toimivat, ja NVIDIA Jetson, Orange Pi ja muut arm64-kortit UAVcast-Pro 6.5.3:sta alkaen. Katso [Laitevaatimukset](https://docs.uavmatrix.com/fi/get-started/hardware-requirements/).
- MAVLink-lentokontrolleri: ArduPilot tai PX4. Lentotilapainikkeet noudattavat ArduPilotin tilanimiä.
- UAVcast-Pro-lisenssi [UAVmatrix-kaupasta](https://uavmatrix.com/products/). Katso [Lisensointi ja aktivointi](https://docs.uavmatrix.com/fi/get-started/license-activation/).
- Lennoille Wi-Fi-kantaman ulkopuolelle: 4G/LTE-modeemi ja datapaketillinen SIM-kortti.

## Seuraavaksi

[PikaopasUudesta Raspberry Pi:stä telemetriaan ja videoon Mission Plannerissa tai QGroundControlissa.](https://docs.uavmatrix.com/fi/get-started/quick-start/)[Asenna UAVcast-ProYksi komento Raspberry Pi OS:ään, Debianiin tai Ubuntuun (arm64 ja amd64).](https://docs.uavmatrix.com/fi/get-started/installation/)[Aktivoi lisenssiAktivoi laitteella, tarkista laitepaikat ja siirrä lisenssi uuteen laitteistoon.](https://docs.uavmatrix.com/fi/get-started/license-activation/)

Source: https://docs.uavmatrix.com/fi/get-started/overview/
