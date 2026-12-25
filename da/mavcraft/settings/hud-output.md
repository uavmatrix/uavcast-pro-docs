# HUD-udgang

> Brug HUD-udgang i MavCraft GCS til at dele videoen med HUD'et over RTSP eller RTP/UDP, eller optage den. Kopiér-og-indsæt-eksempler til OBS, VLC, ffplay og QGroundControl.

**HUD-udgang** sender videoen med HUD'et til andre programmer på denne computer eller på dit netværk, og den kan optage den. Vil du streame til YouTube eller en anden tjeneste på internettet, så brug i stedet [Gå live](https://docs.uavmatrix.com/da/mavcraft/settings/go-live/).

Åbn fanen **Video** på højre kant, og åbn afsnittet **HUD-udgang**.

## Start den

![Afsnittet HUD-udgang: Send Video + HUD, RTSP-server slået til, port 8554, Hvem kan se Denne computer, linket rtsp://127.0.0.1:8554/hud med en kopiknap, RTP/UDP fra, Optag fra, størrelse, billedhastighed, bitrate, HUD-stil og knappen Start HUD-udgang](https://docs.uavmatrix.com/da/img/mavcraft/settings/video-hud-out.webp)

1. Vælg hvad du vil **Send**: **Video + HUD**, **Kun HUD** eller **Kun video**.

2. Slå en eller flere udgange til:

   - **RTSP-server:** andre programmer åbner et link. Det er den nemmeste.
   - **RTP/UDP:** MavCraft sender videoen til én adresse og port.
   - **Optag:** gemmer en fil i din Videos-mappe.

3. Klik på **Start HUD-udgang**.

4. Kopiér linket med knappen ved siden af, og indsæt det i det andet program.

> **Hvem kan se**
>
> **Denne computer** holder linket privat for programmer på denne computer. **Andre computere** viser også links med denne computers netværksadresser. Streamen har ingen adgangskode, så enhver, der kan nå denne computer, kan så se med.

## Åbn den i et andet program

**OBS Studio**

1. Under **Kilder** klikker du på **+** og vælger **Media Source**.
2. Fravælg **Lokal fil**.
3. Indsæt linket i **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Vælg **Media › Open Network Stream**, og indsæt linket, eller start VLC fra en terminal med en kort forsinkelse:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Slå **RTP/UDP** til i MavCraft, og sæt **Send til** til den anden computers adresse og port 5600, fx `192.168.1.30:5600`. I QGroundControl åbner du **Application Settings › Video**, sætter **Source** til **UDP h.264 Video Stream** og bruger port 5600.

På en anden computer erstatter du `127.0.0.1` med den adresse, MavCraft viser, efter du har startet udgangen med **Andre computere** valgt.

## RTP/UDP-detaljer

Streamen er H.264 over RTP med payload-type 96. VLC kan ikke åbne den ud fra adressen alene. Klik på **Kopiér SDP til VLC**, mens MavCraft sender, gem teksten som `hud.sdp`, og åbn filen i VLC.

GStreamer-eksempel til modtageren:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Godt at vide

- **Kun video** videresender kameraets stream uden at kode den igen. Den kræver en RTSP- eller RTP/UDP-stream i hovedvisningen.
- HUD-udgang og [Gå live](https://docs.uavmatrix.com/da/mavcraft/settings/go-live/) kan køre samtidig.
- Et **UD**-mærke på hovedvideoen viser, at udgangen er tændt.
- Optagelser bruger formatet og størrelsesgrænsen under [Video › Lokal videolagring](https://docs.uavmatrix.com/da/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/da/mavcraft/settings/hud-output/
