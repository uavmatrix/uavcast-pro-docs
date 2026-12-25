# MAVLink inspektorius

> Naudokite UAVcast-Pro MAVLink inspektorių, kad matytumėte kiekvieną skrydžio valdiklio pranešimą su dažniu, sistemos ID ir komponento ID, ir derintumėte telemetriją bei injektorius.

Inspektorius rodo kiekvieną MAVLink pranešimą, kurį UAVcast-Pro gauna, sugrupuotą pagal aparatą, su jo dažniu ir paskutinėmis laukų reikšmėmis. Juo tikrinkite, ar skrydžio valdiklis siunčia tai, ko tikitės, suraskite tikslius pranešimo laukų pavadinimus arba patikrinkite, ar [injektorius](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/injectors/) sukuria `NAMED_VALUE_FLOAT` pranešimus. Atidarykite **Skrydžio žemėlapis → Inspektorius**.

![MAVLink inspektorius su ryšio būsena ir pranešimų sąrašu sistemai 1, kuriame rodomi pranešimų pavadinimai, dažniai Hz ir skaičiai](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Skrydžio žemėlapis → Inspektorius su pranešimais iš skrydžio valdiklio (sistema 1) ir išskleistu ATTITUDE.*

## Ką matote

Viršuje rodoma **MAVLink ryšio būsena**: **Ryšys**, **Aparatas**, **GPS palydovai**, **Viso pranešimų** ir **System ID**.

Žemiau – **Pranešimų inspektorius**: po vieną grupę kiekvienam aparatui (*Aparatas (System ID: 1)*), o jame – po vieną eilutę kiekvienam pranešimui su:

- pranešimo pavadinimu,
- **COMP**: komponento ID, kuris jį siuntė (1 = autopilotas, 194 = injektorių numatytasis),
- dažniu **Hz** ir gautų pranešimų skaičiumi.

Atidarykite pranešimą, kad pamatytumėte jo laukus ir dabartines reikšmes.

## Dažniausi patikrinimai

| Klausimas | Ko ieškoti |
| --- | --- |
| Ar GPS siunčia duomenis? | `GPS_RAW_INT` nuo 2 iki 10 Hz, o jei naudojate [RTK](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/ntrip-rtk/) – `GPS_RTK`. |
| Kodėl antžeminėje stotyje lėta telemetrija? | Maži dažniai `ATTITUDE`, `VFR_HUD` ar `GLOBAL_POSITION_INT`. Skrydžio valdiklio MAVLink prievade padidinkite `SRx_` srautų dažnius. |
| Ar veikia mano injektorius? | `NAMED_VALUE_FLOAT` su COMP 194 (arba jūsų nustatytu compid). |

Jei sąraše rodoma *Laukiama pranešimų...*, skrydžio valdiklio ryšys neprijungtas. Žr. [Skrydžio valdiklis](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/inspector/
