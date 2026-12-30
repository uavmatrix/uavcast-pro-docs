# GStreamer på Windows

> Installer GStreamer på Windows (MSVC 64-bit, Complete), legg det til i PATH og spill av UAVcast-Pro H.264-video og Opus-lyd med gst-launch-1.0 i PowerShell eller cmd. Brannmur og løsninger på feil.

GStreamer spiller av videostrømmen fra UAVcast-Pro i sitt eget vindu, uten et bakkestasjonsprogram. Bruk den til å teste om video når PC-en, til å følge et andre kamera ved siden av Mission Planner eller QGroundControl, eller til å høre lydsporet. Oppsettet tar rundt fem minutter.

## Før du begynner

På dronen legger du til et mål under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) med IP-adressen til denne PC-en (`ipconfig` viser den; bruk VPN-adressen over 4G) og slår på **Aktiver video**.

## Steg 1: Installer GStreamer

1. Gå til [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) og last ned Windows-**runtime**-installasjonsprogrammet for **MSVC 64-bit** (ikke utviklerinstallasjonen, og ikke MinGW).
2. Kjør det og velg **Complete** når du blir spurt om installasjonstype.
3. Noter installasjonsmappen. Nyere installasjonsprogrammer bruker `C:\Program Files\gstreamer\1.0\msvc_x86_64`, eldre `C:\gstreamer\1.0\msvc_x86_64`.

> **Velg Complete, ikke Typical**
>
> **Typical**-installasjonen utelater H.264-dekoderen (`avdec_h264`). Kommandoen under feiler da med *no element "avdec_h264"*. Kjør installasjonsprogrammet på nytt og velg **Complete**.

## Steg 2: Legg GStreamer til i PATH

Slik kan du kjøre `gst-launch-1.0` fra hvilken som helst mappe: legg til `bin`-mappen i brukerens PATH. I PowerShell (ingen administratorrettigheter nødvendig), med installasjonsmappen din:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Lukk og åpne terminalen igjen, og kontroller deretter:

```powershell
gst-launch-1.0 --version
```

Eller bruk Windows-innstillingene: søk etter **Edit environment variables for your account**, velg **Path** → **Edit** → **New**, og lim inn `bin`-mappen.

## Steg 3: Spill av videoen

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Behold enkle anførselstegn rundt `caps=…`: uten dem deler PowerShell verdien ved kommaene.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Et vindu åpnes så snart det første nøkkelbildet kommer. Lukk det, eller trykk **Ctrl+C** i terminalen, for å stoppe.

> **Hva du bør se**
>
> 1. Terminalen skriver ut `Setting pipeline to PLAYING ...` og venter på video.
> 2. Når de første pakkene kommer, skriver `-v` ut linjer med `caps = application/x-rtp`.
> 3. Et videovindu åpnes med kamerabildet.
>
> Hvis den stopper etter trinn 1, kommer ingen video frem til denne datamaskinen: se feilsøkingstabellen under.

For kamera 2 i [dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/) kjører du samme kommando i en andre terminal med `port=5601`.

### Variant med lavere forsinkelse

På en god forbindelse fjerner du forsinkelsen i jitterbufferen:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

På 4G beholder du standard jitterbuffer (den første kommandoen); den skjuler sene pakker.

### En dobbeltklikk-snarvei

Lagre dette som `uavcast-video.cmd` på skrivebordet og dobbeltklikk på den:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Hvis GStreamer ikke er i PATH, legg til `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` som andre linje.

## Hør lyden

Slå på **Lyd** og **Send lyd til bakkestasjoner** på dronens **Kamera**-side. Lyden kommer på Videoport + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med **Format** for lyd satt til [AAC](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Åpne for brannmuren

Første gang `gst-launch-1.0` lytter, spør Windows om du vil tillate det. Kryss av for **Private** og **Public** (VPN-adaptere er ofte Public). For å åpne portene for alle programmer i stedet, i en PowerShell som administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Feilsøking

| Melding eller symptom | Løsning |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer er ikke i PATH. Gjør steg 2 og åpne en ny terminal, eller kjør den fra `bin`-mappen. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typical-installasjon. Installer på nytt med **Complete**. |
| *no element "rtph264depay"* eller *"udpsrc"* | Samme årsak: plugin-settene ble ikke installert. Installer på nytt med **Complete**. |
| Kjører, men ingen vindu åpnes | Ingen data kommer frem. Sjekk mål-IP-en på dronen (VPN-IP over 4G), **Aktiver video**, kameraet og brannmuren. Med `-v` vises en linje med `caps = application/x-rtp` når pakkene kommer. |
| *Could not get/set settings from/on resource* eller en bindingsfeil | Et annet program (Mission Planner, QGroundControl, en andre GStreamer) lytter allerede på porten. Lukk det. |
| Bildet blir grått eller fryser | Pakketap. Senk bitraten på dronen og sett **Gjenopprettingshastighet for strømmen** til 15–30 bilder. |
| *erroneous pipeline: could not parse caps* i PowerShell | Anførselstegnene rundt `caps=…` mangler, eller er doble anførselstegn med mellomrom. Bruk PowerShell-kommandoen nøyaktig som vist. |

Linux eller Mac? Se [GStreamer på Linux](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-linux/) eller [GStreamer på macOS](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-windows/
