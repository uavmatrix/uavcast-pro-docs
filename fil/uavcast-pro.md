# UAVcast-Pro

> Sanggunian para sa web interface ng UAVcast-Pro: dashboard, flight controller, flight map, ground station, camera, modem, VPN, pairing sa Fleet Manager, mga user at mga setting.

Ipinapaliwanag ng seksyong ito ang bawat page ng web interface ng UAVcast-Pro, ayon sa pagkakasunod sa sidebar ng app. Sinasabi ng bawat page kung para saan ang screen, paano ito i-set up, at inililista nito ang bawat setting kasama ang default nito. Bago ka pa lang sa UAVcast-Pro? Simulan sa [Mabilis na pagsisimula](https://docs.uavmatrix.com/fil/get-started/quick-start/).

## Operasyon

[DashboardKalusugan ng flight controller, GPS, link, video at kuryente sa isang tingin.](https://docs.uavmatrix.com/fil/uavcast-pro/dashboard/)[Data StreamsSariling live dashboard para sa anumang MAVLink o sensor value.](https://docs.uavmatrix.com/fil/uavcast-pro/data-streams/)[Flight ControllerUSB o UART na link na may automatic na pag-detect ng port at baud rate, NTRIP/RTK at mga injector.](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/)[Flight MapLive na mapa, cockpit HUD, arm/disarm, mga mode, misyon, radyo, inspector at pagsusuri ng log.](https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/)[Ground control station at videoMga destination, at hakbang-hakbang na setup para sa Mission Planner, QGroundControl, GStreamer, Android at VLC.](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/)

## Koneksyon

[ModemHiLink at tradisyonal na 4G/LTE modem na may awtomatikong APN.](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/)[Virtual Private NetworkSarili mong Tailscale o ZeroTier network, para gumana ang telemetry at video sa 4G.](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/)[Dynamic DNSPanatilihing nakaturo ang isang hostname sa public IP ng drone.](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/dynamic-dns/)[Mga networkMga interface at priyoridad ng Wi-Fi kumpara sa modem.](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/networks/)

## Media

[Mga setting ng cameraCSI at USB camera, resolution, bitrate, low-latency na H.264 over UDP.](https://docs.uavmatrix.com/fil/uavcast-pro/camera/)[Dalawang cameraRC channel switching o dual stream.](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/)[AudioAudio ng mikropono sa preview at sa mga ground station.](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/)[Mga recordingPag-record ng video at telemetry sa drone, may pagsusuri ng flight.](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/)

## Pamamahala

[Pamamahala ng fleetI-pair ang drone sa UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/)[Mga userAdmin login at mga read-only na user.](https://docs.uavmatrix.com/fil/uavcast-pro/users/)[ApplicationPort, wika, log para sa support, at database backup at restore.](https://docs.uavmatrix.com/fil/uavcast-pro/application-settings/)

## Mga port sa isang sulyap

| Port | Direksyon | Ginagamit para sa |
| --- | --- | --- |
| TCP 80 | Browser → drone | Web interface (puwedeng baguhin) at mga HTTP injector |
| UDP 14550 | Drone → ground station | MAVLink telemetry (bawat destination, puwedeng baguhin) |
| UDP 5600 | Drone → ground station | Video, camera 1 (bawat destination, puwedeng baguhin) |
| UDP 5601 | Drone → ground station | Video, camera 2 sa dual stream (Port ng Video + 1 bilang default) |
| UDP 5602 | Drone → ground station | Audio (Port ng Video + 2) |
| TCP 8889, UDP 8189 | Browser → drone | Live preview (WebRTC signalling at media) |
| TCP 8883 | Drone → Fleet Manager | Koneksyon sa Fleet Manager (MQTT over TLS) |
| TCP 2101 | Drone → NTRIP caster | RTK correction (port ng caster) |
| UDP 14600 | Sensor → drone | UDP injector (default, puwedeng baguhin) |

Source: https://docs.uavmatrix.com/fil/uavcast-pro/
