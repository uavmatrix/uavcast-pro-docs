# Valdikliai

> Pridėkite valdiklių prie MavCraft GCS skrydžio rodinio, naudokite greitąsias reikšmes, keiskite valdiklio išvaizdą ir sukurkite valdymo skydelį su savo veiksmų mygtukais.

Valdikliai yra prietaisai, kuriuos dedate ant skrydžio rodinio: ciferblatas, skaičius, juosta, grafikas, rinkinys greitųjų reikšmių arba valdymo skydelis su savo mygtukais. Bet kurį valdiklį galite perkelti, pakeisti dydį, užrakinti ir iškelti į atskirą langą.

## Valdiklio pridėjimas

![Valdiklio meniu: paruošti skydeliai, pavyzdžiui, Valdymo skydelis ir Baterija, Įrašyti skydeliai ir Kabinos, Siūlomi parametrų sąrašas su jų tipais, ir Tinkintas forma su tipais Ciferblatas, Skaičius, Juosta ir Grafikas](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Spustelėkite **+ Valdiklis** viršutiniame dešiniajame skrydžio rodinio kampe.

2. Pasirinkite iš meniu:

   - **Valdymo skydelis**, **Skrydžio valdymas**, **Naudingojo krovinio valdymas**, **Artumas** ir **Baterija** yra paruošti skydeliai.
   - **Įrašyti skydeliai** ir **Kabinos** saugo skydelius ir valdymo pultus, kuriuos išsaugojote anksčiau.
   - **Siūlomi** rodo dažnas reikšmes, pavyzdžiui, Oro greitis, Greitis žemės atžvilgiu, Aukštis, Kilimo greitis ir Akumuliatoriaus įtampa. Pasirinkite vieną, kad ją pridėtumėte.
   - **Tinkintas** prideda bet kurią reikšmę. Ieškokite jos, pavyzdžiui, `servo3` arba `ekf vel`, tada pasirinkite tipą: **Ciferblatas**, **Skaičius**, **Juosta** arba **Grafikas**, ir pasirinkite **Pridėti valdiklį**.

Dešiniuoju pelės klavišu spustelėkite valdiklį, kad atidarytumėte jo meniu:

- **Redaguoti…** keičia, ką jis rodo, jo intervalą ir įspėjimų lygius.
- **Stilius** ir **Išvaizda…** keičia, kaip jis atrodo (žr. toliau).
- **Dubliuoti**, **Užrakinti padėtį**, **Atidaryti atskirame lange** ir **Pašalinti**.

Nutempkite valdiklį, kad jį perkeltumėte. Užrakinto valdiklio nebegalima perkelti, kol jo neatrakinate.

## Greitosios reikšmės

**Greitosios reikšmės** yra nedidelis reikšmių sąrašas, po vieną eilutėje, kurį pasirenkate patys. Naudokite jį, kad stebėtumėte kelis skaičius, kurie jums rūpi labiausiai.

- Reikšmę pridėkite su **Pridėti reikšmę…**, arba pažymėkite ją žvaigžde **Būsenos** skydelyje. Jei pažymite reikšmę Būsenos skydelyje, ji atsiras čia.
- Reikšmę pašalinkite su **Pašalinti reikšmę**, o visą valdiklį su **Pašalinti valdiklį**.
- Tuščias valdiklis rodo *Pridėkite reikšmę arba pažymėkite ją žvaigžde būsenos skydelyje*.

## Išvaizda

Dešiniuoju pelės klavišu spustelėkite valdiklį ir pasirinkite **Išvaizda…**, kad pakeistumėte jo išvaizdą. Skydelyje yra šie nustatymai:

![Ciferblato valdiklio išvaizdos skydelis su nustatymais Fonas, Tekstas, Spalva ir Skalė, ir mygtukais Atstatyti bei Taikyti visiems valdikliams apačioje](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Fonas:** nepermatomumas, išblukimas, rėmelis ir šešėlis.
- **Tekstas:** rodyti pavadinimą, teksto kontūrą, pavadinimo ir reikšmės ryškumą bei reikšmės dydį.
- **Spalva:** pagrindinė spalva iš dešimties skydelyje esančių spalvų (oranžinė yra temos spalva).
- **Skalė:** skalės skaičiai, ašių teksto ryškumas ir dydis bei juosta.

Spustelėkite **Atstatyti**, kad grįžtumėte prie standartinės išvaizdos. Spustelėkite **Taikyti visiems valdikliams**, kad šią išvaizdą gautų visi valdikliai, įskaitant naujus.

## Valdymo skydelis

![Valdymo skydelio valdiklis su numatytaisiais mygtukais: Grįžti, Tūpti, Laikyti, Pradėti misiją, Armuoti ir Disarmuoti](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Valdymo skydelis yra mygtukų grupė, kuri siunčia komandas aparatui. Naudokite jį veiksmams, kuriuos kartojate: grįžti, tūpti, laikyti, pradėti misiją, armuoti, keisti režimą arba nustatyti išvestį.

### Mygtukų pridėjimas ir redagavimas

Dešiniuoju pelės klavišu spustelėkite skydelį ir pasirinkite **Pridėti mygtuką**. Dešiniuoju pelės klavišu spustelėkite mygtuką, kad jį redaguotumėte, dubliuotumėte, perkeltumėte arba pašalintumėte. Kiekvienas mygtukas turi:

- **Veiksmas:** grįžti, tūpti, laikyti, pradėti misiją, kilti, armuoti, disarmuoti, skrydžio režimas, nustatyti servo, relė, papildoma funkcija, nufotografuoti arba keisti greitį.
- **Etiketė, piktograma ir spalva**, ir skydelio pavadinimas.
- **Patvirtinimas:** kaip mygtukas prašo patvirtinimo prieš siųsdamas. Pasirinkite **Iš karto**, **2 paspaudimai** (paspaudimas, tada dar vienas per 3 sekundes), **Laikyti** (laikykite nuspaudę, kol mygtukas užsipildys) arba **Nutempti** (nutempkite per mygtuką, kad išsiųstumėte).

Kai kurie veiksmai visada reikalauja patvirtinimo. Kol aparatas armuotas, mygtukas gali prašyti dar daugiau patvirtinimų.

Kiekvienas mygtukas parodo, kodėl jis neaktyvus, kai negali būti naudojamas, pavyzdžiui, *Nėra prijungto aparato*, *Aparatas nearmuotas* arba *Šis aparatas neturi tokios komandos*.

### Mygtukai ir aparato pakeitimai

Mygtukas nustatytas aparatui, kuriam buvo sukurtas. Jei pasirinksite kitą aparato tipą, mygtukas rodys **Nustatyta ..., ne ...** ir laukia. Spustelėkite jį, kad jį perkonfigūruotumėte, patikrintumėte nustatymus, tada paspauskite **Atlikta**, kad naudotumėte jį šiame aparate.

Skydeliai, kuriuos sukuriate, saugomi skiltyje **Įrašyti skydeliai**, todėl galite juos vėl pridėti uždarę.

## Skrydžio valdymas

**Skrydžio valdymas** yra paruoštas skydelis su įprastais skrydžio mygtukais: Pristabdyti, Aukštis, Greitis ir jūsų pačių mygtukai. Tai geras pradžios taškas prieš kuriant savo valdymo skydelį.

Source: https://docs.uavmatrix.com/lt/mavcraft/gadgets/
