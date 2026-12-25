# Mga NTRIP / RTK correction

> I-stream ang RTCM3 correction mula sa NTRIP caster sa pamamagitan ng 4G/LTE papunta sa flight controller para sa RTK Fixed positioning. Caster, mountpoint, VRS at GGA settings.

May built-in na NTRIP client ang UAVcast-Pro. Kumokonekta ito sa NTRIP v1 o v2 caster sa pamamagitan ng internet link ng drone, tumatanggap ng mga RTCM3 correction, at ipinapasa ang mga ito sa flight controller bilang MAVLink `GPS_RTCM_DATA`. Ganito rin ang ginagawa ng “Inject GPS” ng Mission Planner, pero mula mismo sa drone. Hindi mo kailangan ng ground station o base station sa lugar. Buksan ito sa ilalim ng **Flight Controller → NTRIP / RTK**.

## Bago ka magsimula

- Isang GPS na kayang mag-RTK sa flight controller: multi-frequency na carrier-phase receiver gaya ng u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ o Septentrio Mosaic. Binabalewala ng karaniwang M8/M10 GPS ang mga correction.
- Isang account sa NTRIP caster: pambansang CORS network, komersyal na serbisyo (Trimble, Hexagon, Topcon at iba pa), o [RTK2go](http://rtk2go.com/). Kailangan mo ang host, port, mountpoint, at karaniwan ay username at password.
- May internet ang drone at nakakonektang flight controller.

## Mag-set up ng NTRIP client

1. Pumunta sa **Flight Controller → NTRIP / RTK**.
2. Sa ilalim ng **Caster**, ilagay ang **Host ng caster** (halimbawa `ntrip.example.com`) at ang **Port** (`2101` para sa karamihan ng caster).
3. Ilagay ang **Username** at **Password** sa ilalim ng **Authentication**. Piliin ang **Subukan ang koneksyon** para suriin ang mga ito: *Tinanggap ng caster ang mga credential.*
4. Piliin ang **I-browse ang mga mountpoint**, pumili ng pinakamalapit sa listahan, at piliin ang **Piliin**. O i-type ito sa **Mountpoint**.
5. Kung ang mountpoint ay VRS o “nearest base” stream (may markang **Kailangan** ang column na **NMEA**), panatilihing naka-on ang **Ipadala ang GGA upstream**.
6. I-on ang **I-enable ang NTRIP client**.

Nagiging **Nagsi-stream ng mga correction** ang **Status** card at ipinapakita ang **Kabuuang natanggap**, **Throughput**, **Huling RTCM frame** at **Mga kamakailang uri ng message**. Kapag malinaw ang langit, lilipat ang **RTK fix ng flight controller** mula sa **3D fix** papunta sa **RTK float** at saka sa **RTK fixed**, karaniwang sa loob ng isa o dalawang minuto.

![Tab na NTRIP / RTK na may status panel na nagpapakitang Naka-disable at zero ang mga counter, at ang card ng GPS quality](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flight Controller → NTRIP / RTK bago mag-set up ng caster: status na Naka-disable, mga counter na zero, at walang GPS fix.*

## Reference ng mga setting

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **I-enable ang NTRIP client** | Off | On, off |  |
| **Host ng caster** | walang laman | hostname o IP | Kailangan. |
| **Port** | `2101` | 1–65535 | May ilang TLS caster na gumagamit ng 2102 o 443. |
| **Mountpoint** | walang laman | pangalan ng mountpoint ng caster | Kailangan. Gamitin ang **I-browse ang mga mountpoint** para basahin ang sourcetable ng caster. |
| **Gumamit ng TLS (HTTPS)** | Off | On, off | Para sa mga caster na nangangailangan ng TLS. Karamihan sa mga public caster ay plain TCP. |
| **Username** / **Password** | walang laman |  | Iwanang blangko para sa anonymous na caster. Ang RTK2go ay gumagamit ng totoong email address bilang username at walang password. |
| **Ipadala ang GGA upstream** | On | On, off | Ipinapadala ang posisyon mo bilang NMEA `$GPGGA`, para makagawa ng correction ang VRS at nearest-mountpoint caster para sa lokasyon mo. |
| **Agwat ng pagpapadala (segundo)** | `10` | segundo | Gaano kadalas ipinapadala ang GGA. |
| **Pinagmulan ng posisyon** | **Live na posisyon mula sa flight controller** | **Live na posisyon mula sa flight controller**, **Nakapirming manu-manong posisyon** |  |
| **Latitude** / **Longitude** / **Altitude (m)** | `0` |  | Manual na posisyon. Ginagamit din bilang fallback hanggang magkaroon ng GPS fix ang flight controller. |

## Basahin ang GPS quality card

Ipinapakita ng **Kalidad ng GPS** ang live na fix mula sa flight controller, kasama ang sukat na hindi umaasa sa sariling tantiya ng receiver:

- **Uri ng fix** at **Satellite**.
- **Horizontal na katumpakan** at **Vertical na katumpakan**: ang sariling tantiya ng receiver.
- **Katatagan ng posisyon (1σ)**: gaano kalaki ang aktwal na galaw ng posisyon habang nakatayo ang drone, sinusukat sa maikling window. Nagpapakita ito ng **Gumagalaw** habang lumilipad.
- **Huling correction**: oras mula nang maipasa ang huling RTCM frame. Kapag patuloy itong tumataas, huminto na ang mga correction.

Kapag nakita mo ang **Walang estado ng RTK mula sa receiver**, hindi pa nag-uulat ng RTK status ang flight controller. Kadalasan, hindi kayang mag-RTK ang GPS. Ipinapasa pa rin ang mga correction.

## Sa cellular link

Maliit ang mga correction (karaniwang 1 hanggang 5 kbit/s), kaya madali silang kasya sa tabi ng telemetry at video. Pagkatapos ng maikling pagkawala ng internet, muling kumokonekta ang client sa loob ng ilang segundo. Kapag tahimik ang koneksyon sa caster, natutukoy ito sa loob ng 15 segundo at muling binubuksan.

Ipinapakita ng [Dashboard](https://docs.uavmatrix.com/fil/uavcast-pro/dashboard/) ang estado ng client sa row na **RTK corrections**.

## Pag-troubleshoot

| Sintomas | Tingnan |
| --- | --- |
| Status na **Error**, at ipinapakita ng **Tugon ng caster** ang `401` | Maling username o password, o hindi pinapayagan ang account sa mountpoint na ito. |
| **Konektado**, pero walang RTCM frame | Kailangan ng mountpoint ang GGA. I-on ang **Ipadala ang GGA upstream** at siguraduhing may 3D fix ang flight controller, o magtakda ng manual na posisyon. |
| Dumarating ang RTCM, pero nananatili sa **3D fix** ang fix | Hindi kayang mag-RTK ang GPS, o hindi tugma ang mga GNSS system ng mountpoint sa receiver mo. Tingnan ang column na **GNSS** sa sourcetable. |
| **RTK float**, hindi kailanman **RTK fixed** | Masyadong malayo ang base (layunin ang mas mababa sa 20 hanggang 30 km), mahina ang tanaw sa langit, o multipath. Subukan ang mas malapit na mountpoint. |

Ipinapakita ng **Log ng serbisyo ng NTRIP** sa ibaba ng page ang bawat koneksyon, muling koneksyon, at tugon ng caster.

Iba pang pagsusuri: [Hindi dumarating ang RTK corrections](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/ntrip-rtk/
