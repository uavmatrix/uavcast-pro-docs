# Ieșire HUD

> Folosiți ieșirea HUD din MavCraft GCS ca să trimiteți video-ul cu HUD prin RTSP sau RTP/UDP, sau ca să-l înregistrați. Exemple de copiat și lipit pentru OBS, VLC, ffplay și QGroundControl.

**Ieșirea HUD** trimite video-ul cu HUD către alte programe de pe acest calculator sau din rețeaua dumneavoastră și îl poate înregistra. Ca să transmiteți pe YouTube sau pe alt serviciu de pe internet, folosiți [Transmisia live](https://docs.uavmatrix.com/ro/mavcraft/settings/go-live/).

Deschideți fila **Video** din marginea din dreapta și deschideți secțiunea **Ieșire HUD**.

## Pornirea

![Secțiunea Ieșire HUD: Trimite Video + HUD, Server RTSP pornit, portul 8554, Cine poate urmări Acest calculator, linkul rtsp://127.0.0.1:8554/hud cu buton de copiere, RTP/UDP oprit, Înregistrează oprit, dimensiune, rată cadre, rată de biți, stil HUD și butonul Pornește ieșirea HUD](https://docs.uavmatrix.com/ro/img/mavcraft/settings/video-hud-out.webp)

1. Alegeți ce se **Trimite**: **Video + HUD**, **Doar HUD** sau **Doar video**.

2. Porniți una sau mai multe ieșiri:

   - **Server RTSP:** alte programe deschid un link. Este cea mai simplă variantă.
   - **RTP/UDP:** MavCraft trimite video-ul către o adresă și un port.
   - **Înregistrează:** salvează un fișier în folderul Videoclipuri.

3. Faceți clic pe **Pornește ieșirea HUD**.

4. Copiați linkul cu butonul de lângă el și lipiți-l în celălalt program.

> **Cine poate urmări**
>
> **Acest calculator** păstrează linkul privat pentru programele de pe acest calculator. **Alte calculatoare** afișează și linkuri cu adresele de rețea ale acestui calculator. Transmisia nu are parolă, deci oricine poate ajunge la acest calculator o poate urmări atunci.

## Deschiderea într-un alt program

**OBS Studio**

1. În **Sources**, faceți clic pe **+** și alegeți **Media Source**.
2. Debifați **Local File**.
3. Lipiți linkul în **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Alegeți **Media › Open Network Stream** și lipiți linkul, sau porniți VLC dintr-un terminal, cu o întârziere scurtă:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Activați **RTP/UDP** în MavCraft și setați **Trimite la** la adresa celuilalt calculator și portul 5600, de exemplu `192.168.1.30:5600`. În QGroundControl, deschideți **Application Settings › Video**, setați **Source** la **UDP h.264 Video Stream** și folosiți portul 5600.

Pe alt calculator, înlocuiți `127.0.0.1` cu adresa pe care o arată MavCraft după ce porniți ieșirea, cu **Alte calculatoare** selectat.

## Detalii RTP/UDP

Fluxul este H.264 peste RTP, cu tipul de payload 96. VLC nu îl poate deschide doar cu adresa. Faceți clic pe **Copiază SDP pentru VLC** cât timp MavCraft trimite, salvați textul ca `hud.sdp` și deschideți acel fișier în VLC.

Exemplu GStreamer pentru partea de recepție:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## De reținut

- **Doar video** transmite mai departe fluxul camerei fără să-l recodifice. Are nevoie de un flux RTSP sau RTP/UDP în vederea principală.
- Ieșirea HUD și [Transmisia live](https://docs.uavmatrix.com/ro/mavcraft/settings/go-live/) pot rula în același timp.
- O insignă **IEȘ** pe video-ul principal arată că ieșirea este pornită.
- Înregistrările folosesc formatul și limita de dimensiune de la [Video › Stocare locală video](https://docs.uavmatrix.com/ro/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/hud-output/
