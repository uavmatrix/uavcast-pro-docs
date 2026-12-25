# GStreamer na Linux-u

> Instalirajte GStreamer na Ubuntu, Debian ili Fedori i pustite UAVcast-Pro H.264 video drona i Opus zvuk pomoću gst-launch-1.0, uz drugu kameru, manje kašnjenje i ufw.

GStreamer pušta UAVcast-Pro video tok u prozoru jednom komandom. Koristite ga da testirate putanju videa, gledate drugu kameru ili čujete zvuk. Radi na svakom desktop Linux-u, uključujući Raspberry Pi koji se koristi kao zemaljska stanica.

## Pre početka

Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) sa IP adresom ovog računara (`ip -4 addr`; preko 4G-a upotrebite VPN adresu) i uključite **Uključi video**.

## Instalacija GStreamer-a

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` daje H.264 dekoder (`avdec_h264`). Bez njega komanda ispod ne radi.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedora-ini sopstveni repozitorijumi zbog patenata izostavljaju većinu podrške za H.264, pa `avdec_h264` može i dalje da nedostaje posle ovoga. Ako provera ispod ne uspe, uključite [RPM Fusion](https://rpmfusion.org/) i pratite njegov vodič za multimediju da biste dobili kompletne biblioteke kodeka.

Proverite da li je H.264 dekoder tu:

```bash
gst-inspect-1.0 avdec_h264
```

Ispisuje detalje elementa. *No such element or plugin* znači da dekoder nedostaje.

## Puštanje videa

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Prozor se otvara kada stigne prvi ključni kadar. Pritisnite **Ctrl+C** za zaustavljanje.

> **Šta treba da vidite**
>
> 1. Terminal ispisuje `Setting pipeline to PLAYING ...` i čeka video.
> 2. Kada stignu prvi paketi, `-v` ispisuje redove koji sadrže `caps = application/x-rtp`.
> 3. Otvara se prozor videa sa slikom kamere.
>
> Ako se zaustavi posle koraka 1, video ne stiže do ovog računara: pogledajte tabelu za rešavanje problema ispod.

- **Kamera 2** u [dvostrukom prenosu](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/): pokrenite ponovo sa `port=5601`.
- **Manje kašnjenje** na dobroj vezi: zamenite `rtpjitterbuffer` sa `rtpjitterbuffer latency=0`. Na 4G-u zadržite podrazumevano.

## Slušanje zvuka

Kada je uključeno **Pošalji zvuk zemaljskim stanicama**, zvuk stiže na Video port + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kada je **Format** zvuka postavljen na [AAC](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Zaštitni zid

Većina desktop distribucija ne blokira dolazni UDP. Ako je `ufw` aktivan:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Rešavanje problema

| Poruka ili simptom | Rešenje |
| --- | --- |
| *no element "avdec_h264"* | Instalirajte `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Instalirajte `gstreamer1.0-plugins-good`. |
| Radi, ali nema prozora | Ništa ne stiže. Proverite IP adresu odredišta na dronu, **Uključi video** i zaštitni zid. `sudo tcpdump -ni any udp port 5600` pokazuje da li paketi stižu do računara. |
| Greška pri vezivanju na početku | Drugi program (QGroundControl, drugi GStreamer) sluša na portu. Zatvorite ga. |
| Prozor se otvori, slika se razliva u sivo | Gubitak paketa. Smanjite protok na dronu i postavite **Brzina oporavka prenosa** na 15–30 kadrova. |

Source: https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-linux/
