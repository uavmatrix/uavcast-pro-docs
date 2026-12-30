# HUD-uitvoer

> Gebruik HUD-uitvoer in MavCraft GCS om de video met de HUD via RTSP of RTP/UDP te delen, of op te nemen. Kopieer-en-plak-voorbeelden voor OBS, VLC, ffplay en QGroundControl.

Met **HUD-uitvoer** stuurt u de video met de HUD naar andere programma's op deze computer of op uw netwerk, en kunt u die opnemen. Wilt u streamen naar YouTube of een andere dienst op internet, gebruik dan [Live gaan](https://docs.uavmatrix.com/nl/mavcraft/settings/go-live/).

Open het tabblad **Video** aan de rechterrand en open de sectie **HUD-uitvoer**.

## Starten

![De sectie HUD-uitvoer: Verzenden Video + HUD, RTSP-server aan, poort 8554, Wie kan meekijken Deze computer, de link rtsp://127.0.0.1:8554/hud met een kopieerknop, RTP/UDP uit, Opnemen uit, grootte, beeldfrequentie, bitrate, HUD-stijl en de knop HUD-uitvoer starten](https://docs.uavmatrix.com/nl/img/mavcraft/settings/video-hud-out.webp)

1. Kies wat u wilt **Verzenden**: **Video + HUD**, **Alleen HUD** of **Alleen video**.

2. Zet een of meer uitgangen aan:

   - **RTSP-server:** andere programma's openen een link. Dit is de eenvoudigste manier.
   - **RTP/UDP:** MavCraft stuurt de video naar één adres en poort.
   - **Opnemen:** slaat een bestand op in uw map Video's.

3. Klik op **HUD-uitvoer starten**.

4. Kopieer de link met de knop ernaast en plak die in het andere programma.

> **Wie kan meekijken**
>
> **Deze computer** houdt de link privé voor programma's op deze computer. **Andere computers** toont ook links met de netwerkadressen van deze computer. De stream heeft geen wachtwoord, dus iedereen die deze computer kan bereiken, kan dan meekijken.

## Openen in een ander programma

**OBS Studio**

1. Klik in **Sources** op **+** en kies **Media Source**.
2. Zet het vinkje bij **Local File** uit.
3. Plak de link in **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Kies **Media › Open Network Stream** en plak de link, of start VLC vanuit een terminal met een korte buffer:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Zet **RTP/UDP** aan in MavCraft en zet **Verzenden naar** op het adres en de poort 5600 van de andere computer, bijvoorbeeld `192.168.1.30:5600`. Open in QGroundControl **Application Settings › Video**, zet **Source** op **UDP h.264 Video Stream** en gebruik poort 5600.

Op een andere computer vervangt u `127.0.0.1` door het adres dat MavCraft toont nadat u de uitvoer hebt gestart met **Andere computers** geselecteerd.

## RTP/UDP-details

De stream is H.264 over RTP met payload-type 96. VLC kan hem niet alleen met het adres openen. Klik op **SDP voor VLC kopiëren** terwijl MavCraft verstuurt, sla de tekst op als `hud.sdp` en open dat bestand in VLC.

Voorbeeld met GStreamer voor de ontvangende kant:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Goed om te weten

- **Alleen video** geeft de stream van de camera door zonder hem opnieuw te coderen. Er is een RTSP- of RTP/UDP-stream in de hoofdweergave nodig.
- HUD-uitvoer en [Live gaan](https://docs.uavmatrix.com/nl/mavcraft/settings/go-live/) kunnen tegelijk draaien.
- Een **OUT**-badge op de hoofdvideo laat zien dat de uitvoer aan staat.
- Opnamen gebruiken het formaat en de groottelimiet onder [Video › Lokale videoopslag](https://docs.uavmatrix.com/nl/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/hud-output/
