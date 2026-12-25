# GStreamer na Windowsu

> Instalirajte GStreamer na Windowsu (MSVC 64-bit, Complete), dodajte ga u PATH i reproducirajte UAVcast-Pro H.264 video i Opus zvuk s gst-launch-1.0 u PowerShellu ili cmd-u. Vatrozid i rješenja.

GStreamer reproducira video stream UAVcast-Pro u vlastitom prozoru, bez programa zemaljske stanice. Koristite ga da provjerite dolazi li video na PC, za gledanje druge kamere uz Mission Planner ili QGroundControl ili za slušanje zvučne staze. Postavljanje traje oko pet minuta.

## Prije početka

Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) s IP adresom ovog PC-a (`ipconfig` ga prikazuje; na 4G-u koristite VPN adresu) i uključite **Omogući video**.

## Korak 1: Instalacija GStreamera

1. Idite na [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) i preuzmite Windows **runtime** instalacijski program za **MSVC 64-bit** (ne razvojni instalacijski program i ne MinGW).
2. Pokrenite ga i kad se traži vrsta instalacije, odaberite **Complete**.
3. Zabilježite mapu instalacije. Noviji instalacijski programi koriste `C:\Program Files\gstreamer\1.0\msvc_x86_64`, a stariji `C:\gstreamer\1.0\msvc_x86_64`.

> **Odaberite Complete, a ne Typical**
>
> Instalacija **Typical** izostavlja H.264 dekoder (`avdec_h264`). Naredba ispod tada ne radi s porukom *no element "avdec_h264"*. Pokrenite instalacijski program ponovno i odaberite **Complete**.

## Korak 2: Dodavanje GStreamera u PATH

Da iz bilo koje mape pokrenete `gst-launch-1.0`, dodajte njegovu mapu `bin` u korisnički PATH. U PowerShellu (ne treba administratorska prava), s vašom mapom instalacije:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Zatvorite i ponovno otvorite terminal, pa provjerite:

```powershell
gst-launch-1.0 --version
```

Ili upotrijebite Windows postavke: potražite **Edit environment variables for your account**, odaberite **Path** → **Edit** → **New** i zalijepite mapu `bin`.

## Korak 3: Reprodukcija videa

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Zadržite jednostruke navodnike oko `caps=…`: bez njih PowerShell dijeli vrijednost na zarezima.

**Naredbeni redak (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Prozor se otvori čim stigne prvi keyframe. Zatvorite ga ili pritisnite **Ctrl+C** u terminalu za zaustavljanje.

> **Što biste trebali vidjeti**
>
> 1. Terminal ispisuje `Setting pipeline to PLAYING ...` i čeka video.
> 2. Kad stignu prvi paketi, `-v` ispisuje retke s `caps = application/x-rtp`.
> 3. Otvara se prozor sa slikom kamere.
>
> Ako stane nakon koraka 1, video ne dolazi do ovog računala: pogledajte tablicu rješavanja problema ispod.

Za kameru 2 u [dvostrukom streamu](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/) pokrenite istu naredbu u drugom terminalu s `port=5601`.

### Varijanta s nižom latencijom

Na dobroj vezi smanjite kašnjenje jitter buffera:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Na 4G-u zadržite zadani jitter buffer (prva naredba); on skriva kasne pakete.

### Prečac za dvostruki klik

Spremite ovo kao `uavcast-video.cmd` na radnu površinu i dvaput kliknite:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Ako GStreamer nije u PATH-u, dodajte `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` kao drugi redak.

## Slušanje zvuka

Uključite **Zvuk** i **Šalji zvuk zemaljskim stanicama** na stranici **Kamera** na dronu. Zvuk stiže na Video port + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Ako je **Format** zvuka postavljen na [AAC](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Dopuštanje kroz vatrozid

Prvi put kad `gst-launch-1.0` počne slušati, Windows pita smije li ga dopustiti. Označite **Private** i **Public** (VPN adapteri su često Public). Da otvorite portove za bilo koji program, u administratorskom PowerShellu:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Rješavanje problema

| Poruka ili simptom | Rješenje |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer nije u PATH-u. Napravite korak 2 i otvorite novi terminal ili pokrenite naredbu iz mape `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Instalacija Typical. Ponovno instalirajte s **Complete**. |
| *no element "rtph264depay"* ili *"udpsrc"* | Isti uzrok: nisu instalirani skupovi dodataka. Ponovno instalirajte s **Complete**. |
| Radi, ali se prozor ne otvori | Ništa ne dolazi. Provjerite IP odredišta na dronu (VPN IP preko 4G-a), **Omogući video**, kameru i vatrozid. S `-v` se pojavi redak s `caps = application/x-rtp` čim stignu paketi. |
| *Could not get/set settings from/on resource* ili greška pri vezanju | Drugi program (Mission Planner, QGroundControl, drugi GStreamer) već sluša na tom portu. Zatvorite ga. |
| Slika se razlijeva u sivo ili se smrzava | Gubitak paketa. Smanjite bitrate na dronu i postavite **Brzina oporavka toka** na 15–30 sličica. |
| *erroneous pipeline: could not parse caps* u PowerShellu | Navodnici oko `caps=…` nedostaju ili su dvostruki s razmacima. Upotrijebite PowerShell naredbu točno kako je prikazana. |

Linux ili Mac? Pogledajte [GStreamer na Linuxu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-linux/) ili [GStreamer na macOS-u](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/
