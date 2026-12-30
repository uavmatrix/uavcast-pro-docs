# GStreamer Windowsissa

> Asenna GStreamer Windowsiin (MSVC 64-bit, Complete), lisää se PATH-muuttujaan ja toista UAVcast-Pron H.264-video ja Opus-ääni komennolla gst-launch-1.0 PowerShellissä tai cmd:ssä. Palomuuri ja korjaukset.

GStreamer toistaa UAVcast-Pron videovirran omassa ikkunassaan ilman maa-asemaohjelmaa. Käytä sitä testaamaan, saavuttaako video tietokoneen, toisen kameran katseluun Mission Plannerin tai QGroundControlin rinnalla tai ääniraidan kuunteluun. Asennukseen menee noin viisi minuuttia.

## Ennen aloitusta

Lisää dronessa sivulle [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) kohde, jossa on tämän tietokoneen IP-osoite (`ipconfig` näyttää sen; 4G:n yli käytä VPN-osoitetta), ja kytke **Ota video käyttöön** päälle.

## Vaihe 1: Asenna GStreamer

1. Mene osoitteeseen [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) ja lataa Windowsin **runtime**-asennusohjelma versiolle **MSVC 64-bit** (ei kehitysasennusohjelmaa, eikä MinGW-versiota).
2. Aja se ja valitse **Complete**, kun asennustyyppi kysytään.
3. Merkitse asennuskansio muistiin. Uudemmat asennusohjelmat käyttävät kansiota `C:\Program Files\gstreamer\1.0\msvc_x86_64`, vanhemmat kansiota `C:\gstreamer\1.0\msvc_x86_64`.

> **Valitse Complete, ei Typical**
>
> **Typical**-asennus jättää H.264-dekooderin (`avdec_h264`) pois. Alla oleva komento epäonnistuu silloin virheellä *no element "avdec_h264"*. Aja asennusohjelma uudelleen ja valitse **Complete**.

## Vaihe 2: Lisää GStreamer PATH-muuttujaan

Jotta `gst-launch-1.0`-komennon voi ajaa mistä kansiosta tahansa, lisää sen `bin`-kansio käyttäjäsi PATH-muuttujaan. Anna PowerShellissa (järjestelmänvalvojan oikeuksia ei tarvita) asennuskansiosi:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Sulje pääte ja avaa se uudelleen, ja tarkista:

```powershell
gst-launch-1.0 --version
```

Tai käytä Windowsin asetuksia: hae **Edit environment variables for your account**, valitse **Path** → **Edit** → **New** ja liitä `bin`-kansio.

## Vaihe 3: Toista video

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Säilytä yksittäiset lainausmerkit `caps=…`-kohdan ympärillä: ilman niitä PowerShell jakaa arvon pilkuista.

**Komentokehote (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ikkuna aukeaa heti, kun ensimmäinen avainkehys saapuu. Sulje se tai lopeta painamalla **Ctrl+C** päätteessä.

> **Mitä pitäisi näkyä**
>
> 1. Pääte tulostaa `Setting pipeline to PLAYING ...` ja odottaa videota.
> 2. Kun ensimmäiset paketit saapuvat, `-v` tulostaa rivejä, joissa on `caps = application/x-rtp`.
> 3. Videoikkuna avautuu kameran kuvan kanssa.
>
> Jos se pysähtyy vaiheen 1 jälkeen, video ei saavu tähän tietokoneeseen: katso alla olevaa vianmääritystaulukkoa.

Kameralle 2 [kaksoisvirrassa](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/) aja sama komento toisessa päätteessä arvolla `port=5601`.

### Pienemmän viiveen versio

Hyvällä yhteydellä poista jitter-puskurin viive:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

4G:llä säilytä oletusarvoinen jitter-puskuri (ensimmäinen komento), sillä se peittää myöhässä saapuvat paketit.

### Kaksoisnapsautuksella käynnistettävä pikakomento

Tallenna tämä nimellä `uavcast-video.cmd` työpöydälle ja kaksoisnapsauta sitä:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Jos GStreamer ei ole PATH-muuttujassa, lisää `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` toiseksi riviksi.

## Kuuntele ääni

Kytke dronen **Kamera**-sivulla päälle **Ääni** ja **Lähetä ääni maa-asemille**. Ääni saapuu portiin Videoportti + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kun äänen **Muoto** on [AAC](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Salli palomuurin läpi

Kun `gst-launch-1.0` kuuntelee ensimmäisen kerran, Windows kysyy, sallitaanko se. Rastita **Private** ja **Public** (VPN-sovittimet ovat usein Public-verkkoja). Jos haluat avata portit kaikille ohjelmille, aja järjestelmänvalvojan PowerShellissä:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Vianmääritys

| Viesti tai oire | Korjaus |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer ei ole PATH-muuttujassa. Tee vaihe 2 ja avaa uusi pääte tai aja komento `bin`-kansiosta. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Typical-asennus. Asenna uudelleen valinnalla **Complete**. |
| *no element "rtph264depay"* tai *"udpsrc"* | Sama syy: liitännäisjoukkoja ei asennettu. Asenna uudelleen valinnalla **Complete**. |
| Toimii, mutta ikkuna ei aukea | Mitään ei saavu. Tarkista kohteen IP-osoite dronessa (4G:n yli VPN-IP), **Ota video käyttöön**, kamera ja palomuuri. Kun paketit saapuvat ja `-v` on päällä, näkyy rivi, jossa on `caps = application/x-rtp`. |
| *Could not get/set settings from/on resource* tai bind-virhe | Toinen ohjelma (Mission Planner, QGroundControl tai toinen GStreamer) kuuntelee jo porttia. Sulje se. |
| Kuva sumenee harmaaksi tai jäätyy | Pakettihäviö. Laske bittinopeutta dronessa ja aseta **Virran palautumisnopeus** arvoon 15–30 kehystä. |
| *erroneous pipeline: could not parse caps* PowerShellissä | Lainausmerkit `caps=…`-kohdan ympärillä puuttuvat tai ne ovat kaksoislainausmerkkejä välilyönteineen. Käytä PowerShell-komentoa täsmälleen näytetyllä tavalla. |

Linux vai Mac? Katso [GStreamer Linuxissa](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-linux/) tai [GStreamer macOS:ssä](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-windows/
