# Garsas

> Pridėkite garsą iš USB mikrofono arba kameros integruoto mikrofono į UAVcast-Pro tiesioginę peržiūrą ir siųskite jį antžeminėms stotims kaip Opus arba AAC per RTP prievade Vaizdo prievadas + 2.

UAVcast-Pro gali pridėti garsą iš USB mikrofono arba USB kameros integruoto mikrofono. Garsas koduojamas Opus arba AAC formatu, todėl jam reikia mažai procesoriaus galios ir pralaidumo. Jis visada rodomas tiesioginėje peržiūroje, be to, galite jį siųsti antžeminėms stotims kaip atskirą RTP srautą. Rasite jį kortelėje **Garsas**, esančioje **Kamera → Kameros nustatymai**.

## Įjunkite garsą

1. Prijunkite USB mikrofoną arba naudokite kamerą su integruotu mikrofonu.
2. Puslapyje **Kamera → Kameros nustatymai** įjunkite **Garsas**.
3. Palikite **Garso įrenginys** reikšmėje **Automatinis (kameros mikrofonas, jei yra)** arba pasirinkite įrenginį. Norėdami patikrinti garso kelią be mikrofono, naudokite **Bandomasis tonas (mikrofonas nereikalingas)**.
4. Stebėkite indikatorių. **Garsas tiesiogiai** su judančiu lygio matuokliu reiškia, kad garsas įrašomas.
5. Skiltyje **Tiesioginė peržiūra** įjunkite grotuvo garsą. Naršyklės tiesioginę peržiūrą paleidžia nutildytą.

![Kortelė Garsas puslapyje Kamera su išjungtu garso jungikliu ir būsena Garsas išjungtas](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Garsas, išjungta. Įjunkite, kad galėtumėte pasirinkti mikrofoną ir bitų srautą.*

Sugedęs mikrofonas niekada nenutraukia vaizdo. Indikatoriuje tuomet rodoma **Garso klaida** ir priežastis.

## Siųsti garsą antžeminėms stotims

Įjunkite **Siųsti garsą antžeminėms stotims**. Tada UAVcast-Pro siunčia atskirą RTP srautą kiekvienai antžeminei stočiai, kuri priima vaizdą, į tos paskirties vietos **Vaizdo prievadas + 2**. Su numatytuoju vaizdo prievadu tai yra `5602`. Todėl dvi paskirties vietos tame pačiame kompiuteryje turi turėti vaizdo prievadus bent 3 numeriais nutolusius, pavyzdžiui, `5600` ir `5603`.

QGroundControl ir Mission Planner garsą ignoruoja. Garsą paleiskite su GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Srautas yra Opus 48 kHz dažniu, RTP naudingosios apkrovos tipas 97. VLC gali jį paleisti naudodama SDP failą, kuriame aprašytos šios reikšmės.

## Pasirinkite Opus arba AAC

> **pastaba**
>
> Nustatymas **Formatas** veikia su UAVcast-Pro v6.6.5 ar naujesne versija.

**Formatas** nustato, kaip koduojamas garsas. Palikite **Opus**, nebent gavėjas Opus nepalaiko. Daugelis srautinio perdavimo serverių jo nepalaiko, tada rinkitės **AAC**. Jis šiek tiek padidina vėlavimą.

Srautinio perdavimo serveriai ir įrašymo įrenginiai gauna vaizdą ir garsą viename sraute, kai [paima vaizdą iš drono per RTSP](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Ši komanda perduoda H.264 vaizdą ir AAC garsą RTMP serveriui be pakartotinio kodavimo:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Kai įjungtas **Siųsti garsą antžeminėms stotims**, AAC siunčiamas į tą patį prievadą kaip ir Opus, su naudingosios apkrovos tipu 98. Paleiskite jį su GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Tai AAC-LC 48 kHz dažniu, stereo, siunčiamas kaip `mpeg4-generic` (RFC 3640). Atitinkamos [SDP eilutės](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/vlc-and-rtsp/) yra VLC puslapyje.

- MavCraft palaiko abu formatus. Pirmiausia jį atnaujinkite: senesnės versijos neatpažįsta AAC per UDP ar tiesioginį ryšį.
- **Tiesioginė peržiūra** puslapyje Kamera turi garsą su abiem formatais. Naršyklės negali atkurti AAC per WebRTC, todėl medijos serverio puslapis prievade 8889 su AAC yra nutildytas.

## Nustatymų aprašas

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Garsas** | Išjungta | Įjungta, išjungta | Pakeitus bet kurį garso nustatymą, paleidžiama iš naujo kameros paslauga. |
| **Garso įrenginys** | **Automatinis (kameros mikrofonas, jei yra)** | Automatinis, aptikti įrašymo įrenginiai, **Bandomasis tonas (mikrofonas nereikalingas)** | Išimtas įrenginys, kuris buvo išsaugotas, rodomas kaip *(neprijungtas)*. |
| **Formatas** | **Opus** | Opus, AAC | AAC skirtas srautinio perdavimo serveriams ir grotuvams be Opus palaikymo. Reikia v6.6.5 ar naujesnės versijos. |
| **Bitų srautas** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps visiškai pakanka kalbai ir variklių triukšmui. |
| **Siųsti garsą antžeminėms stotims** | Išjungta | Įjungta, išjungta | RTP (Opus arba AAC) į Vaizdo prievadas + 2 kiekvienoje paskirties vietoje, kurioje įjungtas **Įjungti vaizdą**. |

## Trikčių šalinimas

- *Nerastas garso įrašymo įrenginys*: prijunkite USB mikrofoną arba kamerą su integruotu mikrofonu. Drone `arecord -l` parodo garso įrašymo įrenginius.
- **Nėra signalo**: įrenginys atidarytas, bet tylus. Patikrinkite mikrofono nutildymo jungiklį arba išbandykite **Bandomasis tonas**.
- Garsas peržiūroje yra, bet antžeminėje stotyje jo nėra: įsitikinkite, kad įjungtas **Siųsti garsą antžeminėms stotims**, kad paskirties vietoje įjungtas **Įjungti vaizdą** ir kad jūsų imtuvas klauso Vaizdo prievado + 2 bei palaiko pasirinktą **Formatas** nustatymą.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/
