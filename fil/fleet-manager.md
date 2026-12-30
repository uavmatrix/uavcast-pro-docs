# Fleet Manager

> Sinusubaybayan ng UAVmatrix Fleet Manager ang bawat drone na may UAVcast-Pro sa iisang live na mapa, kasama ang remote control, mission, koneksyon sa ground station at mga role ng team.

Ang UAVmatrix Fleet Manager ay isang web app sa [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) para mapatakbo ang maraming drone mula sa iisang lugar. Puwedeng i-pair sa organisasyon mo ang bawat drone na may UAVcast-Pro. Pagkatapos nito, makikita mo ito sa live na mapa, mabubuksan ang terminal nito, makakapagpadala ng command, makakapag-upload ng mission, at maidadaan ang video at telemetry nito sa mga ground station na ginagamit ng mga piloto mo.

![Dashboard ng Fleet Manager na may stats card, listahan ng status ng UAV at kamakailang aktibidad](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Dashboard: stats card, Status ng UAV, at Kamakailang aktibidad mula sa ilang miyembro ng team.*

## Ano ang magagawa mo dito

[Magdagdag ng unang droneI-pair ang drone na may UAVcast-Pro gamit ang 8-digit na code sa loob ng mga dalawang minuto.](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/)[Subaybayan nang live ang fleetBawat drone sa iisang mapa, na may status ring, 5-minutong trail at follow mode.](https://docs.uavmatrix.com/fil/fleet-manager/map/)[Kontrolin nang malayuan ang mga droneFlight mode, i-arm at i-disarm, mission at preflight calibration mula sa browser.](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-control/)[Ikonekta ang ground stationLumipad mula sa MavCraft sa direct link ng drone, o mula sa QGroundControl o Mission Planner sa sarili mong VPN.](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/)[Mag-imbita ng miyembro ng teamMga role na Owner, Admin at Viewer kada organisasyon.](https://docs.uavmatrix.com/fil/fleet-manager/team/)[Magplano ng mga missionGumuhit ng waypoint, i-save ang mga mission para sa organisasyon, at i-upload ang mga ito sa anumang drone.](https://docs.uavmatrix.com/fil/fleet-manager/missions/)

## Paano nagkakasama-sama ang lahat

Hindi kailanman direktang kinakausap ng Fleet Manager ang flight controller. Ang UAVcast-Pro sa companion computer ng drone ang gumagawa noon, at nagpapanatili ito ng isang naka-encrypt na connection papunta sa Fleet Manager:

1. **Pagpa-pair.** Humihingi ang UAVcast-Pro ng pairing code sa Fleet Manager. Ita-type mo ang code sa Fleet Manager. Pagkatapos, bibigyan ng Fleet Manager ang drone ng sarili nitong client certificate.
2. **Control channel.** Kumokonekta ang drone sa MQTT broker ng Fleet Manager sa ibabaw ng TLS, sa port **8883**, gamit ang certificate na iyon bilang patunay. Dumadaan sa koneksyong ito ang telemetry, heartbeat, command, terminal session, at remote access sa web interface ng UAVcast-Pro. Gumagana ito kahit may NAT at cellular network, dahil palabas laging kumokonekta ang drone.
3. **Ground control software (opsyonal).** Para lumipad din ng drone mula sa software sa sarili mong computer, kumokonekta ang MavCraft sa direct link ng drone, at ang QGroundControl o Mission Planner sa sariling VPN ng drone. Hindi kailangan ng Fleet Manager ang alinman dito para ipakita at kontrolin ang drone. Tingnan ang [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).

## Mga konsepto

| Termino | Ibig sabihin sa Fleet Manager |
| --- | --- |
| **Organisasyon** | Ang kompanya o team mo. Kabilang sa organisasyon ang mga drone, mission at mga miyembro. Puwedeng magmay-ari ng isang organisasyon ang bawat user, at maging miyembro ng kahit ilan pang organisasyon. |
| **UAV** | Isang drone (o rover, bangka o ibang sasakyan) na may UAVcast-Pro, naka-pair sa isang organisasyon sa isang pagkakataon. Kinikilala ito ng Fleet Manager sa pamamagitan ng device ID na kinukuha ng UAVcast-Pro mula sa CPU serial ng companion computer at sa boot disk nito, kaya napapanatili nito ang pagkakakilanlan kahit mag-reboot o magpalit ng network. |
| **Pag-pair** | Pag-uugnay ng UAV sa isang organisasyon gamit ang 8-digit na code na ipinapakita ng UAVcast-Pro. Valid ang code nang 5 minuto. |
| **Ground Station (GCS)** | Laptop o PC na may MavCraft, QGroundControl, Mission Planner o katulad na tumatanggap ng video at telemetry ng drone. Tingnan ang [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/). |
| **Connect ID** | Ang code na tumutukoy sa direct link ng drone. Ilagay ito sa MavCraft para lumipad ng drone nang walang VPN. |
| **Mga role** | **Owner**, **Admin** o **Viewer**, itinatakda kada organisasyon. Nanonood lang ang mga Viewer; ang mga Admin at ang Owner ang puwedeng mag-pair, magkontrol at mag-configure. Tingnan ang [Mga role at pahintulot](https://docs.uavmatrix.com/fil/fleet-manager/team/roles-and-permissions/). |
| **Mga license at seat** | Kailangan ng bawat naka-pair na UAV ng aktibong UAVcast-Pro license na pagmamay-ari ng isang miyembro ng organisasyon. Hindi gumagamit ng seat ang mga miyembro ng team. Tingnan ang [Mga license at seat](https://docs.uavmatrix.com/fil/fleet-manager/licenses/). |
| **Status at alerto** | Online, offline, walang MAVLink at mga babala sa GPS sa mapa at listahan ng fleet, kasama ang mga announcement ng system. Tingnan ang [Mga status indicator at notification](https://docs.uavmatrix.com/fil/fleet-manager/alerts-and-status/). |

## Ano ang kailangan mo

Kasama ang Fleet Manager sa license mo sa UAVcast-Pro: walang hiwalay na subscription, walang dagdag na seat.

> Kasama ang Fleet Manager sa license ng UAVcast-Pro. Kailangan ng isa ang bawat drone na ipa-pair mo.
>
> [Bilhin ang UAVcast-Pro](https://uavmatrix.com/fil/checkout) · [Tingnan ang mga plano at presyo](https://uavmatrix.com/fil/products)

- Isang UAVmatrix account (ang parehong ginagamit mo sa [uavmatrix.com](https://uavmatrix.com/) sa pagbili ng mga license).
- Kahit isang companion computer na may naka-install na UAVcast-Pro at naka-activate na license. Tingnan ang [Pag-install](https://docs.uavmatrix.com/fil/get-started/installation/) at [I-activate ang license mo](https://docs.uavmatrix.com/fil/get-started/license-activation/).
- Internet sa drone na may outbound HTTPS (443) at bukas na TCP **8883**.

## Magsimula dito

1. [I-set up ang organisasyon mo](https://docs.uavmatrix.com/fil/fleet-manager/set-up-organization/)
2. [Magdagdag ng unang drone](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/)
3. [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/)
4. [Mag-imbita ng miyembro ng team](https://docs.uavmatrix.com/fil/fleet-manager/team/)

Source: https://docs.uavmatrix.com/fil/fleet-manager/
