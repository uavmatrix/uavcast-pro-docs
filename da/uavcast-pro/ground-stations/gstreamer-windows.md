# GStreamer på Windows

> Installér GStreamer på Windows (MSVC 64-bit, Complete), tilføj det til PATH, og afspil UAVcast-Pro H.264-video og Opus-lyd med gst-launch-1.0 i PowerShell eller cmd. Firewall og rettelser.

GStreamer afspiller UAVcast-Pro-videostreamen i sit eget vindue, uden et jordstationsprogram. Brug det til at teste, om video kommer frem til pc’en, se et andet kamera ved siden af Mission Planner eller QGroundControl, eller høre lydsporet. Det tager cirka fem minutter at opsætte.

## Før du går i gang

På dronen tilføjer du en destination på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) med denne pc’s IP-adresse (`ipconfig` viser den; brug VPN-adressen over 4G), og **Aktivér video** er slået til.

## Trin 1: Installér GStreamer

1. Gå til [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/), og download Windows-**runtime**-installationsprogrammet til **MSVC 64-bit** (ikke udviklerinstallationen og ikke MinGW).
2. Kør det, og vælg **Complete**, når du bliver spurgt om installationstypen.
3. Notér installationsmappen. Nyere installationsprogrammer bruger `C:\Program Files\gstreamer\1.0\msvc_x86_64`, ældre `C:\gstreamer\1.0\msvc_x86_64`.

> **Vælg Complete, ikke Typical**
>
> **Typical**-installationen udelader H.264-dekoderen (`avdec_h264`). Kommandoen nedenfor fejler så med *no element "avdec_h264"*. Kør installationsprogrammet igen, og vælg **Complete**.

## Trin 2: Tilføj GStreamer til PATH

Så du kan køre `gst-launch-1.0` fra en hvilken som helst mappe, tilføjer du dens `bin`-mappe til din bruger-PATH. I PowerShell (ingen administratorrettigheder nødvendige), med din installationsmappe:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Luk terminalen, og åbn den igen, og tjek derefter:

```powershell
gst-launch-1.0 --version
```

Eller brug Windows-indstillingerne: Søg efter **Edit environment variables for your account**, vælg **Path** → **Edit** → **New**, og indsæt `bin`-mappen.

## Trin 3: Afspil videoen

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Behold de enkelte anførselstegn omkring `caps=…`: uden dem deler PowerShell værdien ved kommaerne.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Et vindue åbner, så snart den første keyframe ankommer. Luk det, eller tryk på **Ctrl+C** i terminalen, for at stoppe.

> **Hvad du skal se**
>
> 1. Terminalen skriver `Setting pipeline to PLAYING ...` og venter på video.
> 2. Når de første pakker kommer, skriver `-v` linjer, der indeholder `caps = application/x-rtp`.
> 3. Et videovindue åbner med kamerabilledet.
>
> Stopper det efter trin 1, kommer der ingen video til denne computer: se fejlfindingstabellen nedenfor.

For kamera 2 i [dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/) kører du den samme kommando i en ekstra terminal med `port=5601`.

### Variant med lavere latens

På en god forbindelse kan du sænke forsinkelsen i jitterbufferen:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

På 4G beholder du standardjitterbufferen (den første kommando); den skjuler forsinkede pakker.

### Et dobbeltklik-genvej

Gem denne som `uavcast-video.cmd` på skrivebordet, og dobbeltklik på den:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Er GStreamer ikke på PATH, tilføjer du `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` som den anden linje.

## Hør lyden

Slå **Lyd** og **Send lyd til jordstationer** til på dronens side **Kamera**. Lyden ankommer på Videoport + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med lydens **Format** sat til [AAC](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Tillad det i firewallen

Første gang `gst-launch-1.0` lytter, spørger Windows, om det må tillades. Markér **Private** og **Public** (VPN-adaptere er ofte Public). Vil du åbne portene for ethvert program i stedet, skal du køre dette i en PowerShell som administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Fejlfinding

| Meddelelse eller symptom | Løsning |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer er ikke på PATH. Gør trin 2, og åbn en ny terminal, eller kør det fra `bin`-mappen. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typical-installation. Installér igen med **Complete**. |
| *no element "rtph264depay"* eller *"udpsrc"* | Samme årsag: plugin-sættene blev ikke installeret. Installér igen med **Complete**. |
| Kører, men intet vindue åbner | Der kommer intet. Tjek destinations-IP’en på dronen (VPN-IP over 4G), **Aktivér video**, kameraet og firewallen. Med `-v` vises en linje med `caps = application/x-rtp`, når pakkerne ankommer. |
| *Could not get/set settings from/on resource* eller en bind-fejl | Et andet program (Mission Planner, QGroundControl, en anden GStreamer) lytter allerede på porten. Luk det. |
| Billedet bliver grå og udtværet, eller fryser | Pakketab. Sænk bitraten på dronen, og sæt **Stream-genopretningshastighed** til 15–30 billeder. |
| *erroneous pipeline: could not parse caps* i PowerShell | Anførselstegnene omkring `caps=…` mangler, eller også er det dobbelte anførselstegn med mellemrum. Brug PowerShell-kommandoen præcis som vist. |

Linux eller Mac? Se [GStreamer på Linux](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-linux/) eller [GStreamer på macOS](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-windows/
