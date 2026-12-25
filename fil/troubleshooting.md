# Pag-troubleshoot

> Ayusin ang walang video, walang MAVLink heartbeat, problema sa modem at VPN, error sa license, at pag-pair sa Fleet Manager. Magsimula sa nakikita mo at sundan ang mga suriin.

Magsimula sa sintomas. Nakalista sa bawat page sa ibaba ang malamang na sanhi, ayon sa pagkakasunod-sunod na nangyayari sa field, kasama ang mga numbered na suriin na gumagamit ng eksaktong label mula sa interface ng UAVcast-Pro at Fleet Manager.

> **Tingnan muna ang dashboard**
>
> Buksan ang **Dashboard** sa UAVcast-Pro. Ibinubuod ng status card ang drone sa isang linya (**Normal ang lahat ng system**, o ang bilang ng problema at babala) at may row bawat isa para sa **Flight controller**, **Ground station**, **Cellular**, **VPN**, **RTK corrections**, **Video**, at **Suplay ng kuryente**. Kadalasan, ang unang pulang row ang dapat mong simulan.

![Dashboard ng UAVcast-Pro na may status card na nagpapakita ng 2 problema: GPS na walang fix at VPN na hindi konektado](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard → status card. Nagiging pula ang mga row na may problema at binibilang sa badge ng mga problema, dito ang GPS (walang fix) at VPN (hindi konektado).*

## Hanapin ang sintomas mo

| Ang nakikita mo | Malamang na sanhi | Pumunta sa |
| --- | --- | --- |
| Gumagana ang telemetry, pero itim ang video area sa QGroundControl o Mission Planner | Naka-off ang **I-enable ang Video** para sa ground station na iyon, mali ang IP, o firewall | [Walang video sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/) |
| Nagfa-freeze ang video, may grey na batik, o nahuhuli nang ilang segundo | Masyadong mataas ang bitrate para sa link, o masyadong malayo ang pagitan ng keyframe | [Putol-putol o nahuhuling video](https://docs.uavmatrix.com/fil/troubleshooting/choppy-or-delayed-video/) |
| Sinasabi ng pahinang Flight controller ang **Walang heartbeat**, **Naghihintay ng device** o **Tinutukoy ang baud rate** | Cable, wiring, port, o baud rate | [Walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/) |
| Ipinapakita ng UAVcast-Pro na **Konektado** ang flight controller, pero naghihintay pa rin ang GCS para sa koneksyon | Hindi ipinapadala ang telemetry sa GCS, o hindi nakikinig ang GCS | [Walang telemetry sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/) |
| **Walang available na camera** sa **Piliin ang Camera** | Nawawala ang CSI camera stack, ribbon cable, o hindi nakikita ang USB camera | [Hindi natukoy ang camera](https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/) |
| **Hindi wastong license key**, **Naabot na ang pinakamataas na bilang ng activation** o **Hindi na-activate ang license** | Maling key, walang bakanteng device slot, o walang internet | [Hindi mag-activate ang license](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/) |
| Ipinapakita ng modem ang signal at operator, pero walang nag-l-load | APN, network priority, o SIM data | [Naka-konekta ang modem pero walang internet](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/) |
| Hindi maabot ng browser ang `http://<device-ip>/` pagkatapos mag-install | Maling address, hindi tumatakbo ang service, o nabago ang port | [Hindi bumubukas ang web interface](https://docs.uavmatrix.com/fil/troubleshooting/web-interface-wont-open/) |
| Huminto ang installer sa error | 32-bit na OS, walang internet, o kulang na disk space | [Pumapalya ang pag-install](https://docs.uavmatrix.com/fil/troubleshooting/installation-fails/) |
| Sinasabi ng ZeroTier o Tailscale na konektado, pero hindi mo ma-ping o mabuksan ang drone | Hindi awtorisado ang member, maling network, o wala sa VPN ang GCS | [Konektado ang VPN pero hindi maabot ang drone](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/) |
| Hindi umaabot sa **Nagsi-stream ng mga correction** ang status ng NTRIP, o hindi kailanman umaabot sa **RTK fixed** ang fix | Mga setting ng caster, GGA, o receiver na hindi kayang mag-RTK | [Hindi dumarating ang RTK correction](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/) |
| **Masyadong mababa ang boltahe - gumamit ng mas malakas na power supply** o **Pinabagal (init o kuryente)** | Mahinang power supply o cable, sobrang init | [Undervoltage at throttling](https://docs.uavmatrix.com/fil/troubleshooting/undervoltage-and-throttling/) |
| Naka-**Offline** ang drone sa Fleet Manager | Walang internet ang drone, naka-block ang MQTT port, o kailangang i-pair muli | [Offline ang drone sa Fleet Manager](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/) |
| **Di-wastong pairing code**, **Nag-expire na ang pairing code na ito** o **Hindi pag-aari ng sinumang miyembro ng organisasyong ito ang lisensya** | Maling type o luma na ang code, o license na pag-aari ng taong nasa labas ng organisasyon | [Di-wastong o nag-expire na pairing code](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/) |

## Wala pa rin?

1. [Mangolekta ng mga log file](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/). Kasama sa download ang snapshot na `diagnostics.txt` ng mga setting at hardware mo, para hindi na kailangang itanong pa ito ng support.
2. Ipadala ang mga ito sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kasama ang bersyon ng UAVcast-Pro, ang hardware na gamit mo, at ang mga nasubukan mo na. Puwede ka ring magtanong sa [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Maikling sagot sa mga karaniwang tanong ay nasa [FAQ](https://docs.uavmatrix.com/fil/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/fil/troubleshooting/
