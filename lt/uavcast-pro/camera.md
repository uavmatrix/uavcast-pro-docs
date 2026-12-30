# Kameros nustatymai

> Nustatykite Raspberry Pi kamerą arba USB internetinę kamerą programoje UAVcast-Pro ir perduokite mažo vėlavimo H.264 vaizdą per UDP į QGroundControl ar Mission Planner. Skiriamoji geba, FPS ir bitų srautas.

UAVcast-Pro fiksuoja vaizdą iš Raspberry Pi CSI kameros arba USB internetinės kameros, jį koduoja H.264 formatu ir siunčia RTP per UDP kiekvienai antžeminei stočiai, kurioje įjungtas **Įjungti vaizdą**. Mission Planner ir QGroundControl jį priima tiesiogiai prievade 5600. Srauto kopija maitina tiesioginę peržiūrą žiniatinklio sąsajoje ir drono įrašymo įrenginį. Atidarykite **Kamera → Kameros nustatymai**.

![Kameros valdymo skydelis: KAM 1 nustatytas į Raspberry Pi kamerą, kameros nustatymai skiriamajai gebai, FPS, bitų srautui ir srauto atkūrimo greičiui bei tiesioginės peržiūros skydelis](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Kameros nustatymai: Raspberry Pi kamera kaip KAM 1, 1536×864 ir 30 FPS, bitų srautas automatinis. Tiesioginė peržiūra čia išjungta.*

## Nustatykite kamerą

1. Prijunkite kamerą ir eikite į **Kamera → Kameros nustatymai**.
2. Nustatykite **Įjungti kamerą?** į **Taip**.
3. Spustelėkite lizdą **KAM 1** ir pasirinkite kamerą. CSI kameros rodomos kaip *Raspberry Pi Camera - imx708 (CSI)* ar panašiai, USB kameros – pagal savo pavadinimą.
4. Skiltyje **Kameros nustatymai** pasirinkite **Skiriamoji geba**, kurią palaiko jūsų kamera. Nepalaikomi dydžiai pažymėti.
5. Palikite **Pasirinkite kadrų dažnį** reikšmėje **Automatinis**, o **Bitų srautas** nustatykite į `0` (automatinis), kad pradėtumėte.
6. Skiltyje **Srauto nustatymai** pažymėkite **Įjungti tiesioginę peržiūrą?** ir pasirinkite **Pradėti**.
7. Puslapyje [Antžeminės valdymo stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) įjunkite **Įjungti vaizdą** kiekvienai antžeminei stočiai, kuri turi gauti vaizdą.

Jei sąraše nematote jokios kameros, žiūrėkite **Veiksmų žurnalai** puslapio apačioje: ten rodomi visi įrenginiai, kuriuos patikrino kamerų detektorius, ir kodėl jie buvo praleisti.

## Nustatymų aprašas

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Įjungti kamerą?** | **Taip** | **Taip**, **Ne** | **Ne** visiškai sustabdo vaizdą. |
| **KAM 1** | Raspberry Pi kamera | Aptiktos kameros, **Tinklo kamera (RTSP)…**, **Įveskite pasirinktinį pipeline** | Jei turite IP kamerą ar gimbalą, pasirinkite **Tinklo kamera (RTSP)…**. Žr. [Tinklo (IP) kameros](https://docs.uavmatrix.com/lt/uavcast-pro/camera/network-camera/). Pasirinkite **Įveskite pasirinktinį pipeline**, jei norite parašyti savo GStreamer pipeline. Žr. [Pasirinktinis pipeline](https://docs.uavmatrix.com/lt/uavcast-pro/camera/custom-pipeline/). |
| **Skiriamoji geba** | `640x480` | Dydžiai, kuriuos praneša kamera | Jei kamera negali pateikti dydžio, UAVcast-Pro pereina prie didžiausio palaikomo dydžio ir žurnale įrašo, kurį naudojo. |
| **Pasirinkite kadrų dažnį** | **Automatinis** | **Automatinis** arba dažniai, kuriuos kamera palaiko šiai skiriamajai gebai | **Automatinis** leidžia kamerai pasirinkti. |
| **Bitų srautas** | `0` (**Automatinis**) | 0–10000 kbps, žingsniais po 100 | Mobiliesiems ryšiams nustatykite fiksuotą reikšmę. |
| **Srauto atkūrimo greitis** | **Automatinis** | **Automatinis** (0), 1, 5, 10, 15, 30, 60, 90, 120 kadrų | Raktinių kadrų intervalas. Mažesnės reikšmės greičiau atsigauna po paketų praradimo ir pašalina pilkas dėmes per VPN, bet naudoja daugiau pralaidumo. |
| **Apvertimo nustatymai** | Išjungta | **Vertikalus apvertimas**, **Horizontalus apvertimas** | CSI kameros. |
| **Pasukimas** | `0°` | 0°, 90°, 180°, 270° | USB ir kitos ne CSI kameros. |
| **Įjungti tiesioginę peržiūrą?** | Įjungta | Įjungta, išjungta | Peržiūra šiame puslapyje ir Skrydžio žemėlapyje. Įrašymas taip pat naudoja šią srauto kopiją. |

Nustatymai išsaugomi, kai juos keičiate. Jei veikiantis srautas nepriima pakeitimo, pasirinkite **Perkrauti** skiltyje **Srauto nustatymai**.

## Parinkite nustatymus savo ryšiui

Vieno teisingo nustatymo nėra: bitų srautas turi tilpti į lėčiausią ryšio dalį ir palikti vietos telemetrijai. Pradiniai nustatymai vienai kamerai:

| Ryšys | Skiriamoji geba | FPS | Bitų srautas | Srauto atkūrimo greitis |
| --- | --- | --- | --- | --- |
| Vietinis Wi-Fi arba Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Automatinis |
| Geras 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 kadrų |
| Silpnas 4G arba didelis nuotolis | 1280x720 arba 854x480 | 15–20 | 800–1200 kbps | 15 kadrų |

Jei vaizdas stringa arba po paketų praradimo tampa pilkas, pirmiausia sumažinkite bitų srautą, tada sumažinkite **Srauto atkūrimo greitis**, kad raktiniai kadrai ateitų dažniau.

### Procesoriaus apkrova

Rodiklis **Sistemos apkrova** parodo, kiek intensyviai dirba kodavimo įrenginys. Raspberry Pi 5 kiekvienas srautas koduojamas programiškai (Pi 5 neturi aparatinio H.264 kodavimo), todėl dideli skiriamosios gebos nustatymai ar du srautai gali visiškai įkrauti procesorių. Kai pasirodo įspėjimas *Procesorius beveik pasiekė ribą. Sumažinkite skiriamąją gebą arba bitų srautą.*, tai padarykite prieš skrydį.

## Tiesioginė peržiūra

**Tiesioginė peržiūra** rodo srautą naršyklėje per integruotą medijos serverį (WebRTC prievade **8889**). Ji atsilieka keliais šimtais milisekundžių nuo UDP srauto, kurį gauna antžeminė stotis, priklausomai nuo tinklo. Norėdami žiūrėti per visą ekraną, naudokite mygtuką, atidarantį naujame skirtuke. Naršyklės tiesioginę peržiūrą paleidžia nutildytą; jei naudojate [garsą](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/), įjunkite garsą grotuve.

Peržiūrai naršyklė turi pasiekti drono prievadą 8889 tiesiogiai. Ji veikia vietiniame tinkle ir per VPN, bet ne per Fleet Manager **Open via Proxy**, nes ji perduoda tik žiniatinklio sąsają. Norėdami matyti peržiūrą iš interneto, pasiekite droną per jo paties VPN adresą (Tailscale ar ZeroTier).

## Kaip siunčiamas srautas

| Srautas | Transportas | Prievadas antžeminėje stotyje |
| --- | --- | --- |
| Kameros 1 vaizdas | H.264, RTP per UDP | **Vaizdo prievadas** (numatytasis `5600`) |
| Kameros 2 vaizdas (dvigubas srautas) | H.264, RTP per UDP | **Vaizdo prievadas (kamera 2)**, numatytasis – Vaizdo prievadas + 1 (`5601`) |
| Garsas (neprivalomas) | Opus arba [AAC](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac), RTP per UDP | Vaizdo prievadas + 2 (`5602`) |
| Peržiūra | WebRTC | Naršyklė į droną, prievadas 8889 |

Droną srautą siunčia antžeminei stočiai. Antžeminei stočiai nereikia jo prašyti, o dronas neklauso jokių įeinančių vaizdo ryšių.

## Susiję

- [Tinklo (IP) kameros](https://docs.uavmatrix.com/lt/uavcast-pro/camera/network-camera/)
- [Dvi kameros: RC perjungimas ir dvigubas srautas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/)
- [Garsas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/)
- [Įrašai ir skrydžio peržiūra](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/)
- [Pasirinktinis GStreamer pipeline](https://docs.uavmatrix.com/lt/uavcast-pro/camera/custom-pipeline/)
- [Trikčių šalinimas: kamera nerasta](https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/)
- [Trikčių šalinimas: vaizdas trūkinėja ar vėluoja](https://docs.uavmatrix.com/lt/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/lt/uavcast-pro/camera/
