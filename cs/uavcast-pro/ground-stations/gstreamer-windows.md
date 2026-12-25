# GStreamer na Windows

> Nainstalujte GStreamer na Windows (MSVC 64-bit, Complete), přidejte ho do PATH a přehrávejte video H.264 a zvuk Opus z UAVcast-Pro pomocí gst-launch-1.0 v PowerShellu nebo cmd. Firewall a opravy.

GStreamer přehrává videostream UAVcast-Pro ve vlastním okně, bez programu pozemní stanice. Použijte ho k testu, zda video na PC vůbec dorazí, ke sledování druhé kamery vedle Mission Planner nebo QGroundControl, nebo k poslechu zvukové stopy. Nastavení zabere asi pět minut.

## Než začnete

Na dronu přidejte cíl na stránce [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) s IP adresou tohoto PC (`ipconfig` ji ukáže; přes 4G použijte adresu VPN) a zapněte **Zapnout video**.

## Krok 1: Instalace GStreameru

1. Přejděte na [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) a stáhněte instalátor Windows **runtime** pro **MSVC 64-bit** (ne vývojářský instalátor a ne MinGW).
2. Spusťte ho a při volbě typu instalace zvolte **Complete**.
3. Poznamenejte si složku instalace. Novější instalátory používají `C:\Program Files\gstreamer\1.0\msvc_x86_64`, starší `C:\gstreamer\1.0\msvc_x86_64`.

> **Zvolte Complete, ne Typical**
>
> Instalace **Typical** nevynechá dekodér H.264 (`avdec_h264`). Příkaz níže pak selže hlášením *no element "avdec_h264"*. Spusťte instalátor znovu a zvolte **Complete**.

## Krok 2: Přidání GStreameru do PATH

Aby šel `gst-launch-1.0` spustit z libovolné složky, přidejte jeho složku `bin` do uživatelské PATH. V PowerShellu (nepotřebujete práva správce), s vaší složkou instalace:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Zavřete a znovu otevřete terminál, pak zkontrolujte:

```powershell
gst-launch-1.0 --version
```

Nebo použijte nastavení Windows: vyhledejte **Edit environment variables for your account**, vyberte **Path** → **Edit** → **New** a vložte složku `bin`.

## Krok 3: Přehrání videa

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ponechte jednoduché uvozovky kolem `caps=…`: bez nich PowerShell rozdělí hodnotu na čárkách.

**Příkazový řádek (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Okno se otevře, jakmile dorazí první klíčový snímek. Zavřete ho, nebo v terminálu stiskněte **Ctrl+C**, a zastavíte to.

> **Co byste měli vidět**
>
> 1. Terminál vypíše `Setting pipeline to PLAYING ...` a čeká na video.
> 2. Když dorazí první pakety, `-v` vypíše řádky obsahující `caps = application/x-rtp`.
> 3. Otevře se okno s obrazem z kamery.
>
> Pokud se to zastaví po kroku 1, video na tento počítač nedorazí: viz tabulku Řešení problémů níže.

Pro kameru 2 při [dvojitém streamu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/) spusťte stejný příkaz v druhém terminálu s `port=5601`.

### Varianta s nižší latencí

Na dobrém spojení zkraťte zpoždění jitter bufferu:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Na 4G nechte výchozí jitter buffer (první příkaz); skrývá pozdní pakety.

### Zkratka jedním dvojklikem

Uložte to jako `uavcast-video.cmd` na plochu a dvakrát na něj klikněte:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Pokud GStreamer není v PATH, přidejte jako druhý řádek `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"`.

## Poslech zvuku

Na stránce **Kamera** na dronu zapněte **Zvuk** a **Posílat zvuk pozemním stanicím**. Zvuk přichází na Port videa + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Pokud je **Formát** zvuku nastaven na [AAC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Povolení v firewallu

Když `gst-launch-1.0` poprvé začne naslouchat, Windows se zeptá, zda ho povolit. Zaškrtněte **Private** a **Public** (adaptéry VPN bývají Public). Chcete-li porty otevřít pro libovolný program, spusťte v PowerShellu jako správce:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Řešení problémů

| Hlášení nebo příznak | Řešení |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer není v PATH. Udělejte krok 2 a otevřete nový terminál, nebo ho spusťte ze složky `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Instalace Typical. Přeinstalujte s **Complete**. |
| *no element "rtph264depay"* nebo *"udpsrc"* | Stejná příčina: nenainstalovaly se sady pluginů. Přeinstalujte s **Complete**. |
| Spustí se, ale žádné okno se neotevře | Nic nedorazí. Zkontrolujte cílovou IP adresu na dronu (IP VPN přes 4G), **Zapnout video**, kameru a firewall. S `-v` se po příchodu paketů objeví řádek s `caps = application/x-rtp`. |
| *Could not get/set settings from/on resource* nebo chyba bindu | Jiný program (Mission Planner, QGroundControl, druhý GStreamer) už na tomto portu naslouchá. Zavřete ho. |
| Obraz se rozmazává do šeda nebo zamrzá | Ztráta paketů. Snižte bitrate na dronu a nastavte **Rychlost obnovy streamu** na 15 až 30 snímků. |
| *erroneous pipeline: could not parse caps* v PowerShellu | Uvozovky kolem `caps=…` chybí, nebo jsou dvojité uvozovky s mezerami. Použijte příkaz v PowerShellu přesně tak, jak je uveden. |

Linux nebo Mac? Viz [GStreamer na Linuxu](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-linux/) nebo [GStreamer na macOS](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/
