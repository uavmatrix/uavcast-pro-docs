# Map overlays

> Ipakita ang airspace, mga airport, radar ng ulan, hangin at trapiko sa himpapawid sa mapa ng MavCraft GCS, kunin ang libreng openAIP key mo, at piliin ang mga label, direction line at default sa pagpaplano.

Pinipili ng mga seksyong ito ng tab na **Mapa** kung ano ang iginuguhit sa ibabaw ng mapa. Para sa mapa mismo, tingnan ang [Mapa](https://docs.uavmatrix.com/fil/mavcraft/settings/map/).

## Airspace at mga airport

![Ang seksyong Airspace at mga airport: naka-on ang Airspace, ang mga uring Prohibited, Restricted, Danger, Controlled at Other, itago sa itaas ng 1500 m, fill, Pagsusuri ng mission, at isang field para sa openAIP key](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-airspace.webp)

Kailangan ng airspace ng libreng key mula sa openAIP:

1. Gumawa ng account sa [openaip.net](https://www.openaip.net/) at mag-sign in.
2. Buksan ang profile mo at pumunta sa **API clients**.
3. Gumawa ng client at kopyahin ang **API key** nito.
4. I-paste ito sa **openAIP key** at i-click ang **I-save**.

Pagkatapos, piliin kung aling uri ang ipapakita, at itago ang airspace na nagsisimula nang malayo sa itaas mo gamit ang **Itago sa itaas ng**. Nagbababala ang **Pagsusuri ng mission** sa Plano kapag tumatawid ang ruta sa airspace o napalapit sa isang airport.

- **Kumuha habang gumagalaw ang mapa** ay naglo-load ng airspace para sa mga bansang nakikita, at iniiimbak ito para sa paglipad nang offline.
- Ang **Mga OpenAir file** ay nag-i-import ng file mula sa awtoridad o club mo. Hindi ito nangangailangan ng key.
- Hindi nangangailangan ng key ang **Mga airport**, **Mga heliport** at **Singsing sa paligid ng mga airport**. I-click nang isang beses ang **I-update** para i-download ang listahan ng mga airport.

> **babala**
>
> Para ito sa pagpaplano lang. Laging tingnan ang opisyal na mapa at NOTAM bago ka lumipad.

## Panahon

![Ang unang bahagi ng seksyong Panahon: radar ng ulan na may source, opacity at animation, at hangin na may taas, istilo, density, weather bar at forecast](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-weather-radar.webp)

- **Ipakita ang radar ng ulan:** ang huling dalawang oras ng ulan, gumagalaw. Puwede ring NEXRAD ang **Pinagmulan ng radar** para sa USA, o sarili mong address.
- **Ipakita ang hangin:** ang hangin bilang gumagalaw na linya o arrow. Sumusunod ang **Taas: Auto** sa sasakyan mo.
- **Weather bar sa mapa:** mga slider para sa oras at taas, mismo sa mapa.
- **Forecast:** hangin hanggang 12 oras sa unahan.

![Ang ikalawang bahagi ng seksyong Panahon: ang lugar para sa briefing sa launch site, Buksan ang briefing, Magdagdag ng weather gadget, at Aking mga limitasyon para sa hangin, gust, ulan, kidlat, temperatura at Kp index](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-weather-limits.webp)

Ipinapakita ng **Buksan ang briefing** ang panahon sa launch site mo oras-oras, at sinasabing **Go**, **Ingat** o **No-go** sa pamamagitan ng paghahambing nito sa **Aking mga limitasyon**. Itakda ang mga limitasyon mula sa manual ng drone mo.

Libre para sa hindi pangkomersyal na gamit ang mga wind map. Ang mga komersyal na user ay nagdaragdag ng sarili nilang [Open-Meteo](https://open-meteo.com/en/pricing) key sa ibaba ng seksyon.

## Mga layer ng plugin

Puwedeng magdagdag ang mga plugin ng sarili nilang map layer, gaya ng NOTAM o trapiko ng barko. Nakalista sila rito, may switch sa bawat isa, kapag nakapag-install ka na ng isa. Tingnan ang [Mga plugin](https://docs.uavmatrix.com/fil/mavcraft/plugins/).

## Telemetry strip

![Ang seksyong Telemetry strip: naka-on ang Ipakita sa Fly view, laki ng teksto na Normal, at isang checkbox para sa bawat value](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-tele-strip.webp)

Maliit na card sa Fly view na may pinakamahahalagang numero. Piliin ang laki ng teksto at lagyan ng tsek ang mga value na gusto mo.

## Mga direction line

![Ang seksyong Mga direction line: mga switch para sa heading, nav, waypoint, course at turn line kasama ang kanilang kulay, haba ng linya, wind arrow, detalye sa hover, icon ng sasakyan at laki ng icon](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-lines.webp)

Ipinapakita ng mga may kulay na linya kung saan nakaturo ang sasakyan at kung saan ito patungo. Ang **Legend sa mapa** ang naglalagay ng mga pangalan ng mga linya sa mapa.

Mayroon ding seksyong ito ng **Arrow ng hangin**, mga balakid mula sa **Proximity** na sensor, ang mga detalyeng makikita mo kapag itinapat mo ang mouse sa sasakyan, at ang laki at itsura ng icon ng sasakyan.

| Linya | Kulay | Ipinapakita |
| --- | --- | --- |
| Heading | Pula | Saan nakaturo ang ilong |
| Nav | Berde | Ang heading na gusto ng autopilot |
| Waypoint | Kahel | Ang direksyon papunta sa kasalukuyang waypoint |
| Course | Itim | Saan talaga gumagalaw ang sasakyan |
| Turn | Cyan | Ang kurbang nilalipad nito ngayon |

## Mga label ng sasakyan

![Ang seksyong Mga label ng sasakyan: nakatakda ang Ipakita sa Fleet, kasama ang Pangalan, Mode, Altitude at Baterya % na napili](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-vehicle-label.webp)

Isang label sa ibabaw ng bawat sasakyan. Ang **Fleet** ang nagpapakita ng mga label kapag may higit sa isang sasakyan. I-click ang mga value na gusto mo sa label. Lumalabas din dito ang mga value mula sa sarili mong Lua script:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Trapiko ng ADS-B

![Ang seksyong Trapiko ng ADS-B: naka-on ang Ipakita ang trapiko, Ipakita ang demo traffic, callsign at altitude, at Source ng traffic na Sasakyan lang](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-adsb.webp)

Ipinapakita ang mga sasakyang may sakay na tao na malapit sa iyo. Ito ang pinanggagalingan nila, ayon sa **Source ng traffic**:

- **Sasakyan lang:** isang ADS-B receiver sa drone.
- **Lokal na receiver (SBS):** dump1090, readsb o PiAware sa network mo. I-type ang address at port nito, karaniwang `30003`.
- **Internet:** libre, pero ilang segundo ang late at may mga puwang. Huwag kailanman itong gamitin para makaiwas sa banggaan.

Ang **Ipakita ang demo traffic** ay nagpapakita ng gawa-gawang sasakyang panghimpapawid, para makita mo kung ano ang itsura nito.

### Mga glider at babala sa proximity

![Mga glider (OGN) na naka-off ang Ipakita ang gliders at paragliders, at ang mga distansya ng Proximity warning: babala sa loob ng 1000 m at 150 m patayo, payo sa loob ng 3000 m at 300 m patayo](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-ogn.webp)

- **Ipakita ang gliders at paragliders:** nagdaragdag ng FLARM, FANET at OGN tracker mula sa Open Glider Network, sa internet.
- **Babala sa loob ng** at **Payo sa loob ng:** gaano kalapit dapat ang isang sasakyang panghimpapawid, sa gilid at sa taas, bago ka bigyan ng babala. Makakakuha ka rin ng babala kapag ang kurso nito ay magdadala rito nang ganoon kalapit sa loob ng 30 segundo.

## Pagpaplano

![Ang seksyong Pagpaplano: default na altitude 30 m, taas ng takeoff 10 m, altitude frame na Relative, naka-off ang I-verify ang taas, uri ng waypoint na Straight, hold, radius ng pagtanggap at bilis ng cruise](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-planning.webp)

Ito ang mga panimulang value para sa mga bagong waypoint sa [Plano](https://docs.uavmatrix.com/fil/mavcraft/plan/). Hindi nagbabago ang mga waypoint na nandiyan na.

- **Altitude frame:** kung saan sinusukat ang taas: mula sa home, sea level, o sa lupa sa ibaba.
- **I-verify ang taas:** pinananatili ang mga bagong waypoint sa parehong taas sa ibabaw ng lupa, kahit sa mga burol.
- **Uri ng waypoint:** ang **Tuwid** ay papunta mula punto hanggang punto. Ang **Spline** ay lumilipad sa makinis na kurba (ArduCopter at Rover).
- **Radius ng pagtanggap:** ang 0 ay gumagamit ng sariling setting ng sasakyan.
- **Bilis ng cruise (para sa oras):** ginagamit lang para kalkulahin ang oras ng lipad.

## Cursor info

![Ang seksyong Cursor info: naka-on ang Cursor info box, posisyon na Cursor at mga coordinate na Decimal](https://docs.uavmatrix.com/fil/img/mavcraft/settings/map-cursor-info.webp)

Maliit na box sa mapa ng Plano na may posisyon at taas ng lupa sa ilalim ng mouse, at ang layo mula sa huling waypoint at mula sa home. Puwede itong sumunod sa mouse o manatili sa isang sulok. Ang **Mga coordinate** ay puwedeng decimal, degrees-minutes-seconds o MGRS.

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/map-overlays/
