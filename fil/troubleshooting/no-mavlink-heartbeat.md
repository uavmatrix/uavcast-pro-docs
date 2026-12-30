# Walang MAVLink heartbeat mula sa flight controller

> Nagpapakita ang UAVcast-Pro ng Walang heartbeat o Naghihintay ng device? Suriin ang USB cable, TELEM wiring, SERIAL protocol at baud rate, saka gamitin ang Auto-detect.

Ipinapakita ng **Flight controller → Koneksyon** page ang **Walang heartbeat**, **Naghihintay ng device**, **Tinutukoy ang baud rate**, o **Naghahanap**, at hindi kailanman nagiging berde ang row na **Flight controller** sa dashboard. Hindi pa naririnig ng UAVcast-Pro ang flight controller.

Ang page ay may live na **Pagsusuri ng koneksyon** na sinusubok ang bawat hakbang kada segundo at ipinapaliwanag ang unang problemang nahanap nito. Basahin muna iyon: kadalasan ay mas mabilis ito kaysa sa page na ito.

![Card na Pagsusuri ng koneksyon na may apat na row: nakasaksak ang flight controller, nababasang data ng flight controller, sumasagot ang flight controller, at nagpapadala sa ground station](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Ang Pagsusuri ng koneksyon sa gumaganang link: pumasa ang lahat ng apat na hakbang. Kapag pumalya ang link, minamarkahan at ipinapaliwanag ang unang hakbang na pumalya.*

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Naghihintay ng device, o Nakasaksak ang flight controller: Hindi natukoy | Walang data cable, o hindi pinapagana ang board | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/#check-1) |
| May signal sa wire, pero walang nababasang data | Maling baud rate, nagpalit ang TX/RX, o hindi naka-MAVLink ang port | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Nagpapakita ang nababasang data ng mataas na % damaged | Maluwag o mahabang wire, kulang na ground, o electrical noise | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Ipinapakitang ginagamit na ng ibang program ang port | May ibang program na humahawak sa serial port | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Naka-off o Huminto ang status | Naka-off ang link | [Pagsusuri 5](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Suriin 1: Nakikita ba ang flight controller?

**Sa USB:**

1. Tiyaking pinapagana ang flight controller at nakakonekta ang USB cable nito sa companion computer.
2. Subukan ang ibang cable. Maraming USB cable ang pang-charge lang at walang dalang data. Kung umiilaw ang board pero **Nakasaksak ang flight controller** ay nagsasabing **Hindi natukoy**, kadalasang ang cable ang sanhi.
3. Sa ilalim ng **Uri ng link**, piliin ang **USB** at iwanang **Automatic** ang **Port**. Hahanapin ng Automatic ang flight controller at susundan ito kung magbago ang device number.

**Sa TELEM port (UART / Serial):**

1. Sa ilalim ng **Uri ng link**, piliin ang **UART / Serial**.
2. Tingnan ang wiring: flight controller **TX → RX** sa companion computer, **RX → TX**, at **GND → GND**. Karaniwang sanhi ang nawawalang ground wire.
3. Huwag kailanman paganahin ang Raspberry Pi mula sa TELEM port. Bigyan ito ng hiwalay na power.

> **Serial port ng Raspberry Pi**
>
> Ini-enable ng installer ang UART ng Pi at tinatanggal ang serial console sa `cmdline.txt`. Sa Pi 3, 4, o Zero 2 W, dinidisable din nito ang Bluetooth para libre ang buong UART. Kung ni-install mo ulit ang OS pagkatapos ng UAVcast-Pro, patakbuhin ulit ang installer.

## Suriin 2: Itugma ang mga setting ng port sa flight controller

Sa TELEM port, dapat magsalita ang flight controller ng MAVLink sa bilis na pinakikinggan ng UAVcast-Pro. Hindi gumagamit ng baud rate ang mga koneksyon sa USB.

1. Ikonekta ang flight controller sa Mission Planner o QGroundControl sa pamamagitan ng USB.
2. Buksan ang kumpletong listahan ng parameter at hanapin ang serial port na kinabitan mo: `SERIAL1` para sa TELEM1, `SERIAL2` para sa TELEM2.
3. Itakda ang `SERIALx_PROTOCOL` sa `2` (MAVLink2). I-write ang mga parameter at i-reboot ang flight controller.
4. Tandaan ang `SERIALx_BAUD`. Sa UAVcast-Pro, iwanang **Automatic** ang **Baud rate**, o piliin ang parehong value.

Sa **Automatic**, sinusubukan ng UAVcast-Pro ang 57600, 115200, 921600, 1500000, 460800, 230400, at 500000 baud, at tinatandaan ang rate na gumana. Ipinapakita ng status ang *Trying … baud (n of 7)* habang naghahanap ito.

> **Hayaang hanapin ng UAVcast-Pro para sa iyo**
>
> Pindutin ang **Auto-detect**. Pansamantalang ihihinto nito ang link, makikinig sa bawat port at baud rate, at saka sine-save ang nahanap nito. Maaaring abutin ito ng hanggang isang minuto. Kung nagsasabi ito ng **Walang nahanap na flight controller**, buksan ang **Ipakita ang mga sinubukan** para makita ang bawat port at bilis na sinubukan nito.

## Suriin 3: Sirang data

Kapag nagpapakita ang **Nababasang data ng flight controller** ng porsyento na *damaged*, dumarating ang mga byte pero sira. Karaniwan itong dahil sa maluwag o mahabang wire, kulang na ground wire, o ingay mula sa motor at power cable.

- Ipasok muli nang maayos ang mga connector at paikliin ang cable.
- Ilayo ang mga signal wire sa ESC at battery lead.
- Subukan ang mas mababang `SERIALx_BAUD`, halimbawa 57600 o 115200.

## Suriin 4: Ginagamit na ang port

Minamarkahan ng listahan ng **Port** ang mga port na hawak na ng ibang program (*ginagamit ng …*). Ihinto ang program na iyon, halimbawa MAVProxy o pangalawang router na sinimulan mo mismo, o pumili ng ibang port.

## Suriin 5: Naka-on ba ang link?

Sa itaas ng page, dapat naka-on ang **Naka-enable ang link**. Kung nagsasabi ang status ng **Huminto ang link**, pindutin ang **Kumonekta**. Agad na nagkakabisa ang mga setting, nang walang restart.

## Hindi pa rin may heartbeat?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **Mavlink Manager**. Nasa kasamang `diagnostics.txt` ang mga serial device, kung sino ang humahawak sa mga ito, at ang mga USB at power event mula sa kernel, na kailangan ng support para sa mga problema sa link.

Kapag ipinapakita na ng flight controller ang **Konektado** pero naghihintay pa rin ang ground station mo, pumunta sa [Walang telemetry sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/).

Kaugnay: [Koneksyon ng flight controller](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/) · [Mga kinakailangan sa hardware](https://docs.uavmatrix.com/fil/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/
