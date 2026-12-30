# GStreamer Linuxissa

> Asenna GStreamer Ubuntuun, Debianiin tai Fedoraan ja toista UAVcast-Pron H.264-video ja Opus-ääni komennolla gst-launch-1.0, mukana toinen kamera, matala viive ja ufw.

GStreamer toistaa UAVcast-Pron videovirran ikkunassa yhdellä komennolla. Käytä sitä videoyhteyden testaamiseen, toisen kameran katseluun tai äänen kuunteluun. Toimii kaikilla työpöytä-Linuxeilla, myös Raspberry Pillä maa-asemana.

## Ennen aloitusta

Lisää dronessa sivulla [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) kohde, jossa on tämän tietokoneen IP-osoite (`ip -4 addr`; 4G:n yli käytä VPN-osoitetta), ja kytke **Ota video käyttöön** päälle.

## GStreamerin asennus

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` tarjoaa H.264-dekooderin (`avdec_h264`). Ilman sitä alla oleva komento epäonnistuu.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedoran omat tietovarastot jättävät patenttisyistä suurimman osan H.264-tuesta pois, joten `avdec_h264` voi silti puuttua tämän jälkeen. Jos alla oleva tarkistus epäonnistuu, ota käyttöön [RPM Fusion](https://rpmfusion.org/) ja seuraa sen multimediaohjetta koodekkikirjastojen saamiseksi.

Tarkista, että H.264-dekooderi on asennettu:

```bash
gst-inspect-1.0 avdec_h264
```

Se tulostaa elementin tiedot. *No such element or plugin* tarkoittaa, että dekooderi puuttuu.

## Toista video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ikkuna avautuu, kun ensimmäinen avainkehys saapuu. Lopeta painamalla **Ctrl+C**.

> **Mitä pitäisi näkyä**
>
> 1. Pääte tulostaa `Setting pipeline to PLAYING ...` ja odottaa videota.
> 2. Kun ensimmäiset paketit saapuvat, `-v` tulostaa rivejä, joissa on `caps = application/x-rtp`.
> 3. Videoikkuna avautuu kameran kuvan kanssa.
>
> Jos se pysähtyy vaiheen 1 jälkeen, video ei saavu tähän tietokoneeseen: katso alla olevaa vianmääritystaulukkoa.

- **Kamera 2** [kaksoisvirrassa](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/): aja komento uudelleen arvolla `port=5601`.
- **Pienempi viive** hyvällä yhteydellä: korvaa `rtpjitterbuffer` komennolla `rtpjitterbuffer latency=0`. Säilytä oletus 4G:llä.

## Kuuntele ääni

Kun **Lähetä ääni maa-asemille** on päällä, ääni saapuu portiin Videoportti + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kun äänen **Muoto** on [AAC](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Palomuuri

Useimmat työpöytäjakelut eivät estä saapuvaa UDP-liikennettä. Jos `ufw` on käytössä:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Vianmääritys

| Viesti tai oire | Korjaus |
| --- | --- |
| *no element "avdec_h264"* | Asenna `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Asenna `gstreamer1.0-plugins-good`. |
| Toimii, mutta ikkuna ei aukea | Mitään ei saavu. Tarkista kohteen IP-osoite dronessa, **Ota video käyttöön** ja palomuuri. `sudo tcpdump -ni any udp port 5600` näyttää, saavuttavatko paketit tietokoneen. |
| Bind-virhe käynnistyksessä | Toinen ohjelma (QGroundControl tai toinen GStreamer) kuuntelee porttia. Sulje se. |
| Ikkuna aukeaa, mutta kuva sumenee harmaaksi | Pakettihäviö. Laske bittinopeutta dronessa ja aseta **Virran palautumisnopeus** arvoon 15–30 kehystä. |

Source: https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-linux/
