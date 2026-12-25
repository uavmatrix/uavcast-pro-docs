# Hindi dumarating ang RTK correction

> Nakaipit sa Kumokonekta ang NTRIP, walang naipasang RTCM, o walang RTK fixed? Suriin ang caster host, port, mountpoint, credential, GGA upstream, at ang GPS receiver.

Sa ilalim ng **Flight controller → NTRIP / RTK**, hindi umaabot sa **Nagsi-stream ng mga correction** ang status, nananatiling zero ang **Mga RTCM message na naipasa**, o dumadaloy ang correction pero hindi lumalampas ang flight controller sa **3D fix** o **RTK Float**.

May apat na link ang kadena: internet → caster → UAVcast-Pro → flight controller → GPS receiver. Hanapin ang unang bahaging pumuputol.

![Tab na NTRIP / RTK na may status panel, mga counter, linya ng caster response, at card na Kalidad ng GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Flight controller → NTRIP / RTK sa unit na walang naka-configure na caster: naka-Disable ang status, zero ang mga counter, at walang laman ang Caster response. Maayos kapag Nagsi-stream ng mga correction ang status, 200 ang caster response, at tumataas ang mga counter.*

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Status na Kumokonekta o Error, walang caster response | Maling host o port, hindi tugmang TLS, o walang internet | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Caster response na 401 Unauthorized | Maling username, password, o mountpoint | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Sinasabi ng log ang caster returned sourcetable | Mali ang pangalan ng mountpoint | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Nakakonekta pero walang RTCM data, paulit-ulit na kumokonekta kada ilang segundo | Kailangan muna ng caster ang GGA position | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| Naipasa ang RTCM, nananatili sa 3D fix ang fix | Putol ang link ng flight controller, o hindi kayang mag-RTK ng receiver | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK Float, pero hindi kailanman RTK Fixed | Nakikitang langit, layo sa base, o oras | [Pagsusuri 5](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Suriin 1: Maabot ang caster

1. Tingnan ang **Host ng caster** at **Port**. Karamihan sa public caster ay gumagamit ng plain TCP sa port `2101`.
2. Dapat tumugma sa caster ang **Gumamit ng TLS (HTTPS)**. Madalas kailangan ng commercial caster (Trimble, Hexagon, Topcon, at iba pa) ang TLS, kadalasan pa rin sa port 2101, minsan sa 2102 o 443. Karaniwang hindi gumagamit ng TLS ang public caster.
3. Tiyaking may internet ang drone. Dapat nakakonekta ang **Dashboard → Cellular**. Kung hindi, tingnan ang [Naka-konekta ang modem pero walang internet](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/).
4. May ilang cellular plan na humaharang sa hindi karaniwang outbound port. Kung nag-aalok ang caster ng port 443, subukan ito.

## Suriin 2: Credential at mountpoint

1. Pindutin ang **Subukan ang koneksyon**. Ang **Tinanggap ng caster ang mga credential.** ay nangangahulugang tama ang username at password.
2. Para sa rtk2go.com, gamitin ang totoong e-mail address bilang **Username** at iwanang walang laman ang **Password**.
3. Pindutin ang **I-browse ang mga mountpoint** at pumili ng mountpoint mula sa listahan sa halip na i-type ang pangalan. Mas gusto ang malapit sa lugar kung saan ka lumilipad.

Kung sumagot ang caster ng sourcetable nito sa halip na data, ganito ang sinasabi ng NTRIP log: *caster returned sourcetable — check mountpoint*. Mali ang pangalan ng mountpoint o wala na ito.

## Suriin 3: Ipadala ang GGA sa upstream

Ang VRS at nearest-mountpoint na caster ay nagpapadala lang ng correction pagkatapos nilang malaman kung nasaan ka. Sinasabi ng column na **NMEA** sa mountpoint browser na **Kailangan** ang mga mountpoint na iyon.

1. I-on ang **Ipadala ang GGA upstream** (naka-on na bilang default). Ang **Agwat ng pagpapadala (segundo)** ay default na 10.
2. **Pinagmulan ng posisyon**: tama ang **Live na posisyon mula sa flight controller** habang lumilipad. Hangga't hindi nag-uulat ng GPS fix ang flight controller, ginagamit ng UAVcast-Pro ang **Nakapirming manu-manong posisyon**, kaya maglagay ng latitude at longitude na malapit sa iyo para sa bench test.
3. Bantayan na nagbabago ang **Huling GGA na naipadala**.

Awtomatikong kumokonekta ulit ang UAVcast-Pro kapag tumahimik ang caster, at sinasabi ng log ang *no data from caster for …s — reconnecting*. Pagkatapos ng maikling pagkawala ng internet, bumabalik ang correction sa loob ng ilang segundo.

## Suriin 4: Mula sa UAVcast-Pro hanggang sa receiver

Umaabot ang correction sa GPS sa pamamagitan ng koneksyon ng flight controller, bilang MAVLink `GPS_RTCM_DATA`.

1. Dapat **Konektado** ang flight controller sa **Flight controller → Koneksyon**. Kung hindi, tingnan ang [Walang MAVLink heartbeat](https://docs.uavmatrix.com/fil/troubleshooting/no-mavlink-heartbeat/).
2. Tingnan ang card na **Kalidad ng GPS**. Ang **Walang estado ng RTK mula sa receiver** ay nangangahulugang hindi pa nag-uulat ng estado ng RTK ang flight controller. Kadalasang hindi kayang mag-RTK ang konektadong GPS: kailangan ng RTK ang carrier-phase RTK receiver gaya ng u-blox F9P, Here3+, o Septentrio Mosaic. Hindi kayang mag-RTK ng karaniwang M8N o M10 navigation module.
3. Dapat kasama sa **Mga kamakailang uri ng message** ang mga constellation na gamit ng receiver mo (halimbawa 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) at isang base position message (1005 o 1006).

## Suriin 5: Float, pero hindi kailanman Fixed

- Bigyan ng bukas na langit ang antenna. Ang mga puno, gusali, at sariling electronics ng drone ay nagdudulot ng multipath at ingay.
- Maghintay. Maaaring abutin ng isa o dalawang minuto ang cold start kahit maganda ang kondisyon.
- Pumili ng mas malapit na base. Bumababa ang katumpakan at ang tsansa ng fix habang lumalayo sa base station.
- Dapat manatili sa ilang segundo ang **Huling correction** sa **Kalidad ng GPS**. Kapag tumataas ito, nawawala ang mga correction sa link.

## Hindi pa rin gumagana?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **NTRIP Client**, at ipadala ang mga ito kasama ang provider mo ng caster at model ng GPS sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Kumpleto ang setup sa [I-set up ang RTK gamit ang NTRIP caster](https://docs.uavmatrix.com/fil/guides/rtk-ntrip-caster/).

Kaugnay: [Mga setting ng NTRIP / RTK](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/
