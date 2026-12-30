# GStreamer sistemoje Windows

> Įdiekite GStreamer Windows sistemoje (MSVC 64-bit, Complete), pridėkite prie PATH ir atkurkite UAVcast-Pro H.264 vaizdą bei Opus garsą su gst-launch-1.0 PowerShell ar cmd. Ugniasienė ir sprendimai.

GStreamer atkuria UAVcast-Pro vaizdo srautą atskirame lange, be antžeminės stoties programos. Naudokite jį patikrinti, ar vaizdas pasiekia kompiuterį, stebėti antrą kamerą šalia Mission Planner ar QGroundControl arba klausyti garso takelio. Įdiegti užtrunka apie penkias minutes.

## Prieš pradedant

Drone pridėkite paskirties vietą puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) su šio kompiuterio IP adresu (`ipconfig` jį parodo; per 4G naudokite VPN adresą) ir įjunkite **Įjungti vaizdą**.

## 1 žingsnis: GStreamer įdiegimas

1. Eikite į [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) ir atsisiųskite Windows **runtime** diegimo programą **MSVC 64-bit** (ne development diegimo programą ir ne MinGW).
2. Paleiskite ją ir, kai paklaus diegimo tipo, pasirinkite **Complete**.
3. Įsiminkite diegimo aplanką. Naujesnės diegimo programos naudoja `C:\Program Files\gstreamer\1.0\msvc_x86_64`, senesnės – `C:\gstreamer\1.0\msvc_x86_64`.

> **Pasirinkite Complete, o ne Typical**
>
> **Typical** diegimas neįtraukia H.264 dekoderio (`avdec_h264`). Tada toliau pateikta komanda nepavyks su *no element "avdec_h264"*. Paleiskite diegimo programą dar kartą ir pasirinkite **Complete**.

## 2 žingsnis: GStreamer pridėjimas prie PATH

Kad galėtumėte paleisti `gst-launch-1.0` iš bet kurio aplanko, pridėkite jo `bin` aplanką prie savo naudotojo PATH. PowerShell (administratoriaus teisių nereikia), su savo diegimo aplanku:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Uždarykite ir vėl atidarykite terminalą, tada patikrinkite:

```powershell
gst-launch-1.0 --version
```

Arba naudokite Windows nustatymus: ieškokite **Edit environment variables for your account**, pasirinkite **Path** → **Edit** → **New** ir įklijuokite `bin` aplanką.

## 3 žingsnis: vaizdo atkūrimas

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Palikite vienas kabutes aplink `caps=…`: be jų PowerShell perskirs reikšmę kableliais.

**Komandų eilutė (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Langas atsidaro, kai tik atkeliauja pirmasis raktinis kadras. Norėdami sustabdyti, uždarykite jį arba terminale paspauskite **Ctrl+C**.

> **Ko turėtumėte matyti**
>
> 1. Terminale atspausdinama `Setting pipeline to PLAYING ...` ir laukiama vaizdo.
> 2. Kai ateina pirmieji paketai, `-v` išveda eilutes su `caps = application/x-rtp`.
> 3. Atsidaro vaizdo langas su kameros vaizdu.
>
> Jei sustoja po 1 žingsnio, vaizdas į šį kompiuterį nepasiekia: žr. toliau esančią trikčių šalinimo lentelę.

Kamerai 2 [dvigubame sraute](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/) paleiskite tą pačią komandą antrame terminale su `port=5601`.

### Mažesnės delsos variantas

Geru ryšiu sumažinkite jitter buferio delsą:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Per 4G palikite numatytąjį jitter buferį (pirmąją komandą); jis slepia pavėluotus paketus.

### Paleidimas dukart spustelėjus

Įrašykite tai kaip `uavcast-video.cmd` darbalaukyje ir dukart spustelėkite:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Jei GStreamer nėra PATH, antrąja eilute pridėkite `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"`.

## Garso klausymas

Drono puslapyje **Kamera** įjunkite **Garsas** ir **Siųsti garsą antžeminėms stotims**. Garsas atkeliauja į prievadą Vaizdo prievadas + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Kai garso **Formatas** nustatytas į [AAC](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Leidimas per ugniasienę

Pirmą kartą, kai `gst-launch-1.0` pradeda klausytis, Windows paklaus, ar leisti. Pažymėkite **Private** ir **Public** (VPN adapteriai dažnai būna Public). Jei norite atverti prievadus bet kuriai programai, paleiskite administratoriaus PowerShell:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Trikčių šalinimas

| Pranešimas ar simptomas | Sprendimas |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer nėra PATH. Atlikite 2 žingsnį ir atidarykite naują terminalą arba paleiskite iš `bin` aplanko. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Diegta su Typical. Įdiekite iš naujo su **Complete**. |
| *no element "rtph264depay"* arba *"udpsrc"* | Ta pati priežastis: neįdiegti papildinių rinkiniai. Įdiekite iš naujo su **Complete**. |
| Veikia, bet lango neatsidaro | Nieko neateina. Patikrinkite paskirties IP drone (VPN IP per 4G), **Įjungti vaizdą**, kamerą ir ugniasienę. Su `-v` eilutė su `caps = application/x-rtp` pasirodo, kai ateina paketai. |
| *Could not get/set settings from/on resource* arba klaida bind | Prievadą jau klauso kita programa (Mission Planner, QGroundControl, antras GStreamer). Uždarykite ją. |
| Vaizdas pilkai susilieja arba sustingsta | Prarandama paketų. Sumažinkite bitų srautą drone ir nustatykite **Srauto atsigavimo greitis** į 15–30 kadrų. |
| *erroneous pipeline: could not parse caps* PowerShell aplinkoje | Kabutės aplink `caps=…` nėra arba tai dvigubos kabutės su tarpais. Naudokite PowerShell komandą tiksliai kaip parodyta. |

Linux ar Mac? Žr. [GStreamer sistemoje Linux](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-linux/) ar [GStreamer sistemoje macOS](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/
