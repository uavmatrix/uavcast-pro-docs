# GStreamer på macOS

> Installér GStreamer på en Mac med Homebrew eller den officielle pakke, og afspil UAVcast-Pro H.264-dronevideo og Opus-lyd med gst-launch-1.0, plus macOS’ firewall-spørgsmål.

GStreamer afspiller UAVcast-Pro-videostreamen i et vindue fra Terminal. Brug den til at teste videostien, se et andet kamera ved siden af QGroundControl eller høre lyden. Virker på Mac med Apple silicon og på Intel-Mac’er.

## Før du går i gang

På dronen tilføjer du en destination på [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) med denne Macs IP-adresse (**System Settings → Network**; brug VPN-adressen over 4G), og **Aktivér video** slået til.

## Installér GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Homebrew-formlen indeholder base-, good-, bad-, ugly- og libav-plugin-sættene, så `avdec_h264` er med.

**Officiel pakke**

1. Download macOS-**runtime**-pakken fra [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/), og installér den.

2. Tilføj den til din PATH i Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Tjek installationen med `gst-launch-1.0 --version`, og tjek H.264-dekoderen med `gst-inspect-1.0 avdec_h264` (den udskriver elementets detaljer; *No such element or plugin* betyder, at den mangler).

## Afspil videoen

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Første gang spørger macOS, om `gst-launch-1.0` må acceptere indgående netværksforbindelser. Vælg **Allow**. Et vindue åbner, når den første keyframe ankommer; tryk på **Ctrl+C** i Terminal for at stoppe.

> **Hvad du skal se**
>
> 1. Terminalen skriver `Setting pipeline to PLAYING ...` og venter på video.
> 2. Når de første pakker kommer, skriver `-v` linjer, der indeholder `caps = application/x-rtp`.
> 3. Et videovindue åbner med kamerabilledet.
>
> Stopper det efter trin 1, kommer der ingen video til denne computer: se fejlfindingstabellen nedenfor.

- **Kamera 2** i [dobbelt stream](https://docs.uavmatrix.com/da/uavcast-pro/camera/multi-camera/): kør den igen med `port=5601`.
- **Lavere latens** på en god forbindelse: erstat `rtpjitterbuffer` med `rtpjitterbuffer latency=0`.
- Hvis intet vindue dukker op, selvom pakker ankommer, skal du erstatte `autovideosink` med `osxvideosink`.

## Hør lyden

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med lydens **Format** sat til [AAC](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Lyd kræver, at **Lyd** og **Send lyd til jordstationer** er slået til på dronens side **Kamera**.

## Fejlfinding

| Meddelelse eller symptom | Løsning |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: kør `brew doctor`. Officiel pakke: tilføj framework-mappen `bin` til PATH som vist ovenfor. |
| *no element "avdec_h264"* | Libav-plugin’et mangler. Installér igen med Homebrew, eller installér den fulde officielle runtime-pakke. |
| Kører, men intet vindue | Der kommer intet. Tjek destinations-IP’en, **Aktivér video**, og at du har tilladt indgående forbindelser (**System Settings → Network → Firewall → Options**). |
| Bind-fejl ved start | QGroundControl eller en anden GStreamer bruger allerede porten. Luk den. |

Source: https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/gstreamer-macos/
