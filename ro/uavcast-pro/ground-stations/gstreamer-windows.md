# GStreamer pe Windows

> Instalați GStreamer pe Windows (MSVC 64-bit, Complete), adăugați-l în PATH și redați video-ul H.264 și sunetul Opus de la UAVcast-Pro cu gst-launch-1.0 în PowerShell sau cmd. Firewall și remedieri.

GStreamer redă fluxul video UAVcast-Pro în propria fereastră, fără un program de stație la sol. Folosiți-l ca să verificați dacă video-ul ajunge la PC, ca să urmăriți a doua cameră lângă Mission Planner sau QGroundControl ori ca să ascultați pista audio. Configurarea durează cam cinci minute.

## Înainte de a începe

Pe dronă, adăugați o destinație pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) cu adresa IP a acestui PC (`ipconfig` o afișează; folosiți adresa VPN prin 4G) și cu **Activează video-ul** pornit.

## Pasul 1: instalați GStreamer

1. Accesați [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) și descărcați programul de instalare **runtime** pentru Windows, **MSVC 64-bit** (nu pachetul de dezvoltare și nu MinGW).
2. Rulați-l și alegeți **Complete** când vi se cere tipul instalării.
3. Notați folderul de instalare. Programele de instalare mai noi folosesc `C:\Program Files\gstreamer\1.0\msvc_x86_64`, iar cele mai vechi `C:\gstreamer\1.0\msvc_x86_64`.

> **Alegeți Complete, nu Typical**
>
> Instalarea **Typical** nu include decodorul H.264 (`avdec_h264`). Comanda de mai jos eșuează atunci cu *no element "avdec_h264"*. Rulați din nou programul de instalare și alegeți **Complete**.

## Pasul 2: adăugați GStreamer în PATH

Ca să rulați `gst-launch-1.0` din orice folder, adăugați folderul său `bin` în PATH-ul utilizatorului. În PowerShell (nu sunt necesare drepturi de administrator), cu folderul dvs. de instalare:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Închideți și redeschideți terminalul, apoi verificați:

```powershell
gst-launch-1.0 --version
```

Sau folosiți setările Windows: căutați **Edit environment variables for your account**, selectați **Path** → **Edit** → **New** și lipiți folderul `bin`.

## Pasul 3: redați video-ul

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Păstrați ghilimelele simple în jurul `caps=…`: fără ele, PowerShell împarte valoarea la virgule.

**Linia de comandă (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Fereastra se deschide imediat ce sosește primul cadru cheie. Închideți-o, sau apăsați **Ctrl+C** în terminal, ca să opriți.

> **Ce ar trebui să vedeți**
>
> 1. Terminalul afișează `Setting pipeline to PLAYING ...` și așteaptă video-ul.
> 2. Când sosesc primele pachete, `-v` afișează linii care conțin `caps = application/x-rtp`.
> 3. Se deschide o fereastră video cu imaginea camerei.
>
> Dacă se oprește după pasul 1, niciun video nu ajunge la acest calculator: vedeți tabelul de depanare de mai jos.

Pentru camera 2 din [flux dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/), rulați aceeași comandă într-un al doilea terminal, cu `port=5601`.

### Varianta cu latență mai mică

Pe o legătură bună, eliminați întârzierea buffer-ului de jitter:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Pe 4G, păstrați buffer-ul de jitter implicit (prima comandă); acesta ascunde pachetele întârziate.

### Scurtătură cu dublu clic

Salvați aceasta ca `uavcast-video.cmd` pe desktop și faceți dublu clic pe ea:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Dacă GStreamer nu este în PATH, adăugați `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` ca a doua linie.

## Ascultați sunetul

Activați **Audio** și **Trimite sunetul către stațiile de sol** pe pagina **Cameră** a dronei. Sunetul ajunge pe portul video + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Cu **Format** audio setat pe [AAC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Permiteți-l prin firewall

Prima dată când `gst-launch-1.0` ascultă, Windows întreabă dacă să-l permită. Bifați **Private** și **Public** (adaptoarele VPN sunt adesea Public). Ca să deschideți porturile pentru orice program, în PowerShell de administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Depanare

| Mesaj sau simptom | Remediere |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer nu este în PATH. Faceți pasul 2 și deschideți un terminal nou, sau rulați-l din folderul `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Instalare Typical. Reinstalați cu **Complete**. |
| *no element "rtph264depay"* sau *"udpsrc"* | Aceeași cauză: seturile de plugin-uri nu au fost instalate. Reinstalați cu **Complete**. |
| Rulează, dar nu se deschide nicio fereastră | Nu sosește nimic. Verificați IP-ul destinației de pe dronă (IP-ul VPN prin 4G), **Activează video-ul**, camera și firewall-ul. Cu `-v`, apare o linie cu `caps = application/x-rtp` când sosesc pachetele. |
| *Could not get/set settings from/on resource* sau o eroare de legare | Alt program (Mission Planner, QGroundControl, un al doilea GStreamer) ascultă deja pe acel port. Închideți-l. |
| Imaginea se întinde gri sau îngheață | Pierdere de pachete. Reduceți rata de biți de pe dronă și setați **Rata de recuperare a fluxului** la 15–30 de cadre. |
| *erroneous pipeline: could not parse caps* în PowerShell | Ghilimelele din jurul `caps=…` lipsesc sau sunt ghilimele duble cu spații. Folosiți comanda PowerShell exact cum este arătată. |

Pe Linux sau Mac? Vedeți [GStreamer pe Linux](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-linux/) sau [GStreamer pe macOS](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-windows/
