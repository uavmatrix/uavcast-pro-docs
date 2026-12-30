# UAVcast-Pro

> Referanse for nettgrensesnittet i UAVcast-Pro: dashbord, flykontroller, flykart, bakkestasjoner, kamera, modem, VPN, paring med Fleet Manager, brukere og innstillinger.

Denne delen forklarer hver side i nettgrensesnittet til UAVcast-Pro, i samme rekkefølge som sidepanelet i appen. Hver side forteller hva skjermen er til for, hvordan du setter den opp, og lister opp hver innstilling med standardverdien. Ny i UAVcast-Pro? Begynn med [Hurtigstart](https://docs.uavmatrix.com/nb/get-started/quick-start/).

## Operasjoner

[DashbordHelsen til flykontrolleren, GPS, forbindelser, video og strøm på ett blikk.](https://docs.uavmatrix.com/nb/uavcast-pro/dashboard/)[DatastrømmerEgne live dashbord for alle MAVLink- eller sensorverdier.](https://docs.uavmatrix.com/nb/uavcast-pro/data-streams/)[FlykontrollerUSB- eller UART-forbindelse med automatisk deteksjon av port og baudrate, NTRIP/RTK og injektorer.](https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/)[FlykartLive kart, cockpit-HUD, armering/avarmering, flymoduser, oppdrag, radio, inspektør og logganalyse.](https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/)[Bakkestasjoner og videoMål, med trinn-for-trinn-oppsett for Mission Planner, QGroundControl, GStreamer, Android og VLC.](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/)

## Tilkobling

[ModemHiLink- og vanlige 4G/LTE-modemer med automatisk APN.](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/cellular-modem/)[Virtuelt privat nettverkDitt eget Tailscale- eller ZeroTier-nettverk, så telemetri og video fungerer over 4G.](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/)[Dynamisk DNSHold et vertsnavn pekt mot dronens offentlige IP-adresse.](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/dynamic-dns/)[NettverkGrensesnitt og prioritet mellom Wi-Fi og modem.](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/networks/)

## Media

[KamerainnstillingerCSI- og USB-kameraer, oppløsning, bitrate, lavforsinket H.264 over UDP.](https://docs.uavmatrix.com/nb/uavcast-pro/camera/)[To kameraerBytte med RC-kanal eller dobbel strøm.](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/)[LydMikrofonlyd i forhåndsvisningen og til bakkestasjoner.](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/)[OpptakOpptak av video og telemetri på dronen, med flygjennomgang.](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/)

## Administrasjon

[FlåtestyringPar dronen med UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/nb/uavcast-pro/fleet-pairing/)[BrukereInnlogging for administratorer og brukere med kun lesetilgang.](https://docs.uavmatrix.com/nb/uavcast-pro/users/)[AppPort, språk, logger til support, sikkerhetskopi og gjenoppretting av database.](https://docs.uavmatrix.com/nb/uavcast-pro/application-settings/)

## Porter i korthet

| Port | Retning | Brukes til |
| --- | --- | --- |
| TCP 80 | Nettleser → drone | Nettgrensesnitt (kan endres) og HTTP-injektorer |
| UDP 14550 | Drone → bakkestasjon | MAVLink-telemetri (per destinasjon, kan endres) |
| UDP 5600 | Drone → bakkestasjon | Video, kamera 1 (per destinasjon, kan endres) |
| UDP 5601 | Drone → bakkestasjon | Video, kamera 2 med dobbel strøm (Videoport + 1 som standard) |
| UDP 5602 | Drone → bakkestasjon | Lyd (Videoport + 2) |
| TCP 8889, UDP 8189 | Nettleser → drone | Direkte forhåndsvisning (WebRTC-signalering og media) |
| TCP 8883 | Drone → Fleet Manager | Forbindelse til Fleet Manager (MQTT over TLS) |
| TCP 2101 | Drone → NTRIP-caster | RTK-korreksjoner (casterens port) |
| UDP 14600 | Sensor → drone | UDP-injektor (standard, kan endres) |

Source: https://docs.uavmatrix.com/nb/uavcast-pro/
