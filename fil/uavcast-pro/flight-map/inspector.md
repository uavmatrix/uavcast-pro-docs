# MAVLink Inspector

> Gamitin ang UAVcast-Pro MAVLink Inspector para makita ang bawat mensaheng galing sa flight controller kasama ang rate, system ID at component ID nito, at i-debug ang telemetry at mga injector.

Inililista ng Inspector ang bawat MAVLink message na natatanggap ng UAVcast-Pro, nakagrupo ayon sa sasakyan, kasama ang rate at ang pinakabagong field values nito. Gamitin ito para tiyaking ipinapadala ng flight controller ang inaasahan mo, para hanapin ang eksaktong field name ng isang mensahe, o para kumpirmahin na gumagawa ng mensaheng `NAMED_VALUE_FLOAT` ang isang [injector](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/injectors/). Buksan ang **Flight Map → Inspector**.

![MAVLink Inspector na may connection status at listahan ng mensahe para sa system 1, na nagpapakita ng mga pangalan ng mensahe, rate sa Hz at bilang](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Flight Map → Inspector na may mga mensahe mula sa flight controller (system 1) at nakabukas ang ATTITUDE.*

## Ang makikita mo

**Status ng MAVLink Connection** sa itaas: **Koneksyon**, **Sasakyan**, **GPS satellite**, **Kabuuang Mensahe** at **System ID**.

**Inspector ng Mensahe** sa ibaba: isang grupo bawat sasakyan (*Sasakyan (System ID: 1)*), at sa loob nito, isang row bawat mensahe na may:

- ang pangalan ng mensahe,
- **COMP**: ang component ID na nagpadala nito (1 = autopilot, 194 = default para sa mga injector),
- ang rate sa **Hz** at ang bilang ng mensaheng natanggap.

Buksan ang isang mensahe para makita ang mga field at kasalukuyang value nito.

## Mga karaniwang check

| Tanong | Hanapin |
| --- | --- |
| Nagpapadala ba ng data ang GPS? | `GPS_RAW_INT` sa 2 hanggang 10 Hz, at `GPS_RTK` kung gumagamit ka ng [RTK](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/ntrip-rtk/). |
| Bakit mabagal ang telemetry sa ground station? | Mababang rate sa `ATTITUDE`, `VFR_HUD` o `GLOBAL_POSITION_INT`. Itaas ang `SRx_` stream rate sa MAVLink port ng flight controller. |
| Gumagana ba ang injector ko? | `NAMED_VALUE_FLOAT` sa ilalim ng COMP 194 (o ang compid na itinakda mo). |

Kung nakasulat ang *Naghihintay ng mga mensahe...*, hindi konektado ang link sa flight controller. Tingnan ang [Flight controller](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/inspector/
