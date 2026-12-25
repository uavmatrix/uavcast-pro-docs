# GStreamer na macOS

> Nainstalujte GStreamer na Mac přes Homebrew nebo oficiální balíček a přehrajte video H.264 z dronu UAVcast-Pro a zvuk Opus pomocí gst-launch-1.0, včetně výzvy firewallu macOS.

GStreamer přehraje videostream UAVcast-Pro v okně z Terminálu. Použijte ho k testu cesty videa, ke sledování druhé kamery vedle QGroundControl nebo k poslechu zvuku. Funguje na Macu s čipem Apple silicon i na Macu s procesorem Intel.

## Než začnete

Na dronu přidejte cíl na stránce [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) s IP adresou tohoto Macu (**Nastavení systému → Síť**; přes 4G použijte adresu VPN) a zapněte **Zapnout video**.

## Instalace GStreameru

**Homebrew**

```bash
brew install gstreamer
```

Formule Homebrew obsahuje sady pluginů base, good, bad, ugly a libav, takže `avdec_h264` tam je.

**Oficiální balíček**

1. Stáhněte balíček **runtime** pro macOS z [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) a nainstalujte ho.

2. Přidejte ho do PATH v Terminálu:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Instalaci zkontrolujte příkazem `gst-launch-1.0 --version` a dekodér H.264 příkazem `gst-inspect-1.0 avdec_h264` (vypíše podrobnosti o prvku; *No such element or plugin* znamená, že chybí).

## Přehrání videa

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Poprvé se macOS zeptá, zda může `gst-launch-1.0` přijímat příchozí síťová spojení. Zvolte **Povolit**. Okno se otevře, jakmile dorazí první klíčový snímek; zastavíte ho stiskem **Ctrl+C** v Terminálu.

> **Co byste měli vidět**
>
> 1. Terminál vypíše `Setting pipeline to PLAYING ...` a čeká na video.
> 2. Když dorazí první pakety, `-v` vypíše řádky obsahující `caps = application/x-rtp`.
> 3. Otevře se okno s obrazem z kamery.
>
> Pokud se to zastaví po kroku 1, video na tento počítač nedorazí: viz tabulku Řešení problémů níže.

- **Kamera 2** při [dvojitém streamu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/): spusťte znovu s `port=5601`.
- **Nižší latence** na dobrém spojení: nahraďte `rtpjitterbuffer` za `rtpjitterbuffer latency=0`.
- Pokud se okno neobjeví, i když pakety přicházejí, nahraďte `autovideosink` za `osxvideosink`.

## Poslech zvuku

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Pokud je **Formát** zvuku nastaven na [AAC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Zvuk vyžaduje zapnuté **Zvuk** a **Posílat zvuk pozemním stanicím** na stránce **Kamera** na dronu.

## Řešení problémů

| Hlášení nebo příznak | Řešení |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: spusťte `brew doctor`. Oficiální balíček: přidejte složku `bin` frameworku do PATH, jak je uvedeno výše. |
| *no element "avdec_h264"* | Chybí plugin libav. Přeinstalujte přes Homebrew, nebo nainstalujte celý oficiální balíček runtime. |
| Spustí se, ale žádné okno | Nic nedorazí. Zkontrolujte cílovou IP adresu, **Zapnout video** a to, zda jste povolili příchozí spojení (**Nastavení systému → Síť → Firewall → Možnosti**). |
| Chyba bindu při startu | QGroundControl nebo jiný GStreamer už port používá. Zavřete ho. |

Source: https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-macos/
