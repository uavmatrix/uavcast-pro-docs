# HUD izlaz

> Koristite HUD izlaz u MavCraft GCS-u za dijeljenje videa s HUD-om preko RTSP-a ili RTP/UDP-a, ili za snimanje. Primjeri za kopiranje i lijepljenje za OBS, VLC, ffplay i QGroundControl.

**HUD izlaz** šalje video s HUD-om drugim programima na ovom računalu ili u vašoj mreži i može ga snimati. Za prijenos na YouTube ili neku drugu uslugu na internetu koristite [Idi uživo](https://docs.uavmatrix.com/hr/mavcraft/settings/go-live/).

Otvorite karticu **Video** na desnom rubu i otvorite odjeljak **HUD izlaz**.

## Pokretanje

![Odjeljak HUD izlaz: Pošalji Video + HUD, RTSP poslužitelj uključen, port 8554, Tko može gledati Ovo računalo, poveznica rtsp://127.0.0.1:8554/hud s gumbom za kopiranje, RTP/UDP isključen, Snimaj isključeno, veličina, brzina sličica, bitni protok, stil HUD-a i gumb Pokreni HUD izlaz](https://docs.uavmatrix.com/hr/img/mavcraft/settings/video-hud-out.webp)

1. Odaberite što ćete **Poslati**: **Video + HUD**, **Samo HUD** ili **Samo video**.

2. Uključite jedan ili više izlaza:

   - **RTSP poslužitelj:** drugi programi otvaraju poveznicu. Ovo je najlakši način.
   - **RTP/UDP:** MavCraft šalje video na jednu adresu i port.
   - **Snimaj:** sprema datoteku u vašu mapu Videozapisi.

3. Kliknite **Pokreni HUD izlaz**.

4. Kopirajte poveznicu gumbom pored nje i zalijepite je u drugi program.

> **Tko može gledati**
>
> **Ovo računalo** drži poveznicu privatnom za programe na ovom računalu. **Ostala računala** također prikazuju poveznice s mrežnim adresama ovog računala. Tok nema lozinku, pa tada svatko tko može doći do ovog računala može gledati.

## Otvaranje u drugom programu

**OBS Studio**

1. U **Izvori** kliknite **+** i odaberite **Medijski izvor**.
2. Isključite **Lokalna datoteka**.
3. Zalijepite poveznicu u **Ulaz**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Odaberite **Media › Open Network Stream** i zalijepite poveznicu ili pokrenite VLC iz terminala s kratkim kašnjenjem:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

U MavCraftu uključite **RTP/UDP** i postavite **Pošalji na** na adresu drugog računala i port 5600, na primjer `192.168.1.30:5600`. U QGroundControlu otvorite **Application Settings › Video**, postavite **Source** na **UDP h.264 Video Stream** i koristite port 5600.

Na drugom računalu zamijenite `127.0.0.1` adresom koju MavCraft prikaže nakon pokretanja izlaza uz odabrano **Ostala računala**.

## Pojedinosti o RTP/UDP-u

Tok je H.264 preko RTP-a s vrstom korisnog tereta 96. VLC ga ne može otvoriti samo iz adrese. Dok MavCraft šalje, kliknite **Kopiraj SDP za VLC**, spremite tekst kao `hud.sdp` i otvorite tu datoteku u VLC-u.

Primjer za GStreamer na strani prijema:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Dobro je znati

- **Samo video** prosljeđuje tok kamere bez ponovnog kodiranja. Treba RTSP ili RTP/UDP tok u glavnom prikazu.
- HUD izlaz i [Idi uživo](https://docs.uavmatrix.com/hr/mavcraft/settings/go-live/) mogu raditi istovremeno.
- Značka **IZL** na glavnom videu pokazuje da je izlaz uključen.
- Snimke koriste format i ograničenje veličine iz [Video › Lokalna pohrana videa](https://docs.uavmatrix.com/hr/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/hud-output/
