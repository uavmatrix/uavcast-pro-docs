# HUD-utgång

> Använd HUD-utgång i MavCraft GCS för att dela videon med HUD via RTSP eller RTP/UDP, eller spela in den. Kopiera-och-klistra-exempel för OBS, VLC, ffplay och QGroundControl.

**HUD-utgång** skickar videon med HUD till andra program på den här datorn eller i ditt nätverk, och kan spela in den. Vill du strömma till YouTube eller en annan tjänst på internet använder du i stället [Gå live](https://docs.uavmatrix.com/sv/mavcraft/settings/go-live/).

Öppna fliken **Video** på högerkanten och öppna avsnittet **HUD-utgång**.

## Starta den

![Avsnittet HUD-utgång: Skicka Video + HUD, RTSP-server på, port 8554, Vem kan titta Den här datorn, länken rtsp://127.0.0.1:8554/hud med en kopieringsknapp, RTP/UDP av, Spela in av, storlek, bildfrekvens, bitrate, HUD-stil och knappen Starta HUD-utgång](https://docs.uavmatrix.com/sv/img/mavcraft/settings/video-hud-out.webp)

1. Välj vad du vill **Skicka**: **Video + HUD**, **Endast HUD** eller **Endast video**.

2. Slå på ett eller flera sätt ut:

   - **RTSP-server:** andra program öppnar en länk. Det här är det enklaste sättet.
   - **RTP/UDP:** MavCraft skickar videon till en adress och port.
   - **Spela in:** sparar en fil i din mapp för Videor.

3. Klicka på **Starta HUD-utgång**.

4. Kopiera länken med knappen bredvid och klistra in den i det andra programmet.

> **Vem kan titta**
>
> **Den här datorn** håller länken privat för program på den här datorn. **Andra datorer** visar också länkar med den här datorns nätverksadresser. Strömmen har inget lösenord, så vem som helst som kan nå den här datorn kan då titta.

## Öppna den i ett annat program

**OBS Studio**

1. I **Källor** klickar du på **+** och väljer **Mediakälla**.
2. Avmarkera **Lokal fil**.
3. Klistra in länken i **Ingång**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Välj **Media › Öppna nätverksström** och klistra in länken, eller starta VLC från en terminal med en kort fördröjning:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Slå på **RTP/UDP** i MavCraft och ställ in **Skicka till** till den andra datorns adress och port 5600, till exempel `192.168.1.30:5600`. I QGroundControl öppnar du **Application Settings › Video**, ställer in **Source** till **UDP h.264 Video Stream** och använder port 5600.

På en annan dator ersätter du `127.0.0.1` med adressen som MavCraft visar när du har startat utgången med **Andra datorer** valt.

## RTP/UDP-detaljer

Strömmen är H.264 över RTP med payload-typ 96. VLC kan inte öppna den enbart med adressen. Klicka på **Kopiera SDP för VLC** medan MavCraft skickar, spara texten som `hud.sdp` och öppna den filen i VLC.

GStreamer-exempel för mottagarsidan:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Bra att veta

- **Endast video** skickar vidare kamerans ström utan att koda den igen. Den behöver en RTSP- eller RTP/UDP-ström i huvudvyn.
- HUD-utgång och [Gå live](https://docs.uavmatrix.com/sv/mavcraft/settings/go-live/) kan köras samtidigt.
- En **UT**-bricka på huvudvideon visar att utgången är på.
- Inspelningar använder formatet och storleksgränsen under [Video › Lokal videolagring](https://docs.uavmatrix.com/sv/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/hud-output/
