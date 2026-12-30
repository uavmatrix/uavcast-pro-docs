# Tinklo (IP) kameros

> Prijunkite RTSP IP kamerą arba gimbalą, pavyzdžiui, SIYI, ViewPro, Hikvision, Dahua ar Axis, prie UAVcast-Pro ir siųskite H.264 ar H.265 vaizdą į antžemines stotis be perkodavimo.

Tinklo kamera yra IP kamera arba gimbalas, kurie vaizdą perduoda per Ethernet naudodami RTSP: SIYI ir ViewPro gimbalai, šiluminės kameros ir apsaugos kameros iš Hikvision, Dahua, Axis ir kitų gamintojų. UAVcast-Pro priima šį vaizdą ir siunčia jį toliau kaip ir bet kurią kitą kamerą: į antžeminių stočių sąrašą, per tiesioginį ryšį, į tiesioginę peržiūrą ir į įrašymo įrenginį. Tinklo kamera gali veikti viena, kartu su [RC perjungimu ir dvigubu srautu](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/), taip pat šalia USB ar CSI kameros.

H.264 ir H.265 vaizdas perduodamas nepakeistas. Dronas jo nedekoduoja ir neperkoduoja, todėl vėlavimas beveik nepadidėja, o procesoriaus apkrova beveik nekinta.

Tinklo kameroms reikia UAVcast-Pro v6.6.7 arba naujesnės versijos.

## Kameros prijungimas

Prijunkite kamerą prie drono Ethernet prievado arba prie jungiklio, prie kurio prijungtas ir dronas. Dronas ir kamera turi turėti adresus iš to paties tinklo diapazono. Kamerai su fiksuotu IP adresu, pavyzdžiui, SIYI gimbalui su adresu `192.168.144.25`, reikia, kad drono Ethernet prievadas turėtų adresą iš to paties diapazono, pavyzdžiui, `192.168.144.20`.

Plokštėje su NetworkManager (Raspberry Pi OS ir dauguma kitų sistemų) adresą nustatykite vieną kartą per SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Pirmoji komanda parodo ryšių pavadinimus. Kitose dviejose komandose naudokite tą pavadinimą, kuris atitinka `eth0` ar `end0`.

> **Tik Ethernet prievadui, kuris naudojamas kamerai**
>
> Šios komandos Ethernet prievadui priskiria fiksuotą adresą be šliuzo. Jei dabar per šį prievadą pasiekiate droną ar internetą, tas ryšys nutrūks. Jei internetui naudojate 4G modemą ar Wi-Fi, nieko kito nekeičiama.

Patikrinkite, ar dronas pasiekia kamerą su komanda `ping 192.168.144.25`.

## Kameros pridėjimas

1. Eikite į **Kamera → Kameros nustatymai**.
2. Spustelėkite lizdą **KAM 1** arba **Pridėti kamerą** antrai kamerai ir pasirinkite **Tinklo kamera (RTSP)…**.
3. Skiltyje **Kameros modelis** pasirinkite savo kamerą. Tada užsipildys **Kameros adresas**. IP kamerai pakeiskite `CAMERA-IP` į kameros IP adresą. Jei jūsų kameros sąraše nėra, įveskite RTSP adresą iš jos vadovo.
4. Jei kamera reikalauja prisijungimo, įveskite **Naudotojo vardas** ir **Slaptažodis**.
5. Pasirinkite **Patikrinti ryšį**. Po kelių sekundžių pamatysite **Kamera atsako** su formatu, dydžiu ir kadrų dažniu arba tai, kas neveikia ir ką patikrinti.
6. Pasirinkite **Pridėti kamerą**.

![Tinklo kameros dialogas su kameros adresu, naudotojo vardu, išsaugotu slaptažodžiu ir sėkmingu ryšio patikrinimu: H.264, 1280×720 ir 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Sėkmingas patikrinimas parodo, ką siunčia kamera. Šios kameros H.264 vaizdas perduodamas nepakeistas.*

Srautas prasideda savaime. Kiekviena tinklo kamera turi savo eilutę po kamerų lizdais: su adresu, būsena ir tuo, ką ji siunčia. **Redaguoti** vėl atidaro nustatymus.

![Dvi tinklo kameros, Gimbalo kamera ir Šiluminė kamera, abi Tiesiogiai, su adresu, formatu, dydžiu ir kadrų dažniu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dvi tinklo kameros dvigubame sraute. Žalias taškas ir užrašas Tiesiogiai reiškia, kad kamera siunčia.*

### Kamerų adresai

**Kameros modelis** žino šiuos adresus. Daugelis kamerų turi pilno dydžio pagrindinį srautą ir mažesnį papildomą srautą. Per 4G papildomas srautas dažnai yra geresnis pasirinkimas.

| Kamera | Adresas |
| --- | --- |
| SIYI A8 mini, ZR10 ir kitos | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (šiluminė kamera), `/video2` (dienos šviesos kamera) |
| ViewPro (T serija) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (papildomas srautas: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (papildomas srautas: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (papildomas srautas: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Tai gamintojų numatytieji adresai. Kamera su pakeistais nustatymais arba kitu firmware gali naudoti kitą adresą: jis nurodytas kameros vadove arba jos nustatymų puslapyje.

## Perdavimas nepakeistas arba koduojimas iš naujo

Skiltyje **Vaizdas** pasirinkite, ką dronas daro su kameros vaizdu:

| Pasirinkimas | Kas vyksta | Kada naudoti |
| --- | --- | --- |
| **Perduoti nepakeistą** (numatytoji) | Vaizdas patenka į antžemines stotis tiksliai taip, kaip jį siunčia kamera. Mažiausias vėlavimas ir beveik jokios procesoriaus apkrovos. | Beveik visada. Dydį, kadrų dažnį ir bitų srautą nustatykite pačioje kameroje. |
| **Koduoti iš naujo drone** | Dronas dekoduoja vaizdą ir perkoduoja jį į H.264 su **Skiriamoji geba**, **Kadrų dažnis** ir **Bitų srautas**, kuriuos pasirinkote puslapyje Kamera. Galite ir apversti ar pasukti vaizdą. Naudoja procesorių ir šiek tiek padidina vėlavimą. | Kameros bitų srautas per didelis jūsų ryšiui ir jo negalite sumažinti pačioje kameroje, arba antžeminė stotis negali atkurti H.265. |

Kai kamera perduodama nepakeista, puslapyje Kamera paslepiami nustatymai **Skiriamoji geba**, **Kadrų dažnis** ir **Bitų srautas**, taip pat apvertimo ir sukimo nustatymai, nes dronas vaizdo nekeičia. Jie vėl pasirodo, kai pasirenkate **Koduoti iš naujo drone**.

Vaizdas visada perkoduojamas dviem atvejais:

- Kamera siunčia MJPEG. Tada dronas jį koduoja į H.264. Jei kamera gali siųsti H.264 ar H.265, pasirinkite tai kameros nustatymuose, kad sutaupytumėte procesoriaus.
- Dvi kameros su [RC perjungimu](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/). Perjungimui reikia vieno bendro vaizdo. Dvigubame sraute kiekviena kamera perduodama nepakeista.

### H.265 kameros

H.265 perduodamas kaip H.265, todėl imtuvas turi tai palaikyti:

- **MavCraft GCS** atkuria H.264 ir H.265 tame pačiame prievade. Nieko keisti nereikia.
- **QGroundControl**: nustatykite **Source** į **UDP h.265 Video Stream** vietoj **UDP h.264 Video Stream**. Žr. [QGroundControl](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: dešiniuoju pelės klavišu spustelėkite HUD, pasirinkite **Video → Set GStreamer Source** ir įveskite šį pipeline. Žr. [Mission Planner](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Kai kurios naršyklės negali atkurti H.265. Tada tiesioginė peržiūra lieka juoda, o puslapis Kamera tai parodo. Antžeminės stotys vaizdą vis tiek gauna. H.265 kameros įrašai yra H.265 failai: jei jūsų naršyklė jų neatidaro, paleiskite juos VLC.

## Papildomi nustatymai

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Pavadinimas** | Tuščia | Laisvas tekstas | Rodomas kameros lizde ir peržiūroje, pavyzdžiui, *Gimbalo kamera*. |
| **Ryšys** | **Automatinis (UDP, tada TCP)** | Automatinis, **UDP (mažiausia delsa)**, **TCP (be prarastų paketų)** | Kaip dronas gauna vaizdą iš kameros. Pasirinkite TCP, jei vaizdas trūkinėja tarp kameros ir drono. |
| **Buferis** | **Nėra (mažiausia delsa)** | Nėra, 100 ms, 300 ms, 1000 ms | Sušvelnina kameros trūkinėjimus. Tiek pat padidėja vėlavimas. |

## Kai kamera neatsako

Dronas laukia tinklo kameros ir nesustoja. Įsijungiant jis paleidžia srautą, vos tik kamera atsako, o jei kamera nutraukia siuntimą skrydžio metu, ji prisijungia iš naujo pati. Dvigubame sraute ir perjungiant RC kita kamera tuo metu tęsia srautą. Priežastį rodo kameros eilutė:

| Pranešimas | Ką patikrinti |
| --- | --- |
| **Nėra atsakymo iš** kameros adreso | Kabelis, kameros maitinimas ir ar dronas turi adresą iš to paties diapazono kaip kamera. Žr. [Kameros prijungimas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera atmetė prisijungimą** | Naudotojo vardas ir slaptažodis. |
| **Kamera atsako, bet šiuo adresu vaizdo nėra** | Adreso dalis po IP adreso. Ji skiriasi pagal kameros modelį. |
| **Kamera atsakė, bet vaizdas nepasiekė laiku** | Bandykite dar kartą. Jei kartojasi, nustatykite **Ryšys** į TCP. |
| **Kamera siunčia vaizdo formatą, kurio negalima naudoti** | Nustatykite kameroje H.264 arba H.265. |
| **Kamera nebesiunčia** | Kabelis ir kameros maitinimas. |

## Slaptažodis

Kameros slaptažodis saugomas tik drone. Jis niekada nesiunčiamas atgal į naršyklę ir niekada neįrašomas į žurnalus, todėl vėliau jo negalima perskaityti žiniatinklio sąsajoje. Norėdami jį pakeisti, atidarykite **Redaguoti** ir įveskite naują. Tuščias laukas palieka išsaugotą slaptažodį, o **Pašalinkite jį** ištrina slaptažodį.

## Apribojimai

- Tinklo kameros garsas neperduodamas. Garsui pridėkite mikrofoną prie drono: žr. [Garsas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/).
- Kameros automatiškai nerandamos. Įvedate adresą arba pasirenkate kameros modelį.
- Tik RTSP kameros. Kamerai, kuri siunčia ką nors kita, naudokite [pasirinktinį pipeline](https://docs.uavmatrix.com/lt/uavcast-pro/camera/custom-pipeline/).

## Susiję

- [Kameros nustatymai](https://docs.uavmatrix.com/lt/uavcast-pro/camera/)
- [Dvi kameros: RC perjungimas ir dvigubas srautas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/)
- [Įrašai ir skrydžio peržiūra](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/)
- [Trikčių šalinimas: nėra vaizdo antžeminėje stotyje](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/lt/uavcast-pro/camera/network-camera/
