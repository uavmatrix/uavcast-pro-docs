# RTK GPS sa 4G gamit ang NTRIP caster

> I-stream ang RTCM3 correction mula sa NTRIP caster sa LTE papunta sa flight controller gamit ang UAVcast-Pro para sa RTK Fixed, nang walang base station sa lugar.

Kayang kumuha ng UAVcast-Pro ng RTCM3 correction mula sa NTRIP caster sa sarili ng internet link ng drone at ipasa ang mga ito sa flight controller. Makakakuha ka ng RTK Float o RTK Fixed na positioning nang hindi nagdadala ng base station o hiwalay na radyo. Gumagana ang anumang karaniwang NTRIP v1 o v2 caster.

```text
NTRIP caster ──RTCM3 over TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► flight controller ──► RTK GPS
      ▲                                    │
      └──────── GGA position (VRS) ────────┘
```

**Kailangan mo:**

- Isang GPS na may RTK sa flight controller, gaya ng u-blox F9P module, Here3+ o Septentrio Mosaic. Hindi kayang gawin ng karaniwang M8N/M10 navigation module ang RTK.
- UAVcast-Pro na may flight controller na **Konektado** at internet sa drone.
- Isang caster account: pambansang CORS network, komersyal na serbisyo (Trimble, Hexagon, Topcon …) o ang libreng community caster na rtk2go.com.

## 1. Ilagay ang caster

1. Buksan ang **Flight controller → NTRIP / RTK**.
2. Ilagay ang **Host ng caster** at **Port** (karaniwan `2101`).
3. I-on ang **Gumamit ng TLS (HTTPS)** kung kailangan ito ng provider mo. Madalas ito sa komersyal na caster, bihira sa pampublikong caster.
4. Ilagay ang **Username** at **Password**. Para sa rtk2go.com, gamitin ang email address mo bilang username at iwanang walang laman ang password.
5. Pindutin ang **Subukan ang koneksyon**. Maghintay ng **Tinanggap ng caster ang mga credential.**

## 2. Pumili ng mountpoint

1. Pindutin ang **I-browse ang mga mountpoint**. Kukunin ng UAVcast-Pro ang listahan ng caster.
2. Piliin ang mountpoint na pinakamalapit sa lugar ng paglipad mo. Ipinapakita ng listahan ang **Format**, **GNSS**, **Bansa**, **Lokasyon** at kung kailangan nito ng posisyon (**NMEA**: **Kailangan**).
3. Pindutin ang **Piliin**. Mapupunta ang pangalan sa **Mountpoint**.

![Caster card na may I-enable ang NTRIP client, host ng caster, port 2101, field na Mountpoint, button na I-browse ang mga mountpoint at Gumamit ng TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Ang Caster card. Ang I-browse ang mga mountpoint, sa tabi ng field na Mountpoint, ay nagbubukas ng listahan ng mga mountpoint.*

## 3. Ipadala ang posisyon mo (VRS at nearest-mountpoint na caster)

Ginagawa ng VRS at nearest-mountpoint na caster ang correction para sa lokasyon mo, kaya kailangan nila ang posisyon mo bilang NMEA GGA sentence.

1. Iwanang naka-on ang **Ipadala ang GGA upstream** (default) at nasa 10 ang **Agwat ng pagpapadala (segundo)**.
2. Iwanang nakatakda sa **Live na posisyon mula sa flight controller** ang **Pinagmulan ng posisyon**.
3. Ilagay din ang **Latitude**, **Longitude** at **Altitude (m)** sa ilalim ng manual na posisyon. Gagamitin ito ng UAVcast-Pro hanggang magkaroon ng GPS fix ang flight controller.

Para sa iisang nakapirming base, walang masamang epekto ang GGA, pero puwede mo itong i-off.

## 4. Simulan ang stream

I-on ang **I-enable ang NTRIP client**. Sa loob ng ilang segundo, dapat makita sa status panel ang:

1. **Status**: **Nagsi-stream ng mga correction**, kasama ang **Tugon ng caster** na tulad ng `ICY 200 OK`.
2. Tumataas ang **RTCM messages forwarded** at ang **Huling RTCM frame** ay *ngayon lang*.
3. **Mga kamakailang uri ng message** kasama ang mga constellation mo, halimbawa 1005, 1077, 1087, 1097.
4. Lumilipat ang RTK fix badge mula **3D fix** papuntang **RTK Float** at pagkatapos **RTK Fixed** sa bukas na langit.

![Tab na NTRIP / RTK na may status panel na nagpapakitang Naka-disable at zero ang mga counter, at GPS quality card na nagpapakitang Walang fix](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Ang status panel at GPS quality card, nakita dito bago i-set up ang caster (Naka-disable, walang GPS fix). Kapag dumadaloy na ang mga correction, ito ang mga field na dapat bantayan.*

Idinadagdag ng card na **Kalidad ng GPS** ang accuracy na iniulat ng receiver at ang sinusukat na **Katatagan ng posisyon (1σ)**, na hindi umaasa sa sariling tantya ng receiver. Ipinapakita ng dashboard ang estado sa ilalim ng **RTK corrections** at ang uri ng fix sa ilalim ng **GPS**.

## Mga preset

```text
Host ng caster   rtk2go.com
Port             2101
TLS              off
Username         you@example.com
Password         (walang laman)
Mountpoint       ang pinakamalapit mula sa I-browse ang mga mountpoint
```

```text
Host ng caster   host name ng provider
Port             2101 (minsan 2102 o 443)
TLS              ayon sa sinabi ng provider
Username         account ng provider
Password         password ng provider
Mountpoint       ang VRS mountpoint ng provider
GGA upstream     naka-on, 10 s, live na posisyon mula sa flight controller
```

## Mabuting malaman

- Dumadaan ang mga correction sa parehong MAVLink link ng telemetry, kaya dapat gumagana ang link ng flight controller.
- Pagkatapos ng maikling pagkawala ng internet, bumabalik ang mga correction sa loob ng ilang segundo. Kung tumahimik ang caster, muling kumokonekta nang kusa ang UAVcast-Pro.
- Bumababa ang accuracy habang lumalayo sa base station. Piliin ang pinakamalapit na mountpoint, o gumamit ng VRS service.

## Pag-troubleshoot

Nakatigil sa **Kumokonekta**, may tugong `401`, walang RTCM data o walang RTK fix: [Hindi dumarating ang RTK corrections](https://docs.uavmatrix.com/fil/troubleshooting/rtk-corrections-not-arriving/). Nakasaad ang lahat ng setting sa pahinang ito sa [NTRIP / RTK](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/fil/guides/rtk-ntrip-caster/
