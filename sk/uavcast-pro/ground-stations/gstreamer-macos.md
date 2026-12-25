# GStreamer na macOS

> Nainštalujte GStreamer na Mac cez Homebrew alebo oficiálny balík a prehrajte H.264 video z dronu a zvuk Opus z UAVcast-Pro pomocou gst-launch-1.0, vrátane výzvy firewallu v macOS.

GStreamer prehráva video stream UAVcast-Pro v okne z Terminálu. Použite ho na test cesty videa, na sledovanie druhej kamery vedľa QGroundControl alebo na počúvanie zvuku. Funguje na Macoch s čipom Apple silicon aj Intel.

## Pred začiatkom

Na drone pridajte cieľ na stránke [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) s IP adresou tohto Macu (**System Settings → Network**; cez 4G použite VPN adresu) a zapnite **Zapnúť video**.

## Inštalácia GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Balík Homebrew obsahuje sady zásuvných modulov base, good, bad, ugly a libav, takže `avdec_h264` tam je.

**Oficiálny balík**

1. Stiahnite balík **runtime** pre macOS z [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) a nainštalujte ho.

2. Pridajte ho do PATH v Termináli:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Inštaláciu skontrolujte príkazom `gst-launch-1.0 --version` a dekodér H.264 príkazom `gst-inspect-1.0 avdec_h264` (vypíše podrobnosti o elemente; *No such element or plugin* znamená, že chýba).

## Prehrávanie videa

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Pri prvom spustení sa macOS opýta, či môže `gst-launch-1.0` prijímať prichádzajúce sieťové spojenia. Vyberte **Povoliť**. Okno sa otvorí, keď príde prvý keyframe. Zastavte ho stlačením **Ctrl+C** v Termináli.

> **Čo by ste mali vidieť**
>
> 1. Terminál vypíše `Setting pipeline to PLAYING ...` a čaká na video.
> 2. Keď prídu prvé pakety, `-v` vypíše riadky obsahujúce `caps = application/x-rtp`.
> 3. Otvorí sa video okno s obrazom z kamery.
>
> Ak sa zastaví po kroku 1, video sa k tomuto počítaču nedostane: pozrite si tabuľku riešenia problémov nižšie.

- **Kamera 2** v [dvojitom streame](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/): spustite znova s `port=5601`.
- **Nižšia latencia** pri dobrom spojení: nahraďte `rtpjitterbuffer` za `rtpjitterbuffer latency=0`.
- Ak sa okno neobjaví, hoci pakety prichádzajú, nahraďte `autovideosink` za `osxvideosink`.

## Počúvanie zvuku

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Pri nastavení **Formát** zvuku na [AAC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Zvuk potrebuje zapnuté **Zvuk** a **Posielať zvuk pozemným staniciam** na stránke **Kamera** na drone.

## Riešenie problémov

| Správa alebo príznak | Riešenie |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: spustite `brew doctor`. Oficiálny balík: pridajte priečinok `bin` frameworku do PATH, ako je uvedené vyššie. |
| *no element "avdec_h264"* | Chýba zásuvný modul libav. Preinštalujte cez Homebrew alebo nainštalujte úplný oficiálny runtime balík. |
| Beží, ale žiadne okno | Nič neprichádza. Skontrolujte cieľovú IP adresu, **Zapnúť video** a či ste povolili prichádzajúce spojenia (**System Settings → Network → Firewall → Options**). |
| Chyba väzby pri štarte | QGroundControl alebo iný GStreamer už používa port. Zatvorte ho. |

Source: https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-macos/
