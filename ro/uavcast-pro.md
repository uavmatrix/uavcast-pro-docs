# UAVcast-Pro

> Referință pentru interfața web UAVcast-Pro: panoul de control, controlerul de zbor, harta de zbor, stațiile de sol, camera, modemul, VPN-ul, asocierea cu Fleet Manager, utilizatorii și setările.

Această secțiune explică fiecare pagină a interfeței web UAVcast-Pro, în ordinea barei laterale a aplicației. Fiecare pagină spune la ce folosește ecranul, cum se configurează și enumeră fiecare setare cu valoarea ei implicită. Sunteți nou în UAVcast-Pro? Începeți cu [Pornirea rapidă](https://docs.uavmatrix.com/ro/get-started/quick-start/).

## Operațiuni

[Panou de controlStarea controlerului de zbor, a GPS-ului, a legăturilor, a video-ului și a alimentării dintr-o privire.](https://docs.uavmatrix.com/ro/uavcast-pro/dashboard/)[Fluxuri de datePanouri live personalizate pentru orice valoare MAVLink sau de senzor.](https://docs.uavmatrix.com/ro/uavcast-pro/data-streams/)[Controler de zborLegătură USB sau UART, cu detectare automată a portului și a ratei baud, NTRIP/RTK și injectori.](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/)[Harta de zborHartă live, HUD de cockpit, armare și dezarmare, moduri, misiuni, radio, inspector și analiza jurnalelor.](https://docs.uavmatrix.com/ro/uavcast-pro/flight-map/)[Stații la sol și videoDestinații și configurarea pas cu pas pentru Mission Planner, QGroundControl, GStreamer, Android și VLC.](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/)

## Conectivitate

[ModemModemuri 4G/LTE HiLink și tradiționale, cu APN automat.](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/)[Rețea privată virtualăPropria rețea Tailscale sau ZeroTier, ca telemetria și video-ul să funcționeze prin 4G.](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/)[DNS dinamicMențineți un nume de gazdă îndreptat către IP-ul public al dronei.](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/dynamic-dns/)[RețeleInterfețe și prioritatea între Wi-Fi și modem.](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/networks/)

## Media

[Setări camerăCamere CSI și USB, rezoluție, rată de biți, H.264 cu latență mică peste UDP.](https://docs.uavmatrix.com/ro/uavcast-pro/camera/)[Două camereComutare pe canal RC sau flux dublu.](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/)[AudioSunetul de la microfon în previzualizare și către stațiile de sol.](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/)[ÎnregistrăriÎnregistrarea video și a telemetriei pe dronă, cu revizuirea zborului.](https://docs.uavmatrix.com/ro/uavcast-pro/camera/recordings/)

## Management

[Gestionarea floteiAsociați drona cu UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/)[UtilizatoriAutentificare de administrator și utilizatori cu acces doar la citire.](https://docs.uavmatrix.com/ro/uavcast-pro/users/)[AplicațiePort, limbă, jurnale pentru suport, backup și restaurare a bazei de date.](https://docs.uavmatrix.com/ro/uavcast-pro/application-settings/)

## Porturi pe scurt

| Port | Direcție | Folosit pentru |
| --- | --- | --- |
| TCP 80 | Browser → dronă | Interfața web (configurabilă) și injectorii HTTP |
| UDP 14550 | Dronă → stație de sol | Telemetrie MAVLink (per destinație, configurabilă) |
| UDP 5600 | Dronă → stație de sol | Video, camera 1 (per destinație, configurabil) |
| UDP 5601 | Dronă → stație de sol | Video, camera 2 cu flux dublu (implicit Port video + 1) |
| UDP 5602 | Dronă → stație de sol | Audio (Port video + 2) |
| TCP 8889, UDP 8189 | Browser → dronă | Previzualizare în direct (semnalizare și media WebRTC) |
| TCP 8883 | Dronă → Fleet Manager | Conexiunea cu Fleet Manager (MQTT peste TLS) |
| TCP 2101 | Dronă → server NTRIP | Corecții RTK (portul serverului) |
| UDP 14600 | Senzor → dronă | Injector UDP (implicit, configurabil) |

Source: https://docs.uavmatrix.com/ro/uavcast-pro/
