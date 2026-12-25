# Pag-troubleshoot ng Fleet Manager

> Ayusin ang mga karaniwang problema sa Fleet Manager: error sa pagpa-pair, drone na nakaipit sa PAIRING o offline, kailangang i-pair muli, nawawalang stream at pumapalyang command.

Magsimula sa nakikita mo. Bawat row ay may link sa ayos, alinman sa ibaba o sa mga shared na [pahina ng troubleshooting](https://docs.uavmatrix.com/fil/troubleshooting/).

| Nakikita mo | Malamang na sanhi | Pumunta sa |
| --- | --- | --- |
| **Di-wastong pairing code**, **Nag-expire na ang pairing code na ito**, **Nagamit na ang pairing code na ito** | Typo, code na mahigit 5 minuto na ang edad, o nagamit na | [Di-wastong o expired na pairing code](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/) |
| **Hindi pag-aari ng sinumang miyembro ng organisasyong ito ang lisensya** | License na binili gamit ang email na hindi miyembro | [Mga license na binili gamit ang ibang email](https://docs.uavmatrix.com/fil/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Naka-pair na ang UAV na ito sa isang organisasyon** | Nasa ibang organisasyon pa rin ang drone | [Ilipat ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| Ipinapakita ng UAVcast-Pro ang **Walang nakitang valid na license** o **Invalid o hindi aktibong license** | License na hindi naka-activate sa drone, expired o na-refund | [Hindi ma-activate ang license](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/) |
| Walang button na **I-pair ang device** | Viewer ka | [Mga role at pahintulot](https://docs.uavmatrix.com/fil/fleet-manager/team/roles-and-permissions/) |
| Drone na nakaipit sa **NAGPE-PAIR** | Hindi pa kumokonekta ang drone sa broker | [Nakaipit sa NAGPE-PAIR](https://docs.uavmatrix.com/fil/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drone **OFFLINE** | Walang internet, hinaharang ang port 8883, o hindi tumatakbo ang UAVcast-Pro | [Drone offline sa Fleet Manager](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/) |
| **Kailangang i-pair muli** | Lumang connection certificate | [I-pair muli ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **NO MAVLINK** sa mapa | Walang data mula sa flight controller ang UAVcast-Pro | [Walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/) |
| Pumapalya ang binding: **Hindi naipadala ang configuration sa drone - maaaring offline ito** | Offline ang drone, o hindi ito nakumpirma sa loob ng 15 s | [Hindi nase-save ang binding](https://docs.uavmatrix.com/fil/fleet-manager/troubleshooting/#binding-wont-save) |
| May binding pero walang telemetry o video sa ground station | Firewall, maling port, o naka-off ang stream | [Walang stream sa ground station](https://docs.uavmatrix.com/fil/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Nakasali na sa VPN ang ground station pero hindi ito maabot ang drone | Uri ng device, wala sa VPN ang drone, o hinaharangan ang UDP | [Konektado sa VPN pero hindi maabot ang drone](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/) |
| Hindi gumagana ang mga command, **Kailangang i-upgrade ang UAVcast** | Offline ang drone, role na Viewer, o luma ang UAVcast-Pro | [Hindi gumagana ang mga command](https://docs.uavmatrix.com/fil/fleet-manager/troubleshooting/#commands-fail) |
| **Nag-time out ang request. Maaaring hindi maabot ang UAVcast.** kapag binubuksan ang UAVcast-Pro nang malayuan | Mabagal na link sa pamamagitan ng proxy | [Mabagal o hindi kumpleto ang proxy](https://docs.uavmatrix.com/fil/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Hindi dumating ang email ng imbitasyon | Spam filter, o maling address | [Hindi natanggap ang imbitasyon](https://docs.uavmatrix.com/fil/fleet-manager/troubleshooting/#invitation-not-received) |

## Nakaipit sa NAGPE-PAIR

Ang **NAGPE-PAIR** ay nangangahulugang tinanggap na ng Fleet Manager ang code at naghihintay ito sa unang heartbeat ng drone sa MQTT.

1. Tingnan ang page na **Pamamahala ng Fleet** ng UAVcast-Pro. Kung nagsasabi pa rin itong **Naghihintay na kumpirmahin ng Manager ang pagpares...**, hindi pa nakukuha ng drone ang certificate nito. Tingnan kung may internet ito.

2. Tingnan ang outbound TCP 8883 mula sa drone:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Kung naglagay ka ng **mas lumang** code mula sa parehong drone (halimbawa pagkatapos pindutin ang **Ikonekta sa Fleet Manager** nang dalawang beses), hindi ito naghihintay sa code na iyon. Piliin ang **Idiskonekta sa Fleet** kung makikita, kumuha ng bagong code, at i-pair muli sa parehong organisasyon. Pinananatili ng drone ang record nito.

May 15 minuto ang drone pagkatapos mag-expire ng code para kunin ang certificate nito. Pagkatapos noon, i-pair ulit.

## Hindi nase-save ang binding

Nagse-save lang ang Fleet Manager ng binding pagkatapos kumpirmahin ng drone. Tingnan kung **ONLINE** ang drone, pagkatapos subukan ulit. Kung online ang drone pero pumapalya pa rin ang mga binding, baka wala sa VPN ang drone. Tingnan sa **Network → Mga konektadong device** kung nakalista ito bilang uring **UAV**, o gamitin ang **Push to Drone**.

## Walang stream sa ground station

1. Sa **Network → Mga stream binding**, tingnan kung naka-on ang **Video** at **Telemetry**, at itala ang **Mga port**.
2. Tingnan kung nakikinig ang ground station software sa eksaktong mga port na iyon. Tanging ang unang drone sa laptop ang gumagamit ng 5600 / 14550. Bawat susunod na drone ay may sariling port.
3. Payagan ang inbound UDP sa mga port na iyon sa firewall ng laptop. Sa Windows, payagan ang QGroundControl o Mission Planner sa mga **Private** at **Public** na network.
4. Patakbuhin ang `tailscale status` sa laptop at tingnan kung nakalista ang drone.

Mas maraming detalye: [Walang telemetry sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/) at [Walang video sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/).

## Hindi gumagana ang mga command

- Dapat **ONLINE** ang drone.
- Owner at Admin lang ang puwedeng magpadala ng command. Hindi nakikita ng mga Viewer ang mga command button, at tinatanggihan ng server ang mga command mula sa kanila.
- Kailangan ng UAVcast-Pro 6.3.0_rc13 o mas bago para sa pag-arm, pag-disarm at preflight calibration. [I-update ang UAVcast-Pro](https://docs.uavmatrix.com/fil/get-started/updating/).
- Puwedeng tumanggi ang flight controller sa isang command, halimbawa sa pag-arm kapag may pumalyang pre-arm check. Basahin ang mensahe nito sa popup sa mapa o sa tab na **Mga log**.

## Mabagal o hindi kumpleto ang proxy

Ipinapadala ng **Buksan sa proxy** ang bawat request ng page sa link ng drone, na may 30 segundo kada request, at hindi nito dinadala ang mga live (WebSocket) na feature. Sa mahinang cellular link, hintayin na matapos mag-load ang page, o sumali sa VPN at gamitin ang **Buksan sa VPN**. Tingnan ang [Buksan nang malayuan ang UAVcast-Pro](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-uavcast/).

## Hindi natanggap ang imbitasyon

Sabihan ang tao na tingnan ang spam. Sa **Team**, tingnan ang email sa ilalim ng **Mga nakabinbing imbitasyon**. Kung mali ito, piliin ang **Bawiin** at mag-imbita ulit. Nag-e-expire ang mga imbitasyon pagkalipas ng 7 araw.

## Kung hindi pa rin gumagana

Magbukas ng ticket mula sa support button na may screenshot, o mag-email sa [support@uavmatrix.com](mailto:support@uavmatrix.com). Isama ang pangalan ng drone at ang device ID nito (nasa UAV page nito). I-email ang log bundle ng UAVcast-Pro (ZIP) sa [support@uavmatrix.com](mailto:support@uavmatrix.com) kasama ang numero ng ticket mo, dahil image lang ang tinatanggap ng mga ticket. Tingnan ang [Support](https://docs.uavmatrix.com/fil/fleet-manager/support/) at [Mangolekta ng mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/fil/fleet-manager/troubleshooting/
