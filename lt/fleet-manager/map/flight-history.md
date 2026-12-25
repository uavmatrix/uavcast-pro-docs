# Skrydžių istorija

> Atkurkite įrašytą drono skrydį Fleet Manager žemėlapyje, peržiūrėkite trukmę, didžiausią aukštį ir greitį, įrašykite pavadintus skrydžius ir nustatykite telemetrijos saugojimo trukmę.

Kol dronas prisijungęs, Fleet Manager kiekvieno drono telemetriją įrašo kas sekundę: padėtį, aukštį, greitį, kursą, akumuliatorių, skrydžio režimą, armavimo būseną ir GPS. **Skrydžių istorija** atkuria šį įrašą žemėlapyje.

## Drono istorijos atidarymas

**Parko žemėlapyje** pasirinkite drono žymeklį, tada iššokančiajame lange – **Istorija**. Žemėlapio apačioje atsidaro šoninis skydelis **Skrydžių istorija: *pavadinimas***.

![Skrydžių istorijos skydelis po žemėlapiu su seanso pasirinkimu, atkūrimo valdikliais, statistika ir atkurtu skrydžio keliu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Skrydžių istorija inspekciniam dronui: pasirinktas įrašytas skrydis Turbinos menčių inspekcija, atkūrimas 4x greičiu, rodomos Trukmė, Maks. aukštis, Maks. greitis ir Vid. akumuliatorius.*

## Seanso pasirinkimas

**Pasirinkite skrydžio seansą** rodo:

1. Pirmiausia **įrašytus skrydžius** (su žymos piktograma), kuriuos jūsų komanda pavadino.
2. Tada po vieną įrašą kiekvienai **dienai** su įrašyta telemetrija, už paskutines 30 dienų.

Diena apjungia visą to datos telemetriją, todėl keli tos dienos skrydžiai rodomi kaip vienas seansas. Norimą ruožą įrašykite kaip pavadintą skrydį, kad vėliau greitai jį rastumėte.

## Atkūrimas

- Paleiskite ir pristabdykite, žingsniuokite atgal ar pirmyn 5% seanso arba peršokite į pradžią ar pabaigą. Laiko juostą tempkite, kad peržiūrėtumėte.
- Greičiai: **0,5x**, **1x** (realus laikas), **2x**, **4x**, **8x**, **10x** ir **20x**.
- Klaviatūra: **Tarpas** paleidžia ir pristabdo, **←** / **→** žingsniuoja, **Esc** uždaro.

Žemėlapyje skrydį riboja žalias žymeklis **Pradžia** ir raudonas **Pabaiga**. Jau atkurta dalis nubrėžiama žydra spalva, likusi dalis – pilka punktyrine linija, o palei kelią juda drono piktograma su užrašu, kuriame nurodytas jos aukštis.

Statistikos skydelyje rodomi **Trukmė**, **Maks. aukštis**, **Maks. greitis** ir **Vid. akumuliatorius**, o **Dabartinė padėtis** atkūrimo taške rodo **Aukšt.**, **Greitis**, **Kursas** ir **Režimas**.

## Skrydžių įrašymas, pervadinimas ir šalinimas

Savininkai ir administratoriai gali įrašyti, pervadinti ir ištrinti pavadintus skrydžius. Stebėtojai gali juos atkurti.

- **Įrašyti šį skrydį ir suteikti pavadinimą** įrašo dabartinį laiko intervalą su pavadinimu (iki 100 simbolių), pavyzdžiui „Apžvalga virš A lauko“. Du įrašyti skrydžiai negali persidengti: **Šiam laikotarpiui jau yra įrašytas seansas**.
- **Pervadinti skrydį** keičia pavadinimą.
- **Ištrinti įrašytą skrydį** pašalina tik pavadinimą. **Ištrinti įrašytą skrydį?** paaiškina, kad pati telemetrija neištrinama.

## Kiek laiko saugoma istorija

Savininkai ir administratoriai nustato saugojimo trukmę kiekvienai organizacijai **Nustatymai → Istorija** skiltyje (**Telemetrijos istorija**):

- **Saugojimo trukmė:** 7, 14, 30, 60 arba 90 dienų, **6 mėnesiai** arba **1 metai**. Numatytoji ir didžiausia trukmė: 1 metai.
- **Šalinti dabar** iš karto ištrina duomenis, senesnius nei 7, 14, 30, 60 ar 90 dienų (numatytoji reikšmė: 30), patvirtinus **Šalinti seną istoriją**.
- **Ištrinti drono istoriją** (šiukšliadėžės piktograma prie kiekvieno drono) arba **Pažymėti viską** → **Ištrinti pažymėtus (n)** išvalo pasirinktų dronų istoriją.
- Kortelėse rodomi **Užimta saugykla**, **Iš viso įrašų** ir **Saugojimo trukmė**.

Fleet Manager kartą per dieną pašalina duomenis, kurie viršija saugojimo laikotarpį. Senesni duomenys suspaudžiami po 7 dienų, todėl metų istorija dideliam parkui išlieka praktiška.

![Nustatymų skirtukas Istorija su saugojimo trukmės pasirinkimu, šalinimo parinktimis ir kiekvieno drono istorijos sąrašu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Nustatymai → Istorija organizacijai su 46 dronais: Užimta saugykla, Iš viso įrašų, Saugojimo trukmė 90 dienų ir kiekvieno drono sąrašas su mygtukais Ištrinti.*

> **Žurnalų eksporto nėra**
>
> Fleet Manager skrydžių istorijos kaip failo neeksportuoja, be to, nesaugo vaizdo ar skrydžio valdiklio žurnalų (`.tlog`, DataFlash). Juos saugokite antžeminės stoties programoje arba skrydžio valdiklio SD kortelėje. Drono įrašytiems vaizdo įrašams žr. [Įrašai ir skrydžio peržiūra](https://docs.uavmatrix.com/lt/guides/recording-flight-review/).

Pašalinus droną, ištrinama visa jo istorija, įskaitant įrašytus skrydžius. Žr. [Drono susiejimas iš naujo, pašalinimas ar perkėlimas](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/lt/fleet-manager/map/flight-history/
