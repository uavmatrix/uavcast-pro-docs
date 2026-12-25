# GStreamer på Linux

> Installer GStreamer på Ubuntu, Debian eller Fedora og spill av UAVcast-Pro H.264-dronevideo og Opus-lyd med gst-launch-1.0, inkludert andre kamera, lav forsinkelse og ufw.

GStreamer spiller av videostrømmen fra UAVcast-Pro i et vindu med én kommando. Bruk den til å teste videoveien, følge et andre kamera eller høre lyden. Fungerer på alle Linux-skrivebord, også en Raspberry Pi som brukes som bakkestasjon.

## Før du begynner

På dronen legger du til et mål under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) med denne datamaskinens IP-adresse (`ip -4 addr`; bruk VPN-adressen over 4G) og slår på **Aktiver video**.

## Installer GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` gir H.264-dekoderen (`avdec_h264`). Uten den feiler kommandoen under.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedoras egne pakkelager utelater mesteparten av H.264-støtten av patenthensyn, så `avdec_h264` kan fortsatt mangle etter dette. Hvis kontrollen under feiler, aktiver [RPM Fusion](https://rpmfusion.org/) og følg veiledningen for multimedia for å få de fulle kodekbibliotekene.

Kontroller at H.264-dekoderen finnes:

```bash
gst-inspect-1.0 avdec_h264
```

Den skriver ut detaljene til elementet. *No such element or plugin* betyr at dekoderen mangler.

## Spill av videoen

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Et vindu åpnes når det første nøkkelbildet kommer. Trykk **Ctrl+C** for å stoppe.

> **Hva du bør se**
>
> 1. Terminalen skriver ut `Setting pipeline to PLAYING ...` og venter på video.
> 2. Når de første pakkene kommer, skriver `-v` ut linjer med `caps = application/x-rtp`.
> 3. Et videovindu åpnes med kamerabildet.
>
> Hvis den stopper etter trinn 1, når ingen video denne datamaskinen: se feilsøkingstabellen under.

- **Kamera 2** i [dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/): kjør den på nytt med `port=5601`.
- **Lavere forsinkelse** på en god forbindelse: bytt `rtpjitterbuffer` med `rtpjitterbuffer latency=0`. Behold standarden på 4G.

## Hør lyden

Med **Send lyd til bakkestasjoner** på, kommer lyden på Videoport + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med **Format** for lyd satt til [AAC](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Brannmur

Skrivebordsdistribusjoner blokkerer som regel ikke innkommende UDP. Hvis `ufw` er aktiv:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Feilsøking

| Melding eller symptom | Løsning |
| --- | --- |
| *no element "avdec_h264"* | Installer `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Installer `gstreamer1.0-plugins-good`. |
| Kjører, men ingen vindu åpnes | Ingen data kommer frem. Sjekk mål-IP-en på dronen, **Aktiver video** og brannmuren. `sudo tcpdump -ni any udp port 5600` viser om pakkene når datamaskinen. |
| Bindingsfeil ved start | Et annet program (QGroundControl, en annen GStreamer) lytter på porten. Lukk det. |
| Vinduet åpnes, men bildet blir grått og utydelig | Pakketap. Senk bitraten på dronen og sett **Gjenopprettingshastighet for strømmen** til 15–30 bilder. |

Source: https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-linux/
