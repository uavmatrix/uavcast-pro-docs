# GStreamer sistemoje Linux

> Įdiekite GStreamer Ubuntu, Debian ar Fedora ir atkurkite UAVcast-Pro H.264 dronų vaizdą bei Opus garsą su gst-launch-1.0, įskaitant antrą kamerą, mažą delsą ir ufw.

GStreamer atkuria UAVcast-Pro vaizdo srautą lange viena komanda. Naudokite jį vaizdo kelio patikrinimui, antros kameros stebėjimui ar garso klausymui. Veikia bet kurioje darbalaukio Linux sistemoje, įskaitant Raspberry Pi, naudojamą kaip antžeminę stotį.

## Prieš pradedant

Drone pridėkite paskirties vietą puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) su šio kompiuterio IP adresu (`ip -4 addr`; per 4G naudokite VPN adresą) ir įjunkite **Įjungti vaizdą**.

## GStreamer įdiegimas

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` suteikia H.264 dekoderį (`avdec_h264`). Be jo toliau pateikta komanda neveiks.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Dėl patentų Fedora savo saugyklose beveik neturi H.264 palaikymo, todėl po šio žingsnio `avdec_h264` gali vis dar trūkti. Jei toliau pateiktas patikrinimas nepavyksta, įjunkite [RPM Fusion](https://rpmfusion.org/) ir vadovaukitės jų multimedijos gidu, kad gautumėte pilnas kodekų bibliotekas.

Patikrinkite, ar yra H.264 dekoderis:

```bash
gst-inspect-1.0 avdec_h264
```

Komanda išveda elemento informaciją. *No such element or plugin* reiškia, kad dekoderio nėra.

## Vaizdo atkūrimas

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Langas atsidaro, kai atkeliauja pirmasis raktinis kadras. Norėdami sustabdyti, paspauskite **Ctrl+C**.

> **Ko turėtumėte matyti**
>
> 1. Terminale atspausdinama `Setting pipeline to PLAYING ...` ir laukiama vaizdo.
> 2. Kai ateina pirmieji paketai, `-v` išveda eilutes su `caps = application/x-rtp`.
> 3. Atsidaro vaizdo langas su kameros vaizdu.
>
> Jei sustoja po 1 žingsnio, vaizdas į šį kompiuterį nepasiekia: žr. toliau esančią trikčių šalinimo lentelę.

- **Kamera 2** [dvigubame sraute](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/): paleiskite komandą dar kartą su `port=5601`.
- **Mažesnė delsa** geru ryšiu: pakeiskite `rtpjitterbuffer` į `rtpjitterbuffer latency=0`. Per 4G palikite numatytąjį.

## Garso klausymas

Įjungus **Siųsti garsą antžeminėms stotims**, garsas atkeliauja į prievadą Vaizdo prievadas + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kai garso **Formatas** nustatytas į [AAC](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Ugniasienė

Dauguma darbalaukio Linux distribucijų neblokuoja įeinančio UDP srauto. Jei `ufw` įjungtas:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Trikčių šalinimas

| Pranešimas ar simptomas | Sprendimas |
| --- | --- |
| *no element "avdec_h264"* | Įdiekite `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Įdiekite `gstreamer1.0-plugins-good`. |
| Veikia, bet lango nėra | Nieko neateina. Patikrinkite paskirties IP drone, **Įjungti vaizdą** ir ugniasienę. `sudo tcpdump -ni any udp port 5600` parodo, ar paketai pasiekia kompiuterį. |
| Klaida paleidžiant (bind) | Prievadą klauso kita programa (QGroundControl, kitas GStreamer). Uždarykite ją. |
| Langas atsidaro, bet vaizdas pasidaro pilkai suliejęs | Prarandama paketų. Sumažinkite bitų srautą drone ir nustatykite **Srauto atsigavimo greitis** į 15–30 kadrų. |

Source: https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-linux/
