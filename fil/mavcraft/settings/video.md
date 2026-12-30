# Video

> I-set up ang video ng drone sa MavCraft GCS: maghanap ng camera o mag-type ng RTSP, UDP o MJPEG address, ilagay ang HUD sa ibabaw ng video, piliin ang decoder, at mag-record sa disk.

Itinatakda ng tab na **Video** sa kanang gilid kung saan galing ang video at kung paano ito ipinapakita at nire-record. Para ipadala ang video sa mga manonood, tingnan ang [Mag-live](https://docs.uavmatrix.com/fil/mavcraft/settings/go-live/) at [HUD output](https://docs.uavmatrix.com/fil/mavcraft/settings/hud-output/).

## Pinagmulan

![Ang seksyong Pinagmulan: field ng address na may udp://0.0.0.0:5600, button na Ipakita at Ihinto, at Estado: naka-off ang video](https://docs.uavmatrix.com/fil/img/mavcraft/settings/video-source.webp)

I-type o i-paste ang address ng stream mo at i-click ang **Ipakita**. Sinasabi ng **Estado** kung ano ang nangyayari.

Kung hindi mo alam ang address, gamitin ang **Hanapin ang mga video source** sa susunod na seksyon.

```text
udp://0.0.0.0:5600                        H.264 o H.265 sa RTP, ipinapadala sa port 5600 ng computer na ito
udp://239.255.0.1:5600                    pareho, mula sa multicast group
rtsp://192.168.1.20:8554/main             isang RTSP camera o server
rtsp://user:password@192.168.1.20/stream  isang RTSP camera na may login
http://192.168.1.20:8080/video            MJPEG sa web page
```

Hindi na kailangan ng address ang drone na may UAVcast-Pro sa isang [direktang link](https://docs.uavmatrix.com/fil/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g). Kusang nagsisimula ang video nito.

## Mga source

![Ang seksyong Mga source: Wala pang nahanap na video, button na Hanapin ang mga video source, button na Mga USB capture device, at naka-on ang Awtomatikong simulan ang video](https://docs.uavmatrix.com/fil/img/mavcraft/settings/video-sources.webp)

- **Hanapin ang mga video source** ay naghahanap ng mga stream sa network at inililista ang mga ito. I-click ang isa para ipakita ito, o idagdag ito bilang ibang stream.
- **Mga USB capture device** ay naglilista ng mga webcam at HDMI capture stick sa computer na ito, halimbawa ng receiver ng analog o digital goggles.
- **Awtomatikong simulan ang video** ay ipinapakita ang unang stream na mahanap nito: sa UDP 5600 hanggang 5602, sa RTSP sa sasakyan, o ang inanunsyo ng camera ng sasakyan.

## Display

![Ang seksyong Display: HUD overlay na Buo, naka-on ang Sundan ang aktibong sasakyan, Pinakamaraming stream nang sabay na 6, Pangunahing view na Mapa, Aspect ratio na Auto at lakas ng tunog ng video](https://docs.uavmatrix.com/fil/img/mavcraft/settings/video-display.webp)

- **HUD overlay:** ang mga instrumento sa ibabaw ng video. Piliin ang **Buo**, **Minimal** o **Naka-off**.
- **Sundan ang aktibong sasakyan:** kapag lumipat ka sa ibang sasakyan, lumilipat din ang video sa camera nito.
- **Pinakamaraming stream nang sabay:** ilang video card ang puwedeng tumakbo nang sabay. Ibaba ito sa mabagal na computer.
- **Pangunahing view:** kung ang mapa o ang video ang pupuno sa bintana. I-double-click ang maliit para magpalitan sila.
- **Aspect ratio:** iwan sa **Auto** maliban kung mukhang nakaunat ang larawan.
- **Lakas ng tunog ng video:** i-on ang tunog ng isang video gamit ang speaker button sa video na iyon.

## Decoding

![Ang seksyong Decoding: Video decoder na Awtomatiko, at naka-on ang Low latency mode](https://docs.uavmatrix.com/fil/img/mavcraft/settings/video-decoding.webp)

- **Video decoder:** ang **Awtomatiko** ay gumagamit ng graphics card kapag kaya nito, at software kung hindi. Pumili ng iba lang kapag sira ang larawan o nagfi-freeze ito.
- **Low latency mode:** nilalaktawan ang mga huling frame para sa pinakamaikling delay. I-off ito para sa mas makinis na larawan na may kaunting delay, halimbawa kapag nanonood ka lang o nagre-record.

## Lokal na storage ng video

![Ang seksyong Lokal na storage ng video: Format ng record file na MP4, naka-off ang Awtomatikong burahin ang mga na-save na recording, at Pinakamalaking gamit ng storage na 20 GB](https://docs.uavmatrix.com/fil/img/mavcraft/settings/video-storage.webp)

- **Format ng record file:** ang MP4 ay gumagana sa lahat ng lugar at puwedeng i-replay kasama ng mga flight log. Pinananatili ng MKV ang nairekord kung huminto ang app o computer sa kalagitnaan. Laging nase-save bilang MKV ang H.265 na stream.
- **Awtomatikong burahin ang mga na-save na recording:** kapag naka-on ito, binubura ng bagong recording ang pinakamatanda kapag mas malaki na ang folder kaysa sa **Pinakamalaking gamit ng storage**.

Simulan ang recording mula sa right-click menu ng video.

Naka-off ang video hangga't hindi mo ito sinisimulan. Ang [demo](https://docs.uavmatrix.com/fil/mavcraft/connections/#demo) ay nagpapakita ng simulated na camera.

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/video/
