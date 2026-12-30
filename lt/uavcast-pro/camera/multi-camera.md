# Dvi kameros: RC perjungimas ir dvigubas srautas

> Prijunkite dvi kameras prie UAVcast-Pro ir perjunkite jas nuo RC siųstuvo arba perduokite abi vienu metu į QGroundControl ar Mission Planner atskiruose UDP prievaduose.

UAVcast-Pro palaiko dvi kameras, pavyzdžiui, priekinę FPV kamerą ir žemyn nukreiptą ar gimbalo kamerą. Jas galite naudoti dviem būdais:

- **Perjungimas**: vienas srautas, o kurią kamerą jis rodo, pasirenkate žiniatinklio sąsajoje arba RC siųstuvo kanalu. Naudoja vieno srauto pralaidumą ir procesoriaus apkrovą.
- **Dvigubas srautas**: abi kameros srautą perduoda vienu metu, kiekviena į savo UDP prievadą, su savo skiriamąja geba, FPS ir bitų srautu. Naudoja dvigubą pralaidumą ir procesoriaus apkrovą.

Palaikomi deriniai: CSI + USB, dvi USB kameros arba dvi CSI kameros plokštėse su dviem kameros jungtimis (Raspberry Pi 5, Compute Module nešiklio plokštės).

## Pridėkite antrą kamerą

1. Eikite į **Kamera → Kameros nustatymai**. Įsitikinkite, kad **KAM 1** turi kamerą.
2. Spustelėkite **Pridėti kamerą** šalia KAM 1 ir pasirinkite antrąją kamerą. Ji atsiranda lizde **KAM 2**.
3. Spustelėkite lizdą, kad aktyvuotumėte tą kamerą (*Spustelėkite, kad perjungtumėte į kamerą 2*).

Perjungimo režime abi kameros naudoja kameros 1 skiriamąją gebą ir kadrų dažnį (*Bus naudojama skiriamoji geba ir kadrų dažnis iš kameros 1*). Jei kamera 2 nepalaiko tokio dydžio, ji naudoja savo natyvią skiriamąją gebą, o vaizdas keičiamas mastu, nebent įjungsite **Suderinti su kameros 1 skiriamąja geba** kamerai, kuri tai palaiko.

## Perjunkite kameras nuo RC siųstuvo

**RC kanalo perjungimas** atsiranda, kai nustatytos dvi kameros ir išjungtas dvigubas srautas.

1. Siųstuve priskirkite dviejų padėčių jungiklį laisvam kanalui, pavyzdžiui, kanalui 7. Mission Planner arba **Skrydžio žemėlapis → Radijas** patikrinkite, ar kanalas keičiasi maždaug nuo 1000 iki 2000 µs.
2. Skiltyje **RC kanalo perjungimas** įjunkite **Įjungti kamerų perjungimą RC kanalu**.
3. Pasirinkite **RC kanalas**.
4. Pajudinkite jungiklį ir stebėkite **Dabartinis PWM**. Žemiau 1500 pasirenkama kamera 1, aukščiau 1500 – kamera 2.

![Kameros valdymo skydelis: KAM 1 užpildytas, o lizdas Pridėti kamerą tuščias](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kameros lizdai: KAM 1 naudojamas, o Pridėti kamerą skirta antrajai kamerai. RC kanalo perjungimas rodomas, kai abu lizdai užpildyti ir dvigubas srautas išjungtas.*

Kol įjungtas RC perjungimas, spustelėjus kameros lizdą nieko nevyksta: valdo siųstuvas. Norėdami rinktis kameras rankiniu būdu, išjunkite RC perjungimą.

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Įjungti kamerų perjungimą RC kanalu** | Išjungta | Įjungta, išjungta |  |
| **RC kanalas** | Kanalas 7 | Kanalai 1–18 | Nuskaitoma iš skrydžio valdiklio RC įvesties. |
| Perjungimo riba | 1500 µs | fiksuota | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |

## Perduokite abi kameras vienu metu (dvigubas srautas)

1. Nustatę abi kameras, puslapyje Kamera įjunkite **Dvigubas srautas**. Ženklelis rodo **Abi tiesiogiai**.
2. Skiltyje **Kiekvienos kameros nustatymai** nustatykite skiriamąją gebą, FPS ir bitų srautą kiekvienai kamerai.
3. Puslapyje [Antžeminės valdymo stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) kiekviena paskirties vieta dabar turi **Vaizdo prievadas (kamera 2)**. Palikite jį tuščią, kad būtų naudojamas **Vaizdo prievadas** + 1 (`5601`), arba įveskite kitą prievadą. Jei kelios paskirties vietos yra tame pačiame kompiuteryje, išdėstykite jų vaizdo prievadus per 3 (`5600`, `5603` ...), kad kamera 2 ir garsas nepatektų į kitos paskirties vietos prievadą.
4. Antžeminėje stotyje nustatykite antrą vaizdo imtuvą tam prievadui.

Kamera 1 siunčiama į kiekvienos antžeminės stoties **Vaizdo prievadas** (numatytasis `5600`), o kamera 2 – į **Vaizdo prievadas (kamera 2)** (numatytasis `5601`).

QGroundControl vienu metu rodo tik vieną vaizdo srautą. Norėdami žiūrėti kamerą 2, paleiskite antrą imtuvą, pavyzdžiui, antrą QGroundControl egzempliorių prievade 5601, Mission Planner su GStreamer šaltiniu prievade 5601 arba tiesiogiai GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Stebėkite procesorių ir ryšį**
>
> Du srautai padvigubina kodavimo apkrovą ir pralaidumą. Stebėkite **Sistemos apkrova** (*Procesorius beveik pasiekė ribą. Sumažinkite srauto skiriamąją gebą arba bitų srautą, arba išjunkite antrą srautą.*) ir palikite bendram bitų srautui gerą atsargą mobiliojo ryšio siunčiamajame kanale. Dažnas pasiskirstymas: 1280x720 su 1500 kbps pagrindinei kamerai ir 854x480 su 600 kbps antrajai.

Skrydžio žemėlapyje rodomas vienas vaizdo langas kiekvienam aktyviam srautui. Įrašuose gali būti abi kameros: žr. **Įrašyti kamerą 2** skyriuje [Įrašai](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/).

## Trikčių šalinimas

- **Antros kameros nėra sąraše**: dvi CSI kameros reikalauja plokštės su dviem kameros jungtimis. Raspberry Pi įdiegę UAVcast-Pro, paleiskite įrenginį iš naujo: diegimo programa padidina kameros atminties baseiną (CMA), kad abi kameros galėtų veikti kartu.
- **Kameros 2 vaizdas ištemptas**: perjungimo režime kamera 2 keičiama iki kameros 1 skiriamosios gebos. Naudokite kameras su tokiu pačiu kraštinių santykiu arba įjunkite **Suderinti su kameros 1 skiriamąja geba**.
- **Perjungimas nieko nedaro**: patikrinkite **Dabartinis PWM**. *Nėra signalo* reiškia, kad skrydžio valdiklis nepraneša RC įvesties tame kanale.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/
