# Buksan nang remote ang UAVcast-Pro

> Abutin ang mga setting ng UAVcast-Pro ng drone mula saan man sa pamamagitan ng Fleet Manager, alinman sa built-in na proxy nang walang VPN o direkta sa VPN ng organisasyon mo.

Puwede mong baguhin ang mga setting ng UAVcast-Pro ng drone (camera, modem, ground station at iba pa) kahit wala ka sa parehong network ng drone. Sa [pahina ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/), may dalawang button ang card na **UAVcast Application**:

| Button | Paano kumokonekta | Gamitin para sa |
| --- | --- | --- |
| **Buksan sa proxy** | Sa pamamagitan ng naka-encrypt na koneksyon ng Fleet Manager papunta sa drone. Gumagana sa anumang online na drone, hindi kailangan ng VPN. | Mga pagbabago sa configuration at pangunahing pamamahala. |
| **Buksan sa VPN** | Direktang binubuksan ang `http://<drone VPN address>`. Lumalabas lang kapag nasa VPN ng organisasyon mo ang drone, at dapat ding nasa VPN na iyon ang computer mo. | Lahat, kasama ang live na flight map at telemetry. |

Para sa Owner at Admin ang proxy. Tinatanggihan ito ng Fleet Manager para sa mga Viewer, na may mensaheng **Tinanggihan ang access. Admin lang ang puwedeng mag-access ng UAVcast nang remote.**

## Buksan sa proxy

1. Sa pahina ng UAV, piliin ang **Buksan sa proxy**.
2. Basahin ang dialog na **Remote access sa UAVcast gamit ang proxy** at piliin ang **Magpatuloy**.
3. Bubukas ang UAVcast-Pro sa bagong tab sa pahina nitong **Application**. Mag-sign in gamit ang user ng UAVcast-Pro ng drone: hindi ipinapasa ng proxy ang Fleet Manager login mo. (Kung wala pang user ng UAVcast-Pro ang drone, bubukas ito nang walang login.)

![Dialog na Remote access sa UAVcast gamit ang proxy na naglilista ng mga feature na hindi available](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialog na Remote access sa UAVcast gamit ang proxy, na naglilista ng mga WebSocket feature na hindi available: live telemetry, status ng koneksyon ng MAVLink at ang flight map.*

Ang proxy ay para sa karaniwang page request, hindi sa mga live na koneksyon. Ang ibig sabihin ng **Hindi available ang mga WebSocket feature** ay hindi gumagana sa pamamagitan nito ang mga ito:

- live telemetry at mga real-time na update
- status ng koneksyon ng MAVLink
- ang flight map

May 30 segundo ang bawat request para matapos. Sa mabagal na link, maaaring mag-time out ang malalaking pahina na may **Nag-time out ang request. Maaaring hindi maabot ang UAVcast.** Kapag offline ang drone, makikita mo ang **Offline ang drone. Hindi available ang interface ng UAVcast.**

> **Mag-ingat sa mga setting ng network sa pamamagitan ng proxy**
>
> Tumatakbo ang proxy sa sariling internet connection ng drone. Kapag binago mo ang modem, network priority o VPN setting at nawalan ng internet ang drone, nawawala rin ang proxy, at kakailanganin mo ng lokal na access para ayusin ito.

## Buksan sa VPN

Ikonekta ang computer mo sa VPN ng organisasyon sa parehong paraan ng ground station (tingnan ang [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/)). Pagkatapos, direktang binubuksan ng **Buksan sa VPN** ang interface ng drone, kasama ang lahat ng live na feature. Mas mainam ito para sa anumang lampas sa pagbabago ng isang setting.

Source: https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-uavcast/
