# Live na mapa

> Subaybayan ang bawat drone sa fleet mo sa iisang live na mapa, may mga status ring, heading line, 5-minutong trail, follow mode at OpenAIP na airspace layer.

Ipinapakita ng **Mapa ng Fleet** (sa sidebar na **Overview → Mapa ng Fleet**) ang bawat drone sa napiling organisasyon sa iisang mapa, na nag-a-update nang live habang dumarating ang telemetry. Ginawa ito para sa control room: iwanang bukas, at makikita mo agad kung aling aircraft ang nasa ere, saan sila patungo, at alin ang nangangailangan ng pansin.

![Mapa ng Fleet na may maraming kulay na marker ng drone, heading line at flight trail sa ibabaw ng isang rehiyon](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Mapa ng Fleet sa Dark na estilo sa Port of Rotterdam: bawat drone ay may sariling kulay na may heading line at trail, at kulay abong offline na marker na may label kung ilang minuto na mula nang huli silang nakita.*

## Pagbasa sa marker

Bawat drone ay iginuguhit sa sariling kulay, may icon para sa uri ng sasakyan nito: quadcopter, hexacopter, eroplano, VTOL, rover, bangka o submarino. Ang mga ring at badge sa paligid ng marker ang nagmamarka ng problema:

| Nasa marker | Ibig sabihin |
| --- | --- |
| Kulay ng drone, walang ring | Online at maayos ang kalagayan. |
| Kulay abong marker, kulay abong may putol na ring at clock badge | **Offline**: walang natanggap sa loob ng 20 segundo. |
| Orange na ring na may **!** badge | **WALANG MAVLINK**: online ang UAVcast-Pro pero walang telemetry mula sa flight controller sa loob ng 10 segundo. Suriin ang koneksyon sa flight controller. |
| Pulang may putol na ring | **Nawala ang GPS**: walang satellite o walang fix. |
| Dilaw na may putol na ring | **MAHINANG GPS**: mas kaunti sa 6 na satellite o 2D fix lang. |
| Marker na **H** | Ang home position ng drone, itinatakda kapag ito ay na-arm. I-hover para makita ang altitude nito (AMSL). |

Hindi ipinapakita ng marker mismo kung naka-arm o naka-disarm ang drone. Buksan ang popup, o gamitin ang [control panel](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-control/), para makita ang **Naka-arm**.

Ang label sa tabi ng marker ay `Name • FLIGHTMODE`, at idinadagdag ang **WALANG MAVLINK**, **WALANG GPS** o **MAHINANG GPS** kapag naaangkop, o `Name • OFFLINE • 5 mins ago` para sa offline na drone.

### Heading line at trail

- Ang **Linya ng heading** ay may putol na linya sa kulay ng drone na tumuturo sa direksyon ng ilong nito. Nakatago ito kapag offline ang drone.
- Ipinapakita ng **Bakas ng lipad** ang huling **5 minuto** ng path, bilang linyang may putol sa kulay ng drone (abo kapag offline). Nagdadagdag ng bagong punto humigit-kumulang bawat 11 m ng galaw.

## Popup ng drone

Piliin ang marker para buksan ang popup nito: pangalan, organisasyon at status, saka ang **Baterya**, **Altitude**, **Mode**, **Naka-arm**, **GPS** (mga satellite at uri ng fix: Walang fix, 2D, 3D, DGPS o RTK), **Signal** at, kapag offline, ang **Huling nakita**. Lumalabas din ang pinakabagong status message mula sa flight controller, na kadalasang pinakamabilis na paraan para mabasa ang pagpalya ng pre-arm.

Ang **Signal** ay ang round-trip time sa pagitan ng Fleet Manager at ng drone, sinusukat kada 10 segundo: napakahusay kapag mas mababa sa 100 ms, mabuti kapag mas mababa sa 300 ms, katamtaman kapag mas mababa sa 600 ms, mahina kapag higit pa roon o pagkatapos ng tatlong hindi nasagot na ping.

![Popup ng drone sa mapa na may mga row ng baterya, altitude, mode, naka-arm, GPS at signal, at mga button na Sundan, History at Mga kontrol](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Popup para sa isang naka-arm na survey drone sa AUTO: Baterya 71%, Altitude 85.5 m, GPS 20 sats (3D), Signal 61 ms (Napakahusay), na may Sundan, History at Mga kontrol.*

Tatlong button ang nandito:

- **Sundan** ang nagpapanatili ng drone sa view. Tingnan sa ibaba.
- **History** ang nagbubukas ng [history ng lipad](https://docs.uavmatrix.com/fil/fleet-manager/map/flight-history/) para sa drone na ito.
- **Mga kontrol** ang nagbubukas ng [Control panel ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-control/).

## Sundan ang drone

Piliin ang **Sundan** sa popup. Mag-zoom in ang mapa (hanggang zoom level 14 man lang) at nakasentro sa drone, saka lang lilipat kapag malapit na ang drone sa gilid ng screen, para hindi manginig ang mapa. Lalabas ang banner na **Sinusundan ang *pangalan***; piliin ang **X** nito, o ang **Itigil ang pagsunod**, para huminto. Hihinto rin sa pagsunod kapag binuksan ang **History**.

![Mapa na sinusundan ang isang drone, may banner na Sinusundan sa itaas](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Follow mode sa isang fixed-wing na nagmamapa ng corridor, na may banner na Sinusundan at ang trail sa likod nito.*

## Mga drone na walang GPS

Ang mga drone na online pero wala pang posisyon ay nakalista sa kahon na **mga drone na walang GPS** sa mapa. Piliin ang isa para buksan ang control panel nito. Ipinapakita ng counter na **n drone sa mapa** kung ilan ang nakamapa.

## Mga setting ng mapa

Piliin ang gear button sa kanang itaas para buksan ang **Mga setting ng mapa**. Naka-save sa browser na ito ang mga pinili mo.

| Seksyon | Opsyon | Default |
| --- | --- | --- |
| **Mga overlay** | **Mga layer ng airspace**: restricted airspace, mga airport, mga heliport | Naka-off |
| **Filter ng drone** | **Lahat ng drone**, **Online lang** o **Offline lang** | Lahat ng drone |
| **Mga opsyon ng marker** | **Linya ng heading** | Naka-on |
|  | **Tooltip ng marker**: label ng pangalan sa mga marker | Naka-on |
|  | **Laging nakikita**: ipakita ang label nang tuloy-tuloy sa halip na kapag naka-hover | Naka-on |
|  | **Bakas ng lipad**: kamakailang flight path (huling 5 min) | Naka-on |
| **Estilo ng mapa** | **Satellite**, **Maliwanag** o **Madilim** | Madilim |

![Panel ng Mga setting ng mapa na may mga overlay, filter ng drone, mga opsyon ng marker at estilo ng mapa](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panel ng Mga setting ng mapa na naka-on ang Mga layer ng airspace, nakatakda ang Filter ng drone sa Online lang, at ang Estilo ng mapa sa Satellite.*

> **Para sa abalang mapa**
>
> Kapag 20+ drone ang nasa iisang lugar, i-off ang **Laging nakikita** para lumabas lang ang mga label kapag naka-hover, at gamitin ang **Online lang** para itago ang mga aircraft na nakaparada.

## Mga layer ng airspace

Iginuguhit ng **Mga layer ng airspace** ang restricted airspace, mga airport at heliport mula sa OpenAIP sa ibabaw ng mapa. Lumilitaw ang layer mula zoom level 7 at mas malapit. Iisang pinagsamang layer ito; hindi mo maipapalit nang hiwalay ang mga kategorya.

> **Hindi kapalit ng opisyal na pagsusuri ng airspace**
>
> Para sa situational awareness ang airspace layer. Suriin ang NOTAM at ang pambansang drone map o UTM service bago ang bawat lipad.

Source: https://docs.uavmatrix.com/fil/fleet-manager/map/
