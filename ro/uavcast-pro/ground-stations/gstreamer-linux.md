# GStreamer pe Linux

> Instalați GStreamer pe Ubuntu, Debian sau Fedora și redați video-ul H.264 și sunetul Opus de la drona UAVcast-Pro cu gst-launch-1.0, inclusiv o a doua cameră, latență mică și ufw.

GStreamer redă fluxul video UAVcast-Pro într-o fereastră, cu o singură comandă. Folosiți-l ca să testați calea video, să urmăriți a doua cameră sau să ascultați sunetul. Funcționează pe orice Linux desktop, inclusiv pe un Raspberry Pi folosit ca stație la sol.

## Înainte de a începe

Pe dronă, adăugați o destinație pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) cu adresa IP a acestui calculator (`ip -4 addr`; folosiți adresa VPN prin 4G) și cu **Activează video-ul** pornit.

## Instalarea GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` oferă decodorul H.264 (`avdec_h264`). Fără el, comanda de mai jos eșuează.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Depozitoarele Fedora nu includ majoritatea suportului H.264, din motive de brevete, deci `avdec_h264` poate lipsi și după instalare. Dacă verificarea de mai jos eșuează, activați [RPM Fusion](https://rpmfusion.org/) și urmați ghidul lor multimedia ca să obțineți bibliotecile complete de codecuri.

Verificați că decodorul H.264 este prezent:

```bash
gst-inspect-1.0 avdec_h264
```

Afișează detaliile elementului. *No such element or plugin* înseamnă că decodorul lipsește.

## Redarea video-ului

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Fereastra se deschide când sosește primul cadru cheie. Apăsați **Ctrl+C** pentru a opri.

> **Ce ar trebui să vedeți**
>
> 1. Terminalul afișează `Setting pipeline to PLAYING ...` și așteaptă video-ul.
> 2. Când sosesc primele pachete, `-v` afișează linii care conțin `caps = application/x-rtp`.
> 3. Se deschide o fereastră video cu imaginea camerei.
>
> Dacă se oprește după pasul 1, niciun video nu ajunge la acest calculator: vedeți tabelul de depanare de mai jos.

- **Camera 2** din [flux dublu](https://docs.uavmatrix.com/ro/uavcast-pro/camera/multi-camera/): rulați-o din nou cu `port=5601`.
- **Latență mai mică** pe o legătură bună: înlocuiți `rtpjitterbuffer` cu `rtpjitterbuffer latency=0`. Păstrați valoarea implicită pe 4G.

## Ascultarea sunetului

Cu **Trimite sunetul către stațiile de sol** pornit, sunetul ajunge pe portul video + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Cu **Format** audio setat pe [AAC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Firewall

Majoritatea distribuțiilor desktop nu blochează UDP-ul de intrare. Dacă `ufw` este activ:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Depanare

| Mesaj sau simptom | Remediere |
| --- | --- |
| *no element "avdec_h264"* | Instalați `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Instalați `gstreamer1.0-plugins-good`. |
| Rulează, dar nu apare nicio fereastră | Nu sosește nimic. Verificați IP-ul destinației de pe dronă, **Activează video-ul** și firewall-ul. `sudo tcpdump -ni any udp port 5600` arată dacă pachetele ajung la calculator. |
| Eroare de legare la pornire | Alt program (QGroundControl, alt GStreamer) ascultă pe port. Închideți-l. |
| Fereastra se deschide, dar imaginea apare pătată în gri | Pierdere de pachete. Reduceți rata de biți de pe dronă și setați **Rata de recuperare a fluxului** la 15–30 de cadre. |

Source: https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/gstreamer-linux/
