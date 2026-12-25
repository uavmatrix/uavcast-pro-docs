# GStreamer på Linux

> Installera GStreamer på Ubuntu, Debian eller Fedora och spela upp UAVcast-Pro H.264-drönarvideo och Opus-ljud med gst-launch-1.0, inklusive andra kamera, låg latens och ufw.

GStreamer spelar upp UAVcast-Pro-videoströmmen i ett fönster med ett enda kommando. Använd det för att testa videovägen, titta på en andra kamera eller höra ljudet. Fungerar på alla Linux-datorer med skrivbord, även en Raspberry Pi som används som markstation.

## Innan du börjar

På drönaren lägger du till ett mål på [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) med den här datorns IP-adress (`ip -4 addr`; använd VPN-adressen över 4G) och **Aktivera video** på.

## Installera GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` ger H.264-avkodaren (`avdec_h264`). Utan den fungerar kommandot nedan inte.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedoras egna förråd saknar det mesta av H.264-stödet av patentskäl, så `avdec_h264` kan fortfarande saknas efter detta. Om kontrollen nedan misslyckas aktiverar du [RPM Fusion](https://rpmfusion.org/) och följer dess multimediaguide för att få de fullständiga kodekbiblioteken.

Kontrollera att H.264-avkodaren finns:

```bash
gst-inspect-1.0 avdec_h264
```

Den skriver ut elementets detaljer. *No such element or plugin* betyder att avkodaren saknas.

## Spela upp videon

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ett fönster öppnas när den första nyckelbilden kommer fram. Tryck **Ctrl+C** för att stoppa.

> **Så här ska det se ut**
>
> 1. Terminalen skriver ut `Setting pipeline to PLAYING ...` och väntar på video.
> 2. När de första paketen kommer skriver `-v` ut rader som innehåller `caps = application/x-rtp`.
> 3. Ett videofönster öppnas med kamerabilden.
>
> Stannar det efter steg 1 når ingen video den här datorn: se felsökningstabellen nedan.

- **Kamera 2** i [dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/): kör den igen med `port=5601`.
- **Lägre latens** på en bra länk: byt `rtpjitterbuffer` mot `rtpjitterbuffer latency=0`. Behåll standardvärdet över 4G.

## Hör ljudet

Med **Skicka ljud till markstationer** påslaget kommer ljudet på Videoport + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med ljudets **Format** satt till [AAC](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Brandvägg

De flesta skrivbordsdistributioner blockerar inte inkommande UDP. Om `ufw` är aktivt:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Felsökning

| Meddelande eller symptom | Åtgärd |
| --- | --- |
| *no element "avdec_h264"* | Installera `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Installera `gstreamer1.0-plugins-good`. |
| Körs, men inget fönster | Inget kommer fram. Kontrollera målets IP på drönaren, **Aktivera video** och brandväggen. `sudo tcpdump -ni any udp port 5600` visar om paketen når datorn. |
| Bindningsfel vid start | Ett annat program (QGroundControl, ett annat GStreamer) lyssnar på porten. Stäng det. |
| Fönstret öppnas, bilden blir grå och suddig | Paketförlust. Sänk bitraten på drönaren och sätt **Återhämtningshastighet för ström** till 15–30 bildrutor. |

Source: https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-linux/
