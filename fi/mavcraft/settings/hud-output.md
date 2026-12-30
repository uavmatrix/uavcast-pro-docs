# HUD-ulostulo

> Käytä HUD-ulostuloa MavCraft GCS:ssä videon jakamiseen HUD:n kanssa RTSP- tai RTP/UDP-yhteydellä tai sen tallentamiseen. Kopioi ja liitä -esimerkit OBS:lle, VLC:lle, ffplay:lle ja QGroundControlille.

**HUD-ulostulo** lähettää videon HUD:n kanssa muille ohjelmille tällä tietokoneella tai verkossasi, ja voi tallentaa sen. Jos haluat lähettää internetin palveluun, kuten YouTubeen, käytä sen sijaan [Lähetä suorana](https://docs.uavmatrix.com/fi/mavcraft/settings/go-live/) -toimintoa.

## Käynnistä

Avaa oikeasta reunasta **Video**-välilehti ja avaa osio **HUD-ulostulo**.

![HUD-ulostulo-osio: Lähetä Video + HUD, RTSP-palvelin päällä, portti 8554, Kuka voi katsoa Tämä tietokone, linkki rtsp://127.0.0.1:8554/hud kopiopainikkeen kanssa, RTP/UDP pois, Tallenna pois, koko, kuvataajuus, bittinopeus, HUD-tyyli ja painike Käynnistä HUD-ulostulo](https://docs.uavmatrix.com/fi/img/mavcraft/settings/video-hud-out.webp)

1. Valitse, mitä **Lähetä**: **Video + HUD**, **Vain HUD** tai **Vain video**.

2. Ota käyttöön yksi tai useampi ulostulotapa:

   - **RTSP-palvelin:** muut ohjelmat avaavat linkin. Tämä on helpoin.
   - **RTP/UDP:** MavCraft lähettää videon yhteen osoitteeseen ja porttiin.
   - **Tallenna:** tallentaa tiedoston Videot-kansioosi.

3. Napsauta **Käynnistä HUD-ulostulo**.

4. Kopioi linkki sen vieressä olevalla painikkeella ja liitä se toiseen ohjelmaan.

> **Kuka voi katsoa**
>
> **Tämä tietokone** pitää linkin yksityisenä tämän tietokoneen ohjelmille. **Muut tietokoneet** näyttää myös linkit tämän tietokoneen verkko-osoitteilla. Suoratoistossa ei ole salasanaa, joten kuka tahansa, joka voi tavoittaa tämän tietokoneen, voi katsoa sen.

## Avaa toisessa ohjelmassa

**OBS Studio**

1. Kohdassa **Sources** napsauta **+** ja valitse **Media Source**.
2. Tyhjennä valinta kohdasta **Local File**.
3. Liitä linkki kenttään **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Valitse **Media › Open Network Stream** ja liitä linkki, tai käynnistä VLC päätteestä lyhyellä viiveellä:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Ota MavCraftissa käyttöön **RTP/UDP** ja aseta **Lähetä kohteeseen** toisen tietokoneen osoitteeksi ja portiksi 5600, esimerkiksi `192.168.1.30:5600`. QGroundControlissa avaa **Application Settings › Video**, aseta **Source** arvoon **UDP h.264 Video Stream** ja käytä porttia 5600.

Toisella tietokoneella korvaa `127.0.0.1` osoitteella, jonka MavCraft näyttää, kun olet käynnistänyt ulostulon ja valinnut **Muut tietokoneet**.

## RTP/UDP-tiedot

Virta on H.264-muodossa RTP:n päällä, hyötykuormatyyppi 96. VLC ei avaa sitä pelkästä osoitteesta. Napsauta **Kopioi SDP VLC:lle**, kun MavCraft lähettää, tallenna teksti tiedostoon `hud.sdp` ja avaa tiedosto VLC:ssä.

GStreamer-esimerkki vastaanottavalle puolelle:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Hyvä tietää

- **Vain video** välittää kameran virran ilman uudelleenkoodausta. Se tarvitsee RTSP- tai RTP/UDP-virran päänäkymässä.
- HUD-ulostulo ja [Lähetä suorana](https://docs.uavmatrix.com/fi/mavcraft/settings/go-live/) voivat olla käynnissä samaan aikaan.
- **ULOS**-merkki päävideon päällä kertoo, että ulostulo on päällä.
- Tallenteet käyttävät muotoa ja kokorajaa kohdassa [Video › Paikallinen videotallennus](https://docs.uavmatrix.com/fi/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/fi/mavcraft/settings/hud-output/
