# Ikonekta ang flight controller

> Ikonekta ang Pixhawk o anumang ArduPilot o PX4 flight controller sa UAVcast-Pro sa pamamagitan ng USB o UART, may automatic na pag-detect ng port at baud rate, at live na pagsusuri ng koneksyon.

Binabasa ng UAVcast-Pro ang MAVLink mula sa flight controller mo (ArduPilot, PX4 o anumang ibang MAVLink autopilot) sa pamamagitan ng USB o UART (TELEM port), at ipinapasa ito sa bawat ground station na idadagdag mo. Kapag nakatakda sa **Automatic** ang **Port** at **Baud rate**, na default, hahanapin nito mismo ang flight controller, tatandaan ang gumana, at muling kukonekta pagkatapos ng reboot, USB glitch o huli nang pag-on ng kuryente. Makikita mo ito sa ilalim ng **Flight Controller → Koneksyon**.

![Pahina ng Flight Controller → Koneksyon na nagpapakitang Konektado, ang Pagsusuri ng koneksyon na may apat na pumasang hakbang, at ang MAVLink Inspector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flight Controller → Koneksyon na may USB link sa Pixhawk.*

## Ikonekta sa pamamagitan ng USB

1. Isaksak ang USB port ng flight controller sa companion computer gamit ang cable na may data.
2. Pumunta sa **Flight Controller → Koneksyon** at piliin ang **USB** sa ilalim ng **Uri ng link**.
3. Iwanan ang **Port** sa **Automatic**. Walang baud rate ang koneksyon sa USB.
4. Kapag ang status panel ay nagsasabing **Huminto ang link**, piliin ang **Kumonekta**.

Sa loob ng ilang segundo, magpapakitang **KONEKTADO** ang status kasama ang uri ng sasakyan at system ID, halimbawa *Konektado sa Quadrotor (system 1) sa ArduPilot fmuv2 (ttyACM0)*.

## Ikonekta sa pamamagitan ng TELEM port (UART)

1. I-wire ang TELEM port: flight controller **TX → RX** sa companion computer, **RX → TX**, at **GND → GND**. Huwag ikonekta ang 5 V kung may kanya-kanyang supply ang dalawang board.
2. Sa flight controller, itakda ang port sa MAVLink 2. Para sa TELEM2, `SERIAL2_PROTOCOL = 2`. Tandaan ang `SERIAL2_BAUD`.
3. Sa UAVcast-Pro, piliin ang **UART / Serial** sa ilalim ng **Uri ng link**.
4. Iwanan ang **Port** at **Baud rate** sa **Automatic**, o piliin ang port (sa Raspberry Pi, may markang **inirerekomenda** ang GPIO UART) at ang baud rate na tumutugma sa `SERIALx_BAUD`.
5. Piliin ang **Kumonekta** kung huminto ang link.

Agad na nagkakabisa ang mga pagbabago. Hindi mo kailangang i-restart ang kahit ano.

> **Automatic na baud rate**
>
> Sa automatic mode, sinusubukan ng UAVcast-Pro ang 57600, 115200, 921600, 1500000, 460800, 230400 at 500000 baud, at uunahin ang huling rate na gumana. Kapag huminto ang heartbeat nang 20 segundo habang may dumarating pa ring data (halimbawa pagkatapos mong palitan ang `SERIALx_BAUD`), muli itong maghahanap.

## Reference ng mga setting

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **Naka-enable ang link** | On | On, off | Ang Off ay nagpapalaya sa serial port at humihinto sa telemetry papunta sa lahat ng ground station. |
| **Uri ng link** | **USB** | **USB**, **UART / Serial** | Tinutukoy kung aling mga port ang hahanapin ng **Automatic**. |
| **Port** | **Automatic** | **Automatic**, isang nakitang port, **Custom path…** | Pinipili ng Automatic ang stable na `/dev/serial/by-id/…` path at sinusundan ang device kung magbago ang numero nito. Tumatanggap ang Custom path ng kahit anong device, gaya ng `/dev/ttyAMA0`. Ang mga port na ginagamit ng ibang program ay magpapakitang *ginagamit ng …*. |
| **Baud rate** | **Automatic** | **Automatic** o fixed na rate | Hindi ginagamit sa USB. Dapat tumugma sa `SERIALx_BAUD` kapag fixed. |

## Basahin ang status panel

| Estado | Ibig sabihin |
| --- | --- |
| **Konektado** | May dumarating na heartbeat. Ang **Nakakonekta nang**, **Huling heartbeat** at **Auto-reconnect** ang nagpapakita ng kalusugan ng link. |
| **Naghihintay ng device** | Hindi umiiral ang port. Naka-unplug, walang kuryente, o nagbo-boot pa ang flight controller. |
| **Tinutukoy ang baud rate** | Sinusubukan ang mga baud rate (*Sinusubukan ang 115200 baud (2 sa 7)*). |
| **Walang heartbeat** | Bukas ang port pero walang valid na MAVLink na dumarating: maling baud rate, nagpalitan ang TX at RX, o hindi naka-set sa MAVLink ang port. |
| **Muling kumokonekta** | Bumagsak ang link at kusa itong bumabalik. |
| **Naghahanap** | Sinusuri ng **Auto-detect** ang bawat port at bilis. Maaaring abutin ito ng hanggang isang minuto. |
| **Naka-off** / **Nakahinto** | Naka-off o huminto ang link. Piliin ang **Kumonekta**. |

### Pagsusuri ng koneksyon

Sinusundan ng card na **Pagsusuri ng koneksyon**, na nag-a-update kada segundo, ang data mula sa wire hanggang sa ground station. Ang unang row na hindi berde ang problema:

1. **Nakasaksak ang flight controller** (USB) o **Available ang serial port** (UART). Ang *Hindi natukoy* ay kadalasang nangangahulugang charge-only na USB cable o walang kuryente.
2. **Signal sa wire**: may mga byte na dumarating sa port.
3. **Nababasang data ng flight controller**: nade-decode ang mga byte bilang MAVLink. Ang *% damaged* ay nagtuturo sa maluwag o mahabang wire, nawawalang ground, o ingay mula sa mga power cable.
4. **Sumasagot ang flight controller**: may mga heartbeat mula sa sasakyan.
5. **Nagpapadala sa ground station**: mga packet bawat segundo sa bawat naka-enable na destination, o *Walang naka-set up na ground station*.

### Auto-detect

Ipinapahinto ng **Auto-detect** ang link, nakikinig sa bawat serial port sa bawat baud rate, sine-save ang port at bilis na nakita nito, at sinisimulan ang link gamit ang mga iyon. Gamitin ito kapag hindi mo alam kung aling port o baud rate ang gamit ng flight controller. Inililista ng **Ipakita ang mga sinubukan** ang bawat pagsubok.

## Panel ng Mavlink Inspector

Ipinapakita ng kanang column ang live na estado ng sasakyan: koneksyon, **Impormasyon ng GCS Failsafe**, **Impormasyon ng Sasakyan** (uri, controller, flight mode, naka-arm), **Status ng Baterya**, **Impormasyon ng GPS** at flight data. Kung ipinapakita ng panel ang **Babala - Naka-disable ang Failsafe**, walang GCS failsafe ang flight controller. I-enable ito (`FS_GCS_ENABLE` sa ArduPilot) bago lumipad sa cellular link.

## Seguridad: walang bukas na telemetry port

Hindi tumatanggap ng papasok na telemetry connection ang UAVcast-Pro. Naka-off ang TCP server sa port 5760 na karaniwang binubuksan ng mavlink-router. Kaya ang mga ground station lang na idinagdag mo sa [Ground Control Stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) ang nakakatanggap ng telemetry, at habang naka-on lang ang **I-enable ang Telemetry**.

> **Galing sa mas lumang bersyon**
>
> Ang mga mas naunang bersyon ay default sa `/dev/ttyACM0` sa 57600 baud, at tumatanggap ng TCP connection sa port 5760. Mula sa v6.4.3, lilipat ang bawat device sa **Automatic** nang isang beses, at uunahin ang dating port at baud. Mula sa v6.5.0, sarado na ang TCP 5760: idagdag ang PC mo bilang ground station at kumonekta sa pamamagitan ng UDP sa halip.

## Kaugnay

- [NTRIP / RTK corrections](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injectors: ipadala ang sarili mong sensor data sa MAVLink](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/injectors/)
- [Ground control stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/)
- [Pag-troubleshoot: walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/
