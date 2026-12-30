# Mga ground station

> Magdagdag ng ground station destination sa UAVcast-Pro para ipadala ang MAVLink telemetry (UDP 14550) at H.264 video (UDP 5600) sa Mission Planner, QGroundControl o maraming PC.

Sinasabi ng destination sa UAVcast-Pro kung saan ipapadala ang telemetry at video. Ang bawat isa ay IP address kasama ang telemetry port at video port. Sabay-sabay na nagpapadala ang UAVcast-Pro sa bawat naka-enable na destination sa pamamagitan ng UDP, kaya parehong makakatanggap ng drone ang Mission Planner sa isang laptop at ang QGroundControl sa tablet. Buksan ang **Mga ground station** sa sidebar.

![Ground Control Station page na may dalawang destination card at ang button na Magdagdag ng Destination](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dalawang destination card: isang naka-disable at walang laman, at isang naka-enable na destination na naka-on ang telemetry at video.*

## Magdagdag ng destination

1. Piliin ang **Magdagdag ng Destination**. May lalabas na bagong card. (Ang bagong install ay mayroon nang isang walang laman na card.)
2. Maglagay ng **Pangalan**, halimbawa `Pilot laptop`.
3. Ilagay ang IPv4 address ng computer ng ground station sa **Destination IP o Host** at pindutin ang Enter. Ibig sabihin ng berdeng check na na-save na ito.
4. Tingnan ang **Telemetry port** (default `14550`) at **Port ng Video** (default `5600`). Gamitin ang mga port na pinakikinggan ng ground station mo.
5. I-on ang **I-enable ang Telemetry** at, kung gusto mo ng video, ang **I-enable ang Video**.

Nase-save ang bawat field kapag pinindot mo ang Enter o umalis ka rito. Walang Save button. Nagsisimulang gamitin ng telemetry routing ang pagbabago sa loob ng ilang segundo.

> **Gumamit ng IPv4 address, hindi hostname**
>
> Sa kabila ng label na **Destination IP o Host**, IPv4 address lang ang tinatanggap ng UAVcast-Pro, gaya ng `192.168.1.20`, o isang VPN address gaya ng `10.147.17.5`. Tinatanggihan ang mga hostname na may mensaheng *Enter a valid IPv4 address, for example 192.168.1.10.*

## Aling IP address ang gagamitin

| Nasaan ang ground station | Gamitin |
| --- | --- |
| Parehong Wi-Fi o Ethernet network ng drone | LAN address ng ground station, halimbawa `192.168.1.20`. |
| Saan man, sa 4G/LTE | **VPN** address ng ground station (sarili mong ZeroTier o Tailscale network). Tingnan ang [VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/). |
| Maraming computer | Isang destination bawat computer. |

## Mga setting ng destination

| Setting | Default | Mga halaga | Tala |
| --- | --- | --- | --- |
| **I-enable ang Endpoint** | On | On, Off | Pangunahing switch. Kapag Off, hihinto ang telemetry, video at audio papunta sa destination na ito, pero mananatili ang mga setting nito. |
| **Pangalan** | walang laman | hanggang 49 na character | Lumalabas sa card at sa dashboard. |
| **Destination IP o Host** | walang laman | IPv4 address | Kailangan bago mo mai-on ang telemetry o video. |
| **Telemetry port** | `14550` | 1–65535 | UDP port na pinakikinggan ng ground station para sa MAVLink. |
| **Port ng Video** | `5600` | 1–65535 | UDP port para sa H.264 RTP video (camera 1). |
| **Port ng Video (Camera 2)** | walang laman = Port ng Video + 1 | 1–65535 | Lumalabas lang kapag naka-on ang [dual stream](https://docs.uavmatrix.com/fil/uavcast-pro/camera/multi-camera/). |
| **I-enable ang Video** | Off | On, Off | Ipinapadala ang camera stream sa destination na ito. |
| **I-enable ang Telemetry** | Off | On, Off | Ipinapadala ang MAVLink sa destination na ito, at tumatanggap ito ng command mula rito. |
| **Read only** | Off | On, Off | Kailangang naka-on ang **I-enable ang Telemetry**. Nakakatanggap ng telemetry ang ground station pero hindi nito mababago ang anuman sa sasakyan: hinaharangan ang mga command, pag-arm, pagpalit ng mode, pagsulat ng parameter, pagsulat ng misyon, RC override at manual control mula dito. Nalalapat ito mula sa UAVcast-Pro 6.5.3; sa mas naunang bersyon, hindi hinaharang ng Read Only ang pagsulat ng parameter. |

Ang audio, kapag naka-on ang **Ipadala ang audio sa ground station** sa Camera page, ay napupunta sa bawat destination na tumatanggap ng video, sa **Video Port + 2** (halimbawa `5602`). Tingnan ang [Audio](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/).

Kaya bawat destination ay gumagamit ng tatlong video-side port: ang **Port ng Video**, + 1 (camera 2) at + 2 (audio). Kung dalawang destination ang tumuturo sa iisang computer, maghiwalay ng tatlong port ang kanilang video port, halimbawa `5600` at `5603`. Tingnan ang [Dalawang station sa iisang computer](https://docs.uavmatrix.com/fil/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## I-set up ang receiving side

Piliin ang program na gamit mo sa lupa. May eksaktong setting ang bawat pahina, ang hakbang sa firewall, at ayos sa mga karaniwang error.

| Ground station | Telemetry | Video | Pahina |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer source sa 5600 | [Mission Planner](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, kusang kumokonekta | UDP h.264 sa 5600 | [QGroundControl](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android tablet o phone | QGroundControl, UDP 14550 | UDP h.264 sa 5600 | [Android](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/android/) |
| GStreamer sa Windows | – | `gst-launch-1.0` sa 5600 | [GStreamer sa Windows](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer sa Linux | – | `gst-launch-1.0` sa 5600 | [GStreamer sa Linux](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer sa macOS | – | `gst-launch-1.0` sa 5600 | [GStreamer sa macOS](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, o pag-pull ng RTSP mula sa drone | – | SDP file, o RTSP sa 8554 | [VLC at RTSP](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Ano ang ipinapadala ng drone

| Stream | Format | Port sa ground station |
| --- | --- | --- |
| Telemetry | MAVLink sa UDP | **Telemetry port** (default `14550`) |
| Camera 1 video | H.264 sa RTP, payload type 96, sa UDP | **Port ng Video** (default `5600`) |
| Camera 2 video (dual stream) | H.264 sa RTP, payload type 96, sa UDP | **Port ng Video (Camera 2)** (default Port ng Video + 1, `5601`) |
| Audio (opsyonal) | Opus sa RTP, payload type 97, 48 kHz, sa UDP. Kung [AAC](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac): payload type 98 | Port ng Video + 2 (`5602`) |

Itinutulak ng drone ang bawat stream sa destination. Walang kailangang kumonekta sa drone, pero dapat payagan ng firewall ng ground station ang mga UDP packet na pumasok.

## Maraming ground station

Magdagdag ng isang destination bawat computer. Kung dalawang ground station ang tumatakbo sa **parehong** computer (halimbawa QGroundControl at isang logging tool), bigyan sila ng magkaibang telemetry port, gaya ng `14550` at `14551`, at itakda ang bawat application sa port nito.

Gamitin ang **Read Only** para sa mga observer, payload operator o pangalawang screen: nakikita nila ang lahat pero hindi nila maaaring i-command ang sasakyan.

## Aprubahan ang direct link mula sa Fleet Manager

Kapag naka-pair ang drone sa Fleet Manager, puwedeng kumonekta sa drone ang isang MavCraft ground station sa pamamagitan ng direct link ng drone. Lalabas dito sa page na ito ang kahilingang naghihintay sa ilalim ng **Direct link**: piliin ang **Allow** at kumpirmahin ang 6-digit na code para aprubahan ito. Tingnan ang [Ikonekta ang ground station sa Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).

## Tiyaking may dumadaloy na data

- Ang **Ground station** row sa [Dashboard](https://docs.uavmatrix.com/fil/uavcast-pro/dashboard/) ay nagbabasa ng *Sending · 16 packets/s* o *Sending to 2 · … packets/s*.
- **Flight controller → Koneksyon → Pagsusuri ng koneksyon** ay naglilista ng bawat destination kasama ang packet rate nito.
- *1 naka-set up · naghihintay ng flight controller* ay nangangahulugang maayos ang destination pero wala pang telemetry mula sa flight controller.

Makikita ng mga read-only user ang page na ito pero hindi nila ito mababago.

## Pag-troubleshoot

- [Walang telemetry sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/)
- [Walang video sa QGroundControl o Mission Planner](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/
