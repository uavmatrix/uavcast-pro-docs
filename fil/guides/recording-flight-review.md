# I-record ang mga flight at i-review ang mga ito

> I-record ang camera video at telemetry sa drone nang kusa tuwing naka-arm, i-save sa USB o SSD, at i-replay ang video, mapa at flight data sa iisang timeline.

Mula sa v6.5.1, nagre-record ang UAVcast-Pro sa mismong drone: camera video kasama ang telemetry log, sa isang click sa flight map o kusa tuwing mag-a-arm ka. Ginagamit ng recording ang stream na naka-encode na, kaya walang dagdag na CPU at hindi nito naaantala ang live video papunta sa ground station. Pagkatapos, ipinapakita ng flight review player ang video, ang track sa mapa, ang cockpit view at ang flight data sa iisang timeline.

## 1. Piliin kung saan ise-save ang mga recording

1. Isaksak ang USB drive o SSD kung gusto mong doon mag-record. Mabilis mapuno ng recording ang storage, at mas matibay ang USB SSD kaysa SD card.
2. Buksan ang **Camera → Mga recording** at ang tab na **Mga setting**.
3. Sa ilalim ng **Lokasyon ng storage**, piliin ang disk, o ang **Internal storage**. Pindutin ang **Maghanap ulit ng mga disk** kung naisaksak ang drive pagkabukas ng page. Hinahayaan ka ng **O ibang folder** na maglagay ng path at kumpirmahin gamit ang **Gamitin ang folder na ito**.
4. Itakda ang **Panatilihing libre** (default 2 GB). Hindi kailanman pinupuno ng recording ang disk lampas dito.

![Tab na Mga setting ng recording na may lokasyon ng storage, panatilihing libre, burahin ang pinakalumang recording, burahin ang mga recording na mas luma sa, at awtomatikong mag-record kapag naka-arm](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Camera → Mga recording → Mga setting, may napiling Internal storage at naka-on ang Awtomatikong mag-record kapag naka-arm.*

## 2. Piliin kung kailan mag-record

| Setting | Default | Ano ang ginagawa nito |
| --- | --- | --- |
| **Awtomatikong mag-record kapag naka-arm** | On | Nagsisimula kapag naka-arm ang mga motor at humihinto kapag na-disarm ang mga ito. Kung maputol ang link habang lumilipad, tuloy ang recording. |
| **I-record ang camera 1** / **I-record ang camera 2** | On | Nagre-record lang ang camera 2 kapag naka-on ang dual stream. |
| **Burahin ang pinakalumang recording kapag kulang na ang espasyo** | On | Gumagana ito na parang dashcam: hindi humihinto ang recording dahil sa kakulangan ng espasyo. Kapag naka-off, humihinto ang recording sa halip. |
| **Burahin ang mga recording na mas luma sa** | 0 araw | Ang 0 ay nagpapanatili ng mga recording hanggang kailanganin ang espasyo. |
| **Haba ng file** | 1 min | Sine-save ang mga recording sa mga piraso na 1–30 minuto. Mas maliliit na piraso ang nawawalan ng mas kaunti kapag nawalan ng kuryente. |
| **I-record ang telemetry** | **Habang naka-arm** | Ang **Palaging habang konektado** ay nagla-log din sa lupa, at nagsisimula ng bagong file sa bawat pag-arm, pag-disarm at kada oras. Ang **Off** ay video lang ang nire-record. |

## 3. Mag-record nang manu-mano

Sa **Flight Map**, sinisimulan at hinihinto ng mga button na **Pag-record** ang bawat camera (**I-record ang camera 1**, **Itigil ang pag-record ng camera 1**) at ang telemetry log. Puwedeng manood ang mga read-only na user pero hindi sila makakapagsimula ng recording.

## 4. Hanapin ang isang flight

Buksan ang **Camera → Mga recording → Library**. Nakalista ang bawat flight kasama ang video, thumbnail at telemetry nito. Ang recording na tumatakbo pa ay may **Rec** na badge.

![Library ng recording na may storage bar at dalawang na-record na flight, bawat isa may badge na CAM 1 at Telemetry at button na I-play](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Camera → Mga recording → Library na may dalawang na-record na flight, bawat isa may video ng camera at telemetry.*

Mula sa library, puwede mong:

- **I-play** ang flight sa flight review player,
- **I-download** ang mga video clip bilang MP4,
- **Burahin** ang recording: **Burahin lang ang video**, o **Burahin ang video at telemetry**.

## 5. I-review ang flight

Ipinapakita ng flight review player ang video kasabay ng track sa mapa, ang cockpit view at ang flight data (**Taas**, **Bilis**, **Baterya**, **Satellite**, **Mode**) sa iisang timeline.

![Flight review player na may lugar ng video, mapa, cockpit view at timeline na may mga kontrol sa playback](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Flight review player: video, mapa at cockpit view sa ibabaw ng iisang timeline.*

- Minamarkahan ng timeline ang pag-arm, pag-disarm at pagpapalit ng flight mode, kaya makakalipat ka agad sa mahalagang sandali.
- Gamitin ang **Balik 10 segundo** at **Abante 10 segundo**, at ang **Bilis ng playback** mula 0.5× hanggang 4×.
- Kapag dalawa ang camera, lumilipat ang **Baguhin ang layout ng video** sa pagitan ng **Picture in picture** at **Magkatabi**; pinapalitan ng **Ipakita nang malaki ang camera na ito** ang dalawa.
- Kung walang telemetry ang isang recording, sinasabi ng player: *Walang telemetry log para sa recording na ito. Nire-record ang telemetry habang naka-arm ang drone.*

## Mabuting malaman

- Naka-imbak sa drone ang mga recording. I-download ang kailangan mong itabi bago ito burahin ng **Burahin ang pinakalumang recording kapag kulang na ang espasyo**.
- Ipinapakita ng card na **Storage** sa dashboard at ng buod na **Storage ng recording** ang libreng espasyo.
- Tuloy ang recording kahit naka-off ang **I-enable ang Live Preview?**.
- Kung hindi na tumutugon ang recording service, sinasabi ng page: *Hindi tumutugon ang recording service.* I-restart ang camera service mula sa **Camera → Mga setting ng camera** at [mangolekta ng log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) kung maulit ito.

Source: https://docs.uavmatrix.com/fil/guides/recording-flight-review/
