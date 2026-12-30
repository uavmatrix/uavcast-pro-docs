# HUD išvestis

> Naudokite MavCraft GCS HUD išvestį, kad bendrintumėte vaizdą su HUD per RTSP arba RTP/UDP ar jį įrašytumėte. Kopijuojami pavyzdžiai OBS, VLC, ffplay ir QGroundControl.

**HUD išvestis** siunčia vaizdą su HUD kitoms programoms šiame kompiuteryje ar jūsų tinkle, ir gali jį įrašyti. Norėdami transliuoti į YouTube ar kitą interneto paslaugą, naudokite [Eiti tiesiogiai](https://docs.uavmatrix.com/lt/mavcraft/settings/go-live/).

Atidarykite skirtuką **Vaizdas** dešiniajame krašte ir atverkite skyrių **HUD išvestis**.

## Paleidimas

![Skyrius HUD išvestis: siųsti Vaizdas + HUD, įjungtas RTSP serveris, prievadas 8554, kas gali stebėti – Šis kompiuteris, nuoroda rtsp://127.0.0.1:8554/hud su kopijavimo mygtuku, išjungtas RTP/UDP, išjungtas Įrašyti, dydis, kadrų dažnis, bitų srautas, HUD stilius ir mygtukas Paleisti HUD išvestį](https://docs.uavmatrix.com/lt/img/mavcraft/settings/video-hud-out.webp)

1. Pasirinkite, ką **Siųsti**: **Vaizdas + HUD**, **Tik HUD** arba **Tik vaizdas**.

2. Įjunkite vieną ar kelis išvesties būdus:

   - **RTSP serveris:** kitos programos atidaro nuorodą. Tai lengviausias būdas.
   - **RTP/UDP:** MavCraft siunčia vaizdą vienam adresui ir prievadui.
   - **Įrašyti:** įrašo failą jūsų aplanke „Videos“.

3. Spustelėkite **Paleisti HUD išvestį**.

4. Nukopijuokite nuorodą šalia esančiu mygtuku ir įklijuokite ją kitoje programoje.

> **Kas gali stebėti**
>
> **Šis kompiuteris** palieka nuorodą privačią, tik šio kompiuterio programoms. **Kiti kompiuteriai** rodo nuorodas su šio kompiuterio tinklo adresais. Srautas neturi slaptažodžio, todėl jį gali stebėti bet kas, kas gali pasiekti šį kompiuterį.

## Atidaryti kitoje programoje

**OBS Studio**

1. Skiltyje **Sources** spustelėkite **+** ir pasirinkite **Media Source**.
2. Panaikinkite varnelę prie **Local File**.
3. Įklijuokite nuorodą į lauką **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Pasirinkite **Media › Open Network Stream** ir įklijuokite nuorodą, arba paleiskite VLC iš terminalo su trumpa delsa:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

MavCraft programoje įjunkite **RTP/UDP** ir nustatykite **Siųsti į** kito kompiuterio adresą bei 5600 prievadą, pavyzdžiui, `192.168.1.30:5600`. QGroundControl programoje atverkite **Application Settings › Video**, nustatykite **Source** į **UDP h.264 Video Stream** ir naudokite 5600 prievadą.

Kitame kompiuteryje vietoj `127.0.0.1` įrašykite adresą, kurį MavCraft parodo paleidus išvestį, kai pasirinktas **Kiti kompiuteriai**.

## RTP/UDP išsamiau

Srautas yra H.264 per RTP, naudingosios apkrovos tipas 96. VLC pati nuoroda neatvers. Kol MavCraft siunčia, spustelėkite **Kopijuoti SDP VLC**, išsaugokite tekstą kaip `hud.sdp` ir atidarykite šį failą VLC.

GStreamer pavyzdys gavimo pusei:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Verta žinoti

- **Tik vaizdas** perduoda kameros srautą be perkodavimo. Jam reikia RTSP arba RTP/UDP srauto pagrindiniame rodinyje.
- HUD išvestis ir [Eiti tiesiogiai](https://docs.uavmatrix.com/lt/mavcraft/settings/go-live/) gali veikti vienu metu.
- Ant pagrindinio vaizdo rodomas žymuo **OUT** parodo, kad išvestis įjungta.
- Įrašai naudoja formatą ir dydžio ribą, nurodytus skyriuje [Vaizdas › Vietinė vaizdo saugykla](https://docs.uavmatrix.com/lt/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/hud-output/
