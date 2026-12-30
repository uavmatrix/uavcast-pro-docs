# GStreamer macOS:ssä

> Asenna GStreamer Maciin Homebrew-työkalulla tai virallisella paketilla ja toista UAVcast-Pron H.264-video ja Opus-ääni komennolla gst-launch-1.0, sekä macOS:n palomuurin kysymys.

GStreamer toistaa UAVcast-Pron videovirran ikkunassa Terminalista. Käytä sitä videoyhteyden testaamiseen, toisen kameran katseluun QGroundControlin rinnalla tai äänen kuunteluun. Toimii Apple-piirisarjan ja Intel-Macien kanssa.

## Ennen aloitusta

Lisää dronessa sivulle [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/) kohde, jossa on tämän Macin IP-osoite (**System Settings → Network**; 4G:n yli käytä VPN-osoitetta), ja kytke **Ota video käyttöön** päälle.

## GStreamerin asennus

**Homebrew**

```bash
brew install gstreamer
```

Homebrew-kaava sisältää base-, good-, bad-, ugly- ja libav-liitännäisjoukot, joten `avdec_h264` on mukana.

**Virallinen paketti**

1. Lataa macOS:n **runtime**-paketti osoitteesta [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) ja asenna se.

2. Lisää se Terminalissa PATH-muuttujaan:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Tarkista asennus komennolla `gst-launch-1.0 --version` ja H.264-dekooderi komennolla `gst-inspect-1.0 avdec_h264` (se tulostaa elementin tiedot; *No such element or plugin* tarkoittaa, että se puuttuu).

## Toista video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ensimmäisellä kerralla macOS kysyy, saako `gst-launch-1.0` hyväksyä saapuvat verkkoyhteydet. Valitse **Allow**. Ikkuna avautuu, kun ensimmäinen avainkehys saapuu; lopeta painamalla **Ctrl+C** Terminalissa.

> **Mitä pitäisi näkyä**
>
> 1. Pääte tulostaa `Setting pipeline to PLAYING ...` ja odottaa videota.
> 2. Kun ensimmäiset paketit saapuvat, `-v` tulostaa rivejä, joissa on `caps = application/x-rtp`.
> 3. Videoikkuna avautuu kameran kuvan kanssa.
>
> Jos se pysähtyy vaiheen 1 jälkeen, video ei saavu tähän tietokoneeseen: katso alla olevaa vianmääritystaulukkoa.

- **Kamera 2** [kaksoisvirrassa](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/): aja komento uudelleen arvolla `port=5601`.
- **Pienempi viive** hyvällä yhteydellä: korvaa `rtpjitterbuffer` komennolla `rtpjitterbuffer latency=0`.
- Jos ikkuna ei aukea, vaikka paketteja saapuu, korvaa `autovideosink` komennolla `osxvideosink`.

## Kuuntele ääni

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kun äänen **Muoto** on [AAC](https://docs.uavmatrix.com/fi/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Ääni vaatii, että dronen **Kamera**-sivulla on päällä **Ääni** ja **Lähetä ääni maa-asemille**.

## Vianmääritys

| Viesti tai oire | Korjaus |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: aja `brew doctor`. Virallinen paketti: lisää kehyksen `bin`-kansio PATH-muuttujaan yllä näytetyllä tavalla. |
| *no element "avdec_h264"* | Libav-liitännäinen puuttuu. Asenna uudelleen Homebrew-työkalulla tai asenna koko virallinen runtime-paketti. |
| Toimii, mutta ikkuna ei aukea | Mitään ei saavu. Tarkista kohteen IP-osoite, **Ota video käyttöön** ja se, että olet sallinut saapuvat yhteydet (**System Settings → Network → Firewall → Options**). |
| Bind-virhe käynnistyksessä | QGroundControl tai toinen GStreamer käyttää jo porttia. Sulje se. |

Source: https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/gstreamer-macos/
