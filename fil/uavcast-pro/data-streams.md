# Data Streams

> Gumawa ng Data Streams dashboard sa UAVcast-Pro na may chart, gauge at tile para sa anumang MAVLink field o NAMED_VALUE_FLOAT sensor value, may threshold, history at JSON import/export.

Hinahayaan ka ng Data Streams na gumawa ng sarili mong live telemetry dashboard. Magdagdag ng numeric tile, line chart, gauge, bar at status light, at i-bind ang bawat isa sa anumang MAVLink value na ipinapadala ng flight controller, o sa anumang `NAMED_VALUE_FLOAT` signal mula sa sensor o [injector](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/injectors/). Nakaimbak sa drone ang mga dashboard, kaya iisa ang nakikita ng lahat ng nagbubukas ng web interface. Buksan ang **Data Streams** sa sidebar.

Karaniwang gamit: screen ng payload operator na may mga sensor reading, panel ng LTE link na may RSRP at SINR, o board ng baterya at kuryente para sa mahahabang flight.

![Data Streams page na walang dashboard pa at may button na Gumawa ng dashboard](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Data Streams bago ang unang dashboard: ang Gumawa ng dashboard ang magsisimula ng una.*

## Gumawa ng dashboard

1. Piliin ang **Gumawa ng dashboard** (o ang **Bagong dashboard** kung may dashboard ka na), ilagay ang **Pangalan**, at piliin ang **Gumawa**.
2. Piliin ang **I-edit** para pumasok sa edit mode, saka piliin ang **Magdagdag ng widget** at pumili ng uri.
3. Sa tab na **Pinagmulan**, maghanap ng signal at piliin ito. Kapag may berdeng tuldok, ibig sabihin may dumarating na sample.
4. Itakda ang title, units at decimals sa **Display**, ang limit at color threshold sa **Range**, at ang chart options sa **Chart**. Piliin ang **I-save**.
5. I-drag at baguhin ang laki ng mga widget, saka piliin ang **Tapos**.

Mga admin lang ang puwedeng gumawa at mag-edit ng dashboard. Puwedeng tingnan ng mga read-only na user ang mga ito.

## Mga uri ng widget

| Uri | Ipinapakita |
| --- | --- |
| **Numeric tile** | Ang kasalukuyang value, malaki, may opsyonal na prefix at suffix. |
| **Sparkline** | Maliit na trend line sa ilalim ng value. |
| **Line chart** | Isa o higit pang signal sa loob ng isang time window. |
| **Gauge** | Ang value sa bilog na scale na may kulay na threshold. |
| **Bar indicator** | Ang value bilang bar sa pagitan ng min at max. |
| **Status** | Kulay na estado mula sa threshold, halimbawa OK / warning / alarm. |
| **Talahanayan ng named value** | Bawat `NAMED_VALUE_FLOAT` signal na may **Value**, **Edad** at **Src**. Tumatanggap ang **Filter** ng substring o `*.glob`. |

Nagpapakita ng **Luma na** ang widget kapag walang sample na dumating sa loob ng 5 segundo. Nagpapakita naman ito ng *Wala pang sample* kapag hindi pa nakikita kailanman ang signal.

## Mga signal

- **MAVLink field**: awtomatikong lumalabas ang bawat numeric field na ipinapadala ng flight controller, gaya ng attitude, VFR HUD, baterya, GPS, home, RTK, failsafe, heartbeat at mga status value. May madaling basahing pangalan at units ang mga ito kung alam.
- **Named values**: mga `NAMED_VALUE_FLOAT` signal, ipinapakita bilang `NAME@sysid:compid`, halimbawa `LTE_RSRP@1:194`.

Puwede kang mag-type ng signal na hindi pa nagpapadala at pindutin ang Enter para idagdag ito. Ganito, mabubuo mo ang board bago ikabit ang sensor. Gamitin ang pencil icon sa napiling source para bigyan ito ng display name.

## Mga opsyon ng chart

| Opsyon | Mga value |
| --- | --- |
| **Window** | **1 min**, **5 min**, **15 min**, **1 oras**, o **Custom (segundo)** |
| **Curve** | **Linear**, **Makinis (monotone)**, **Step**, **Step bago**, **Step pagkatapos**, **Basis spline** |
| Iba pa | **Ipakita ang legend**, **Ipakita ang grid**, **Kapal ng linya**, **Area fill**, **Ipakita ang mga data point**, **Mga reference line ng threshold**, **Label ng Y-axis** |

## History

Nagtatabi ang UAVcast-Pro ng maikling history ng bawat signal sa drone. Hanggang 3600 sample ito bawat signal, mga isang oras sa 1 Hz. Dahil dito, agad napupuno ang mga chart pagbukas mo ng dashboard, kahit pagkatapos mag-refresh ng page.

## Ibahagi ang mga dashboard

- Kinokopya ng **I-export ang JSON** ang dashboard sa clipboard.
- Gumagawa ang **I-import ang JSON** ng dashboard mula sa na-paste na JSON. Gamitin ito para kopyahin ang isang board papunta sa ibang drone.
- Nasa toolbar ang **Kopyahin** at **Palitan ang pangalan**. Binubura naman ng **Burahin** ang isang dashboard at mga widget nito.
- Itinatago ng **Buong screen** ang natitirang bahagi ng interface, para sa nakalaang monitor.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/data-streams/
