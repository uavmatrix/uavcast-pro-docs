# Srautas į kelias antžemines stotis

> Siųskite telemetriją ir tiesioginį vaizdą iš vieno drono į kelias QGroundControl arba Mission Planner stotis su UAVcast-Pro, su stebėtojais tik skaitymui.

Vienas dronas, keli ekranai: pilotas su Mission Planner, naudingojo krovinio operatorius su QGroundControl, vadovas, stebintis iš biuro. UAVcast-Pro siunčia telemetriją ir vaizdą į kiekvieną pridėtą paskirties vietą, o kiekviena turi savo jungiklius.

## Kaip tai veikia

Kiekvienas įrašas skiltyje **Antžeminės stotys** yra viena paskirties vieta: IPv4 adresas, telemetrijos prievadas ir vaizdo prievadas. UAVcast-Pro siunčia:

- MAVLink telemetriją per UDP į prievadą **Telemetrijos prievadas** (numatytasis 14550), kai įjungta **Įjungti telemetriją**,
- H.264 vaizdą per RTP/UDP į prievadą **Vaizdo prievadas** (numatytasis 5600), kai įjungta **Įjungti vaizdą**,
- visai nieko, kai išjungta **Įjungti galinį tašką**.

Komandos iš kiekvienos paskirties vietos pasiekia skrydžio valdiklį, nebent ta paskirties vieta yra **Tik skaitymui**.

## 1. Paskirties vietos pridėjimas kiekvienai stočiai

1. Atidarykite **Antžeminės stotys** ir kiekvienai stočiai vieną kartą spauskite **Pridėti paskirties vietą**.
2. Kiekvienai suteikite **Pavadinimas**, kurį atpažinsite lauke, pavyzdžiui, *Pilotas – Mission Planner* ir *Naudingasis krovinys – QGC*.
3. Įveskite kiekvieno kompiuterio IPv4 adresą lauke **Paskirties IP arba serveris**. Per 4G naudokite VPN adresus.
4. Įjunkite **Įjungti telemetriją** ir **Įjungti vaizdą** ten, kur reikia. Stotis, kuriai reikia tik telemetrijos, taupo pralaidumą, kai vaizdas išjungtas.

![Antžeminės stotys puslapis su dviem paskirties vietų kortelėmis ir mygtuku Pridėti paskirties vietą](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Antžeminė stotis su dviem paskirties vietų kortelėmis. Pridėti paskirties vietą prideda po vieną kortelę kiekvienai stočiai.*

## 2. Stebėtojų padarymas tik skaitymui

Tam, kas turi stebėti, bet niekada nevaldyti skrydžio, įjunkite **Tik skaitymui** jo paskirties vietoje. Stotis vis tiek gauna tiesioginę telemetriją, bet negali nieko pakeisti aparate: komandos, režimų keitimas, armavimas, parametrų rašymas, misijos rašymas ir RC perrašymas iš jos yra blokuojami. Tai galioja nuo UAVcast-Pro 6.5.3; ankstesnėse versijose Tik skaitymui neblokuoja parametrų rašymo. Antžeminės stoties programa šiame režime gali rodyti įspėjimus, nes kai kurios jos užklausos (pavyzdžiui, parametrų ar misijos atsisiuntimas) lieka be atsakymo.

> **Du piloto, vienas dronas**
>
> Jei stotis nepažymėta kaip tik skaitymui, ji gali valdyti droną. Susitarkite, kas skraidina, ir kiekvieną kitą stotį padarykite tik skaitymui.

## 3. Dvi stotys viename kompiuteryje

Dvi programos viename kompiuteryje negali klausytis to paties prievado. Pridėkite dvi paskirties vietas su tuo pačiu IP ir skirtingais prievadais, pavyzdžiui:

| Paskirties vieta | Telemetrijos prievadas | Vaizdo prievadas |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Tada nustatykite antrąją programą klausytis tų prievadų (QGroundControl pridėkite UDP ryšio kanalą prievade 14551 ir nustatykite vaizdo UDP prievadą į 5603).

Vaizdo prievadus atskirkite **3 vienetais** (5600, 5603, 5606 …). Kiekviena paskirties vieta naudoja savo vaizdo prievadą, plius vaizdo prievadas + 1 antrai kamerai [dvigubame sraute](https://docs.uavmatrix.com/lt/guides/dual-camera-rc-switching/) ir vaizdo prievadas + 2 [garsui](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/). Arčiau esantys prievadai susidurs, kai tik įjungsite dvigubą srautą ar garsą.

## 4. Siunčiamojo ryšio pralaidumas

Kiekviena vaizdo paskirties vieta gauna atskirą srauto kopiją. Trys vaizdo paskirties vietos po 1500 kbps reikalauja apie 4,5 Mbit/s siunčiamojo ryšio iš drono. Per 4G siųskite vaizdą tik toms stotims, kurioms jo reikia, arba sumažinkite bitų srautą **Kamera → Kameros nustatymai**. **Valdymo skydelis → Tinklo srautas** parodo, ką iš tikrųjų siunčia modemas.

## 5. Patikrinkite, ar kiekviena stotis gauna duomenis

Puslapyje **Valdymo skydelis** eilutėje **Antžeminė stotis** rodoma *Siunčiama į n · x paketų/s*. Skiltyje **Ryšio patikrinimas** (puslapyje **Skrydžio valdiklis → Ryšys**) pateikiamas kiekvienos antžeminės stoties išvesties sąrašas ir visos paskirties vietos, kurios praleistos, nes jų adresas neteisingas.

## Su Fleet Manager

Naudojant Fleet Manager, kiekvieną droną prijunkite prie MavCraft pagal jo Connect ID, be VPN. QGroundControl ar Mission Planner atveju nustatykite paties drono VPN UAVcast-Pro programoje ir pridėkite kiekvieną antžeminę stotį kaip paskirties vietą su savais prievadais. Žr. [Prijunkite antžeminę stotį](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/
