# Ports at protocol

> Bawat port na ginagamit ng UAVcast-Pro at Fleet Manager: MAVLink UDP 14550, video UDP 5600, camera 2 at audio, web, preview, RTSP, NTRIP at MQTT 8883.

Gamitin ang page na ito para mag-set up ng firewall sa ground station, sa network ng drone, at sa mga company network. Ipinapakita ang mga default. Kung saan puwedeng baguhin ang port, nakasaad ang setting.

## Ground station: papasok na trapiko

**Ipinapadala** ng UAVcast-Pro ang telemetry at video sa bawat ground station. Kailangan lang ng ground station na tumanggap ng papasok na UDP. Walang kailangang nakikinig sa drone para dito.

| Port (default) | Protocol | Ano | Setting |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink telemetry, parehong direksyon kapag sumagot na ang GCS | **Mga ground station → Telemetry port** |
| **5600** | UDP | Video: H.264 sa RTP, payload type 96 | **Port ng Video** |
| **Video Port + 1** (5601) | UDP | Video ng camera 2 kapag naka-on ang **Dual stream** | **Port ng Video (Camera 2)** (walang laman = Port ng Video + 1) |
| **Video Port + 2** (5602) | UDP | Audio: Opus (payload type 97) o AAC (98) sa RTP, kapag naka-on ang **Ipadala ang audio sa ground station** | Sumusunod sa **Port ng Video** |

> **Sarado ang TCP 5760**
>
> Mula v6.5.0, hindi na nakikinig ang telemetry router sa TCP 5760. Kumokonekta ang mga ground station sa pamamagitan ng UDP sa mga destination na idinadagdag mo.

**Kapag may Fleet Manager stream binding**, ang unang drone na naka-bind sa isang ground station ay gumagamit ng 5600/14550. Ang bawat karagdagang drone ay may sariling hanay ng port: isang video port na may puwang para sa camera 2 at audio pagkatapos nito, at isang telemetry port. Basahin ang mga port sa bawat binding.

## Drone: mga service na ikinokonekta mo

| Port | Protocol | Ano | Mga tala |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Web interface | Baguhin sa **Application → Mga setting → Port ng server** (80 o mas mataas). |
| **8889** | TCP (HTTP) | Live preview sa browser (WebRTC) | Ginagamit ng **Camera → Live preview** at ng mga video window sa Flight Map. |
| 8189 | UDP | WebRTC media para sa live preview | Default ng media server. |
| **9996** | TCP (HTTP) | Playback ng mga recording | Ginagamit ng library ng **Mga recording** at ng flight review player. |
| **8554** | TCP (RTSP) | RTSP copy ng camera stream (`/camera`, `/camera2`) | Available habang naka-on ang live preview o recording. |
| 8888 | TCP (HTTP) | HLS copy ng camera stream | Hindi ginagamit ng web interface. |
| HTTP injector | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Sine-serve sa port ng web interface. Tingnan ang [Mga injector](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/injectors/). |
| UDP injector | UDP | Ikaw ang pumipili (14600 ang ligtas na default) | Itakda kada injector sa **Flight controller → Mga injector**. |

Sa VPN, dapat maabot ang mga port na ito sa VPN address ng drone. Hindi kailangan ng port forwarding sa panig ng cellular.

## Drone: papalabas na trapiko

Ang drone mismo ang nagbubukas ng mga koneksyong ito. Ang mga network na web traffic lang ang pinapayagan ay haharang sa ilan sa mga ito.

| Destination | Port | Protocol | Ano |
| --- | --- | --- | --- |
| Mga ground station | 14550, 5600 (+1, +2) | UDP | Telemetry, video, audio |
| `uavmatrix.com` | 443 | HTTPS | License activation at mga regular na pagsusuri |
| `install.uavmatrix.com` | 443 | HTTPS | Installer at mga update |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Pag-pair sa Fleet Manager |
| Fleet Manager broker | **8883** | MQTT over TLS (mga client certificate) | Status, telemetry at mga command ng Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Login server ng Fleet Manager VPN |
| Ang NTRIP caster mo | 2101 (o ayon sa itinakda) | TCP, opsyonal na TLS | RTCM correction |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (at 443 bilang fallback) | UDP | VPN tunnel |
| Ang DNS provider mo | 443 | HTTPS | Pag-update ng Dynamic DNS |

## Sa loob ng drone (local lang)

Ginagamit ang mga port na ito sa pagitan ng sarili nilang service ng UAVcast-Pro at hindi kailangan ng firewall rule:

| Port | Ano |
| --- | --- |
| 6379 | Redis, internal message bus |
| 12550, 12551 | Telemetry router papunta sa UAVcast-Pro app at sa NTRIP client |
| 8090 | Injector HTTP listener (naaabot sa pamamagitan ng `/api/inject/…` sa port 80) |
| 9997 | Media server API |
| 5000 | API ng background service ng UAVcast-Pro, ginagamit ng web interface |

## Firewall rule para sa ground station

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

Magdagdag ng mas maraming port kung gumagamit ka ng ibang telemetry o video port, o ng maraming drone sa pamamagitan ng Fleet Manager stream binding.

Source: https://docs.uavmatrix.com/fil/reference/ports-and-protocols/
