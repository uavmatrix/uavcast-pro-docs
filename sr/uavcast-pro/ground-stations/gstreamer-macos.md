# GStreamer na macOS-u

> Instalirajte GStreamer na Mac-u preko Homebrew-a ili zvaničnog paketa i pustite UAVcast-Pro H.264 video drona i Opus zvuk pomoću gst-launch-1.0, uz upit macOS zaštitnog zida.

GStreamer pušta UAVcast-Pro video tok u prozoru iz Terminala. Koristite ga da testirate putanju videa, gledate drugu kameru pored QGroundControl-a ili čujete zvuk. Radi na Mac računarima sa Apple silikonom i na Intel Mac-ovima.

## Pre početka

Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) sa IP adresom ovog Mac-a (**System Settings → Network**; preko 4G-a upotrebite VPN adresu) i uključite **Uključi video**.

## Instalacija GStreamer-a

**Homebrew**

```bash
brew install gstreamer
```

Homebrew paket uključuje skupove dodataka base, good, bad, ugly i libav, pa `avdec_h264` tu postoji.

**Zvanični paket**

1. Preuzmite macOS **runtime** paket sa [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) i instalirajte ga.

2. Dodajte ga u PATH u Terminalu:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Proverite instalaciju sa `gst-launch-1.0 --version`, a H.264 dekoder sa `gst-inspect-1.0 avdec_h264` (ispisuje detalje elementa; *No such element or plugin* znači da nedostaje).

## Puštanje videa

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Prvi put macOS pita da li `gst-launch-1.0` sme da prihvata dolazne mrežne veze. Izaberite **Allow**. Prozor se otvara kada stigne prvi ključni kadar; pritisnite **Ctrl+C** u Terminalu za zaustavljanje.

> **Šta treba da vidite**
>
> 1. Terminal ispisuje `Setting pipeline to PLAYING ...` i čeka video.
> 2. Kada stignu prvi paketi, `-v` ispisuje redove koji sadrže `caps = application/x-rtp`.
> 3. Otvara se prozor videa sa slikom kamere.
>
> Ako se zaustavi posle koraka 1, video ne stiže do ovog računara: pogledajte tabelu za rešavanje problema ispod.

- **Kamera 2** u [dvostrukom prenosu](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/): pokrenite ponovo sa `port=5601`.
- **Manje kašnjenje** na dobroj vezi: zamenite `rtpjitterbuffer` sa `rtpjitterbuffer latency=0`.
- Ako se prozor ne pojavi iako paketi stižu, zamenite `autovideosink` sa `osxvideosink`.

## Slušanje zvuka

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kada je **Format** zvuka postavljen na [AAC](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Zvuk zahteva da su **Zvuk** i **Pošalji zvuk zemaljskim stanicama** uključeni na stranici **Kamera** na dronu.

## Rešavanje problema

| Poruka ili simptom | Rešenje |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: pokrenite `brew doctor`. Zvanični paket: dodajte fasciklu `bin` GStreamer okvira u PATH kao gore. |
| *no element "avdec_h264"* | Nedostaje libav dodatak. Ponovo instalirajte preko Homebrew-a ili instalirajte kompletan zvanični runtime paket. |
| Radi, ali nema prozora | Ništa ne stiže. Proverite IP adresu odredišta, **Uključi video** i da ste dozvolili dolazne veze (**System Settings → Network → Firewall → Options**). |
| Greška pri vezivanju na početku | QGroundControl ili drugi GStreamer već koristi port. Zatvorite ga. |

Source: https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-macos/
