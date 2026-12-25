# Výstup HUD

> Použijte výstup HUD v MavCraft GCS a sdílejte video s HUD přes RTSP nebo RTP/UDP, nebo ho nahrávejte. Příklady kopírování a vkládání pro OBS, VLC, ffplay a QGroundControl.

**Výstup HUD** posílá video s HUD jiným programům na tomto počítači nebo ve vaší síti a umí ho také nahrávat. Chcete-li streamovat na YouTube nebo jinou službu na internetu, použijte místo toho [Živé vysílání](https://docs.uavmatrix.com/cs/mavcraft/settings/go-live/).

Na pravém okraji otevřete kartu **Video** a v ní sekci **Výstup HUD**.

## Spuštění

![Sekce Výstup HUD: Odeslat Video + HUD, server RTSP zapnutý, port 8554, Kdo může sledovat Tento počítač, odkaz rtsp://127.0.0.1:8554/hud s tlačítkem kopírování, RTP/UDP vypnuto, Nahrávat vypnuto, velikost, snímková frekvence, datový tok, styl HUD a tlačítko Spustit výstup HUD](https://docs.uavmatrix.com/cs/img/mavcraft/settings/video-hud-out.webp)

1. Vyberte, co se má **Odeslat**: **Video + HUD**, **Pouze HUD** nebo **Pouze video**.

2. Zapněte jeden nebo více výstupů:

   - **Server RTSP:** ostatní programy otevřou odkaz. Je to nejjednodušší způsob.
   - **RTP/UDP:** MavCraft posílá video na jednu adresu a port.
   - **Nahrávat:** uloží soubor do vaší složky Videa.

3. Klikněte na **Spustit výstup HUD**.

4. Zkopírujte odkaz tlačítkem vedle něj a vložte ho do druhého programu.

> **Kdo může sledovat**
>
> **Tento počítač** nechá odkaz soukromý jen pro programy na tomto počítači. **Ostatní počítače** zobrazí odkazy i s síťovými adresami tohoto počítače. Stream nemá heslo, takže kdokoli, kdo se dostane na tento počítač, ho pak může sledovat.

## Otevření v jiném programu

**OBS Studio**

1. V **Zdroje** klikněte na **+** a vyberte **Zdroj médií**.
2. Zrušte zaškrtnutí **Místní soubor**.
3. Vložte odkaz do pole **Vstup**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Vyberte **Média › Otevřít síťový proud** a vložte odkaz, nebo spusťte VLC z terminálu s krátkým zpožděním:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Zapněte v MavCraftu **RTP/UDP** a nastavte **Odeslat na** na adresu a port 5600 druhého počítače, například `192.168.1.30:5600`. V QGroundControl otevřete **Nastavení aplikace › Video**, nastavte **Zdroj** na **UDP h.264 Video Stream** a použijte port 5600.

Na jiném počítači nahraďte `127.0.0.1` adresou, kterou MavCraft zobrazí po spuštění výstupu, když je vybrané **Ostatní počítače**.

## Podrobnosti RTP/UDP

Stream je H.264 přes RTP s typem payloadu 96. VLC ho z adresy samotné neotevře. Zatímco MavCraft odesílá, klikněte na **Kopírovat SDP pro VLC**, text uložte jako `hud.sdp` a tento soubor otevřete ve VLC.

Příklad pro přijímací stranu v GStreameru:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Dobré vědět

- **Pouze video** předá stream kamery bez dalšího kódování. Potřebuje stream RTSP nebo RTP/UDP v hlavním zobrazení.
- Výstup HUD a [Živé vysílání](https://docs.uavmatrix.com/cs/mavcraft/settings/go-live/) mohou běžet současně.
- Štítek **VÝST** na hlavním videu ukazuje, že výstup je zapnutý.
- Nahrávky používají formát a limit velikosti z [Video › Místní úložiště videa](https://docs.uavmatrix.com/cs/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/cs/mavcraft/settings/hud-output/
