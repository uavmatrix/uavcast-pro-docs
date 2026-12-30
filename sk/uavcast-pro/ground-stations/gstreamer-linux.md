# GStreamer na Linuxe

> Nainštalujte GStreamer na Ubuntu, Debian alebo Fedore a prehrajte H.264 video z dronu a zvuk Opus z UAVcast-Pro pomocou gst-launch-1.0, vrátane druhej kamery, nízkej latencie a ufw.

GStreamer prehrá video stream UAVcast-Pro v okne jedným príkazom. Použite ho na test cesty videa, sledovanie druhej kamery alebo na počúvanie zvuku. Funguje na každom desktopovom Linuxe vrátane Raspberry Pi použitého ako pozemná stanica.

## Pred začiatkom

Na drone pridajte cieľ na stránke [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) s IP adresou tohto počítača (`ip -4 addr`; cez 4G použite VPN adresu) a zapnite **Zapnúť video**.

## Inštalácia GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` poskytuje dekodér H.264 (`avdec_h264`). Bez neho príkaz nižšie zlyhá.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Vlastné repozitáre Fedory z patentových dôvodov vynechávajú väčšinu podpory H.264, takže `avdec_h264` môže aj po tomto kroku chýbať. Ak kontrola nižšie zlyhá, povoľte [RPM Fusion](https://rpmfusion.org/) a podľa jeho multimediálneho návodu získajte úplné kodekové knižnice.

Skontrolujte, že dekodér H.264 je k dispozícii:

```bash
gst-inspect-1.0 avdec_h264
```

Vypíše podrobnosti o elemente. *No such element or plugin* znamená, že dekodér chýba.

## Prehrávanie videa

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Okno sa otvorí, keď príde prvý keyframe. Zastavte ho stlačením **Ctrl+C**.

> **Čo by ste mali vidieť**
>
> 1. Terminál vypíše `Setting pipeline to PLAYING ...` a čaká na video.
> 2. Keď prídu prvé pakety, `-v` vypíše riadky obsahujúce `caps = application/x-rtp`.
> 3. Otvorí sa video okno s obrazom z kamery.
>
> Ak sa zastaví po kroku 1, video sa k tomuto počítaču nedostane: pozrite si tabuľku riešenia problémov nižšie.

- **Kamera 2** v [dvojitom streame](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/): spustite znova s `port=5601`.
- **Nižšia latencia** pri dobrom spojení: nahraďte `rtpjitterbuffer` za `rtpjitterbuffer latency=0`. Pri 4G ponechajte predvolené nastavenie.

## Počúvanie zvuku

Keď je zapnuté **Posielať zvuk pozemným staniciam**, zvuk prichádza na port o 2 vyšší ako **Port videa**:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Pri nastavení **Formát** zvuku na [AAC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Firewall

Väčšina desktopových distribúcií neblokuje prichádzajúce UDP. Ak je aktívny `ufw`:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Riešenie problémov

| Správa alebo príznak | Riešenie |
| --- | --- |
| *no element "avdec_h264"* | Nainštalujte `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Nainštalujte `gstreamer1.0-plugins-good`. |
| Beží, ale žiadne okno | Nič neprichádza. Skontrolujte cieľovú IP adresu na drone, **Zapnúť video** a firewall. `sudo tcpdump -ni any udp port 5600` ukáže, či pakety prichádzajú do počítača. |
| Chyba väzby pri štarte | Iný program (QGroundControl, iný GStreamer) počúva na porte. Zatvorte ho. |
| Okno sa otvorí, obraz je sivý a rozmazaný | Strata paketov. Znížte bitovú rýchlosť na drone a nastavte **Rýchlosť obnovy streamu** na 15 až 30 snímok. |

Source: https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-linux/
