# Výstup HUD

> Použite výstup HUD v MavCraft GCS na zdieľanie videa s HUD cez RTSP alebo RTP/UDP, alebo na jeho nahrávanie. Príklady na skopírovanie pre OBS, VLC, ffplay a QGroundControl.

**Výstup HUD** posiela video s HUD ďalším programom v tomto počítači alebo vo vašej sieti a dokáže ho aj nahrávať. Ak chcete vysielať na YouTube alebo inú službu na internete, použite namiesto toho [Vysielať naživo](https://docs.uavmatrix.com/sk/mavcraft/settings/go-live/).

Otvorte kartu **Video** na pravom okraji a otvorte sekciu **Výstup HUD**.

## Spustenie

![Sekcia Výstup HUD: Odoslať Video + HUD, RTSP server zapnutý, port 8554, Kto môže sledovať Tento počítač, odkaz rtsp://127.0.0.1:8554/hud s tlačidlom kopírovania, RTP/UDP vypnuté, Nahrávať vypnuté, veľkosť, snímková frekvencia, bitová rýchlosť, štýl HUD a tlačidlo Spustiť výstup HUD](https://docs.uavmatrix.com/sk/img/mavcraft/settings/video-hud-out.webp)

1. Vyberte, čo chcete **Odoslať**: **Video + HUD**, **Iba HUD** alebo **Iba video**.

2. Zapnite jeden alebo viac spôsobov odoslania:

   - **RTSP server:** ostatné programy otvoria odkaz. Toto je najjednoduchší spôsob.
   - **RTP/UDP:** MavCraft posiela video na jednu adresu a port.
   - **Nahrávať:** uloží súbor do priečinka Videá.

3. Kliknite na **Spustiť výstup HUD**.

4. Skopírujte odkaz tlačidlom vedľa neho a vložte ho do druhého programu.

> **Kto môže sledovať**
>
> **Tento počítač** nechá odkaz súkromný pre programy na tomto počítači. **Ostatné počítače** zobrazí odkazy aj s sieťovými adresami tohto počítača. Stream nemá heslo, takže ho potom môže sledovať ktokoľvek, kto sa dokáže dostať k tomuto počítaču.

## Otvorenie v inom programe

**OBS Studio**

1. V **Sources** kliknite na **+** a vyberte **Media Source**.
2. Zrušte začiarknutie **Local File**.
3. Vložte odkaz do poľa **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Vyberte **Media › Open Network Stream** a vložte odkaz, alebo spustite VLC z terminálu s krátkym oneskorením:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

V MavCraft zapnite **RTP/UDP** a nastavte **Odoslať na** na adresu druhého počítača a port 5600, napríklad `192.168.1.30:5600`. V QGroundControl otvorte **Application Settings › Video**, nastavte **Source** na **UDP h.264 Video Stream** a použite port 5600.

Na inom počítači nahraďte `127.0.0.1` adresou, ktorú MavCraft zobrazí po spustení výstupu s vybratou možnosťou **Ostatné počítače**.

## Podrobnosti RTP/UDP

Stream je H.264 cez RTP s typom payloadu 96. VLC ho z adresy samotnej neotvorí. Kliknite na **Kopírovať SDP pre VLC**, keď MavCraft odosiela, uložte text ako `hud.sdp` a tento súbor otvorte vo VLC.

Príklad pre GStreamer na strane prijímača:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Dobré vedieť

- **Iba video** posiela stream kamery ďalej bez nového kódovania. Potrebuje stream RTSP alebo RTP/UDP v hlavnom pohľade.
- Výstup HUD a [Vysielať naživo](https://docs.uavmatrix.com/sk/mavcraft/settings/go-live/) môžu bežať súčasne.
- Štítok **VÝST** na hlavnom videu ukazuje, že výstup je zapnutý.
- Nahrávky používajú formát a limit veľkosti z sekcie [Video › Lokálne úložisko videa](https://docs.uavmatrix.com/sk/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/hud-output/
