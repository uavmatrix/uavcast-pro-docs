# GStreamer pe macOS

> Instalați GStreamer pe Mac cu Homebrew sau cu pachetul oficial și redați video-ul H.264 și sunetul Opus de la drona UAVcast-Pro cu gst-launch-1.0, plus solicitarea firewall-ului macOS.

GStreamer redă fluxul video UAVcast-Pro într-o fereastră, din Terminal. Folosiți-l ca să testați calea video, să urmăriți a doua cameră lângă QGroundControl sau să ascultați sunetul. Funcționează pe Mac-urile cu Apple silicon și pe cele Intel.

## Înainte de a începe

Pe dronă, adăugați o destinație pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) cu adresa IP a acestui Mac (**Setări sistem → Rețea**; folosiți adresa VPN prin 4G) și cu **Activează video-ul** pornit.

## Instalarea GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Formula Homebrew include seturile de plugin-uri base, good, bad, ugly și libav, deci `avdec_h264` este prezent.

**Pachet oficial**

1. Descărcați pachetul **runtime** pentru macOS de pe [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) și instalați-l.

2. Adăugați-l în PATH din Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Verificați instalarea cu `gst-launch-1.0 --version`, iar decodorul H.264 cu `gst-inspect-1.0 avdec_h264` (afișează detaliile elementului; *No such element or plugin* înseamnă că lipsește).

## Redarea video-ului

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Prima dată, macOS întreabă dacă `gst-launch-1.0` poate accepta conexiuni de rețea de intrare. Selectați **Permite**. Fereastra se deschide când sosește primul cadru cheie; apăsați **Ctrl+C** în Terminal pentru a opri.

> **Ce ar trebui să vedeți**
>
> 1. Terminalul afișează `Setting pipeline to PLAYING ...` și așteaptă video-ul.
> 2. Când sosesc primele pachete, `-v` afișează linii care conțin `caps = application/x-rtp`.
> 3. Se deschide o fereastră video cu imaginea camerei.
>
> Dacă se oprește după pasul 1, niciun video nu ajunge la acest calculator: vedeți tabelul de depanare de mai jos.

- **Camera 2** din [flux dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/): rulați-o din nou cu `port=5601`.
- **Latență mai mică** pe o legătură bună: înlocuiți `rtpjitterbuffer` cu `rtpjitterbuffer latency=0`.
- Dacă nu apare nicio fereastră, deși sosesc pachete, înlocuiți `autovideosink` cu `osxvideosink`.

## Ascultarea sunetului

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Cu **Format** audio setat pe [AAC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Sunetul are nevoie de **Audio** și **Trimite sunetul către stațiile de sol** pornite pe pagina **Cameră** a dronei.

## Depanare

| Mesaj sau simptom | Remediere |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: rulați `brew doctor`. Pachetul oficial: adăugați în PATH folderul `bin` al framework-ului, cum este arătat mai sus. |
| *no element "avdec_h264"* | Lipsește pluginul libav. Reinstalați cu Homebrew sau instalați pachetul runtime oficial complet. |
| Rulează, dar nu apare nicio fereastră | Nu sosește nimic. Verificați IP-ul destinației, **Activează video-ul** și faptul că ați permis conexiunile de intrare (**Setări sistem → Rețea → Firewall → Opțiuni**). |
| Eroare de legare la pornire | QGroundControl sau alt GStreamer folosește deja portul. Închideți-l. |

Source: https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-macos/
