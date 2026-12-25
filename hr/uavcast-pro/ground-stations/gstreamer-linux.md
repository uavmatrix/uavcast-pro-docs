# GStreamer na Linuxu

> Instalirajte GStreamer na Ubuntu, Debian ili Fedori i reproducirajte H.264 video drona i Opus zvuk iz UAVcast-Pro s gst-launch-1.0, uključujući drugu kameru, nisku latenciju i ufw.

GStreamer reproducira video stream UAVcast-Pro u prozoru jednom naredbom. Koristite ga za testiranje video puta, gledanje druge kamere ili slušanje zvuka. Radi na svakom desktop Linuxu, uključujući Raspberry Pi koji se koristi kao zemaljska stanica.

## Prije početka

Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) s IP adresom ovog računala (`ip -4 addr`; na 4G-u koristite VPN adresu) i uključite **Omogući video**.

## Instalacija GStreamera

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` daje H.264 dekoder (`avdec_h264`). Bez njega naredba ispod ne radi.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedorini vlastiti repozitoriji zbog patenata izostavljaju većinu podrške za H.264, pa `avdec_h264` može i dalje nedostajati nakon ove naredbe. Ako provjera ispod ne uspije, omogućite [RPM Fusion](https://rpmfusion.org/) i pratite njegov vodič za multimediju da dobijete potpune kodeke.

Provjerite da je H.264 dekoder prisutan:

```bash
gst-inspect-1.0 avdec_h264
```

Ispisuje detalje elementa. *No such element or plugin* znači da dekoder nedostaje.

## Reprodukcija videa

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Prozor se otvori kad stigne prvi keyframe. Pritisnite **Ctrl+C** za zaustavljanje.

> **Što biste trebali vidjeti**
>
> 1. Terminal ispisuje `Setting pipeline to PLAYING ...` i čeka video.
> 2. Kad stignu prvi paketi, `-v` ispisuje retke s `caps = application/x-rtp`.
> 3. Otvara se prozor sa slikom kamere.
>
> Ako stane nakon koraka 1, video ne dolazi do ovog računala: pogledajte tablicu rješavanja problema ispod.

- **Kamera 2** u [dvostrukom streamu](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/): pokrenite ponovno s `port=5601`.
- **Niža latencija** na dobroj vezi: zamijenite `rtpjitterbuffer` s `rtpjitterbuffer latency=0`. Na 4G-u zadržite zadano.

## Slušanje zvuka

Uz uključen **Šalji zvuk zemaljskim stanicama**, zvuk stiže na Video port + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ako je **Format** zvuka postavljen na [AAC](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Vatrozid

Većina desktop distribucija ne blokira dolazni UDP. Ako je `ufw` aktivan:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Rješavanje problema

| Poruka ili simptom | Rješenje |
| --- | --- |
| *no element "avdec_h264"* | Instalirajte `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Instalirajte `gstreamer1.0-plugins-good`. |
| Radi, ali nema prozora | Ništa ne dolazi. Provjerite IP odredišta na dronu, **Omogući video** i vatrozid. `sudo tcpdump -ni any udp port 5600` pokazuje dolaze li paketi do računala. |
| Greška pri vezanju na port pri pokretanju | Drugi program (QGroundControl, drugi GStreamer) sluša na portu. Zatvorite ga. |
| Prozor se otvori, a slika je razmazana i siva | Gubitak paketa. Smanjite bitrate na dronu i postavite **Brzina oporavka toka** na 15–30 sličica. |

Source: https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-linux/
