# Hva er UAVcast-Pro?

> UAVcast-Pro gjør en Raspberry Pi eller Linux-følgedatamaskin til en 4G/LTE-forbindelse for MAVLink-telemetri og H.264-video. Se hvordan det fungerer sammen med Fleet Manager.

UAVcast-Pro er programvare for en følgedatamaskin på dronen, vanligvis en Raspberry Pi. Den leser MAVLink fra en hvilken som helst MAVLink-flykontroller (ArduPilot eller PX4), strømmer H.264-video fra ett eller to kameraer, og sender begge deler til bakkestasjonen din over Wi-Fi, Ethernet eller et 4G/LTE-modem. Du setter det opp og følger med på det fra et nettgrensesnitt som kjører på dronen.

UAVmatrix Fleet Manager er det skybaserte dashbordet som følger med. Når du parer en drone som kjører UAVcast-Pro med Fleet Manager, kan du se hele flåten på ett kart, åpne en fjernterminal, planlegge oppdrag og sende video og telemetri til bakkestasjoner uten portvideresending. Fleet Manager følger med hver UAVcast-Pro-lisens.

## Slik henger delene sammen

```text
 Flykontroller ──USB/UART──►  Følgedatamaskin med UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink-ruter, kameraserver, modem,
 Kamera(er) ──CSI/USB────────────► │  VPN, NTRIP-klient, opptaker, nettgrensesnitt
                                   │
                                   ├── UDP 14550 (telemetri) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   over LAN, VPN eller 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (valgfritt)
```

- **På dronen**: UAVcast-Pro eier flykontrollerens seriellport og videresender MAVLink til hver bakkestasjon du legger til. Kameraserveren koder H.264 og sender RTP over UDP til de samme bakkestasjonene. Ingenting lytter etter innkommende telemetritilkoblinger med mindre du legger det til.
- **Mellom drone og bakke**: på et lokalt nettverk er bakkestasjonens egen IP-adresse nok. Over 4G har dronen ingen offentlig adresse, så du legger begge ender på et VPN. [VPN-en i Fleet Manager](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/), som følger med hver lisens, gjør dette for deg. UAVcast-Pro kan også bli med i ditt eget Tailscale- eller ZeroTier-nettverk.
- **I skyen**: når dronen er paret, holder den en utgående MQTT-forbindelse til Fleet Manager, autentisert med sertifikat. Se [Par en drone med Fleet Manager](https://docs.uavmatrix.com/nb/uavcast-pro/fleet-pairing/).

## Hva du kan gjøre med den

| Område | Hva den gjør | Side |
| --- | --- | --- |
| Telemetri | Finner automatisk flykontrollerens port og baudrate, ruter MAVLink til et hvilket som helst antall bakkestasjoner og støtter valgfrie mål med skrivebeskyttet tilgang | [Flykontroller](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/), [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) |
| Video | Raspberry Pi CSI- og USB-kameraer, to kameraer med RC-bytte eller dobbel strøm, lyd, egendefinerte GStreamer-pipelines | [Kamera og video](https://docs.uavmatrix.com/nb/uavcast-pro/camera/) |
| Opptak | Tar opp video og telemetri for hver flytur på dronen, med en avspiller for flygjennomgang | [Opptak](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/) |
| Flykart | Direkte kart, cockpit-HUD, armere og avarmere, RTL og Loiter, oppdragsplanlegger, MAVLink-inspektør, logganalyse | [Flykart](https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/) |
| Forbindelse | 4G/LTE-modemer med automatisk APN, Fleet Manager-VPN eller ditt eget Tailscale- eller ZeroTier-nettverk, dynamisk DNS, prioritet mellom Wi-Fi og modem | [Forbindelse](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/) |
| RTK | NTRIP-klient som sender RTCM3-korreksjoner til flykontrolleren | [NTRIP / RTK](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/ntrip-rtk/) |
| Egne data | Kobler sensorer og skript inn i MAVLink og tegner dem i diagram | [Injektorer](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/injectors/), [Datastrømmer](https://docs.uavmatrix.com/nb/uavcast-pro/data-streams/) |

## Hva du trenger

- En 64-bit Linux-følgedatamaskin (arm64 eller amd64). Raspberry Pi 3, 4, 5 og Zero 2 W er det vanlige valget. x86-mini-PC-er fungerer også, og NVIDIA Jetson, Orange Pi og andre arm64-kort støttes fra UAVcast-Pro 6.5.3. Se [Maskinvarekrav](https://docs.uavmatrix.com/nb/get-started/hardware-requirements/).
- En MAVLink-flykontroller: ArduPilot eller PX4. Knappene for flymodus følger ArduPilots modusnavn.
- En UAVcast-Pro-lisens fra [UAVmatrix-butikken](https://uavmatrix.com/products/). Se [Lisens og aktivering](https://docs.uavmatrix.com/nb/get-started/license-activation/).
- For flyturer utenfor Wi-Fi-rekkevidde: et 4G/LTE-modem og et SIM-kort med datapakke.

## Neste steg

[HurtigstartFra en ny Raspberry Pi til telemetri og video i Mission Planner eller QGroundControl.](https://docs.uavmatrix.com/nb/get-started/quick-start/)[Installer UAVcast-ProÉn kommando på Raspberry Pi OS, Debian eller Ubuntu (arm64 og amd64).](https://docs.uavmatrix.com/nb/get-started/installation/)[Aktiver lisensen dinAktiver på en enhet, sjekk enhetsplasser og flytt lisensen til ny maskinvare.](https://docs.uavmatrix.com/nb/get-started/license-activation/)

Source: https://docs.uavmatrix.com/nb/get-started/overview/
