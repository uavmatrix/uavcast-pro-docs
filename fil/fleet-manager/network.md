# Network at VPN

> I-enable ang pribadong WireGuard VPN ng organisasyon mo sa Fleet Manager, ikonekta ang mga drone at laptop ng ground station, at pamahalaan ang talaan ng mga device.

Puwedeng magkaroon ng sariling pribadong VPN ang bawat organisasyon: isang WireGuard mesh network sa pagitan ng mga drone at mga ground station mo, na pinapatakbo ng Fleet Manager. Sa network na ito, may nakapirming address na `100.x.y.z` ang bawat device at direktang naaabot ang isa't isa, kahit nasa 4G, Wi-Fi o satellite, nang walang port forwarding o public IP address.

Ginagamit ng Fleet Manager ang network na ito para i-route ang [mga stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/): video at MAVLink mula sa drone papunta sa mga laptop kung saan pinapatakbo ng mga piloto ang QGroundControl o Mission Planner.

Nasa **Network** ang lahat ng ito (sa sidebar na **Pamamahala ng Fleet → Network**).

## Kailan ko kailangan ng VPN?

Opsyonal ang VPN: nakikita, namamapa at nakokontrol ng Fleet Manager ang mga drone kahit wala ito, sa sariling naka-encrypt na koneksyon ng drone. I-on ito kapag gusto mong maabot ng mga stream ang mga ground station.

| Inirerekomenda ang VPN | Hindi kailangan ang VPN |
| --- | --- |
| Magkaibang network ang drone at ground station (4G, mga malayong site) | Parehong lokal na Wi-Fi ang drone at ground station |
| Gusto mo ng direktang streaming ng video at telemetry | Gumagamit ka ng direktang USB o serial na telemetry link |
| Kailangan mo ng naka-encrypt na link sa pagitan ng mga site | Nagte-test ka sa kontroladong kapaligiran |
| Nag-o-operate ka sa ilang lokasyon |  |

## I-enable ang VPN

Owner at Admin lang.

1. Buksan ang **Network**. Kung naka-off ang VPN, ipinapakita ng pahina ang **I-enable ang VPN network** kasama ang mga benepisyo nito: secure na koneksyon batay sa WireGuard, mabilis na streaming ng video at telemetry, at gumagana sa anumang network.
2. Piliin ang **I-enable ang VPN network**.

![Pahina ng Network para sa organisasyong walang VPN, na may card na I-enable ang VPN network](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Pahina ng Network bago i-enable ang VPN, kasama ang tatlong benepisyo at ang button na I-enable ang VPN network.*

Kapag naka-on na ang VPN, ipinapakita ng pahina ang apat na counter (**Kabuuang device**, **Online**, **Mga UAV**, **Mga ground station**) at tatlong tab: **Mga device**, **Mga stream binding** at **Mga setting**.

![Tab na Mga device ng Network na may mga counter ng status at talaan ng mga konektadong device](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Network → Mga device para sa isang malaking operator: Kabuuang device 51, Online 39, Mga UAV 44, Mga ground station 7, at ang talaan ng Mga konektadong device.*

## Ilagay ang mga drone sa VPN

Hindi kailanman nangangailangan ng manual na command ang mga drone. May dalawang paraan:

- **Habang nagpa-pair.** Kung naka-enable na ang VPN bago ka mag-pair, sasamahan ng hakbang na **Koneksyon ng VPN** ng wizard ang drone. Tingnan ang [Magdagdag ng unang drone](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/).
- **I-push sa drone.** Para sa mga drone na na-pair bago na-enable ang VPN, nakalista sa card na **I-push sa drone** sa tab na **Mga device** ang bawat drone na wala sa network mo. Piliin ang **Kumonekta** sa tabi ng drone para ipadala rito ang mga setting ng VPN. Dapat online ang drone.

Kung nasa ibang Tailscale network na ang drone, may badge itong **May VPN na**. Hihingi ng kumpirmasyon ang **Kumonekta** (**May natukoy na kasalukuyang VPN connection**), at ililipat ng **Palitan at kumonekta** ang drone sa network ng organisasyon mo.

Lumalabas ang drone sa **Mga konektadong device** na may uring **UAV** at VPN address nito, at magkakaroon ng button na **Buksan sa VPN** ang pahina ng UAV.

## Ilagay ang mga ground station sa VPN

Sumasali ang mga ground station sa pamamagitan ng isang Tailscale command mula sa **Magkonekta ng device**. Sundin ang [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).

## Mga konektadong device

Inililista ng talaan ang bawat device sa network:

| Hanay | Ipinapakita |
| --- | --- |
| **Katayuan** | Online o offline sa VPN |
| **Device** | Pangalan at hostname |
| **Uri** | **UAV**, **GCS** o **Hindi alam**. May button na **I-configure** ang mga hindi alam na device. |
| **IP address** | VPN address ng device (`100.x.y.z`) |
| **Huling check-in** | Kailan huling nakita ang device sa network |

Piliin ang **I-sync** para i-refresh ang listahan mula sa VPN server. Ang menu ng aksyon ng bawat hanay ay may:

- **Palitan ang pangalan**: madaling basahing pangalan, halimbawa "Field laptop – Team North".
- **Palitan ang uri**: lumipat sa pagitan ng **UAV**, **GCS** at **Hindi alam**. Para sa UAV, piliin kung aling naka-pair na drone ito.
- **Alisin ang device**: inaalis ang device sa network. Para sa drone, sinasabihan ito ng Fleet Manager na umalis sa VPN, at inaalis ang mga stream binding nito.

### I-configure ang hindi kilalang device

Lumalabas na **Hindi alam** ang mga bagong ground station, at binibilang ng banner ang mga device na kailangang i-configure. Piliin ang **I-configure** at sagutin ang **Anong uri ng device ito?**

- **Ground Control Station (GCS):** computer na nagpapatakbo ng QGroundControl, Mission Planner o katulad. **Tumatanggap** ito ng video at telemetry at magiging available para sa mga stream binding.
- **Drone / UAV:** drone na may UAVcast-Pro. Piliin kung aling naka-pair na drone ito, para mapamahalaan mo ang streaming nito.

Piliin ang **Magpatuloy**, saka ang **Tapusin ang setup**.

## Tab na Mga setting

Permanenteng binubura ng **Delikadong bahagi → Burahin ang network** ang VPN network, lahat ng konektadong device, lahat ng authentication key at lahat ng stream binding. Mawawala sa network ang mga device, at kailangan mong ikonekta muli ang bawat ground station at drone.

Kapag binura ang network, naka-off na rin ang VPN para sa organisasyon, at sinasabihan ang mga online na UAV na umalis sa VPN. Pagkatapos, ipinapakita ulit ng pahina ng Network ang **I-enable ang VPN network**, na gagawa ng bagong, walang laman na network. Walang hiwalay na switch para i-off ang VPN: ang **Burahin ang network** ang paraan para gawin ito.

## Mga kinakailangan sa network

| Device | Kailangan ng outbound |
| --- | --- |
| Drone (koneksyon sa Fleet Manager) | HTTPS (TCP 443) papunta sa `fleet-manager.uavmatrix.com`, TCP 8883 para sa MQTT over TLS |
| Drone at ground station (VPN) | HTTPS (TCP 443) papunta sa `vpn-connect.uavmatrix.com`, at UDP para sa WireGuard. Default na gumagamit ang Tailscale ng UDP 41641. |

Pinapayagan ito ng karamihan sa mobile network at office network. Kung nakasali na sa VPN ang mga device pero hindi magkaabot, tingnan ang [VPN connected pero hindi maabot ang drone](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/).

Kapag hindi direktang magkaabot ang dalawang device sa UDP, dumadaan ang trapiko nila sa mga public DERP relay server ng Tailscale sa HTTPS (TCP 443). Nananatili itong naka-encrypt mula dulo hanggang dulo, pero nagdadagdag ng delay ang relay, kaya payagan ang outbound UDP kung kaya mo.

Source: https://docs.uavmatrix.com/fil/fleet-manager/network/
