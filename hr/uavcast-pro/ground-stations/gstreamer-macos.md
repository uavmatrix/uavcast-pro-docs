# GStreamer na macOS-u

> Instalirajte GStreamer na Macu pomoću Homebrewa ili službenog paketa i reproducirajte H.264 video drona i Opus zvuk iz UAVcast-Pro s gst-launch-1.0, uz macOS upit vatrozida.

GStreamer reproducira video stream UAVcast-Pro u prozoru iz Terminala. Koristite ga za testiranje video puta, gledanje druge kamere uz QGroundControl ili slušanje zvuka. Radi na Apple silicon i Intel Mac računalima.

## Prije početka

Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) s IP adresom ovog Maca (**System Settings → Network**; na 4G-u koristite VPN adresu) i uključite **Omogući video**.

## Instalacija GStreamera

**Homebrew**

```bash
brew install gstreamer
```

Homebrew formula uključuje skupove base, good, bad, ugly i libav dodataka, pa je `avdec_h264` tu.

**Službeni paket**

1. Preuzmite macOS **runtime** paket s [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) i instalirajte ga.

2. Dodajte ga u PATH u Terminalu:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Provjerite instalaciju s `gst-launch-1.0 --version`, a H.264 dekoder s `gst-inspect-1.0 avdec_h264` (ispisuje detalje elementa; *No such element or plugin* znači da nedostaje).

## Reprodukcija videa

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Prvi put macOS pita smije li `gst-launch-1.0` prihvaćati dolazne mrežne veze. Odaberite **Dopusti**. Prozor se otvori kad stigne prvi keyframe; u Terminalu pritisnite **Ctrl+C** za zaustavljanje.

> **Što biste trebali vidjeti**
>
> 1. Terminal ispisuje `Setting pipeline to PLAYING ...` i čeka video.
> 2. Kad stignu prvi paketi, `-v` ispisuje retke s `caps = application/x-rtp`.
> 3. Otvara se prozor sa slikom kamere.
>
> Ako stane nakon koraka 1, video ne dolazi do ovog računala: pogledajte tablicu rješavanja problema ispod.

- **Kamera 2** u [dvostrukom streamu](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/): pokrenite ponovno s `port=5601`.
- **Niža latencija** na dobroj vezi: zamijenite `rtpjitterbuffer` s `rtpjitterbuffer latency=0`.
- Ako se prozor ne pojavi iako paketi dolaze, zamijenite `autovideosink` s `osxvideosink`.

## Slušanje zvuka

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ako je **Format** zvuka postavljen na [AAC](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Zvuk zahtijeva uključene **Zvuk** i **Šalji zvuk zemaljskim stanicama** na stranici **Kamera** na dronu.

## Rješavanje problema

| Poruka ili simptom | Rješenje |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: pokrenite `brew doctor`. Službeni paket: dodajte mapu `bin` okvira u PATH kako je prikazano gore. |
| *no element "avdec_h264"* | Nedostaje libav dodatak. Ponovno instalirajte Homebrewom ili instalirajte cijeli službeni runtime paket. |
| Radi, ali nema prozora | Ništa ne dolazi. Provjerite IP odredišta, **Omogući video** i jeste li dopustili dolazne veze (**System Settings → Network → Firewall → Options**). |
| Greška pri vezanju na port pri pokretanju | QGroundControl ili drugi GStreamer već koristi port. Zatvorite ga. |

Source: https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-macos/
