# Mag-stream sa maraming ground station

> Magpadala ng telemetry at live video mula sa isang drone papunta sa ilang QGroundControl o Mission Planner station gamit ang UAVcast-Pro, kasama ang mga read-only na tagamasid.

Isang drone, maraming screen: isang piloto sa Mission Planner, isang payload operator sa QGroundControl, at isang supervisor na nanonood mula sa opisina. Nagpapadala ang UAVcast-Pro ng telemetry at video sa bawat destination na idadagdag mo, na may kanya-kanyang switch.

## Paano ito gumagana

Ang bawat entry sa ilalim ng **Mga ground station** ay isang destination: isang IPv4 address kasama ang isang telemetry port at isang video port. Nagpapadala ang UAVcast-Pro ng:

- MAVLink telemetry sa UDP papunta sa **Telemetry port** (default 14550) kapag naka-on ang **I-enable ang Telemetry**,
- H.264 video sa RTP/UDP papunta sa **Port ng Video** (default 5600) kapag naka-on ang **I-enable ang Video**,
- walang ipinapadala kapag naka-off ang **I-enable ang Endpoint**.

Nakakarating sa flight controller ang mga command mula sa bawat destination, maliban kung **Read only** ang destination na iyon.

## 1. Magdagdag ng destination sa bawat station

1. Buksan ang **Mga ground station** at pindutin ang **Magdagdag ng Destination** nang isang beses para sa bawat station.
2. Bigyan ng **Pangalan** ang bawat isa na madali mong makikilala sa field, halimbawa *Piloto – Mission Planner* at *Payload – QGC*.
3. Ilagay ang IPv4 address ng bawat computer sa **Destination IP o Host**. Sa 4G, gamitin ang mga VPN address.
4. I-on ang **I-enable ang Telemetry** at **I-enable ang Video** kung kailangan ang mga ito. Ang station na telemetry lang ang kailangan ay nakakatipid ng bandwidth kapag naka-off ang video.

![Pahina ng Mga ground station na may dalawang destination card at ang button na Magdagdag ng Destination](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Pahina ng Mga ground station na may dalawang destination card. Ang Magdagdag ng Destination ay nagdaragdag ng isang card sa bawat station.*

## 2. Gawing read-only ang mga tagamasid

Para sa sinumang dapat manood pero hindi kailanman lumipad, i-on ang **Read only** sa destination nila. Tumatanggap pa rin ang station ng live telemetry, pero hindi nito mababago ang anuman sa sasakyan: hinaharang ang mga command, pagpapalit ng mode, pag-arm, pagsulat ng parameter, pagsulat ng misyon at RC override mula dito. Nalalapat ito mula UAVcast-Pro 6.5.3; sa mas naunang bersyon, hindi hinaharang ng Read only ang pagsulat ng parameter. Maaaring magpakita ng babala ang ground station software sa mode na ito, dahil may ilang kahilingan nito (gaya ng pag-download ng mga parameter o misyon) na hindi nasasagot.

> **Dalawang piloto, isang drone**
>
> Kung walang Read only, makakapag-utos sa drone ang bawat station. Pagkasunduan kung sino ang lilipad, at gawing read-only ang lahat ng iba pang station.

## 3. Dalawang station sa iisang computer

Hindi puwedeng makinig sa iisang port ang dalawang program sa iisang computer. Magdagdag ng dalawang destination na may parehong IP at magkaibang port, halimbawa:

| Destination | Telemetry port | Port ng Video |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Pagkatapos, itakda ang ikalawang program na makinig sa mga port na iyon (sa QGroundControl, magdagdag ng UDP comm link sa 14551 at itakda ang video UDP port sa 5603).

Maglagay ng **3 ang agwat** sa pagitan ng mga video port (5600, 5603, 5606 …). Ginagamit ng bawat destination ang video port nito, kasama ang video port + 1 para sa ikalawang camera sa [dual stream](https://docs.uavmatrix.com/fil/guides/dual-camera-rc-switching/) at video port + 2 para sa [audio](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/). Nagkakabanggaan ang mga port na magkakalapit sa sandaling i-on mo ang dual stream o audio.

## 4. Bantayan ang uplink

Ang bawat video destination ay hiwalay na kopya ng stream. Ang tatlong video destination sa 1500 kbps ay nangangailangan ng mga 4.5 Mbit/s na uplink mula sa drone. Sa 4G, magpadala lang ng video sa mga station na nangangailangan nito, o babaan ang bitrate sa **Camera → Mga setting ng camera**. Ipinapakita ng **Dashboard → Trapiko ng network** ang aktuwal na ipinapadala ng modem.

## 5. Tiyaking may data ang bawat station

Sa **Dashboard**, ipinapakita ng row na **Ground station** ang *Nagpapadala sa n · x packets/s*. Inililista ng **Pagsusuri ng koneksyon** sa **Flight controller → Connection** ang output ng bawat ground station, at ang anumang destination na hindi kasama dahil di-wasto ang address nito.

## Kasama ang Fleet Manager

Sa Fleet Manager, sumasali ang mga ground station sa VPN ng organisasyon, at ikinokonekta mo ang mga ito sa mga drone gamit ang **Mga stream binding** sa pahinang **Network**. Ang bawat karagdagang drone na naka-bind sa iisang ground station ay may sariling bloke ng port. Tingnan ang [Mga stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/).

Source: https://docs.uavmatrix.com/fil/guides/multiple-ground-stations/
