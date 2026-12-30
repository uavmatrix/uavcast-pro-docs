# GStreamer på Linux

> Installér GStreamer på Ubuntu, Debian eller Fedora, og afspil UAVcast-Pro H.264-dronevideo og Opus-lyd med gst-launch-1.0, herunder et andet kamera, lav latens og ufw.

GStreamer afspiller UAVcast-Pro-videostreamen i et vindue med én kommando. Brug den til at teste videostien, se et andet kamera eller høre lyden. Virker på alle Linux-desktops, også en Raspberry Pi brugt som jordstation.

## Før du går i gang

På dronen tilføjer du en destination på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) med denne computers IP-adresse (`ip -4 addr`; brug VPN-adressen over 4G), og **Aktivér video** slået til.

## Installér GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` leverer H.264-dekoderen (`avdec_h264`). Uden den fejler kommandoen nedenfor.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Fedoras egne pakkelagre udelader det meste H.264-understøttelse af patentgrunde, så `avdec_h264` kan stadig mangle efter dette. Hvis tjekket nedenfor fejler, skal du aktivere [RPM Fusion](https://rpmfusion.org/) og følge deres multimedievejledning for at få de fulde codec-biblioteker.

Tjek at H.264-dekoderen er der:

```bash
gst-inspect-1.0 avdec_h264
```

Den udskriver elementets detaljer. *No such element or plugin* betyder, at dekoderen mangler.

## Afspil videoen

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Et vindue åbner, når den første keyframe ankommer. Tryk på **Ctrl+C** for at stoppe.

> **Hvad du skal se**
>
> 1. Terminalen skriver `Setting pipeline to PLAYING ...` og venter på video.
> 2. Når de første pakker kommer, skriver `-v` linjer, der indeholder `caps = application/x-rtp`.
> 3. Et videovindue åbner med kamerabilledet.
>
> Stopper det efter trin 1, kommer der ingen video til denne computer: se fejlfindingstabellen nedenfor.

- **Kamera 2** i [dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/): kør den igen med `port=5601`.
- **Lavere latens** på en god forbindelse: Erstat `rtpjitterbuffer` med `rtpjitterbuffer latency=0`. Behold standarden på 4G.

## Hør lyden

Med **Send lyd til jordstationer** slået til ankommer lyden på Videoport + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med lydens **Format** sat til [AAC](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Firewall

De fleste desktopdistributioner blokerer ikke indgående UDP. Er `ufw` aktiv:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Fejlfinding

| Meddelelse eller symptom | Løsning |
| --- | --- |
| *no element "avdec_h264"* | Installér `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Installér `gstreamer1.0-plugins-good`. |
| Kører, men intet vindue | Der kommer intet. Tjek destinations-IP’en på dronen, **Aktivér video** og firewallen. `sudo tcpdump -ni any udp port 5600` viser, om pakkerne når computeren. |
| Bind-fejl ved start | Et andet program (QGroundControl, en anden GStreamer) lytter på porten. Luk det. |
| Vinduet åbner, men billedet bliver grå og udtværet | Pakketab. Sænk bitraten på dronen, og sæt **Stream-genopretningshastighed** til 15–30 billeder. |

Source: https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-linux/
