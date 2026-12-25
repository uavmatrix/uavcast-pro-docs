# GStreamer på Windows

> Installera GStreamer på Windows (MSVC 64-bit, Complete), lägg till det i PATH och spela upp UAVcast-Pro H.264-video och Opus-ljud med gst-launch-1.0 i PowerShell eller cmd. Brandvägg och åtgärder.

GStreamer spelar upp UAVcast-Pro-videoströmmen i ett eget fönster, utan något markstationsprogram. Använd det för att testa om video når datorn, för att titta på en andra kamera bredvid Mission Planner eller QGroundControl, eller för att höra ljudspåret. Det tar ungefär fem minuter att ställa in.

## Innan du börjar

På drönaren lägger du till ett mål på [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) med den här datorns IP-adress (`ipconfig` visar den; använd VPN-adressen över 4G) och **Aktivera video** på.

## Steg 1: Installera GStreamer

1. Gå till [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) och ladda ner Windows-installationsprogrammet **runtime** för **MSVC 64-bit** (inte utvecklingsinstallationen, och inte MinGW).
2. Kör det och välj **Complete** när du tillfrågas om installationstyp.
3. Notera installationsmappen. Nyare installationer använder `C:\Program Files\gstreamer\1.0\msvc_x86_64`, äldre `C:\gstreamer\1.0\msvc_x86_64`.

> **Välj Complete, inte Typical**
>
> Installationen **Typical** utelämnar H.264-avkodaren (`avdec_h264`). Kommandot nedan misslyckas då med *no element "avdec_h264"*. Kör installationsprogrammet igen och välj **Complete**.

## Steg 2: Lägg till GStreamer i PATH

För att kunna köra `gst-launch-1.0` från valfri mapp lägger du till dess `bin`-mapp i din användar-PATH. I PowerShell (inga administratörsrättigheter behövs), med din installationsmapp:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Stäng och öppna terminalen igen, och kontrollera sedan:

```powershell
gst-launch-1.0 --version
```

Alternativt via Windows-inställningarna: sök efter **Redigera miljövariabler för ditt konto**, välj **Path** → **Redigera** → **Ny** och klistra in `bin`-mappen.

## Steg 3: Spela upp videon

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Behåll de enkla citattecknen runt `caps=…`. Utan dem delar PowerShell upp värdet vid kommatecknen.

**Kommandotolken (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ett fönster öppnas så snart den första nyckelbilden kommer fram. Stäng det, eller tryck **Ctrl+C** i terminalen, för att stoppa.

> **Så här ska det se ut**
>
> 1. Terminalen skriver ut `Setting pipeline to PLAYING ...` och väntar på video.
> 2. När de första paketen kommer skriver `-v` ut rader som innehåller `caps = application/x-rtp`.
> 3. Ett videofönster öppnas med kamerabilden.
>
> Stannar det efter steg 1 når ingen video den här datorn: se felsökningstabellen nedan.

För kamera 2 i [dubbel ström](https://docs.uavmatrix.com/sv/uavcast-pro/camera/multi-camera/) kör du samma kommando i en andra terminal med `port=5601`.

### Variant med lägre latens

På en bra länk kan du sänka fördröjningen i jitterbufferten:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

På 4G behåller du standardjitterbufferten (det första kommandot). Den döljer sena paket.

### En genväg för dubbelklick

Spara detta som `uavcast-video.cmd` på skrivbordet och dubbelklicka på det:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Om GStreamer inte finns i PATH lägger du till `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` som andra raden.

## Hör ljudet

Slå på **Ljud** och **Skicka ljud till markstationer** på drönarens sida **Kamera**. Ljudet kommer på Videoport + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med ljudets **Format** satt till [AAC](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Tillåt den i brandväggen

Första gången `gst-launch-1.0` lyssnar frågar Windows om det ska tillåtas. Bocka i **Privata** och **Offentliga** nätverk (VPN-adaptrar är ofta offentliga). För att öppna portarna för valfritt program i stället, i en PowerShell som administratör:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Felsökning

| Meddelande eller symptom | Åtgärd |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer är inte i PATH. Gör steg 2 och öppna en ny terminal, eller kör det från `bin`-mappen. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typisk installation. Installera om med **Complete**. |
| *no element "rtph264depay"* eller *"udpsrc"* | Samma orsak: insticksmodulerna installerades inte. Installera om med **Complete**. |
| Körs, men inget fönster öppnas | Inget kommer fram. Kontrollera målets IP på drönaren (VPN-IP över 4G), **Aktivera video**, kameran och brandväggen. Med `-v` visas en rad med `caps = application/x-rtp` när paketen kommer fram. |
| *Could not get/set settings from/on resource* eller ett bindningsfel | Ett annat program (Mission Planner, QGroundControl, ett andra GStreamer) lyssnar redan på porten. Stäng det. |
| Bilden blir grå och suddig, eller fryser | Paketförlust. Sänk bitraten på drönaren och sätt **Återhämtningshastighet för ström** till 15–30 bildrutor. |
| *erroneous pipeline: could not parse caps* i PowerShell | Citattecknen runt `caps=…` saknas, eller är dubbla citattecken med mellanslag. Använd PowerShell-kommandot exakt som det visas. |

Linux eller Mac? Se [GStreamer på Linux](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-linux/) eller [GStreamer på macOS](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/gstreamer-windows/
