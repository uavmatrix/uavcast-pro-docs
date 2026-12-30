# Ääni

> Lisää ääntä USB-mikrofonilta tai verkkokameran sisäiseltä mikrofonilta UAVcast-Pron live-esikatseluun ja lähetä se maa-asemille Opus- tai AAC-muodossa RTP-protokollalla Videoportti + 2 -portissa.

UAVcast-Pro voi lisätä ääntä USB-mikrofonilta tai USB-kameran sisäiseltä mikrofonilta. Ääni koodataan Opus- tai AAC-muotoon, mikä kuluttaa vähän suoritinta ja kaistaa. Ääni toistuu aina live-esikatselussa, ja voit lähettää sen maa-asemille myös erillisenä RTP-virtana. Löydät sen **Kamera → Kameran asetukset** -sivun kortista **Ääni**.

## Äänen käyttöönotto

1. Kytke USB-mikrofoni tai käytä verkkokameraa, jossa on sisäinen mikrofoni.
2. Avaa **Kamera → Kameran asetukset** ja kytke **Ääni** päälle.
3. Jätä **Äänilaite**-asetukseksi **Auto (kameran mikrofoni, jos on)** tai valitse laite. Testaa yhteys ilman mikrofonia valitsemalla **Testiääni (ei tarvitse mikrofonia)**.
4. Seuraa tilanäyttöä. **Ääni suorana** liikkuvalla tasomittarilla tarkoittaa, että ääni tallentuu.
5. Kohdassa **Live-esikatselu** poista soittimen mykistys. Selaimet käynnistävät esikatselun mykistettynä.

![Kamera-sivun Ääni-kortti, ääni on pois päältä ja tilana on Pois](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Ääni, kytkettynä pois päältä. Kytke se päälle, jotta voit valita mikrofonin ja bittinopeuden.*

Jos mikrofoni vikaantuu, video ei koskaan keskeydy. Tilanäytössä näkyy sen sijaan **Äänivirhe** ja sen syy.

## Äänen lähetys maa-asemille

Kytke päälle **Lähetä ääni maa-asemille**. UAVcast-Pro lähettää silloin erillisen RTP-virran jokaiselle videota vastaanottavalle maa-asemalle kyseisen kohteen **Videoportti + 2** -portissa. Oletusvideoportilla se on `5602`. Kaksi kohdetta samalla tietokoneella tarvitsevat siis videoportit vähintään 3 välein, esimerkiksi `5600` ja `5603`.

QGroundControl ja Mission Planner jättävät äänen huomiotta. Toista se GStreamerilla:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Virta on Opus-muotoinen, 48 kHz, RTP-kuormatyyppi 97. VLC voi toistaa sen SDP-tiedoston avulla, joka kuvaa nämä arvot.

## Opus tai AAC

> **huomautus**
>
> Asetus **Muoto** vaatii UAVcast-Pro v6.6.5 -version tai uudemman.

**Muoto** määrää, miten ääni koodataan. Pidä **Opus** valittuna, ellei vastaanottava laite tue Opus-muotoa. Monet suoratoistopalvelimet eivät tue sitä, jolloin valitse **AAC**. Se lisää viivettä hieman.

Suoratoistopalvelimet ja tallentimet saavat kuvan ja äänen samassa virrassa, kun ne [hakevat sen RTSP:n kautta](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Tämä komento välittää H.264-videon ja AAC-äänen RTMP-palvelimelle koodaamatta niitä uudelleen:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Kun **Lähetä ääni maa-asemille** on päällä, AAC menee samaan porttiin kuin Opus, kuormatyypillä 98. Toista se GStreamerilla:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Kyseessä on AAC-LC stereona 48 kHz:llä, lähetettynä muodossa `mpeg4-generic` (RFC 3640). Vastaavat [SDP-rivit](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/vlc-and-rtsp/) ovat VLC-sivulla.

- MavCraft toistaa molemmat muodot. Päivitä se ensin: vanhemmat versiot eivät tunnista AAC:tä UDP:n tai suoran yhteyden kautta.
- Kameran sivun **Live-esikatselu** toistaa äänen molemmilla muodoilla. Selaimet eivät voi toistaa AAC:tä WebRTC:n yli, joten median palvelimen oma sivu portissa 8889 on AAC:llä äänetön.

## Asetusluettelo

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Ääni** | Pois | Päällä, pois | Minkä tahansa äänen asetuksen muuttaminen käynnistää kameran palvelun uudelleen. |
| **Äänilaite** | **Auto (kameran mikrofoni, jos on)** | Auto, tunnistetut äänilaitteet, **Testiääni (ei tarvitse mikrofonia)** | Tallennettu laite, joka on irrotettu, näkyy muodossa *(ei yhdistetty)*. |
| **Muoto** | **Opus** | Opus, AAC | AAC on tarkoitettu suoratoistopalvelimille ja soittimille, jotka eivät tue Opusta. Vaatii version 6.6.5 tai uudemman. |
| **Bittinopeus** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps riittää puheelle ja moottorin äänelle. |
| **Lähetä ääni maa-asemille** | Pois | Päällä, pois | RTP (Opus tai AAC) Videoportti + 2 -porttiin jokaisessa kohteessa, jossa video on käytössä. |

## Vianmääritys

- *Äänityslaitetta ei löytynyt*: kytke USB-mikrofoni tai kamera, jossa on sisäinen mikrofoni. Dronella `arecord -l` listaa äänitystä tekevät laitteet.
- **Ei signaalia**: laite on auki mutta hiljainen. Tarkista mikrofonin mykistyskytkin tai kokeile **Testiääni**-asetusta.
- Ääni näkyy esikatselussa, mutta ei maa-asemalla: varmista, että **Lähetä ääni maa-asemille** on päällä, että kohteella on **Ota video käyttöön** päällä ja että vastaanottimesi kuuntelee porttia Videoportti + 2 ja odottaa valittua **Muotoa**.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/
