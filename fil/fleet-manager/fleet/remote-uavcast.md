# Buksan nang remote ang UAVcast-Pro

> Abutin ang mga setting ng UAVcast-Pro ng drone mula saan man sa pamamagitan ng built-in na proxy ng Fleet Manager, nang walang VPN at walang port forwarding.

Puwede mong baguhin ang mga setting ng UAVcast-Pro ng drone (camera, modem, ground station at iba pa) kahit wala ka sa parehong network ng drone. Sa [pahina ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/), may button ang card na **UAVcast Application**: **Buksan sa proxy**. Dumadaan ito sa naka-encrypt na koneksyon ng Fleet Manager papunta sa drone, kaya gumagana ito sa anumang online na drone at walang kailangang VPN. Gamitin ito para sa mga pagbabago sa configuration at pangunahing pamamahala.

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

Source: https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-uavcast/
