# Pranešimai ir įspėjimai

> Pasirinkite, kurie pranešimai iškyla MavCraft GCS, kaip ilgai jie rodomi ir kas skelbiama balsu. Nustatykite akumuliatoriaus ir ryšio įspėjimų lygius bei sukurkite savo įspėjimų taisykles.

Skirtukas **Pranešimai ir įspėjimai** dešiniajame krašte nustato, kaip sužinote apie problemas. Šie nustatymai galioja šiam kompiuteriui. Jie nekeičia to, ką daro aparatas. Tam žr. [Sauga](https://docs.uavmatrix.com/lt/mavcraft/settings/safety/).

## Iškylantys pranešimai

![Skyrius Iškylantys pranešimai: padėties parinkiklis, teksto dydis, žemiausias lygis, nuo kurio iškyla programos pranešimai ir autopiloto tekstai, kiek ilgai kiekvienas lygis lieka ekrane, ir mygtukas Rodyti bandomąjį pranešimą](https://docs.uavmatrix.com/lt/img/mavcraft/settings/alerts-popups.webp)

- **Padėtis** ir **Teksto dydis:** kur iškyla pranešimai ir koks didelis jų tekstas.
- **Programos pranešimai iškyla iš:** žemiausias lygis, nuo kurio iškyla MavCraft pranešimai.
- **Autopiloto tekstai iškyla iš:** tas pats tekstams, kuriuos siunčia aparatas.
- **Rodoma:** kiek laiko kiekvienas lygis lieka ekrane. **Kol uždarytas** palieka jį ekrane.
- **Rodyti bandomąjį pranešimą** parodo rezultatą.

Visi pranešimai visada rodomi pranešimų skydelyje, net kai jie neiškyla. Saugos signalai iš armuoto aparato visada iškyla.

## Pranešimų skydelis

![Skyrius Pranešimų skydelis: Grupuoti pasikartojimus įjungta, prijungti pasikartojimą, kuris ateina per 2 min., ir stulpelis Dabar aktyvu įjungtas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/alerts-panel.webp)

- **Grupuoti pasikartojimus:** tas pats tekstas dar kartą prideda prie skaitiklio, o ne rodo naują eilutę.
- **Prijungti pasikartojimą, kuris ateina per:** kiek laiko palaukti, kol pasikartojimas gaus naują eilutę.
- **Stulpelis „Dabar aktyvu“:** rodo įspėjimus ir klaidas, kurios vis dar vyksta.

## Laikinai nutildyta

![Skyrius Laikinai nutildyta: vienas pranešimas GPS 1: aptiktas trikdymas, liko 15 minučių, ir mygtukas Atšaukti nutildymą](https://docs.uavmatrix.com/lt/img/mavcraft/settings/alerts-silenced.webp)

Dešiniuoju pelės mygtuku spustelėkite iškylantį langą ar eilutę pranešimuose, kad nutildytumėte ją nuo 1 minutės iki 1 valandos arba **šiam skrydžiui**. Ji vis dar rodoma pranešimuose, bet neiškyla ir nekalba. Nutildyti pranešimai išvardijami čia, su mygtuku, kuris juos grąžina.

Kol aparatas armuotas, saugos signalą galima nutildyti ne ilgiau kaip 5 minutėms.

## Nutildyti tekstai

![Skyrius Nutildyti tekstai: vienas tekstas, EKF3 IMU0 naudoja GPS, mygtukas Įjungti garsą ir Atstatyti pranešimų nustatymus](https://docs.uavmatrix.com/lt/img/mavcraft/settings/alerts-muted.webp)

Nutildytas tekstas tyli, kol jo negrąžinate. Tekstą nutildykite iš jo eilutės pranešimų skydelyje. **Atstatyti pranešimų nustatymus** grąžina numatytąsias reikšmes.

## Balsas

![Skyrius Balsas: įjungta Skelbti pranešimus balsu, balsas Ava English, garsumas, kalbėjimo greitis, įspėjimo signalai ir mygtukas Bandyti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/alerts-voice.webp)

- **Skelbti pranešimus balsu:** įjungia arba išjungia balsą.
- **Balsas:** **Ava** yra įrašytas anglų kalbos balsas. Jis pateikiamas kaip nemokamas įskiepis. **Sistemos numatytasis** naudoja jūsų kompiuterio balsą.
- **Įrašyti naujus pavadinimus ir tekstus:** pirmą kartą, kai Avai prireikia naujo pavadinimo ar teksto, tie žodžiai vieną kartą išsiunčiami UAVmatrix įrašyti, o įrašas laikomas šiame kompiuteryje. Tekstas neįrašomas. Išjunkite, kad nieko nesiųstumėte.
- **Įspėjimo signalai:** vienas signalas įspėjimui, du – kritiniam.
- **Bandyti** paleidžia pavyzdį.

## Skelbimai

![Skyrius Skelbimai: įjungimo arba išjungimo jungikliai režimų keitimams, armavimui, maršruto taškams, akumuliatoriui, ryšiui, GPS, autopiloto pranešimams ir eismui bei aukščio pranešimams](https://docs.uavmatrix.com/lt/img/mavcraft/settings/alerts-announce.webp)

Pasirinkite, ką skelbti balsu.

- **Skelbti pranešimus nuo:** kiek rimtas turi būti autopiloto pranešimas, kad jis būtų perskaitytas balsu.
- **Aukščio pranešimai:** nurodo aukštį kas kiek metrų. 0 išjungia.
- **Būsenos pranešimas:** nurodo aukštį, greitį ir akumuliatorių kas kiek sekundžių. 0 išjungia.

Kritinis akumuliatoriaus lygis visada skelbiamas balsu.

## Įspėjimų ribos

![Skyrius Įspėjimų ribos: akumuliatorius žemas 30%, akumuliatorius kritinis 15%, įtampos, elementų skirtumas, radijo signalas, paketų praradimas, aukštis ir atstumas nuo namų padėties](https://docs.uavmatrix.com/lt/img/mavcraft/settings/alerts-thresholds.webp)

Lygiai, kuriais MavCraft įspėja HUD, viršutinėje juostoje ir balsu. 0 išjungia patikrą.

- Naudokite abu **įtampos** lygius, kai akumuliatoriaus procentai nėra kalibruoti. Jie taikomi visam akumuliatoriaus paketui.
- **Elementų skirtumo įspėjimas** reikalauja akumuliatoriaus, kuris praneša kiekvieno elemento įtampą.
- **Aukštis virš namų padėties** ir **Atstumas nuo namų padėties** tik įspėja. Jie nesustabdo aparato. Tam naudokite [geozoną](https://docs.uavmatrix.com/lt/mavcraft/settings/safety/#geofence).

## Įspėjimų taisyklės

Sukurkite savo įspėjimus pagal bet kurią reikšmę, kurią siunčia aparatas.

![Atidaryta įspėjimo taisyklė: reikšmė Srovė, kai aukštesnė nei 45 A, bent 3 s, pasakyti „Didelė srovė“, svarba Įspėjimas, tada balsu, signalu ir pranešimu, aktyviam aparatui, kartoti kas 30 s](https://docs.uavmatrix.com/lt/img/mavcraft/settings/alerts-rule-open.webp)

1. Spustelėkite **Pridėti taisyklę**.
2. Pasirinkite **Reikšmė**, pavyzdžiui, **Srovė**.
3. Lauke **Kada** pasirinkite „aukščiau“ arba „žemiau“ ir įveskite ribą. **Dabar** parodo reikšmę šiuo metu.
4. **Bent** nurodo, kiek laiko tai turi tęstis. Kelios sekundės padeda išvengti klaidingų signalų.
5. Lauke **Kalbėti** įveskite, ką norite girdėti ir matyti.
6. Pasirinkite **Svarbą** ir kas turi įvykti: **Ištarti**, **Signalas** arba **Pranešimas**.
7. Spustelėkite **Bandyti** ir išbandykite.

Keletas naudingų taisyklių:

| Taisyklė | Reikšmė | Kada | Bent |
| --- | --- | --- | --- |
| Didelė srovė | Srovė | aukščiau nei 45 A | 3 s |
| Arti aukščio ribos | Aukštis | aukščiau nei 110 m | 1 s |
| Mažai palydovų | Palydovai | žemiau 8 | 5 s |

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/messages-and-alerts/
