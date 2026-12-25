# Skrydžio valdymas

> Naudokite valdiklį Skrydžio valdymas MavCraft GCS skrydžio rodinyje, kad pristabdytumėte arba tęstumėte aparatą, pakeistumėte jo aukštį ar greitį, nutrauktumėte tūpimą ir tęstumėte sustabdytą misiją.

MavCraft GCS yra alfa versijos programa. Gali pasitaikyti klaidų, todėl komandas skrydžio metu prieš jas naudodami kruopščiai išbandykite.

Valdiklis **Skrydžio valdymas** yra nedidelė skrydžio metu naudojamų mygtukų eilutė skrydžio rodinyje. Jis veikia aparatus, kuriuos pasirinkote skydelyje [Parkas](https://docs.uavmatrix.com/lt/mavcraft/fleet/), o jei nieko nepasirinkta, veikia aktyvų aparatą.

## Skrydžio valdymo valdiklis

![Skrydžio valdymo eilutė: oranžinis mygtukas Pristabdyti, aukščio mygtukas, rodantis 42 m su aukštyn ir žemyn rodykle, ir greičio mygtukas, rodantis 6,5 m/s su matuokliu. Eilutė turi tamsų suapvalintą foną](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Eilutė yra valdiklis skrydžio rodinyje. Ji yra viršutiniame dešiniajame kampe, tiesiog kairėn nuo **+ Valdiklis**, ir skrydžio rodinys iš pradžių ją rodo vieną kartą. Jos mygtukai rodo tiesiogines reikšmes: aukštį ir greitį aparato, kuriuo valdote.

- Pašalinkite ją kaip bet kurį kitą valdiklį. Norėdami ją grąžinti, pasirinkite **Valdiklis**, tada **Skrydžio valdymas**. Kiekviename skrydžio rodinyje yra viena eilutė.
- Perkelkite, pritaikykite stilių arba užrakinkite ją kaip bet kurį kitą valdiklį. Eilutės plotis priklauso nuo jos mygtukų, ir jo keisti negalima.
- Dešiniuoju pelės klavišu spustelėkite eilutę ir pasirinkite **Redaguoti skrydžio valdymą**, kad pridėtumėte, pašalintumėte arba nuvilktumėte mygtukus. Taip pat galite pridėti savo veiksmų mygtukus, kurie paspaudžiami su tuo pačiu patvirtinimu kaip valdymo skydelyje.
- Kiekvienas aparato tipas turi savo sąrašą: sraigtasparniai, lėktuvai, VTOL lėktuvai, rovers ir valtys, povandeniniai ir kiti aparatai. **Atstatyti, skirta ...** grąžina vieną sąrašą į numatytąjį.

Eilutėje rodomi toliau aprašyti įmontuoti valdymai. Valdymas rodomas tik tada, kai pasirinkti aparatai gali jį naudoti.

| Valdymas | Rodomas, kai | Veikia, kai |
| --- | --- | --- |
| Pristabdyti, tada Tęsti | Aparatas turi režimą Laikyti | Pristabdyti: jis armuotas ir nepristabdytas. Tęsti: jis pristabdytas |
| Aukštis | Aparatas gali keisti aukštį | Jis armuotas ir skrenda |
| Greitis | Aparatas gali keisti greitį | Jis armuotas |
| Spindulys | Aparatas yra lėktuvas | Visada |
| Nutraukti tūpimą | Aktyvus aparatas skrenda tūpimą misijoje | Visada |

## Pristabdymas ir tęsimas

![Skrydžio valdymo eilutė, kai aparatas pristabdytas: mygtukas Pristabdyti pakeistas į oranžinį mygtuką Tęsti su grojimo piktograma, po jo aukščio mygtukas, rodantis 42 m, ir greičio mygtukas, rodantis 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pristabdyti** sustabdo pasirinktus aparatus ten, kur jie yra. Misijoje **Tęsti** vėl paima misiją. Kol aparatas pristabdytas, jo mygtukas Pristabdyti tampa **Tęsti**, ir mygtukas lieka paryškintas.

Jei aparato skrydžio režimas gali sustabdyti vietoje, Pristabdyti palieka jį tame režime. Kituose režimuose Pristabdyti perjungia aparatą į jo režimą Laikyti. Tęsti prašo peržiūros ir nutempimo, kaip ir kitos komandos, kurios siunčiamos aparatui.

Pristabdyti pagal numatytuosius nustatymus reikia antro paspaudimo. Tai galite pakeisti skiltyje **Redaguoti skrydžio valdymą**.

## Aukščio keitimas

![Skydelis Keisti aukštį: rodmuo Dabar 42 m, minuso mygtukas, laukas su 42 ir vienetu m, pliuso mygtukas, eilutė Virš namų padėties ir oranžinis mygtukas Eiti į 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Spustelėkite aukščio mygtuką, kad atidarytumėte **Keisti aukštį**. Skydelyje esamas aukštis rodomas kaip **Dabar**, o tikslas rodomas virš namų padėties jūsų naudojamais vienetais. Nustatykite jį mygtukais **−** ir **+** arba įveskite, tada paspauskite **Eiti į** naują aukštį. Kai tikslas yra dabartinis aukštis, skydelyje tai nurodoma ir mygtukas išjungiamas.

Kai pasirinkta kelis aparatus, skydelis pradeda nuo aukščiausio iš jų. Komanda eina per tą pačią peržiūrą kaip ir kitos parko komandos, todėl galite patikrinti kiekvieną aparatą prieš nutempdami, kad išsiųstumėte.

Aukštį taip pat galima keisti fiksuotu žingsniu su kiekvienu paspaudimu, be atidarymo skydelio. Tam pasirinkite **Žingsniai** skiltyje **Redaguoti skrydžio valdymą**.

## Greičio keitimas

![Skydelis Greitis žemės atžvilgiu: rodmuo Dabar 6,5 m/s, minuso mygtukas, laukas su 7 ir vienetu m/s, pliuso mygtukas ir oranžinis mygtukas Nustatyti 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Spustelėkite greičio mygtuką, kad atidarytumėte greičio skydelį. Jis vadinamas **Greitis žemės atžvilgiu** daugumai aparatų arba **Oro greitis** lėktuvams, ir esamą reikšmę rodo kaip **Dabar**. Nustatykite tikslą mygtukais **−** ir **+** arba įveskite, tada paspauskite **Nustatyti** su nauju greičiu.

Greitį galima pakeisti tik režimuose Auto arba Guided. Bet kuriame kitame režime peržiūra įspėja, kad *Nebus taikoma ...*, todėl pirmiausia pakeiskite režimą.

## Spindulys (lėktuvams)

Mygtukas **Spindulys** rodomas tik lėktuvams. Jis nustato apskritimo spindulį, kuriuo lėktuvai skrenda, kai ratuoja režimuose Loiter, Guided, Return ir misijų ratavimuose. Nustatykite jį ir prieš pakilimą.

## Skrydis orbita aplink tašką

**Skristi orbita čia** nėra eilutėje. Dešiniuoju pelės klavišu spustelėkite tašką žemėlapyje ir pasirinkite **Skristi orbita čia…**. Kortelėje paprašoma spindulio, krypties, greičio ir aukščio, o žemėlapyje rodomas apskritimas, kurio spindulį galite keisti jį nutempdami.

Orbitos siūlo tik aparatai, galintys sukti aplink tašką. Sraigtasparniui gazo svirtis vis dar kyla ir leidžiasi apskritimo režime, todėl kol aparatas skrenda orbita, laikykite ją centre. Peržiūroje nurodoma, kai aparatas pirmiausia skrenda į apskritimo centrą režimu Guided, o tada išeina į apskritimą.

## Tūpimo nutraukimas

**Nutraukti tūpimą** rodomas tik tada, kai aktyvus aparatas skrenda misijos tūpimo dalį. Tai aplinkinis manevras: aparatas pakyla iki tūpimo nutraukimo aukščio ir tūpimą skrenda iš naujo. Pagal numatytuosius nustatymus reikia antro paspaudimo.

Mygtukas rodomas tik aparatams, kurie gali atlikti aplinkinį manevrą, pavyzdžiui, ArduPlane ir QuadPlane.

## Misijos tęsimas

**Tęsti misiją** yra kortelė skrydžio rodinyje. Ji pasirodo, kai misija sustoja, pavyzdžiui, po Grįžimo, Tūpimo arba disarmavimo, ir seka, kur aparatas sustojo:

- Kol aparatas dar armuotas, kortelė siūlo **Tęsti misiją nuo maršruto taško** ir nurodo jo numerį.
- Kai aparatas disarmuotas, pasirenkate **Tęsti nuo** maršruto taško su rodykle. Tada kortelė gali **Įkelti misiją nuo maršruto taško** ir rodyti *Armuokite aparatą, tada paleiskite misiją*.
- Kai aparatas nutūpė po paskutinio maršruto taško, kortelėje rašoma *Nutūpta po paskutinio maršruto taško* ir klausiama, ar pašalinti misiją iš aparato. **Palikti** ją palieka aparate.

Tęsiant praleidžiami jau nuskraidinti maršruto taškai, o plane nustatyti pakilimo, greičio ir kameros nustatymai išlieka.

Source: https://docs.uavmatrix.com/lt/mavcraft/flight-controls/
