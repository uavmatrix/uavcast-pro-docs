# GStreamer na Windows-u

> Instalirajte GStreamer na Windows-u (MSVC 64-bit, Complete), dodajte ga u PATH i pustite UAVcast-Pro H.264 video i Opus zvuk pomoću gst-launch-1.0 u PowerShell-u ili cmd-u. Zaštitni zid i rešenja.

GStreamer pušta UAVcast-Pro video tok u sopstvenom prozoru, bez programa za zemaljsku stanicu. Koristite ga da proverite da li video stiže do računara, da gledate drugu kameru pored Mission Planner-a ili QGroundControl-a ili da čujete zvučnu traku. Podešavanje traje oko pet minuta.

## Pre početka

Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) sa IP adresom ovog računara (`ipconfig` je prikazuje; preko 4G-a upotrebite VPN adresu) i uključite **Uključi video**.

## Korak 1: Instalirajte GStreamer

1. Idite na [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) i preuzmite Windows **runtime** instalater za **MSVC 64-bit** (ne razvojni instalater, i ne MinGW).
2. Pokrenite ga i kada se traži vrsta instalacije, izaberite **Complete**.
3. Zapamtite fasciklu za instalaciju. Noviji instaleri koriste `C:\Program Files\gstreamer\1.0\msvc_x86_64`, a stariji `C:\gstreamer\1.0\msvc_x86_64`.

> **Izaberite Complete, ne Typical**
>
> Instalacija **Typical** izostavlja H.264 dekoder (`avdec_h264`). Komanda ispod tada pada uz *no element "avdec_h264"*. Pokrenite instalater ponovo i izaberite **Complete**.

## Korak 2: Dodajte GStreamer u PATH

Da `gst-launch-1.0` možete da pokrenete iz bilo koje fascikle, dodajte njegovu `bin` fasciklu u korisnički PATH. U PowerShell-u (ne treba administratorska prava), sa vašom fasciklom za instalaciju:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Zatvorite i ponovo otvorite terminal, pa proverite:

```powershell
gst-launch-1.0 --version
```

Ili kroz Windows podešavanja: potražite **Edit environment variables for your account**, izaberite **Path** → **Edit** → **New** i nalepite `bin` fasciklu.

## Korak 3: Pustite video

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ostavite jednostruke navodnike oko `caps=…`: bez njih PowerShell deli vrednost na zarezima.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Prozor se otvara čim stigne prvi ključni kadar. Zatvorite ga ili pritisnite **Ctrl+C** u terminalu da zaustavite.

> **Šta treba da vidite**
>
> 1. Terminal ispisuje `Setting pipeline to PLAYING ...` i čeka video.
> 2. Kada stignu prvi paketi, `-v` ispisuje redove sa `caps = application/x-rtp`.
> 3. Otvara se prozor videa sa slikom kamere.
>
> Ako se zaustavi posle koraka 1, video ne stiže do ovog računara: pogledajte tabelu za rešavanje problema ispod.

Za kameru 2 u [dvostrukom prenosu](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/) pokrenite istu komandu u drugom terminalu sa `port=5601`.

### Varijanta sa manjim kašnjenjem

Na dobroj vezi smanjite kašnjenje jitter buffer-a:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Na 4G-u zadržite podrazumevani jitter buffer (prva komanda); on skriva kasne pakete.

### Prečica dvostrukim klikom

Sačuvajte ovo kao `uavcast-video.cmd` na radnoj površini i dvaput kliknite na njega:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Ako GStreamer nije u PATH-u, dodajte `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` kao drugi red.

## Slušanje zvuka

Na stranici **Kamera** na dronu uključite **Zvuk** i **Pošalji zvuk zemaljskim stanicama**. Zvuk stiže na Video port + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kada je **Format** zvuka postavljen na [AAC](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Dozvolite kroz zaštitni zid

Kada `gst-launch-1.0` prvi put počne da sluša, Windows pita da li da ga dozvoli. Štiklirajte **Private** i **Public** (VPN adapteri su često Public). Da otvorite portove za bilo koji program umesto toga, u PowerShell-u kao administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Rešavanje problema

| Poruka ili simptom | Rešenje |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer nije u PATH-u. Uradite korak 2 i otvorite novi terminal, ili ga pokrenite iz `bin` fascikle. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Tipična instalacija. Ponovo instalirajte sa **Complete**. |
| *no element "rtph264depay"* ili *"udpsrc"* | Isti uzrok: skupovi dodataka nisu instalirani. Ponovo instalirajte sa **Complete**. |
| Radi, ali se ne otvara prozor | Ništa ne stiže. Proverite IP adresu odredišta na dronu (VPN IP preko 4G-a), **Uključi video**, kameru i zaštitni zid. Uz `-v`, red sa `caps = application/x-rtp` se pojavi čim stignu paketi. |
| *Could not get/set settings from/on resource* ili greška pri vezivanju | Drugi program (Mission Planner, QGroundControl, drugi GStreamer) već sluša na tom portu. Zatvorite ga. |
| Slika se razliva u sivo ili se zamrzava | Gubitak paketa. Smanjite protok na dronu i postavite **Brzina oporavka prenosa** na 15–30 kadrova. |
| *erroneous pipeline: could not parse caps* u PowerShell-u | Navodnici oko `caps=…` nedostaju ili su dupli navodnici sa razmacima. Upotrebite PowerShell komandu tačno kao što je prikazana. |

Linux ili Mac? Pogledajte [GStreamer na Linux-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-linux/) ili [GStreamer na macOS-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/
