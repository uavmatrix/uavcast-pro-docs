# Mga recording at pagsusuri ng flight

> I-record ang camera video at MAVLink telemetry sa drone gamit ang UAVcast-Pro, awtomatiko kapag naka-arm, sa SD card o USB SSD, at suriin ang mga flight gamit ang video, mapa at data.

Nagre-record ang UAVcast-Pro ng bawat flight mismo sa drone: ang camera video at isang MAVLink telemetry log (`.tlog`). Ginagamit ng recording ang stream na naka-encode na, kaya walang dagdag na CPU at hindi ito nakakaabala sa live video papunta sa ground station. Dahil sa drone isinusulat ang mga file, buong kalidad ang video kahit maputol ang cellular link. Awtomatikong nagsisimula ang recording kapag nag-arm ka, o puwede mo itong simulan nang manu-mano mula sa Flight Map. Kailangan ng v6.5.1 o mas bago.

Buksan ang **Camera → Mga Recording**. May dalawang tab ito: **Library** at **Mga setting**.

![Recordings library na may storage bar at dalawang na-record na flight na may tagal at mga badge na CAM 1 at Telemetry](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Camera → Mga Recording → Library na may dalawang na-record na flight.*

## Awtomatikong mag-record kapag naka-arm

Naka-on ito bilang default. Nagsisimula ang recording kapag naka-arm ang mga motor, at humihinto kapag naka-disarm ang mga ito. Kung maputol ang link habang lumilipad, tuloy pa rin ang recording.

Bago ka umasa dito:

- Tingnan ang libreng espasyo sa **Storage ng recording** sa Flight Map o sa **Mga setting**.
- Hindi kailangan ng recording ang **Enable Live Preview?**. Kapag naka-on ang recording, pinananatili ng camera ang kopya ng stream sa built-in media server kahit naka-off ang preview.

## Mag-record nang manu-mano

May grupong **Pag-record** ang top bar ng Flight Map: **CAM 1** (at **CAM 2** kapag may dual stream) para simulan at ihinto ang video, at **Telemetry** para simulan at ihinto ang telemetry log. Ipinapakita ng pulang tuldok kung ano ang nagre-record. Hindi makakasimula ng recording ang mga read-only na user.

## Mga setting ng storage

Buksan ang **Camera → Mga Recording → Mga setting**.

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **Lokasyon ng storage** | **Internal storage** | Internal storage, isang nakitang USB drive o SSD, **O ibang folder** | Magsaksak ng disk at piliin ang **Maghanap ulit ng mga disk** para makita ito. Ang internal storage ay `/opt/uavcast-pro/recordings/video`. |
| **Panatilihing libre** | `2` GB | 0.5–1000 GB | Hindi kailanman pupunuin ng recording ang disk lampas dito. Kailangan din ng sistema ng espasyo. |
| **Burahin ang pinakalumang recording kapag kulang na ang espasyo** | On | On, off | Parang dashcam: hindi humihinto ang recording dahil kulang sa espasyo. Kapag Off, hihinto ang recording sa halip. |
| **Burahin ang mga recording na mas luma sa** | `0` na araw | 0–3650 na araw | Ang `0` ang nagpapanatili ng mga recording hanggang kailanganin ang espasyo. |
| **Awtomatikong mag-record kapag naka-arm** | On | On, off |  |
| **I-record ang camera 1** | On | On, off | Nalalapat sa awtomatikong recording. |
| **I-record ang camera 2** | On | On, off | Lalabas lang kapag naka-on ang dual stream. |
| **Haba ng file** | `1` min | 1–30 min | Sine-save ang video sa mga piraso na ganito ang haba. Mas maiikling piraso ang mas kaunting nawawala kapag nawalan ng kuryente. |
| **I-record ang telemetry** | **Habang naka-arm** | **Habang naka-arm**, **Palaging habang konektado**, **Off** | Ang `.tlog` na makikita sa tabi ng video. Ang **Palagi** ay nagla-log din kapag nasa lupa, at nagsisimula ng bagong file sa bawat arm, disarm at oras. |

![Recordings settings na may Internal storage na napili, 2 GB na keep free, at naka-on ang delete oldest recordings at record automatically when armed](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Internal storage ang napili, kasama ang awtomatikong recording kapag naka-arm.*

> **Mag-record sa USB SSD**
>
> Mas mabilis at mas tumatagal ang USB 3 SSD kaysa microSD card para sa tuloy-tuloy na video. Isaksak ito, piliin ang **Maghanap ulit ng mga disk**, at saka piliin ito sa ilalim ng **Lokasyon ng storage**.

## Mga file at format

- Isinusulat ang video bilang fragmented MP4 segment, kaya nananatili itong mapapanood kahit maputol ang kuryente habang lumilipad. MP4 ang mga na-download.
- Standard na MAVLink `.tlog` ang telemetry, na mababasa sa Mission Planner, MAVExplorer, UAV Log Viewer at [Flight Analytics](https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/flight-analytics/).
- Isang clip ang isang recording sa library hangga't magkakasunod ang mga file nito nang walang puwang na mahigit 15 segundo.

## Suriin ang isang flight

Piliin ang **I-play** sa isang recording para buksan ang **Pagsusuri ng flight**: ang video, ang track sa mapa, ang cockpit view at ang flight data, lahat sa iisang timeline.

- Minamarkahan ng timeline ang **Naka-arm**, **Naka-disarm** at mga pagbabago ng flight mode.
- **Balik 10 segundo**, **I-play**/**I-pause**, **Abante 10 segundo** at **Bilis ng playback** (0.5× hanggang 4×).
- Kapag may dalawang camera, lumilipat ang **Baguhin ang layout ng video** sa pagitan ng **Picture in picture** at **Magkatabi**. Pinapalitan naman ng **Ipakita nang malaki ang camera na ito** ang mga ito.
- Ipinapakita ng data panel ang **Taas**, **Bilis**, **Baterya**, **Satellite** at **Mode** sa kasalukuyang sandali.
- Sine-save ng **I-download** ang clip bilang MP4.

![Flight review player na may video area, track sa mapa, cockpit view at timeline na may mga kontrol sa playback](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Flight review: video, mapa, cockpit at telemetry sa iisang timeline.*

Kung sinasabi ng player na *Walang telemetry log para sa recording na ito*, hindi nagre-record ang telemetry nang panahong iyon. Bilang default, nagla-log lang ito habang naka-arm.

## Burahin ang mga recording

Piliin ang **Burahin** sa isang recording. Kung may telemetry log ito, pipiliin mo ang **Burahin lang ang video** o **Burahin ang video at telemetry**. Permanente ang pagbura. Dapat munang ihinto ang recording na tumatakbo pa.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/camera/recordings/
