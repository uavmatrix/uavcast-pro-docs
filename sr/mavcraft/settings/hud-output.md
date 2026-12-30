# Izlaz HUD-a

> Koristite izlaz HUD-a u MavCraft GCS-u da podelite video sa HUD-om preko RTSP-a ili RTP/UDP-a, ili da ga snimite. Primeri za kopiranje i lepljenje za OBS, VLC, ffplay i QGroundControl.

**Izlaz HUD-a** šalje video sa HUD-om drugim programima na ovom računaru ili u mreži, i može da ga snimi. Ako želite da strimujete na YouTube ili drugi servis na internetu, koristite umesto toga [Idi uživo](https://docs.uavmatrix.com/sr/mavcraft/settings/go-live/).

Otvorite karticu **Video** na desnoj ivici i otvorite odeljak **Izlaz HUD-a**.

## Pokretanje

![Odeljak Izlaz HUD-a: Pošalji Video + HUD, RTSP server uključen, port 8554, Ko može da gleda Ovaj računar, veza rtsp://127.0.0.1:8554/hud sa dugmetom za kopiranje, RTP/UDP isključeno, Snimaj isključeno, veličina, brzina kadrova, protok, stil HUD-a i dugme Pokreni izlaz HUD-a](https://docs.uavmatrix.com/sr/img/mavcraft/settings/video-hud-out.webp)

1. Pod **Pošalji** izaberite: **Video + HUD**, **Samo HUD** ili **Samo video**.

2. Uključite jedan ili više izlaza:

   - **RTSP server:** drugi programi otvaraju vezu. Ovo je najlakši način.
   - **RTP/UDP:** MavCraft šalje video na jednu adresu i port.
   - **Snimaj:** čuva datoteku u fascikli Videos.

3. Kliknite **Pokreni izlaz HUD-a**.

4. Kopirajte vezu pomoću dugmeta pored nje i nalepite je u drugi program.

> **Ko može da gleda**
>
> **Ovaj računar** drži vezu privatnom za programe na ovom računaru. **Drugi računari** takođe prikazuju veze sa mrežnim adresama ovog računara. Strim nema lozinku, pa svako ko može da dosegne ovaj računar tada može da ga gleda.

## Otvaranje u drugom programu

**OBS Studio**

1. U **Sources** kliknite **+** i izaberite **Media Source**.
2. Isključite **Local File**.
3. Nalepite vezu u **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Izaberite **Media › Open Network Stream** i nalepite vezu, ili pokrenite VLC iz terminala sa kratkim baferom:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Uključite **RTP/UDP** u MavCraft-u i u **Pošalji na** upišite adresu drugog računara i port 5600, na primer `192.168.1.30:5600`. U QGroundControl-u otvorite **Application Settings › Video**, postavite **Source** na **UDP h.264 Video Stream** i koristite port 5600.

Na drugom računaru zamenite `127.0.0.1` adresom koju MavCraft prikaže posle pokretanja izlaza, sa izabranim **Drugi računari**.

## RTP/UDP detalji

Strim je H.264 preko RTP-a, sa tipom payload-a 96. VLC ne može da ga otvori samo sa adrese. Kliknite **Kopiraj SDP za VLC** dok MavCraft šalje, sačuvajte tekst kao `hud.sdp` i otvorite tu datoteku u VLC-u.

Primer za GStreamer na strani prijema:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Dobro je znati

- **Samo video** prosleđuje tok kamere bez ponovnog enkodiranja. Potreban je RTSP ili RTP/UDP tok u glavnom prikazu.
- Izlaz HUD-a i [Idi uživo](https://docs.uavmatrix.com/sr/mavcraft/settings/go-live/) mogu da rade istovremeno.
- Značka **OUT** na glavnom videu pokazuje da je izlaz uključen.
- Snimci koriste format i ograničenje veličine iz [Video › Lokalno skladište videa](https://docs.uavmatrix.com/sr/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/hud-output/
