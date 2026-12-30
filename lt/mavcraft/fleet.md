# Parkas

> Naudokite Parko skydelį MavCraft GCS skrydžio rodinyje, kad pasirinktumėte, valdytumėte ir skraidintumėte kelis dronus, vadovautumėte formacijai ir siųstumėte vieną planą visam parkui.

MavCraft GCS yra alfa versijos programa. Gali pasitaikyti klaidų, todėl kiekvieną naują darbo būdą prieš jį naudodami kruopščiai išbandykite.

Skydelyje **Parkas** rodomi visi aparatai, kuriuos susiejote su MavCraft GCS. Pasirinkite vieną arba kelis aparatus, tada siųskite jiems komandas, skraidinkite juos formacijoje arba duokite tą patį planą.

## Parko skydelis

![Parko skydelis Skrydžio rodinyje su keturiais aparatais: Dronas 1 yra aktyvus ir armuotas 42 m aukštyje su 76 procentais baterijos; Dronas 2 taip pat armuotas ir pasirinktas; Dronas 3 disarmuotas Loiter režime su baterijos įspėjimu; Dronas 4 armuotas su pasenusiu ryšiu. Komandų juosta yra skydelio apačioje](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Kiekvienoje eilutėje rodomas vienas aparatas:

- Jo pavadinimas, su **AKTYVUS** ir karūnėle aktyviame aparate.
- Jo skrydžio režimas, aukštis virš namų padėties ir atstumas iki namų, arba įspėjimas, pavyzdžiui, *Baterija 31%*.
- **ARMUOTA** arba **Disarmuota**, jo baterijos lygis ir ryšio taškas: žalias, kai duomenys šviežiai, gintaro spalvos, kai duomenys pasenę, raudonas, kai ryšys prarastas.

Skydelio antraštėje rodoma, kiek aparatų pasirinkta, iš visų.

## Aparato pasirinkimas ir aktyvinimas

- Spustelėkite eilutę, kad pasirinktumėte aparatą. Spustelėdami su Shift arba Ctrl, pridedate aparatą prie pasirinkimo.
- Dukart spustelėkite eilutę arba paspauskite ant jos Enter, kad aparatas taptų **aktyvus**. HUD, Sąranka ir Parametrai seka aktyvų aparatą, nebent HUD palikote vienam aparatui su **Palikti HUD ant šio aparato**.
- **Pasirinkti visus** pažymi visus aparatus. **Išvalyti** panaikina pasirinkimą.
- Kai pasirinkta du ar daugiau aparatų, **Įrašyti kaip grupę** pavadina pasirinkimą. Išsaugotos grupės rodomos kaip žymės virš eilučių: spustelėkite žymę, kad pasirinktumėte jos narius, o jos trynimo mygtuku pašalinkite grupę.
- Dešiniuoju pelės klavišu spustelėkite eilutę, kad atidarytumėte jos meniu.

![Dešiniuoju pelės klavišu spustelėto Dronas 2 meniu Parko skydelyje: Rodyti žemėlapyje, Padaryti aktyvų, Palikti HUD ant šio aparato, Sekti mane, Vadovauti formacijai, Sąranka, Parametrai, Vaizdas, Pavadinimas ir spalva, Aparato piktograma, Aparatų etiketės, Grupės, Režimas, Grįžti į paleidimo tašką, Tūpti, Sustabdyti ir laikyti, Atsijungti ir Atsieti](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Meniu turi šiuos veiksmus vienam aparatui:

- **Rodyti žemėlapyje** centruoja žemėlapį į jį ir seka jį.
- **Padaryti aktyvų**, **Palikti HUD ant šio aparato**, **Sąranka**, **Parametrai** ir **Vaizdas**.
- **Sekti mane…** ir **Vadovauti formacijai**.
- **Pavadinimas ir spalva**, **Aparato piktograma**, **Aparatų etiketės** ir **Grupės**.
- **Režimas**, **Grįžti į paleidimo tašką**, **Tūpti** ir **Sustabdyti ir laikyti**, kurie veikia tik su šiuo aparatu.
- **Atsijungti** nustoja klausytis aparato, bet jis lieka susietas. **Atsieti** pašalina jį iš parko.

## Pasirinkto aparato valdymas

Komandų juosta skydelio apačioje siunčia komandas pasirinktiems aparatams. Jei nieko nepasirinkta, ji siunčia visam parkui, ir etiketėje tai nurodoma (*Komanda, visi 4 aparatai*).

![Parko komandų juosta dviem pasirinktiems aparatams: eilėje mygtukai Armuoti, Kilimas, Misija, Režimas, RTL, Tūpti ir Disarmuoti; žemiau jų mygtukas Formacija ir raudona juosta Laikyti visus sustabdymui](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Mygtukai yra **Armuoti**, **Kilimas**, **Misija**, **Režimas**, **RTL**, **Tūpti** ir **Disarmuoti**. **Režimas** išvardija skrydžio režimus, kuriuos visi pasirinkti aparatai palaiko, tada tuos, kuriuos palaiko tik kai kurie.

Prieš siunčiant bet kurią komandą, atidaromas peržiūros langas. Jame nurodoma, kas nutiks kiekvienam aparatui, pavyzdžiui, *Tūpia čia nuo 40 m*, ir išvardijami praleisti aparatai bei priežastis, pavyzdžiui, *Jau disarmuota*. Galite nustatyti skirtingus aukščius, kad kiekvienas aparatas pakiltų vienu žingsniu aukščiau nei prieš jį, ir nustatyti pradžios tarpą sekundėmis, kad aparatai startuotų vienas po kito. Nutempkite, kad išsiųstumėte.

**Laikyti visus sustabdymui** sustabdo kiekvieną armuotą aparatą ten, kur jis yra. Laikykite nuspaudę vieną sekundę.

## Formacijos skrydis

Formacijoje yra vienas vadovas ir sparnuočiai. Vadovas skrenda įprastai, o sparnuočiai išlaiko savo vietas aplink jį.

![Dialogas Skraidyti formacijoje: vadovas yra Dronas 1, pasirinkta V forma, tarpas 15 m ir aukščio sluoksniai 5 m. Dronas 2 pažymėtas kaip sparnuotis 1 sluoksnyje, 5 m aukščiau; Dronas 3 pažymėtas, bet neskrenda; Dronas 4 nepažymėtas. Slankiklis apačioje rodo Nutempkite, kad pradėtumėte su 1 sparnuočiu](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Norėdami pradėti formaciją:

1. Pasirinkite aparatus, du ar daugiau, ir komandų juostoje pasirinkite **Formacija**. Arba dešiniuoju pelės klavišu spustelėkite aparatą ir pasirinkite **Vadovauti formacijai**.
2. Pasirinkite **Vadovas**. Pirmiausia parenkamas aktyvus aparatas.
3. Pasirinkite formą: V, Eilė šalia, Kolona, Ešelonas dešinėn, Ešelonas kairėn, Deimantas, Dėžutė arba Apskritimas.
4. Nustatykite **Tarpas**, nuo 5 iki 200 m tarp gretimų vietų, ir **Aukščio sluoksniai**, nuo 0 iki 20 m, kad du sparnuočiai niekada neskristų tame pačiame aukštyje.
5. Pažymėkite sparnuočius. Sparnuotis turi būti armuotas ir skraidantis, su padėtimi, kad prisijungtų. Aparatas, kuris nėra pasiruošęs, parodo priežastį, pavyzdžiui, *Neskrenda*.
6. Nutempkite, kad pradėtumėte.

Nuo tos akimirkos sparnuočiai persijungia į režimą Guided ir seka vadovo padėtį bei kryptį. Skrydis į tašką, Misija, Laikyti, aukščio ir greičio komandos, siunčiamos grupei, eina vadovui, o sparnuočiai seka jį. Grįžimas, Tūpimas ir režimų keitimai eina visiems aparatams. Sparnuotis palieka formaciją, kai pakeičiamas jo režimas arba kai jam siunčiate savo komandą. Lėktuvai skrenda šiek tiek priekyje savo vietos ir pagreitėja arba sulėtėja, kad ją išlaikytų.

**Stabdyti** formacijos juostoje, skydelyje Parkas, baigia formaciją, ir sparnuočiai lieka laikytis vietoje, kol jiems nesiųsite komandos. Jei vadovas prarandamas arba disarmuojamas, kiekvienas sparnuotis laikosi vietoje.

## Vieno plano siuntimas parkui

Planavimo rodinio įrankių juostoje mygtukas **Parkui** siunčia vieną planą keliems aparatams, kiekvienam pagal savo maršrutą. Reikia dviejų ar daugiau aparatų parke.

![Planavimo rodinio įrankių juosta su skirtukais Misija, Geozona ir Atsarginiai taškai, mygtukais Skaityti ir Įrašyti, mygtuku Parkui su grupės piktograma ir iš dalies matomu mygtuku Skristi](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Kiekvienas aparatas gauna savo plano kopiją. Pasirenkate, kaip paskirstomi maršrutai:

- **Eilė šalia** kiekvienam aparatui duoda visą planą, perkeltą į šoną nuo kito, su tarpu tarp maršrutų.
- **Padalyti juostas** paskirsto maršruto taškus, todėl kiekvienas aparatas skrenda savo apžvalgos juostų dalį.

Taip pat galite nustatyti aukščio žingsnį tarp aparatų, pradžios tarpą sekundėmis ir atstumą, kurį maršrutai turi išlaikyti vienas nuo kito. Prieš siunčiant, MavCraft patikrina maršrutus vieną su kitu laike ir įspėja, jei du aparatai priartėtų arčiau nei išlaikymo atstumas.

## Aparato pridėjimas

![Parko skydelio antraštė: pavadinimas Parkas, skaičius 2 iš 4 pasirinkti, nuorodos Išvalyti ir Pasirinkti visus, mygtukas + Pridėti, bei sumažinimo ir atidarymo atskirame lange piktogramos](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Spustelėkite **+ Pridėti** Parko skydelio antraštėje, kad prie jau prijungtų aparatų prijungtumėte dar vieną. Įveskite jo Connect ID, UDP prievadą, TCP adresą arba USB prievadą. Tą pačią formą atidaro ir **Pridėti aparatą** skydelyje Ryšiai.

Aparatai, kuriuos MavCraft girdi ryšyje, bet kurių nėra parke, rodomi skiltyje **Pamatytas naujas aparatas**. Komandas gauna tik aparatai, kuriuos pridėjote. Aparatas, kuris turi tą patį sistemos ID kaip kitas aparatas, prašo jums suteikti naują ID.

## Sumažinimas ir iškėlimas į atskirą langą

Parko skydelio antraštėje yra dar du mygtukai:

- **Sumažinti** perkelia parką į navigaciją.
- **Atverti parką atskirame lange** rodo skydelį atskirame lange. Pasirinkimas ir sekimo nustatymai lieka sinchronizuoti tarp pagrindinio lango ir parko lango.

Komandoms, kurios veikia pasirinktus aparatus skrydžio metu, žr. [Skrydžio valdymas](https://docs.uavmatrix.com/lt/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/lt/mavcraft/fleet/
