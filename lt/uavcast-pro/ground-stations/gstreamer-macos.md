# GStreamer sistemoje macOS

> Įdiekite GStreamer Mac kompiuteryje su Homebrew ar oficialiu paketu ir atkurkite UAVcast-Pro H.264 dronų vaizdą bei Opus garsą su gst-launch-1.0, plius macOS ugniasienės langą.

GStreamer atkuria UAVcast-Pro vaizdo srautą lange iš Terminalo. Naudokite jį vaizdo kelio patikrinimui, antros kameros stebėjimui šalia QGroundControl ar garso klausymui. Veikia Apple silicon ir Intel Mac kompiuteriuose.

## Prieš pradedant

Drone pridėkite paskirties vietą puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) su šio Mac kompiuterio IP adresu (**Sistemos nustatymai → Tinklas**; per 4G naudokite VPN adresą) ir įjunkite **Įjungti vaizdą**.

## GStreamer įdiegimas

**Homebrew**

```bash
brew install gstreamer
```

Homebrew formulėje yra pagrindinis, good, bad, ugly ir libav papildinių rinkiniai, todėl `avdec_h264` yra.

**Oficialus paketas**

1. Atsisiųskite macOS **runtime** paketą iš [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) ir įdiekite jį.

2. Pridėkite jį prie PATH Terminale:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Įdiegimą patikrinkite komanda `gst-launch-1.0 --version`, o H.264 dekoderį – `gst-inspect-1.0 avdec_h264` (ji išveda elemento informaciją; *No such element or plugin* reiškia, kad jo nėra).

## Vaizdo atkūrimas

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Pirmą kartą macOS paklaus, ar `gst-launch-1.0` gali priimti įeinančius tinklo ryšius. Pasirinkite **Leisti**. Langas atsidaro, kai atkeliauja pirmasis raktinis kadras; norėdami sustabdyti, Terminale paspauskite **Ctrl+C**.

> **Ko turėtumėte matyti**
>
> 1. Terminale atspausdinama `Setting pipeline to PLAYING ...` ir laukiama vaizdo.
> 2. Kai ateina pirmieji paketai, `-v` išveda eilutes su `caps = application/x-rtp`.
> 3. Atsidaro vaizdo langas su kameros vaizdu.
>
> Jei sustoja po 1 žingsnio, vaizdas į šį kompiuterį nepasiekia: žr. toliau esančią trikčių šalinimo lentelę.

- **Kamera 2** [dvigubame sraute](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/): paleiskite dar kartą su `port=5601`.
- **Mažesnė delsa** geru ryšiu: pakeiskite `rtpjitterbuffer` į `rtpjitterbuffer latency=0`.
- Jei langas nepasirodo, nors paketai ateina, pakeiskite `autovideosink` į `osxvideosink`.

## Garso klausymas

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kai garso **Formatas** nustatytas į [AAC](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Garsui reikia, kad drono puslapyje **Kamera** būtų įjungti **Garsas** ir **Siųsti garsą antžeminėms stotims**.

## Trikčių šalinimas

| Pranešimas ar simptomas | Sprendimas |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: paleiskite `brew doctor`. Oficialus paketas: kaip parodyta aukščiau, pridėkite karkaso `bin` aplanką prie PATH. |
| *no element "avdec_h264"* | Trūksta libav papildinio. Įdiekite iš naujo su Homebrew arba įdiekite pilną oficialų runtime paketą. |
| Veikia, bet lango nėra | Nieko neateina. Patikrinkite paskirties IP, **Įjungti vaizdą** ir ar leidote įeinančius ryšius (**Sistemos nustatymai → Tinklas → Ugniasienė → Parinktys**). |
| Klaida paleidžiant (bind) | Prievadą jau naudoja QGroundControl ar kitas GStreamer. Uždarykite jį. |

Source: https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-macos/
