# Hvad er UAVcast-Pro?

> UAVcast-Pro gør en Raspberry Pi eller Linux-companion-computer til en 4G/LTE-forbindelse for MAVLink-telemetri og H.264-video. Se hvordan det virker sammen med Fleet Manager.

UAVcast-Pro er software til en companion-computer i dronen, typisk en Raspberry Pi. Den læser MAVLink fra enhver MAVLink-flycontroller (ArduPilot eller PX4), streamer H.264-video fra et eller to kameraer og sender begge dele til din jordstation over Wi-Fi, Ethernet eller et 4G/LTE-modem. Du opsætter det og overvåger det fra en webgrænseflade, der kører på dronen.

UAVmatrix Fleet Manager er skydashboardet, der hører til. Når du parrer en drone, der kører UAVcast-Pro, med Fleet Manager, kan du se hele flåden på ét kort, åbne en fjernterminal, planlægge missioner og sende video og telemetri til jordstationer uden portvideresendelse. Fleet Manager er inkluderet i enhver UAVcast-Pro-licens.

## Sådan hænger delene sammen

```text
 Flight controller ──USB/UART──►  Companion computer running UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, camera server, modem,
 Camera(s) ──CSI/USB────────────►  │  VPN, NTRIP client, recorder, web UI
                                   │
                                   ├── UDP 14550 (telemetry) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   over LAN, VPN or 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (optional)
```

- **På dronen**: UAVcast-Pro ejer flycontrollerens serielle port og videresender MAVLink til hver jordstation, du tilføjer. Kameraserveren koder H.264 og sender RTP over UDP til de samme jordstationer. Intet lytter efter indgående telemetriforbindelser, medmindre du tilføjer det.
- **Mellem drone og jord**: På et lokalt netværk er jordstationens egen IP nok. Over 4G har dronen ingen offentlig adresse, så du sætter begge ender på en VPN. [Fleet Manager-VPN'en](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/), som er inkluderet i enhver licens, gør det for dig. UAVcast-Pro kan også tilslutte sig dit eget Tailscale- eller ZeroTier-netværk.
- **I skyen**: Når den er parret, holder dronen en udgående, certifikatgodkendt MQTT-forbindelse til Fleet Manager. Se [Par en drone med Fleet Manager](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/).

## Hvad du kan gøre med det

| Område | Hvad det gør | Side |
| --- | --- | --- |
| Telemetri | Finder automatisk flycontrollerens port og baudrate, router MAVLink til et vilkårligt antal jordstationer og understøtter valgfrie destinationer med kun visning | [Flycontroller](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/), [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) |
| Video | Raspberry Pi CSI- og USB-kameraer, to kameraer med RC-skift eller dobbelt stream, lyd og brugerdefinerede GStreamer-pipelines | [Kamera og video](https://docs.uavmatrix.com/da/uavcast-pro/camera/) |
| Optagelse | Optager hver flyvnings video og telemetri på dronen, med en afspiller til flyvegennemgang | [Optagelser](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/) |
| Flykort | Live-kort, cockpit-HUD, armér og afarmér, RTL og loiter, missionsplanlægger, MAVLink-inspektør og loganalyse | [Flykort](https://docs.uavmatrix.com/da/uavcast-pro/flight-map/) |
| Forbindelse | 4G/LTE-modemer med automatisk APN, Fleet Manager-VPN eller dit eget Tailscale- eller ZeroTier-netværk, dynamisk DNS og prioritet mellem Wi-Fi og modem | [Forbindelse](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/) |
| RTK | NTRIP-klient, der sender RTCM3-korrektioner til flycontrolleren | [NTRIP / RTK](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/ntrip-rtk/) |
| Egne data | Bro sensorer og scripts ind i MAVLink og tegn dem i grafer | [Injektorer](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/injectors/), [Datastrømme](https://docs.uavmatrix.com/da/uavcast-pro/data-streams/) |

## Hvad du skal bruge

- En 64-bit Linux-companion-computer (arm64 eller amd64). Raspberry Pi 3, 4, 5 og Zero 2 W er det almindelige valg; x86-minipc'er virker også, og NVIDIA Jetson, Orange Pi og andre arm64-kort kommer med UAVcast-Pro 6.5.3. Se [Hardwarekrav](https://docs.uavmatrix.com/da/get-started/hardware-requirements/).
- En MAVLink-flycontroller: ArduPilot eller PX4. Knapperne til flyvetilstande følger ArduPilots navne på tilstande.
- En UAVcast-Pro-licens fra [UAVmatrix-butikken](https://uavmatrix.com/products/). Se [Licens og aktivering](https://docs.uavmatrix.com/da/get-started/license-activation/).
- Til flyvninger uden for Wi-Fi-rækkevidde: et 4G/LTE-modem og et SIM-kort med data.

## Næste trin

[Hurtig startFra en ny Raspberry Pi til telemetri og video i Mission Planner eller QGroundControl.](https://docs.uavmatrix.com/da/get-started/quick-start/)[Installér UAVcast-ProÉn kommando på Raspberry Pi OS, Debian eller Ubuntu (arm64 og amd64).](https://docs.uavmatrix.com/da/get-started/installation/)[Aktivér din licensAktivér den på en enhed, tjek enhedspladserne, og flyt licensen til ny hardware.](https://docs.uavmatrix.com/da/get-started/license-activation/)

Source: https://docs.uavmatrix.com/da/get-started/overview/
