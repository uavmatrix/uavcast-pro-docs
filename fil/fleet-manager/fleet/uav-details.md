# Mga detalye ng UAV

> Ipinapakita ng pahina ng drone sa Fleet Manager ang live telemetry at kalusugan ng companion computer, SSH terminal at MAVLink log, at reboot o pagtanggal.

May sariling pahina ang bawat drone. Buksan ito gamit ang **Mga detalye** sa card ng [Fleet](https://docs.uavmatrix.com/fil/fleet-manager/fleet/), mula sa dashboard, o gamit ang **Tingnan ang UAV** sa dulo ng pag-pair.

Ipinapakita ng header ang pangalan, live na status badge, **Kailangang i-pair muli** kung kailangan, ang organisasyon, ang **ID** ng device at ang **Huling nakita**. Nakakakuha rin ng **Palitan ang pangalan** at **Alisin** ang Owner at Admin.

May apat na tab ang pahina: **Overview**, **Terminal**, **Mga log** at **Mga aksyon**.

## Overview

Live na data, itinutulak sa browser habang dumarating.

![Tab na Overview ng mga detalye ng UAV na may card na UAVcast Application at card na MAVLink / Flight Controller](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Tab na Overview ng isang armed na VTOL sa AUTO: card na UAVcast Application na may Temp ng CPU, CPU, Memory at Disk, at card na MAVLink / Flight Controller na may baterya, GPS, altitude at heading.*

Inilalarawan ng **UAVcast Application** ang companion computer: estado ng koneksyon (**Konektado**, **Naghihintay ng data...** o **Kumokonekta...**), **Hostname**, **Uptime**, **Temp ng CPU**, **CPU**, paggamit ng **Memory** at **Disk**, ang mga serbisyo ng UAVcast-Pro at ang estado ng mga ito, at ang network address ng drone (LAN at VPN). May mga button din ito para [buksan nang remote ang UAVcast-Pro](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-uavcast/): **Buksan sa proxy** at, kapag nasa VPN ang drone, **Buksan sa VPN**.

**MAVLink / Flight Controller** ang nagpapakita ng iniulat ng flight controller: **NAKA-ARM** o **NAKA-DISARM**, mga flag na **FAILSAFE** at **GCS Failsafe**, **Baterya**, **GPS** (mga satellite at fix), **Altitude** at **Heading**.

> **Bantayan ang Temp ng CPU sa mainit na araw**
>
> Bumabagal ang Raspberry Pi na sobrang init, at ang video ang unang naaapektuhan. Kung tumataas ang **Temp ng CPU** habang lumilipad, tingnan ang [Undervoltage at throttling](https://docs.uavmatrix.com/fil/troubleshooting/undervoltage-and-throttling/).

### Mga konektadong ground station

Sa ibaba ng mga card, inililista ng **Mga konektadong ground station** ang mga ground station na tumatanggap ng stream ng drone na ito, na may mga switch na **Video** at **Telemetry** at mga button na **I-pause** / **Ituloy**. Ang **Magdagdag ng GCS** (Owner at Admin) ay nagkakabit ng isa pang ground station sa drone na ito. Gumagawa ito ng parehong stream binding gaya ng sa **Network → Mga stream binding**, gamit ang susunod na libreng port sa ground station na iyon, at ipinapadala ang bagong destination sa drone. Tingnan ang [Mga stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/).

## Terminal

Isang SSH session sa browser papunta sa companion computer, sa naka-encrypt na koneksyon ng Fleet Manager. Walang kailangang port forwarding at VPN. Owner at Admin lang. Dapat online ang drone.

Piliin ang **Kumonekta** para magbukas ng shell. Ang mga quick-command button ay nagpapatakbo ng karaniwang check para sa iyo: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` at `ps aux`. Isinasara ng **Idiskonekta** ang session.

![Tab na Terminal na may SSH session na nagpapakita ng output ng df -h at mga quick command button](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Tab na Terminal na nakakonekta sa isang field drone, pagkatapos patakbuhin ang quick command na df -h.*

> **Ito ay live na shell sa aircraft**
>
> Totoong shell ang terminal sa companion computer. Ang pag-restart ng mga serbisyo o network habang nasa himpapawid ang drone ay maaaring putulin ang telemetry at video. Gamitin ito sa lupa, maliban kung alam mo ang ginagawa ng isang command.

## Mga log

Live na view ng telemetry at heartbeat na mensaheng ipinapadala ng drone sa Fleet Manager, may mga filter na **Telemetry** at **Heartbeat**, **Auto-scroll**, **I-pause** at i-clear. Sine-save ng **I-download ang mga log** ang nasa screen sa text file (`mavlink-log-<id>-<time>.txt`), na kapaki-pakinabang na i-email sa support kasama ang ticket number mo (larawan lang ang tinatanggap ng ticket).

Live log ito, hindi archive ng flight log. Nag-iimbak ang Fleet Manager ng telemetry para sa [History ng lipad](https://docs.uavmatrix.com/fil/fleet-manager/map/flight-history/), pero hindi nito iniimbak o ini-export ang DataFlash o mga `.tlog` file. Nananatili ang mga ito sa flight controller at sa software ng ground station mo.

![Tab na Logs na may gumugulong na listahan ng telemetry at heartbeat na entry at mga switch na Telemetry, Heartbeat at Auto-scroll](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Tab na Logs na naglalabas ng tuloy-tuloy na mga entry ng TELEMETRY at HEARTBEAT, na naka-on ang Telemetry, Heartbeat at Auto-scroll.*

## Mga aksyon

May **Mga aksyon sa system** ang drone: **I-reboot** (i-restart ang companion computer) at **I-shutdown** (patayin ang companion computer). Dapat online ang drone para sa dalawa. Para kumpirmahin, ita-type mo ang pangalan ng aksyon.

Sa companion computer lang kumikilos ang mga ito, hindi sa flight controller. Hindi na mababawi nang remote ang shutdown: may kailangang mag-power cycle sa drone nang personal.

![Tab na Mga aksyon na may card na Mga aksyon sa system at mga button na I-reboot at I-shutdown](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Tab na Mga aksyon na may bukas na dialog ng Confirm Reboot, na humihingi na i-type ang reboot para kumpirmahin.*

## Palitan ang pangalan

Piliin ang **Palitan ang pangalan**, ilagay ang bagong pangalan sa **I-edit ang UAV** at i-save. Nagsi-sync ang pangalan sa UAVcast-Pro kapag online ang drone.

## Alisin

Binubura ng **Alisin** ang drone sa organisasyon at ina-unpair ito. Tingnan ang [I-re-pair, alisin o ilipat ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/
