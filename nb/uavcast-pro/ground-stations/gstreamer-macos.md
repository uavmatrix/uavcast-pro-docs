# GStreamer på macOS

> Installer GStreamer på en Mac med Homebrew eller den offisielle pakken og spill av UAVcast-Pro H.264-dronevideo og Opus-lyd med gst-launch-1.0, pluss brannmurvarselet i macOS.

GStreamer spiller av videostrømmen fra UAVcast-Pro i et vindu fra Terminal. Bruk den til å teste videoveien, følge et andre kamera ved siden av QGroundControl eller høre lyden. Fungerer på Mac-er med Apple silicon og på Intel-Mac-er.

## Før du begynner

På dronen legger du til et mål under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) med IP-adressen til denne Mac-en (**System Settings → Network**; bruk VPN-adressen over 4G) og slår på **Aktiver video**.

## Installer GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Homebrew-formelen inkluderer plugin-settene base, good, bad, ugly og libav, så `avdec_h264` er med.

**Offisiell pakke**

1. Last ned macOS-**runtime**-pakken fra [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) og installer den.

2. Legg den til i PATH-en i Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Kontroller installasjonen med `gst-launch-1.0 --version`, og H.264-dekoderen med `gst-inspect-1.0 avdec_h264` (den skriver ut detaljene til elementet; *No such element or plugin* betyr at den mangler).

## Spill av videoen

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Første gang spør macOS om `gst-launch-1.0` får ta imot innkommende nettverksforbindelser. Velg **Allow**. Et vindu åpnes når det første nøkkelbildet kommer; trykk **Ctrl+C** i Terminal for å stoppe.

> **Hva du bør se**
>
> 1. Terminalen skriver ut `Setting pipeline to PLAYING ...` og venter på video.
> 2. Når de første pakkene kommer, skriver `-v` ut linjer med `caps = application/x-rtp`.
> 3. Et videovindu åpnes med kamerabildet.
>
> Hvis den stopper etter trinn 1, når ingen video denne datamaskinen: se feilsøkingstabellen under.

- **Kamera 2** i [dobbel strøm](https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/): kjør den på nytt med `port=5601`.
- **Lavere forsinkelse** på en god forbindelse: bytt `rtpjitterbuffer` med `rtpjitterbuffer latency=0`.
- Hvis det ikke åpnes noe vindu selv om pakkene kommer, bytt `autovideosink` med `osxvideosink`.

## Hør lyden

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Med **Format** for lyd satt til [AAC](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Lyd krever at **Audio** og **Send lyd til bakkestasjoner** er slått på på dronens **Kamera**-side.

## Feilsøking

| Melding eller symptom | Løsning |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: kjør `brew doctor`. Offisiell pakke: legg til `bin`-mappen i rammeverket i PATH som vist over. |
| *no element "avdec_h264"* | libav-pluginen mangler. Installer på nytt med Homebrew, eller installer den fulle offisielle runtime-pakken. |
| Kjører, men ingen vindu åpnes | Ingen data kommer frem. Sjekk mål-IP-en, **Aktiver video**, og at du tillot innkommende forbindelser (**System Settings → Network → Firewall → Options**). |
| Bindingsfeil ved start | QGroundControl eller en annen GStreamer bruker porten allerede. Lukk den. |

Source: https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/gstreamer-macos/
