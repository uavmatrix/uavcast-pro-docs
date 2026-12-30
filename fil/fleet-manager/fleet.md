# Fleet

> Ipinapakita ng pahina ng Fleet ang bawat UAV sa organisasyon na may live na status, baterya at huling check-in, at dito mo ipina-pair ang mga drone at binubuksan ang mga control.

**Fleet** (sa sidebar na **Pamamahala ng Fleet → Fleet**) ay naglilista ng bawat UAV sa napiling organisasyon. Real-time ang update nito, kaya puwede mo itong iwanang bukas sa wall screen katabi ng [mapa](https://docs.uavmatrix.com/fil/fleet-manager/map/).

![Pahina ng Fleet na may grid ng mga card ng UAV na nagpapakita ng online at offline na status, baterya at huling nakita](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Pahina ng Fleet na may 46 na UAV: mga ONLINE na card na may antas ng baterya, at mga madilim na OFFLINE na card na may oras ng Huling nakita.*

## Mga card ng UAV

Nasa header ang **Mga UAV (n)**. Ipinapakita ng bawat card ang:

- **Pangalan** at status badge: **ONLINE**, **OFFLINE** o **NAGPE-PAIR**.
- **Baterya** sa porsiyento. Nagiging dilaw ito kapag mababa sa 50 % at pula kapag mababa sa 20 %.
- **Huling nakita**, bilang relatibong oras. Madilim ang mga offline na card.
- **Kailangang i-pair muli**, kapag kailangang i-pair ulit ang drone (tingnan ang [I-re-pair ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Ituturing na offline ang drone kapag **20 segundo** nang walang mensahe mula sa UAVcast-Pro, na nagpapadala ng heartbeat bawat 5 segundo.

May dalawang button ang bawat card:

- **Mga operasyon** ang nagbubukas ng [control panel](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-control/): flight mode, i-arm at i-disarm, misyon.
- **Mga detalye** ang nagbubukas ng [pahina ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/): live telemetry, terminal, log, mga aksyon sa system, palitan ang pangalan at alisin.

## Mga button sa pahina

- **I-pair ang device** ang nagsisimula ng [pairing wizard](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/). Owner at Admin lang ang puwede.
- **I-refresh** para i-reload ang listahan.
- **Kailangan mo ng mas maraming device?** → **Tingnan ang mga plan** ang nagbubukas ng UAVmatrix store, kung saan ka bumibili ng mas maraming license ng UAVcast-Pro. Tingnan ang [License](https://docs.uavmatrix.com/fil/fleet-manager/licenses/).

## Banner ng re-pair

Kapag may isa o higit pang drone na gumagamit ng mas lumang connection certificate, may banner sa itaas na nagsasabing **n UAV ang kailangang i-re-pair**. I-re-pair ang bawat nakalistang drone nang isang beses; pinananatili nito ang pangalan at history nito. Tingnan ang [I-re-pair ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Pahina ng Fleet na may re-pair banner at mga badge na Kailangang i-pair muli sa dalawang card](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Pahina ng Fleet na may banner na 2 UAV ang kailangang i-re-pair at ang badge na Kailangang i-pair muli sa dalawang apektadong card.*

## Mga tip para sa malalaking fleet

- **Pangalanan ang mga drone para sa mapa.** Lumalabas ang mga pangalan sa mga label ng mapa at sa mga listahan ng binding. Mas mainam ang tail number o role (gaya ng "Inspection-07") kaysa sa default na hostname. Palitan ang pangalan mula sa pahina ng UAV.
- **Bigyan ng sariling kulay ang bawat drone.** Awtomatikong nagtatalaga ang Fleet Manager ng kulay mula sa 24 na kulay. Magtakda ng nakapirming kulay sa control panel (**Palitan ang kulay sa mapa**) para sa mga drone na dapat agad makilala ng team mo.
- **Gumamit ng mga organisasyon para paghiwalayin ang mga customer.** Iisang organisasyon lang ang kinabibilangan ng bawat drone. Kung nagseserbisyo ka ng ilang customer na dapat ang sarili nilang drone lang ang makita, bigyan ang bawat isa ng sariling organisasyon.

Source: https://docs.uavmatrix.com/fil/fleet-manager/fleet/
