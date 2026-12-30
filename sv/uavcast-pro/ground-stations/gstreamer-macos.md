# GStreamer på macOS

> Installera GStreamer på en Mac med Homebrew eller det officiella paketet och spela upp UAVcast-Pro H.264-drönarvideo och Opus-ljud med gst-launch-1.0, plus macOS-brandväggens fråga.

GStreamer spelar upp UAVcast-Pro-videoströmmen i ett fönster från Terminalen. Använd det för att testa videovägen, titta på en andra kamera bredvid QGroundControl eller höra ljudet. Fungerar på Mac med Apple-chip och på Intel-Mac.

## Innan du börjar

På drönaren lägger du till ett mål på [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) med den här Macens IP-adress (**Systeminställningar → Nätverk**; använd VPN-adressen över 4G) och **Aktivera video** på.

## Installera GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Homebrew-formeln innehåller uppsättningarna base, good, bad, ugly och libav-insticksmoduler, så `avdec_h264` finns där.

**Officiellt paket**

1. Ladda ner macOS-paketet **runtime** från [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) och installera det.

2. Lägg till det i din PATH i Terminalen:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Kontrollera installationen med `gst-launch-1.0 --version`, och kontrollera H.264-avkodaren med `gst-inspect-1.0 avdec_h264` (den skriver ut elementets detaljer; *No such element or plugin* betyder att den saknas).

## Spela upp videon

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Första gången frågar macOS om `gst-launch-1.0` får ta emot inkommande nätverksanslutningar. Välj **Allow**. Ett fönster öppnas när den första nyckelbilden kommer fram. Tryck **Ctrl+C** i Terminalen för att stoppa.

> **Så här ska det se ut**
>
> 1. Terminalen skriver ut `Setting pipeline to PLAYING ...` och väntar på video.
> 2. När de första paketen kommer skriver `-v` ut rader som innehåller `caps = application/x-rtp`.
> 3. Ett videofönster öppnas med kamerabilden.
>
> Stannar det efter steg 1 når ingen video den här datorn: se felsökningstabellen nedan.

- **Kamera 2** i [dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/): kör den igen med `port=5601`.
- **Lägre latens** på en bra länk: byt `rtpjitterbuffer` mot `rtpjitterbuffer latency=0`.
- Om inget fönster visas trots att paket kommer fram, byt `autovideosink` mot `osxvideosink`.

## Hör ljudet

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med ljudets **Format** satt till [AAC](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Ljud kräver att **Ljud** och **Skicka ljud till markstationer** är påslagna på drönarens sida **Kamera**.

## Felsökning

| Meddelande eller symptom | Åtgärd |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: kör `brew doctor`. Officiellt paket: lägg till ramverkets `bin`-mapp i PATH som visas ovan. |
| *no element "avdec_h264"* | Libav-insticksmodulen saknas. Installera om med Homebrew, eller installera det fullständiga officiella runtime-paketet. |
| Körs, men inget fönster | Inget kommer fram. Kontrollera målets IP, **Aktivera video** och att du tillåtit inkommande anslutningar (**Systeminställningar → Nätverk → Brandvägg → Alternativ**). |
| Bindningsfel vid start | QGroundControl eller ett annat GStreamer använder redan porten. Stäng det. |

Source: https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-macos/
