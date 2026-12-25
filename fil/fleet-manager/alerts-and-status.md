# Status indicator at notification

> Ano ang ibig sabihin ng offline, no-MAVLink, GPS, failsafe at battery indicator ng Fleet Manager, kasama ang mga announcement ng system, status page at alerto.

Ipinapakita ng Fleet Manager ang mga problema kung saan ka na tumitingin: sa mapa, sa listahan ng fleet at sa page ng bawat drone. Nakalista sa page na ito ang bawat indicator at kung ano ang gagawin.

## Mga indicator ng drone

| Indicator | Saan makikita | Ibig sabihin | Unang dapat tingnan |
| --- | --- | --- | --- |
| **OFFLINE**, kulay-abong marker na may clock badge | Fleet, mapa, UAV page | Walang natanggap mula sa UAVcast-Pro sa loob ng 20 segundo | Ang internet link ng drone at port 8883. Tingnan ang [Drone offline sa Fleet Manager](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/). |
| **NO MAVLINK**, orange na ring na may **!** | Mapa | Online ang UAVcast-Pro pero walang datos mula sa flight controller sa loob ng 10 segundo | Power at cable ng flight controller. Tingnan ang [No MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/). |
| Pulang dashed ring, **NO GPS** | Mapa | Walang satellite o walang fix | Kung may tanaw ang antenna sa langit, at ang GPS cable. |
| Dilaw na dashed ring, **WEAK GPS** | Mapa | Mas kaunti sa 6 na satellite, o 2D fix lang | Maghintay ng mas maraming satellite bago lumipad. |
| Baterya, dilaw / pula | Mga fleet card | Mas mababa sa 50 % / mas mababa sa 20 % | Planuhin ang landing. |
| **ARMED** | UAV page, control panel, popup sa mapa | Naka-arm ang mga motor | Ituring na live ang sasakyan. |
| **FAILSAFE** | UAV page, control panel | Nasa failsafe ang flight controller | Ang mga mensahe ng flight controller, makikita sa popup sa mapa at sa **Mga log**. |
| **GCS FAILSAFE** / **GCS Failsafe not enabled** | UAV page, control panel | Na-trigger ang GCS failsafe, o hindi pa naka-enable | Itakda ang `FS_GCS_ENABLE` bago ang mga BVLOS flight. |
| **Re-pair required** | Fleet, UAV page | Lumang connection certificate ang gamit ng drone | [I-pair muli ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **Signal** mahina | Popup sa mapa | Mahigit 600 ms ang round trip papunta sa drone, o tatlong ping ang hindi nakarating | Ang cellular coverage, o isang masikip na link. |

Nag-a-update nang live ang mga indicator habang bukas ang page. Tinitingnan ng Fleet Manager ang mga offline na drone kada 5 segundo.

![Close-up ng mapa na may mga marker ng offline, no MAVLink at weak GPS na ring](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Close-up ng apat na marker: isang maayos na drone, isang OFFLINE na may clock badge, isang NO MAVLINK na may orange na ring, at isang WEAK GPS na may dilaw na dashed ring.*

## Log ng aktibidad

Ang mga pagbabagong ginagawa ng team mo (pag-pair, pag-alis ng drone, stream binding, imbitasyon, pagpalit ng role, VPN) ay nakatala sa ilalim ng **Kamakailang aktibidad** sa [Dashboard](https://docs.uavmatrix.com/fil/fleet-manager/dashboard/), kasama kung sino ang gumawa.

## Mga announcement ng system

Kapag may nakaplanong maintenance o incident ang UAVmatrix, may lalabas na banner sa itaas ng bawat page: asul para sa impormasyon, amber para sa babala, pula para sa kritikal. Kapag na-dismiss mo ito, hindi na ito lalabas hanggang buksan mo ang Fleet Manager sa bagong browser session.

## Status page

Ipinapakita ng **System → Katayuan** (page na **Katayuan ng system**) kung gumagana nang normal ang Fleet Manager: **Gumagana ang lahat ng system**, o **May ilang problema kami sa ngayon** na may **Mga aktibong insidente**. Nakalista sa **Mga nakaraang insidente** ang mga huling naayos na insidente, kasama ang **Resolution** ng mga ito. Tingnan ito muna kapag maraming drone ang sabay-sabay na naging offline.

![Page ng Katayuan ng system na may Gumagana ang lahat ng system at listahan ng mga nakaraang insidente](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Katayuan ng system na nagpapakita ng Gumagana ang lahat ng system at dalawang Mga nakaraang insidente na may markang Nalutas.*

## Mga alerto sa email at webhook

Hindi pa nagpapadala ng email, SMS o webhook alert ang Fleet Manager para sa mga event ng drone (halimbawa mababang baterya o pag-offline ng drone). Panatilihing bukas ang mapa o listahan ng fleet sa control room, at umasa sa sariling failsafe ng flight controller para sa baterya at pagkawala ng link.

Source: https://docs.uavmatrix.com/fil/fleet-manager/alerts-and-status/
