# Įrašai ir skrydžio peržiūra

> Įrašykite kameros vaizdą ir MAVLink telemetriją drone su UAVcast-Pro, automatiškai armuojant, į SD kortelę arba USB SSD diską, ir peržiūrėkite skrydžius su vaizdu, žemėlapiu ir duomenimis.

UAVcast-Pro kiekvieną skrydį įrašo tiesiai drone: kameros vaizdą ir MAVLink telemetrijos žurnalą (`.tlog`). Įrašymui naudojamas jau užkoduotas srautas, todėl tai nereikalauja papildomo procesoriaus laiko ir niekada nenutraukia tiesioginio vaizdo antžeminei stočiai. Kadangi failai rašomi drone, gaunate pilnos kokybės vaizdą net tada, kai mobiliojo ryšio kanalas nutrūksta. Įrašai prasideda automatiškai armuojant arba rankiniu būdu iš Skrydžio žemėlapio. Reikia v6.5.1 ar naujesnės versijos.

Atidarykite **Kamera → Įrašai**. Jame yra du skirtukai: **Biblioteka** ir **Nustatymai**.

![Įrašų biblioteka su saugyklos juosta ir dviem įrašytais skrydžiais, su trukmėmis ir žymėmis KAM 1 bei Telemetrija](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Įrašai → Biblioteka su dviem įrašytais skrydžiais.*

## Automatinis įrašymas armavimo metu

Tai įjungta pagal numatytuosius nustatymus. Įrašymas prasideda, kai armuojami varikliai, ir sustoja, kai jie disarmuojami. Jei ryšys nutrūksta skrydžio metu, įrašymas tęsiasi.

Prieš pasikliaudami šiuo nustatymu:

- Patikrinkite laisvą vietą lauke **Įrašymo atmintis** Skrydžio žemėlapyje arba skiltyje **Nustatymai**.
- Įrašymui nereikia **Įjungti tiesioginę peržiūrą?**. Kai įrašymas įjungtas, kamera išlaiko srauto kopiją integruotame medijos serveryje, net kai peržiūra išjungta.

## Įrašykite rankiniu būdu

Skrydžio žemėlapio viršutinėje juostoje yra grupė **Įrašymas**: **KAM 1** (ir **KAM 2**, kai įjungtas dvigubas srautas) vaizdui pradėti ir sustabdyti bei **Telemetrija** telemetrijos žurnalui pradėti ir sustabdyti. Raudonas taškas rodo, kas įrašoma. Naudotojai tik skaitymui negali pradėti įrašų.

## Saugyklos nustatymai

Atidarykite **Kamera → Įrašai → Nustatymai**.

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Saugojimo vieta** | **Vidinė atmintis** | Vidinė atmintis, aptiktas USB diskas arba SSD, **Arba kitas aplankas** | Prijunkite diską ir pasirinkite **Ieškoti diskų iš naujo**, kad jį pamatytumėte. Vidinė atmintis yra `/opt/uavcast-pro/recordings/video`. |
| **Palikti laisvos vietos** | `2` GB | 0,5–1000 GB | Įrašymas niekada neužpildo disko iki šios ribos. Sistemai taip pat reikia vietos. |
| **Kai baigiasi vieta, ištrinti seniausius įrašus** | Įjungta | Įjungta, išjungta | Kaip vaizdo registratoriuje: įrašymas niekada nesustoja dėl vietos stokos. Išjungus, įrašymas sustoja. |
| **Ištrinti įrašus senesnius nei** | `0` dienų | 0–3650 dienų | `0` palieka įrašus tol, kol reikės vietos. |
| **Įrašyti automatiškai, kai armuota** | Įjungta | Įjungta, išjungta |  |
| **Įrašyti kamerą 1** | Įjungta | Įjungta, išjungta | Taikoma automatiniam įrašymui. |
| **Įrašyti kamerą 2** | Įjungta | Įjungta, išjungta | Tik kai įjungtas dvigubas srautas. |
| **Failo ilgis** | `1` min | 1–30 min | Vaizdas įrašomas dalimis, kurių ilgis lygus šiai reikšmei. Trumpesnės dalys po maitinimo nutraukimo prarandamos mažiau. |
| **Įrašyti telemetriją** | **Kai armuota** | **Kai armuota**, **Visada, kol prisijungta**, **Išjungta** | `.tlog` failas, rodomas šalia vaizdo. **Visada** įrašo ir žemėje, o kiekvieno armavimo, disarmavimo ir kas valandą pradeda naują failą. |

![Įrašymo nustatymai: pasirinkta Vidinė atmintis, palikta 2 GB laisvos vietos, įjungtas seniausių įrašų trynimas ir automatinis įrašymas armuojant](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Pasirinkta Vidinė atmintis, įjungtas automatinis įrašymas armuojant.*

> **Įrašykite į USB SSD diską**
>
> USB 3 SSD diskas yra greitesnis ir daug patvaresnis nei microSD kortelė nuolatiniam vaizdo įrašymui. Prijunkite jį, pasirinkite **Ieškoti diskų iš naujo** ir tada nurodykite jį lauke **Saugojimo vieta**.

## Failai ir formatai

- Vaizdas rašomas kaip fragmentuoti MP4 segmentai, kurie išlieka atkuriami, jei skrydžio metu nutrūksta maitinimas. Atsisiuntimai yra MP4.
- Telemetrija yra standartinis MAVLink `.tlog`, kurį galima atidaryti Mission Planner, MAVExplorer, UAV Log Viewer ir [Skrydžio analizėje](https://docs.uavmatrix.com/lt/uavcast-pro/flight-map/flight-analytics/).
- Bibliotekoje įrašas yra vienas klipas, jei jo failai eina vienas po kito be daugiau nei 15 sekundžių pertraukos.

## Peržiūrėkite skrydį

Pasirinkite **Paleisti** įraše, kad atidarytumėte **Skrydžio peržiūra**: vaizdą, žemėlapio trajektoriją, kabinos vaizdą ir skrydžio duomenis vienoje laiko juostoje.

- Laiko juostoje pažymėti **Armuota**, **Disarmuota** ir skrydžio režimų pakeitimai.
- **Atgal 10 sekundžių**, **Paleisti** / **Pristabdyti**, **Pirmyn 10 sekundžių** ir **Atkūrimo greitis** (nuo 0,5× iki 4×).
- Su dviem kameromis **Keisti vaizdo išdėstymą** perjungia tarp **Vaizdas vaizde** ir **Greta**; **Rodyti šią kamerą didelę** sukeičia juos vietomis.
- Duomenų skydelyje dabartiniu momentu rodomi **Aukštis**, **Greitis**, **Akumuliatorius**, **Palydovai** ir **Režimas**.
- **Atsisiųsti** išsaugo klipą kaip MP4.

![Skrydžio peržiūros grotuvas: vaizdo sritis, žemėlapio trajektorija, kabinos vaizdas ir laiko juosta su atkūrimo valdikliais](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Skrydžio peržiūra: vaizdas, žemėlapis, kabina ir telemetrija vienoje laiko juostoje.*

Jei grotuvas rodo *Šiam įrašui telemetrijos žurnalo nėra*, telemetrija tuo metu neįrašinėjo (pagal numatytuosius nustatymus ji įrašo tik armuojant).

## Ištrinkite įrašus

Pasirinkite **Ištrinti** įraše. Jei jis turi telemetrijos žurnalą, pasirinkite **Ištrinti tik vaizdą** arba **Ištrinti vaizdą ir telemetriją**. Ištrynimas yra negrįžtamas. Įrašas, kuris dar vyksta, pirmiausia turi būti sustabdytas.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/
