# Walang telemetry sa QGroundControl o Mission Planner

> Nakakonekta ang flight controller sa UAVcast-Pro pero patuloy na naghihintay ang QGroundControl o Mission Planner? Suriin ang I-enable ang Telemetry, ang IP, UDP 14550 at VPN.

Ipinapakita ng UAVcast-Pro na **Konektado** ang flight controller, pero sinasabi ng QGroundControl na *Waiting for vehicle connection*, o nagta-timeout ang Mission Planner na may *No heartbeat packets received*. Naririnig ng drone ang flight controller; hindi lang nakakarating ang telemetry sa ground station mo.

Kung mismong ipinapakita ng UAVcast-Pro ang **Walang heartbeat**, ayusin muna iyon: [Walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/).

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Dashboard: Walang naka-set up o Hindi nagpapadala ang ground station | Walang destination, o naka-off ang I-enable ang Telemetry | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Sinasabi ng dashboard na nagpapadala, pero walang nakikita ang GCS | Maling IP, firewall, o ibang port ang pinapakinggan ng GCS | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Gumana sa Wi-Fi, walang nangyari sa 4G | Lokal na IP ang destination sa halip na VPN IP | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Dati nakakakonekta sa TCP 5760, tumigil pagkatapos ng update | Isinara ang TCP 5760 sa v6.5.0 | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Nagpapakita ang telemetry, pero hindi gumagana ang mga command at pagpalit ng mode | Naka-on ang Read only para sa destination na ito | [Pagsusuri 5](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Suriin 1: Ipinapadala ba ang telemetry?

1. Buksan ang **Dashboard** at basahin ang row na **Ground station** sa status card.

   - **Walang naka-set up**: walang destination. Magdagdag ng isa sa hakbang 2.
   - **Hindi nagpapadala**: may destination pero walang lumalabas.
   - **Nagpapadala sa … · n packets/s**: lumalabas ang telemetry sa drone. Pumunta sa suriin 2.

2. Pumunta sa **Mga ground station**. Pindutin ang **Magdagdag ng Destination** kung walang laman ang listahan.

3. Sa card ng computer mo, i-on ang **I-enable ang Endpoint** at **I-enable ang Telemetry**. Parehong naka-off ang video at telemetry sa bagong destination.

4. Ilagay ang IPv4 address ng computer sa **Destination IP o Host**, at iwanan ang **Telemetry port** sa `14550`.

![Seksyon ng telemetry ng destination na naka-on ang I-enable ang Telemetry at naka-off ang Read only](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Mga ground station: destination na naka-on ang I-enable ang Telemetry.*

> **Nilalaktawan ang mga di-wastong address**
>
> Mga IPv4 address lang gaya ng `192.168.1.10` ang tinatanggap ng UAVcast-Pro. Kapag sinubukan mong i-save ang hostname, makakakuha ka ng *Maglagay ng wastong IPv4 address, halimbawa 192.168.1.10.* Ang address na nawawala o hindi wasto ay hindi isinasama sa telemetry router, at inililista ito ng **Pagsusuri ng koneksyon** sa Flight controller page.

## Suriin 2: Siguraduhing nakikinig ang ground station

Ipinapadala ng UAVcast-Pro ang MAVLink sa UDP papunta sa address at port na itinakda mo. Dapat nakikinig ang ground station sa port na iyon.

- **QGroundControl** ay nakikinig sa UDP 14550 bilang default. Kung binago mo ang **Telemetry port**, magdagdag ng UDP comm link sa parehong port sa **Application Settings → Comm Links**.
- **Mission Planner**: piliin ang **UDP** sa connection drop-down sa kanang itaas, pindutin ang **Connect**, at tanggapin ang port `14550`.
- Isang program lang ang puwedeng makinig sa isang port. Isara ang MAVProxy, pangalawang QGroundControl, o anumang tool na maaaring humawak sa 14550.
- Payagan ang incoming UDP 14550 sa firewall. Nasa [Walang video, suriin 3](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-3) ang mga command.

## Suriin 3: Gamitin ang VPN address sa cellular

Sa 4G, hindi maaabot ng drone ang local address gaya ng `192.168.1.20`. Ilagay ang VPN address ng computer mo (VPN ng Fleet Manager, Tailscale, o ZeroTier) sa **Destination IP o Host**.

Mula sa computer, i-ping ang VPN address ng drone. Kung pumalya ang ping, ang VPN ang problema: tingnan ang [Konektado ang VPN pero hindi maabot ang drone](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/).

## Suriin 4: Hindi na gumagana ang TCP 5760

Mula v6.5.0, hindi tumatanggap ng TCP connection sa port 5760 ang telemetry router, kaya ang mga ground station na idinagdag at in-on mo lang ang makakatanggap ng data. Kung dati kang kumokonekta sa Mission Planner sa TCP 5760, idagdag ang computer mo bilang destination at kumonekta sa UDP sa halip.

## Suriin 5: Hindi pinapansin ang mga command

Kung nagpapakita ang telemetry pero walang nangyayari sa pag-arm, pagpalit ng mode, o pag-upload ng mission, tingnan ang **Read only** sa destination na iyon. Hinaharangan ng Read only ang lahat ng magbabago sa sasakyan (command, pagpalit ng mode, at pagsusulat ng parameter at mission), kaya makakapanood lang ang ground station. Naaangkop ito mula UAVcast-Pro 6.5.3; sa mas naunang bersyon, hindi hinaharangan ng Read only ang pagsusulat ng parameter. Maaaring magpakita ng babala ang ilang ground station sa mode na ito, dahil may ilang request nilang hindi nasasagot.

## Hindi pa rin may nakikita?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **Mavlink Manager** at ipadala ang mga ito sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Banggitin kung aling ground station ang gamit mo at ang IP address nito.

Kaugnay: [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) · [Mga port at protocol](https://docs.uavmatrix.com/fil/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/
