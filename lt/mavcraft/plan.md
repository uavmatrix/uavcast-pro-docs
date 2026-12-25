# Planavimo rodinys

> Sukurkite misiją MavCraft GCS planavimo rodinyje, įrašykite ją aparatui, paleiskite ar tęskite, patikrinkite statistiką, pridėkite apžvalgos šablonus ir geozonas bei išsaugokite žemėlapį darbui neprisijungus.

Planavimo rodinys yra vieta, kur kuriate misiją: maršruto taškus, kilimą, tūpimą ir grįžimą, kuriuos skrenda aparatas. Jį atidarykite kairiojo stulpelio mygtuku **Planas**.

> **Alfa versijos programinė įranga**
>
> MavCraft GCS yra alfa versijos programa. Prieš įrašydami kiekvieną misiją patikrinkite ją žemėlapyje ir sąraše, o prieš skrisdami pirmiausia išbandykite ją simuliatoriuje.

## Apžvalga

![Planavimo rodinys: žemėlapis viršuje su nubrėžta šešių elementų misija virš palydovinio vaizdo Mestijoje, Gruzija, ir misijos sąrašas apačioje su mygtuku Įrašyti bei skirtukais Misija, Geozona ir Atsarginiai taškai įrankių juostoje](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Žemėlapis užima viršutinę ekrano dalį. **Misijos sąrašas** eina per apačią: viena eilutė kiekvienam elementui, su komanda, jos parametrais, padėtimi, aukščiu ir matavimo sistema, bei atstumu, nuolydžiu, kryptimi ir apskaičiuotu laiku nuo ankstesnio elemento. Pirmoji eilutė **Namų padėtis** visada yra.

Planą galite kurti ir be aparato. Pridėkite, perkelkite ir įrašykite maršruto taškus, nieko neprijungę. **Skaityti** ir **Įrašyti** reikalauja aparato, kurį MavCraft mato, todėl jie lieka neaktyvūs, kol kas nors prisijungia. Pakeistas planas rodo žymę **Neįrašyta**.

## Misijos sukūrimas

- **Pridėti maršruto tašką:** spustelėkite žemėlapį. Taškas atsiranda misijos gale, su numatytu aukščiu ir matavimo sistema, nustatyta įrankių juostoje.
- **Pridėti kitus elementus:** įrankių juostoje naudokite **+Kilimas**, **+Maršruto taškas**, **+Tūpti** arba **+RTL**, arba eilutės mygtuką **+**, kad pridėtumėte elementą po ja.
- **Redaguoti eilutę:** pakeiskite jos komandą sąraše arba įveskite jos reikšmes tiesiai eilutėje.
- **Pertvarkyti:** nutempkite eilutę už rankenėlės į naują vietą sąraše. Taip pat galite pažymėti eilutę ir naudoti rodykles **Perkelti aukštyn** ir **Perkelti žemyn**.
- **Ištrinti:** pažymėkite eilutę ir paspauskite **Ištrinti**, arba naudokite eilutės trynimo mygtuką.

Namų padėtis visada lieka pirma. Maršruto taškas ties 0° 0° neturi padėties: MavCraft tai pažymi, nes ArduPilot jį skristų kaip „kur aparatas yra dabar“. Spustelėkite to taško žymeklį, tada nutempkite jį į norimą vietą.

## Misijos įrašymas aparatui

![Artimas misijos sąrašo eilučių vaizdas: žyme Įrašyta į aparatą 1, virš eilučių mygtukai Skaityti ir Įrašyti, bei stulpeliai Komanda, P1 iki P4, Platuma, Ilguma ir Aukštis](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Paspauskite **Įrašyti** įrankių juostoje, kad misiją išsiųstumėte prijungtam aparatui. **Skaityti** daro priešingai: įkelia aparato misiją į žemėlapį.

![Planavimo įrankių juosta su skirtukais Misija, Geozona ir Atsarginiai taškai, žalia žyme Įrašyta į aparatą 1, 6 elementai, 19:16, ir mygtukais Skaityti bei Įrašyti](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Šalia mygtukų esanti žymė parodo, ką turi aparatas:

- **Rašoma į aparatą, su eigos juosta:** elementai siunčiami. Žymė skaičiuoja juos, kai jie išsiunčiami.
- **Įrašyta į aparatą, su elementų skaičiumi ir laiku:** aparatas turi šį planą.
- **Dar nėra aparate:** planas ekrane pasikeitė nuo to laiko, kai jis buvo įrašytas arba perskaitytas. Paspauskite **Įrašyti**, kad jį išsiųstumėte.
- **Aparate yra kitas planas:** aparato planą pakeitė kita antžeminė stotis arba scenarijus. Perskaitykite jį arba įrašykite šį.
- **Neįrašyta, su priežastimi:** aparatas atmetė elementą. Priežastis nurodo, kas netinka, pavyzdžiui, „netinkamas elementas“ arba „jo aukščio atskaitos taškas nepalaikomas“. Spustelėkite pranešimą, kad pažymėtumėte elementą, kurio jis susijęs, pakeiskite jį ir įrašykite iš naujo.

## Misijos paleidimas

Įrašytą misiją paleiskite skyriuje **Veiksmai** skydelyje **Aparatas** skrydžio rodinyje. Paleisti misiją prieš paleidžiant prašo patvirtinimo. **Armuoti ir paleisti misiją** pirmiausia armuoja aparatą, jei jis nearmuotas.

- **Tęsti misiją:** jei aparatas sustojo kelyje, pavyzdžiui, po RTL arba tūpimo, kortelė **Tęsti misiją** skrydžio rodinyje siūlo tęsti nuo pasirinkto maršruto taško. Taško numerį keiskite rodyklėmis, tada tęskite. Jei dar nepasiektas nė vienas maršruto taškas, kortelėje rašoma, kad misija prasidės nuo pradžios.
- **Nutraukti tūpimą:** kai aparatas armuotas, AUTO režime ir skrenda tūpimo elementą, rodomas **Nutraukti tūpimą**. Aparatas pakyla iki tūpimo nutraukimo aukščio ir tūpimą skrenda iš naujo. Tai skirta tik ArduPlane ir QuadPlane.
- **Keisti greitį:** skrydžio rodinys gali keisti kreiserinį greitį skrydžio metu. ArduPlane jį keičia režimuose AUTO, GUIDED arba AVOID_ADSB. Copter jį keičia režimuose AUTO, GUIDED, RTL, FOLLOW arba AVOID_ADSB. Jei greitis padidėja 5 m/s ar daugiau, prašoma patvirtinimo.
- **Skristi orbita čia:** dešiniuoju pelės klavišu spustelėkite tašką žemėlapyje ir pasirinkite **Skristi orbita čia…**, kad nustatytumėte jo spindulį, kryptį, greitį ir aukštį. Tam reikia skrendančio aparato, kuris gali skraidyti orbita.

## Misijos statistika

Elementų skaičius įrankių juostos gale atidaro misijos statistikos skydelį (jo patarimas sako „Rodyti misijos statistiką“). Jis apskaičiuoja, kiek misija reikalauja, prieš ją skraidant.

![Skrydžio laiko grupė misijos statistikos skydelyje: iš viso 12:23, kreiserinis 11:18, kilimas 0:12, leidimasis 0:53, laikymas ir delsos 0:00 ir grįžimas į namų padėtį 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Skrydžio laikas:** bendras laikas ir kiek jo sudaro kreiserinis skrydis, kilimas, leidimasis, laikymas ir delsos, bei grįžimas į namų padėtį.
- **Maršrutas:** atstumas, kiek jo nuskrendama grįžtant į namus, toliausias taškas nuo namų padėties, ir aukštis virš namų padėties bei virš žemės.
- **Baterija:** sunaudotas krūvis ir kiek jo lieka nusileidus. Tam reikia baterijos talpos, nustatytos **Sąranka › Baterija**. Vidutinė srovė paimama iš šio aparato skrydžių, trunkančių minutę ar ilgiau, arba galite įvesti savo reikšmę.
- **Kita:** nuotraukų elementų skaičius, kaip baigiasi misija, ir kilimo bei leidimosi greičiai.

Aukščiai virš žemės reikalauja reljefo aukščių, nustatytų skiltyje **Žemėlapio nustatymai**. Be jų MavCraft reljefo aukščius skaičiuoja kaip aukščius virš namų padėties.

## Apžvalga, geozona ir atsarginiai taškai

- **+Apžvalga:** prideda apžvalgos šabloną. **Tinklelis** skrenda juostomis pirmyn ir atgal per plotą. **Koridorius** skrenda juostomis palei kelią, upę ar elektros liniją. **Statinys** skrenda aplink pastatą ar bokštą žiedais, sluoksnis po sluoksnio. Aparato tipas, kuris negali skraidinti apžvalgos misijų, rodo šias parinktis kaip nepasiekiamas.
- **Geozona:** skirtukas **Geozona** piešia įskridimo ir draudimo zonas bei apskritimus. Įskridimo zonos yra vietos, kuriose aparatas turi likti. Draudimo zonos yra vietos, į kurias jis neturi skristi. Nustatykite, ką aparatas daro prie geozonos, skiltyje **Sauga**. Žr. [Nustatymų skydeliai](https://docs.uavmatrix.com/lt/mavcraft/settings/).
- **Atsarginiai taškai:** skirtukas **Atsarginiai taškai** prideda atsarginių taškų. Spustelėkite žemėlapį, kad padėtumėte kiekvieną iš jų.

![Geozonos skirtukas Planavimo įrankių juostoje, su mygtukais Skaityti ir Įrašyti, keturiais mygtukais Likimo zona, Likimo apskritimas, Draudimo zona ir Draudimo apskritimas, bei pranešimu, kad zonų dar nenustatyta](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Geozonos ir atsarginių taškų skirtukai turi savo mygtukus **Skaityti**, **Įrašyti**, **Įkelti** ir **Įrašyti**.

## Šios misijos išsaugojimas darbui neprisijungus

**Išsaugoti šią misiją neprisijungus** (debesies piktograma įrankių juostoje) atsisiunčia žemėlapio plytelius ir reljefą aplink misiją, kad galėtumėte ją skraidyti be interneto. Taškas ant mygtuko rodo, ar sritis išsaugota (žalia), ar tik iš dalies (gintaro spalvos). Patikros elementas **Planas › Išsaugoti šią misiją neprisijungus** išvardija, kas dar trūksta.

Source: https://docs.uavmatrix.com/lt/mavcraft/plan/
