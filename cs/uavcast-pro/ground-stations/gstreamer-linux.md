# GStreamer na Linuxu

> Nainstalujte GStreamer na Ubuntu, Debian nebo Fedoru a přehrajte video H.264 z dronu UAVcast-Pro a zvuk Opus pomocí gst-launch-1.0, včetně druhé kamery, nízké latence a ufw.

GStreamer přehraje videostream UAVcast-Pro v okně jedním příkazem. Použijte ho k testu cesty videa, ke sledování druhé kamery nebo k poslechu zvuku. Funguje na každém desktopovém Linuxu, včetně Raspberry Pi použitého jako pozemní stanice.

## Než začnete

Na dronu přidejte cíl na stránce [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) s IP adresou tohoto počítače (`ip -4 addr`; přes 4G použijte adresu VPN) a zapněte **Zapnout video**.

## Instalace GStreameru

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` dodává dekodér H.264 (`avdec_h264`). Bez něj příkaz níže selže.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Repozitáře Fedory z patentových důvodů vynechávají většinu podpory H.264, takže `avdec_h264` může po instalaci stále chybět. Pokud kontrola níže selže, zapněte [RPM Fusion](https://rpmfusion.org/) a podle jeho návodu pro multimédia získejte plné kodekové knihovny.

Zkontrolujte, že dekodér H.264 je k dispozici:

```bash
gst-inspect-1.0 avdec_h264
```

Vypíše podrobnosti o prvku. *No such element or plugin* znamená, že dekodér chybí.

## Přehrání videa

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Okno se otevře, jakmile dorazí první klíčový snímek. Zastavíte ho stiskem **Ctrl+C**.

> **Co byste měli vidět**
>
> 1. Terminál vypíše `Setting pipeline to PLAYING ...` a čeká na video.
> 2. Když dorazí první pakety, `-v` vypíše řádky obsahující `caps = application/x-rtp`.
> 3. Otevře se okno s obrazem z kamery.
>
> Pokud se to zastaví po kroku 1, video na tento počítač nedorazí: viz tabulku Řešení problémů níže.

- **Kamera 2** při [dvojitém streamu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/): spusťte znovu s `port=5601`.
- **Nižší latence** na dobrém spojení: nahraďte `rtpjitterbuffer` za `rtpjitterbuffer latency=0`. Na 4G nechte výchozí hodnotu.

## Poslech zvuku

Když je zapnuté **Posílat zvuk pozemním stanicím**, zvuk přichází na Port videa + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Pokud je **Formát** zvuku nastaven na [AAC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Firewall

Většina desktopových distribucí příchozí UDP neblokuje. Pokud je aktivní `ufw`:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Řešení problémů

| Hlášení nebo příznak | Řešení |
| --- | --- |
| *no element "avdec_h264"* | Nainstalujte `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Nainstalujte `gstreamer1.0-plugins-good`. |
| Spustí se, ale žádné okno | Nic nedorazí. Zkontrolujte cílovou IP adresu na dronu, **Zapnout video** a firewall. `sudo tcpdump -ni any udp port 5600` ukáže, zda pakety do počítače dorazí. |
| Chyba bindu při startu | Jiný program (QGroundControl, jiný GStreamer) naslouchá na portu. Zavřete ho. |
| Okno se otevře, obraz se rozmazává do šeda | Ztráta paketů. Snižte bitrate na dronu a nastavte **Rychlost obnovy streamu** na 15 až 30 snímků. |

Source: https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-linux/
