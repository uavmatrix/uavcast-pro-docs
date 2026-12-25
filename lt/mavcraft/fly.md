# Skrydžio rodinys

> Naudokite MavCraft GCS skrydžio rodinį: HUD ir jo parinktis, HUD išdėstymo redaktorių, dešiniuoju pelės klavišu atidaromus žemėlapio ir aparatų meniu bei žemėlapio kryptių linijas, etiketes ir oro erdvę.

Skrydžio rodinys yra vieta, kurioje stebite ir valdote aparatą. Žemėlapis užpildo ekraną. HUD yra skydelyje viršutiniame kairiajame kampe, o pranešimų juosta eina per apačią. Viršutinėje juostoje rodomas aparato pavadinimas, firmware, armavimo būsena, skrydžio režimas, GPS fiksavimas, baterija ir ryšys.

![Skrydžio rodinys su prijungtu sraigtasparniu: HUD viršutiniame kairiajame kampe, žemėlapis, telemetrijos juosta apačioje kairėje ir skirtukai dešiniajame krašte](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Kairysis stulpelis:** perjungia tarp Skrydis, Planas, Sąranka, Parametrai ir Įrankiai. Apačioje yra Žurnalai, Programa ir Pagalba.
- **Dešinysis stulpelis:** atidaro aparato nustatymų skydelius. Žr. [Nustatymų skydeliai](https://docs.uavmatrix.com/lt/mavcraft/settings/).
- **Telemetrijos juosta:** aukštis, greitis žemės atžvilgiu, kilimo greitis, kryptis, atstumas iki namų, maršruto taškas, droselis ir srovė. Išjunkite ją skiltyje **Žemėlapis › Telemetrijos juosta**, jei norite aiškesnio žemėlapio.
- **Skrydžio valdymas** ir **Valdiklis** (viršutiniame dešiniajame kampe) prideda jūsų pačių prietaisus. Žr. [Valdikliai](https://docs.uavmatrix.com/lt/mavcraft/gadgets/).
- **Žemėlapis arba vaizdas pagrindiniame rodinyje:** dukart spustelėkite HUD arba vaizdo skydelį, kad jis apsikeistų vietomis su pagrindiniu rodiniu.

## HUD

HUD yra kabinos ekranas: dirbtinis horizontas, pakėlimo skalė, krypties juosta, greičio ir aukščio juostos bei būsenos elementai. Nutempkite jį, kad perkeltumėte, ir nutempkite kampą, kad pakeistumėte dydį. Dešiniuoju pelės klavišu spustelėkite jį, kad atidarytumėte meniu.

Prisekite HUD prie vieno aparato su **Palikti HUD ant šio aparato** (aparato meniu dešiniuoju pelės klavišu), kad pasirinkus kitą aparatą HUD nejudėtų.

### HUD parinktys

Dešiniuoju pelės klavišu spustelėkite HUD (arba vaizdą), kad atidarytumėte jo meniu:

| Parinktis | Ką daro |
| --- | --- |
| **HUD perdanga: Visas, Minimalus, Išjungta** | Kiek HUD rodoma virš vaizdo. |
| **Pagrindinis rodinys: Žemėlapis arba Vaizdas** | Koks rodinys užpildo ekraną. |
| **Redaguoti HUD išdėstymą…** | Perkelkite, keiskite dydį, slėpkite ar keiskite kiekvieno elemento stilių. Žr. toliau. |
| **Vartotojo elementai** | Pridėkite papildomas telemetrijos reikšmes į HUD. |
| **Dangaus ir žemės spalva** | Pakeiskite dvi horizonto spalvas arba jas atstatykite. |
| **Akumuliatoriaus elemento įtampa** | Rodyti voltus vienam elementui: išjungta, automatiškai pagal įtampą arba nustatytas elementų skaičius. |
| **Sintetinis matymas** | Rodyti reljefą už HUD, su žemėlapiu uždengtu ant jo. |
| **Rodyti piktogramas** | Rodyti arba slėpti ryšio juostas bei namų ir maršruto taškų žymes. |
| **Greičio ir aukščio juostos** | Greitis pagal žemės arba oro greitį, aukštis virš namų padėties arba virš jūros lygio. |
| **HUD elementai** | Rodyti arba slėpti kiekvieną elementą: kursą, greitį, aukštį, ryšį, skersinę paklaidą, posvyrį ir polinkį, GPS, bateriją, bateriją 2, EKF, vibraciją, PreArm būseną, atakos kampą, vėjį, laikrodį ir autopiloto pranešimus. |
| **Sukeisti žemėlapį ir vaizdą** | Sukeisti rodinius (paspauskite **V**). |
| **Visas ekranas** | Užpildyti langą HUD arba vaizdu. |

Meniu taip pat turi **Vaizdas** (pasirinkti srautą, jį įrašyti arba atidaryti atskirame lange), **Srauto statistika** ir **Palieskite, kad nukreiptumėte gimbalą**. Jie aprašyti skirtuke Vaizdas skiltyje [Nustatymų skydeliai](https://docs.uavmatrix.com/lt/mavcraft/settings/#video).

### HUD išdėstymo redaktorius

Pasirinkite **Redaguoti HUD išdėstymą…**, kad pakeistumėte HUD. Kiekvienas aparato tipas turi savo išdėstymą: daugiasraigtis, sraigtasparnis, lėktuvas, VTOL lėktuvas, rover, valtis, povandeninis ir kitas. Pirmas jūsų pakeitimas suteikia tam tipui savo išdėstymą. Be prijungto aparato redaktorius rodo pavyzdines reikšmes.

- **Perkelkite** elementą vilkdami. **Keiskite jo dydį** tempdami kampą. Laikykite nuspaustą **Alt**, kad padėtumėte jį be prisitraukimo prie tinklelio.
- **Paslėpkite** elementą su **Del** arba akies piktograma sąraše **Elementai**.
- **Atšaukti** ir **Pakartoti** su **Ctrl+Z** ir **Ctrl+Shift+Z**.
- Kiekvienam elementui galite nustatyti spalvą, nepermatomumą, foną, dydį, linijos storį, kontūrą ir teksto dydį bei storį. Pakėlimo skalė turi tarpų, ribų, posvyrio lanko ir žymių nustatymus.
- **Kopijuoti į…** suteikia šį išdėstymą kitiems aparatų tipams. **Eksportuoti** išsaugo išdėstymą faile, o **Importuoti** jį įkelia.
- **Atkurti numatytąjį** grąžina kiekvieną elementą tam aparato tipui į numatytąją padėtį.
- **Pridėti reikšmę** įdeda bet kurią telemetrijos reikšmę į HUD.

Paspauskite **Atlikta**, kad išeitumėte iš redaktoriaus.

![HUD išdėstymo redaktorius daugiasraigtiui, dešinėje – sąrašas Elementai](https://docs.uavmatrix.com/lt/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![HUD dešiniojo pelės klavišo meniu](https://docs.uavmatrix.com/lt/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Žemėlapio dešiniojo pelės klavišo meniu

Dešiniuoju pelės klavišu spustelėkite bet kur žemėlapyje. Viršuje esantis meniu rodo koordinates bei aukštį ir kryptį nuo aparato. Punktai, kuriems reikia skrendančio aparato, neaktyvūs, kol neprijungtas joks aparatas.

| Parinktis | Ką daro |
| --- | --- |
| **Skristi čia** | Siunčia aparatą į šį tašką, išlaikant jo aukštį. Pirmiausia peržiūra. |
| **Skristi čia tam tikru aukščiu…** | Tas pats, bet tam tikru jūsų pasirinktu aukščiu. |
| **Skristi į koordinates…** | Įveskite padėtį, į kurią skristi. |
| **Skristi orbita čia…** | Sukti aplink šį tašką: spindulys, kryptis, greitis ir aukštis. Vilkite rankenėlę žemėlapyje, kad pakeistumėte spindulį. |
| **Kilti…** | Pakilti ir pasirinkti aukštį. Pirmiausia peržiūra. |
| **Nukreipti kamerą čia** | Nukreipti aparatą ir gimbalą į šį tašką. **Nukreipti kamerą į koordinates…** daro tą patį įvestai padėčiai. |
| **Nufotografuoti dabar** ir **Gimbalas** | Suaktyvinti kamerą arba žiūrėti tiesiai žemyn ar į priekį. **Nustoti nukreipti** išvalo tikslą. |
| **Kameros plotas** | Nubrėžti, ką mato kamera, ir vieną plotą kiekvienai nuotraukai, kad patikrintumėte persidengimą. |
| **Nustatyti namų padėtį** | Nustatyti namų padėtį čia arba nustatyti EKF pradžios tašką skrydžiui be GPS. |
| **Pereiti prie misijos elemento** | Tęsti misiją nuo vieno iš jos elementų. |
| **Įdomios vietos** | Pridėti vietą čia, ištrinti vietas arba jas išsaugoti ir įkelti kaip failą. |
| **Matuoti atstumą nuo čia** | Spustelėkite, kad nustatytumėte pabaigos tašką. Spustelėkite dar kartą arba paspauskite **Esc**, kad išvalytumėte. |
| **Kopijuoti koordinates** | Nukopijuoti padėtį kaip dešimtainius laipsnius arba laipsnius, minutes ir sekundes. |
| **Geozonos atstumas** | Nubrėžti žiedą geozonos spinduliu aplink namų padėtį. |
| **Modeliuoti čia** | Paleisti ArduPilot simuliatorių su namų padėtimi šioje vietoje. |

![Žemėlapio dešiniojo pelės klavišo meniu, kai nėra prijungto aparato](https://docs.uavmatrix.com/lt/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Aparato dešiniojo pelės klavišo meniu

Dešiniuoju pelės klavišu spustelėkite aparatą parko sąraše, kad atidarytumėte jo meniu. Jame yra **Rodyti žemėlapyje**, **Padaryti aktyvų**, **Prisegti HUD**, **Sąranka**, **Parametrai**, **Vaizdas**, **Pavadinimas ir spalva**, piktogramos stilius ir dydis, **Aparatų etiketės** ir grupavimas.

## Žemėlapio sluoksniai

Skirtukas **Žemėlapis** dešiniajame krašte valdo, kas rodoma žemėlapyje. Visą sąrašą žr. [Nustatymų skydeliai › Žemėlapis](https://docs.uavmatrix.com/lt/mavcraft/settings/#map). Dažniausiai naudojami sluoksniai:

- **Krypties linijos:** kiekviena linija turi savo spalvą ir rodoma tik tada, kai ji naudinga.

  - **Kursas** (raudona): kur nukreiptas aparato priekis.
  - **Navigacija** (žalia, kai armuota): kursas, kurio nori autopilotas.
  - **Maršruto taškas** (oranžinė, kai armuota): kryptis iki dabartinio maršruto taško.
  - **Judėjimo kryptis** (juoda, virš 1 m/s): kryptis, kuria aparatas iš tikrųjų juda.
  - **Posūkis** (ciano): lankas, kuriuo aparatas skrenda esamu greičiu ir posvyriu.

- **Legenda:** nedidelis raktas, kuris įvardija kiekvienos linijos spalvą. Galite ją paslėpti nepaslėpę linijų.

- **Vėjo rodyklė:** vėjo kryptis ir greitis šalia aparato, pagal jo paties vėjo įvertinimą.

- **Kiti aparatai:** rodyti linijas ir kitiems parko aparatams: išjungta, pasirinktiems arba visiems.

- **Aparatų etiketės:** rodyti etiketę virš kiekvieno aparato su jo pavadinimu, režimu, aukščiu, greičiu, baterija ar ryšiu. Pasirinkite **Išjungta**, **Parkas** arba **Visada**.

- **Oro erdvė ir oro uostai:** rodyti oro uostus ir jų žiedus bei tikrinti misijas pagal juos. Oro erdvės duomenims reikia openAIP rakto, o oro uostų sąrašas atsisiunčiamas pirmą kartą naudojant.

- **Pagrindinis žemėlapis:** pasirinkite teikėją, gatvių arba palydovinį tipą ir tamsų stilių, jei teikėjas jį turi.

> **Žemėlapio plytelės**
>
> Pagrindinis žemėlapis įkelia plyteles iš jūsų pasirinkto teikėjo. Jei neturite interneto ryšio, prieš išvykdami atsisiųskite neprisijungiamą sritį skiltyje **Žemėlapis › Neprisijungiami žemėlapiai** arba naudokite savo turimą plytelių serverį.

Source: https://docs.uavmatrix.com/lt/mavcraft/fly/
