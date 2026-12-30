# UAVcast-Pro

> Reference til UAVcast-Pro-webgrænsefladen: dashboard, flycontroller, flykort, jordstationer, kamera, modem, VPN, parring med Fleet Manager, brugere og indstillinger.

Dette afsnit forklarer alle sider i UAVcast-Pro-webgrænsefladen, i samme rækkefølge som sidepanelet i appen. Hver side forklarer, hvad skærmen er til, hvordan du sætter den op, og lister alle indstillinger med deres standardværdier. Ny i UAVcast-Pro? Start med [Hurtig start](https://docs.uavmatrix.com/da/get-started/quick-start/).

## Drift

[DashboardStatus for flycontroller, GPS, forbindelser, video og strøm på ét overblik.](https://docs.uavmatrix.com/da/uavcast-pro/dashboard/)[DatastrømmeEgne live-dashboards for enhver MAVLink- eller sensorværdi.](https://docs.uavmatrix.com/da/uavcast-pro/data-streams/)[FlycontrollerUSB- eller UART-forbindelse med automatisk registrering af port og baudrate, NTRIP/RTK og injektorer.](https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/)[FlykortLive-kort, cockpit-HUD, armering og afarmering, flyvetilstande, missioner, radio, inspektør og analyse af logfiler.](https://docs.uavmatrix.com/da/uavcast-pro/flight-map/)[Jordstationer og videoDestinationer og trin-for-trin-opsætning af Mission Planner, QGroundControl, GStreamer, Android og VLC.](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/)

## Forbindelser

[ModemHiLink- og traditionelle 4G/LTE-modemmer med automatisk APN.](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/cellular-modem/)[Virtuelt privat netværkDit eget Tailscale- eller ZeroTier-netværk, så telemetri og video virker over 4G.](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/)[Dynamisk DNSHold et værtsnavn pegende på dronens offentlige IP-adresse.](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/dynamic-dns/)[NetværkGrænseflader og prioritet mellem Wi-Fi og modem.](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/networks/)

## Medier

[KameraindstillingerCSI- og USB-kameraer, opløsning, bitrate og H.264 med lav latens over UDP.](https://docs.uavmatrix.com/da/uavcast-pro/camera/)[To kameraerRC-kanalskift eller dobbelt stream.](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/)[LydMikrofonlyd i forhåndsvisningen og til jordstationer.](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/)[OptagelserOptagelse af video og telemetri på dronen med flyvegennemgang.](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/)

## Administration

[FlådestyringPar dronen med UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/)[BrugereAdministratorlogin og brugere med kun visning.](https://docs.uavmatrix.com/da/uavcast-pro/users/)[ApplikationPort, sprog, logfiler til support, sikkerhedskopi og gendannelse af database.](https://docs.uavmatrix.com/da/uavcast-pro/application-settings/)

## Porte i oversigt

| Port | Retning | Bruges til |
| --- | --- | --- |
| TCP 80 | Browser → drone | Webgrænseflade (kan konfigureres) og HTTP-injektorer |
| UDP 14550 | Drone → jordstation | MAVLink-telemetri (pr. destination, kan konfigureres) |
| UDP 5600 | Drone → jordstation | Video, kamera 1 (pr. destination, kan konfigureres) |
| UDP 5601 | Drone → jordstation | Video, kamera 2 med dobbelt stream (standard Videoport + 1) |
| UDP 5602 | Drone → jordstation | Lyd (Videoport + 2) |
| TCP 8889, UDP 8189 | Browser → drone | Live-forhåndsvisning (WebRTC-signalering og medie) |
| TCP 8883 | Drone → Fleet Manager | Forbindelse til Fleet Manager (MQTT over TLS) |
| TCP 2101 | Drone → NTRIP-caster | RTK-korrektioner (casterens port) |
| UDP 14600 | Sensor → drone | UDP-injektor (standard, kan konfigureres) |

Source: https://docs.uavmatrix.com/da/uavcast-pro/
