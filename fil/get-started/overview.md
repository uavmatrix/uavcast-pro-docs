# Ano ang UAVcast-Pro?

> Ginagawang 4G/LTE link ng UAVcast-Pro ang Raspberry Pi o Linux companion computer para sa MAVLink telemetry at H.264 video. Alamin kung paano ito gumagana kasama ng Fleet Manager.

Software ang UAVcast-Pro para sa companion computer sa drone mo, karaniwang Raspberry Pi. Binabasa nito ang MAVLink mula sa anumang MAVLink flight controller (ArduPilot o PX4), nagsi-stream ng H.264 video mula sa isa o dalawang camera, at ipinapadala ang pareho sa ground control station mo sa pamamagitan ng Wi-Fi, Ethernet o 4G/LTE modem. Sinisetup at minomonitor mo ito mula sa web interface na tumatakbo mismo sa drone.

Ang UAVmatrix Fleet Manager ang cloud dashboard na kasama nito. Kapag i-na-pair mo ang drone na may UAVcast-Pro sa Fleet Manager, makikita mo ang buong fleet sa iisang mapa, makakabukas ng remote terminal, makakapagplano ng mga misyon, at makakapagpadala ng video at telemetry sa mga ground station nang walang port forwarding. Kasama ang Fleet Manager sa bawat license ng UAVcast-Pro.

## Paano nag-uugnay ang mga bahagi

```text
 Flight controller ──USB/UART──►  Companion computer na tumatakbo ang UAVcast-Pro
 (ArduPilot, PX4)                  │  MAVLink router, camera server, modem,
 Camera(s) ──CSI/USB────────────►  │  VPN, NTRIP client, recorder, web UI
                                   │
                                   ├── UDP 14550 (telemetry) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   sa LAN, VPN o 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (opsyonal)
```

- **Sa drone**: Hawak ng UAVcast-Pro ang serial port ng flight controller at ipinapasa ang MAVLink sa bawat ground station na idinadagdag mo. Ine-encode ng camera server ang H.264 at ipinapadala ang RTP sa UDP sa parehong mga ground station. Walang nakikinig sa papasok na koneksyon ng telemetry maliban kung idagdag mo ito.
- **Sa pagitan ng drone at ground**: sa local network, sapat na ang sariling IP ng ground station. Sa 4G, walang public address ang drone, kaya ilalagay mo ang magkabilang dulo sa isang VPN. Ginagawa ito para sa iyo ng [Fleet Manager VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/), na kasama sa bawat license. Puwede ring sumali ang UAVcast-Pro sa sarili mong Tailscale o ZeroTier network.
- **Sa cloud**: kapag naka-pair, pinananatili ng drone ang isang outbound na MQTT connection sa Fleet Manager na may certificate authentication. Tingnan ang [I-pair ang drone sa Fleet Manager](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/).

## Ano ang magagawa mo rito

| Bahagi | Ano ang ginagawa | Page |
| --- | --- | --- |
| Telemetry | Awtomatikong nade-detect ang port at baud rate ng flight controller, ipinapasa ang MAVLink sa anumang bilang ng ground station, at may opsyonal na read-only na destination | [Flight controller](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/), [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) |
| Video | Raspberry Pi CSI at USB camera, dalawang camera na may RC switching o dual stream, audio, at custom GStreamer pipeline | [Camera at video](https://docs.uavmatrix.com/fil/uavcast-pro/camera/) |
| Recording | Nire-record ang video at telemetry ng bawat lipad sa drone, kasama ang flight review player | [Mga recording](https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/) |
| Mapa ng lipad | Live map, cockpit HUD, arm/disarm, RTL at loiter, mission planner, MAVLink inspector, pagsusuri ng log | [Mapa ng lipad](https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/) |
| Koneksyon at network | 4G/LTE modem na may automatic APN, ang Fleet Manager VPN o sarili mong Tailscale o ZeroTier network, dynamic DNS, Wi-Fi vs modem priority | [Connectivity](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/) |
| RTK | NTRIP client na nagpapadala ng RTCM3 corrections sa flight controller | [NTRIP / RTK](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/ntrip-rtk/) |
| Custom data | I-bridge ang mga sensor at script papunta sa MAVLink at i-chart ang mga ito | [Mga injector](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/injectors/), [Mga data stream](https://docs.uavmatrix.com/fil/uavcast-pro/data-streams/) |

## Ano ang kailangan mo

- Isang 64-bit na Linux companion computer (arm64 o amd64). Karaniwang pinipili ang Raspberry Pi 3, 4, 5 at Zero 2 W. Gumagana rin ang x86 mini PC, at ang NVIDIA Jetson, Orange Pi at iba pang arm64 board mula sa UAVcast-Pro 6.5.3. Tingnan ang [Mga kinakailangang hardware](https://docs.uavmatrix.com/fil/get-started/hardware-requirements/).
- Isang MAVLink flight controller: ArduPilot o PX4. Sumusunod ang mga flight-mode button sa mga pangalan ng mode ng ArduPilot.
- Isang license ng UAVcast-Pro mula sa [UAVmatrix store](https://uavmatrix.com/products/). Tingnan ang [Pag-license at activation](https://docs.uavmatrix.com/fil/get-started/license-activation/).
- Para sa mga lipad na lampas sa abot ng Wi-Fi: isang 4G/LTE modem at data SIM.

## Mga susunod na hakbang

[Mabilis na simulaMula sa bagong Raspberry Pi hanggang telemetry at video sa Mission Planner o QGroundControl.](https://docs.uavmatrix.com/fil/get-started/quick-start/)[I-install ang UAVcast-ProIsang command sa Raspberry Pi OS, Debian o Ubuntu (arm64 at amd64).](https://docs.uavmatrix.com/fil/get-started/installation/)[I-activate ang license moI-activate sa isang device, tingnan ang device slot, at ilipat ang license sa bagong hardware.](https://docs.uavmatrix.com/fil/get-started/license-activation/)

Source: https://docs.uavmatrix.com/fil/get-started/overview/
