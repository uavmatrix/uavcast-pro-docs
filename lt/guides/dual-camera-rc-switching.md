# Dvi kameros: RC perjungimas arba dvigubas srautas

> Prijunkite dvi kameras prie UAVcast-Pro ir perjunkite jas nuo RC siųstuvo arba siųskite abi vienu metu su dvigubu srautu. Sąranka, prievadai ir CPU.

UAVcast-Pro valdo dvi kameras, pavyzdžiui, priekinę ir žemyn nukreiptą arba artinamąją kamerą. Galite rinktis tarp dviejų režimų:

|  | **Perjungimas** (numatytasis) | **Dvigubas srautas** |
| --- | --- | --- |
| Ką gauna antžeminė stotis | Vienas vaizdo srautas, rodantis kamerą 1 arba kamerą 2 | Du vaizdo srautai tuo pačiu metu |
| Kaip pasirenkama | Kamerų žymos žiniatinklio sąsajoje arba RC kanalu | Abi visada tiesiogiai |
| Prievadai | **Vaizdo prievadas** | Kamera 1 – **Vaizdo prievadas**, kamera 2 – **Vaizdo prievadas (kamera 2)** (numatytasis: Vaizdo prievadas + 1) |
| CPU ir pralaidumas | Vienas kodavimas | Du kodavimai, maždaug dvigubas siunčiamasis ryšys |

## 1. Antros kameros pridėjimas

1. Prijunkite abi kameras. Dvi CSI kameras Pi 5, CSI ir USB kamera arba dvi USB kameros – visa tai veikia.
2. Atidarykite **Kamera → Kameros nustatymai**. Kameros lizdai rodo **KAM 1** ir **KAM 2**.
3. Antrajame lizde spauskite **Pridėti kamerą** ir pasirinkite kamerą.
4. Perjungimo režime rodomas **Bus naudojama skiriamoji geba ir kadrų dažnis iš kameros 1**. Jei kamera 2 palaiko kameros 1 skiriamąją gebą, įjunkite **Suderinti su kameros 1 skiriamąja geba**; kitaip kamera 2 naudoja savo skiriamąją gebą, o vaizdas keičiamas, kad atitiktų.

Jei kameros sąraše nėra, žr. [Kamera neaptikta](https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/).

## 2a. Kamerų perjungimas nuo siųstuvo

1. Skiltyje **RC kanalo perjungimas** įjunkite **Įjungti kamerų perjungimą RC kanalu**.
2. Lauke **RC kanalas** pasirinkite laisvą kanalą. Numatytasis – kanalas 7.
3. Priskirkite dviejų padėčių jungiklį siųstuve tam kanalui.
4. Perjunkite jungiklį ir stebėkite **Dabartinis PWM**: žemiau 1500 µs pasirenkama kamera 1, virš 1500 µs – kamera 2.

![Kameros valdymo skydelis: Įjungti kamerą nustatyta į Taip, KAM 1 užpildytas ir tuščias lizdas Pridėti kamerą](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kameros valdymo skydelis su viena kamera. Skydelis RC kanalo perjungimas pasirodo žemiau tik tada, kai pridedama KAM 2 ir dvigubas srautas išjungtas.*

Kol RC perjungimas įjungtas, kamerų žymos žiniatinklio sąsajoje kameros nekeičia. Norėdami vėl rinktis kameras rankiniu būdu, išjunkite RC perjungimą.

## 2b. Abiejų kamerų srautas vienu metu

1. Įjunkite **Dvigubas srautas**. Žyma rodo **Abi tiesiogiai**.
2. Kiekviena kamera dabar turi savo skiriamąją gebą, kadrų dažnį ir bitų srautą skiltyje **Kiekvienos kameros nustatymai**.
3. Atidarykite **Antžeminės stotys**. Kiekviena paskirties vieta dabar rodo **Vaizdo prievadas (kamera 2)**. Palikite jį tuščią, kad būtų naudojamas **Vaizdo prievadas** + 1 (5601), arba įveskite prievadą.
4. Antžeminėje stotyje priimkite antrąjį srautą tame prievade, pavyzdžiui, antru QGroundControl vaizdo šaltiniu arba GStreamer langu: žr. [Antžeminės stotys ir vaizdas](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/#set-up-the-receiving-side) QGroundControl, Mission Planner ir GStreamer kiekvienai OS.

> **Stebėkite CPU**
>
> UAVcast-Pro vaizdą koduoja programiškai. Su dviem srautais stebėkite **Sistemos apkrova**. Kai rodoma **CPU beveik išnaudotas**, sumažinkite vieno srauto skiriamąją gebą arba bitų srautą, arba išjunkite antrą srautą. Dvigubam srautui rekomenduojama Raspberry Pi 4 arba 5.

**Skrydžio žemėlapis** rodo po vieną vaizdo langą kiekvienam aktyviam srautui. Juos galite paslėpti kaip skirtukus žemėlapio apačioje.

## Prievadų planavimas

Įjungus dvigubą srautą, kiekviena paskirties vieta naudoja du vaizdo prievadus, o garsas (jei įjungta **Siųsti garsą antžeminėms stotims**) naudoja vaizdo prievadą + 2. Jei tame pačiame kompiuteryje pridedate daugiau paskirties vietų, jų vaizdo prievadus atskirkite bent per tris, pavyzdžiui, 5600 ir 5610.

## Abiejų kamerų įrašymas

Skiltyje **Kamera → Įrašai → Nustatymai** **Įrašyti kamerą 2** veikia tik tada, kai įjungtas dvigubas srautas. Žr. [Skrydžių įrašymas ir peržiūra](https://docs.uavmatrix.com/lt/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/lt/guides/dual-camera-rc-switching/
