# Offline ang drone sa Fleet Manager

> Naka-pair na UAV na Offline o Kailangang i-pair muli sa Fleet Manager? Suriin ang internet ng drone, outbound port 8883, Pamamahala ng fleet sa UAVcast-Pro at ang license.

Naka-pair na ang UAV, pero ipinapakita ito ng Fleet Manager bilang **Offline** (kulay abo sa fleet map), frozen ang telemetry nito, o may badge na **Kailangang i-pair muli**.

Minamarkahan ng Fleet Manager na offline ang isang UAV kapag wala itong natanggap na anuman mula rito sa loob ng 20 segundo. Nakikipag-usap ang drone sa Fleet Manager sa pamamagitan ng naka-encrypt na MQTT connection, gamit ang sarili nitong internet connection.

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Offline, at sinasabi ng Pamamahala ng fleet ng UAVcast-Pro na Nadiskonekta | Walang internet ang drone, o naka-block ang port 8883 | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Badge na Kailangang i-pair muli, o Kailangang i-pair muli ang UAV na ito | Luma ang certificate ng drone | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline agad pagkatapos i-reinstall o i-reset ang UAVcast-Pro | Inalis ang pairing sa drone | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online, pero walang posisyon o baterya | Hindi nakakonekta ang flight controller sa UAVcast-Pro | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Suriin 1: Ang koneksyon ng drone sa Fleet Manager

1. Buksan ang UAVcast-Pro sa drone at pumunta sa **Pamamahala ng fleet**. Ipinapakita ng **Koneksyon sa Fleet** ang **Konektado** o **Nadiskonekta**, at ang **Huling Nakakonekta**.
2. Kung **Nadiskonekta** ito, tiyaking may internet ang drone: ang row na **Cellular** sa dashboard, o `curl -I https://fleet-manager.uavmatrix.com` sa device. Ayusin muna ang link gamit ang [Naka-konekta ang modem pero walang internet](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/).
3. Dapat makapagbukas ang drone ng **papalabas na TCP connection sa port 8883** (MQTT over TLS). May ilang company network, public Wi-Fi, at ilang IoT SIM plan na web port lang ang pinapayagan. Subukan ang ibang network, o hilingin sa provider na buksan ang 8883.
4. Tingnan ang petsa at oras ng device gamit ang `date`. Gumagamit ng certificate ang connection, at nabibigo ito sa device na mali ang orasan.
5. Tiyaking aktibo pa rin ang license ng drone (**Application → Pamamahala ng License**).

## Suriin 2: Kailangang i-pair muli

Binago ng Fleet Manager ang paraan ng pagkonekta ng mga drone, kaya kailangang i-pair muli nang isang beses ang mga UAV na naka-pair bago ang pagbabagong iyon. Walang nawawala: pinapanatili ng UAV ang pangalan at history nito, at hindi mo kailangang alisin ito sa Fleet Manager.

1. Sa UAVcast-Pro sa drone, buksan ang **Pamamahala ng fleet** at pindutin ang **Idiskonekta sa Fleet**, saka kumpirmahin.
2. Pindutin ang **Ikonekta sa Fleet Manager**. Lalabas ang 8-digit na **Pairing Code** kasama ang countdown.
3. Sa Fleet Manager, pumunta sa **Fleet → I-pair ang device**, piliin ang organisasyon, at ilagay ang code.

## Suriin 3: Nawala sa drone ang pairing nito

Ang reinstall na may kasamang database reset, ang **I-reset ang Database**, o ang **Idiskonekta sa Fleet** ay nag-aalis ng pairing sa drone, kaya tumitigil ito sa pag-report. I-pair ulit ito gaya ng sa suriin 2. Ang pag-pair sa parehong organisasyon ay ginagamit muli ang umiiral na UAV entry.

## Suriin 4: Online, pero walang telemetry

Nanggagaling ang posisyon, baterya, at flight mode sa flight controller. Kung online ang UAV pero walang laman ang mga field na iyon, hindi naririnig ng UAVcast-Pro ang flight controller: tingnan ang [Walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/).

## Offline pa rin?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) mula sa drone na may napiling **Lahat ng Log**, at ipadala ang mga ito sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kasama ang pangalan ng UAV at organisasyon. Ang iba pang problema sa Fleet Manager ay nakasaad sa [Troubleshooting sa Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/troubleshooting/).

Kaugnay: [Pag-pair ng Fleet Manager sa UAVcast-Pro](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/
