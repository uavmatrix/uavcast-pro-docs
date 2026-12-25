# GStreamer na Windows

> Nainštalujte GStreamer na Windows (MSVC 64-bit, Complete), pridajte ho do PATH a prehrajte H.264 video a zvuk Opus z UAVcast-Pro pomocou gst-launch-1.0 v PowerShell alebo cmd. Firewall a riešenie problémov.

GStreamer prehráva video stream UAVcast-Pro vo vlastnom okne, bez programu pozemnej stanice. Použite ho na overenie, či sa video dostáva do PC, na sledovanie druhej kamery vedľa Mission Planner alebo QGroundControl, alebo na počúvanie zvukovej stopy. Nastavenie zaberie asi päť minút.

## Pred začiatkom

Na drone pridajte cieľ na stránke [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) s IP adresou tohto PC (`ipconfig` ju ukáže; cez 4G použite VPN adresu) a zapnite **Zapnúť video**.

## Krok 1: Inštalácia GStreamer

1. Otvorte [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) a stiahnite inštalátor **runtime** pre Windows, verziu **MSVC 64-bit** (nie vývojársky inštalátor a nie MinGW).
2. Spustite ho a pri výbere typu inštalácie zvoľte **Complete**.
3. Poznačte si priečinok inštalácie. Novšie inštalátory používajú `C:\Program Files\gstreamer\1.0\msvc_x86_64`, staršie `C:\gstreamer\1.0\msvc_x86_64`.

> **Zvoľte Complete, nie Typical**
>
> Inštalácia **Typical** vynecháva dekodér H.264 (`avdec_h264`). Príkaz nižšie potom zlyhá s *no element "avdec_h264"*. Spustite inštalátor znova a vyberte **Complete**.

## Krok 2: Pridanie GStreamer do PATH

Aby ste mohli spustiť `gst-launch-1.0` z ľubovoľného priečinka, pridajte jeho priečinok `bin` do používateľského PATH. V PowerShell (nepotrebujete práva správcu) s vaším priečinkom inštalácie:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Zatvorte a znova otvorte terminál a potom skontrolujte:

```powershell
gst-launch-1.0 --version
```

Alebo použite nastavenia Windows: vyhľadajte **Edit environment variables for your account**, vyberte **Path** → **Edit** → **New** a vložte priečinok `bin`.

## Krok 3: Prehrávanie videa

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Jednoduché úvodzovky okolo `caps=…` nechajte: bez nich PowerShell rozdelí hodnotu na čiarkach.

**Príkazový riadok (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Okno sa otvorí hneď, ako príde prvý keyframe. Zatvorte ho alebo zastavte stlačením **Ctrl+C** v termináli.

> **Čo by ste mali vidieť**
>
> 1. Terminál vypíše `Setting pipeline to PLAYING ...` a čaká na video.
> 2. Keď prídu prvé pakety, `-v` vypíše riadky obsahujúce `caps = application/x-rtp`.
> 3. Otvorí sa video okno s obrazom z kamery.
>
> Ak sa zastaví po kroku 1, video sa k tomuto počítaču nedostane: pozrite si tabuľku riešenia problémov nižšie.

Pre kameru 2 v [dvojitom streame](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/) spustite rovnaký príkaz v druhom termináli s `port=5601`.

### Variant s nižšou latenciou

Pri dobrom spojení vynechajte oneskorenie jitter buffera:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Na 4G ponechajte predvolený jitter buffer (prvý príkaz); skrýva neskoro prichádzajúce pakety.

### Skratka na dvojklik

Uložte toto ako `uavcast-video.cmd` na plochu a dvakrát na ňu kliknite:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Ak GStreamer nie je v PATH, ako druhý riadok pridajte `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"`.

## Počúvanie zvuku

Zapnite **Zvuk** a **Posielať zvuk pozemným staniciam** na stránke **Kamera** na drone. Zvuk prichádza na port o 2 vyšší ako **Port videa**:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Pri nastavení **Formát** zvuku na [AAC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Povolenie v firewalle

Keď `gst-launch-1.0` prvýkrát počúva, Windows sa opýta, či ho povoliť. Označte **Private** aj **Public** (adaptéry VPN bývajú často Public). Ak chcete otvoriť porty pre ľubovoľný program, spustite v PowerShell so správcom:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Riešenie problémov

| Správa alebo príznak | Riešenie |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer nie je v PATH. Urobte krok 2 a otvorte nový terminál, alebo príkaz spustite z priečinka `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Inštalácia Typical. Preinštalujte s **Complete**. |
| *no element "rtph264depay"* alebo *"udpsrc"* | Rovnaká príčina: sady zásuvných modulov neboli nainštalované. Preinštalujte s **Complete**. |
| Beží, ale žiadne okno sa neotvorí | Nič neprichádza. Skontrolujte cieľovú IP adresu na drone (VPN IP cez 4G), **Zapnúť video**, kameru a firewall. S `-v` sa po príchode paketov objaví riadok s `caps = application/x-rtp`. |
| *Could not get/set settings from/on resource* alebo chyba väzby | Iný program (Mission Planner, QGroundControl, druhý GStreamer) už počúva na tomto porte. Zatvorte ho. |
| Obraz sa rozmazáva do sivej alebo zamrzne | Strata paketov. Znížte bitovú rýchlosť na drone a nastavte **Rýchlosť obnovy streamu** na 15 až 30 snímok. |
| *erroneous pipeline: could not parse caps* v PowerShell | Úvodzovky okolo `caps=…` chýbajú alebo sú dvojité s medzerami. Použite príkaz v PowerShell presne tak, ako je uvedený. |

Linux alebo Mac? Pozrite si [GStreamer na Linuxe](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-linux/) alebo [GStreamer na macOS](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/
