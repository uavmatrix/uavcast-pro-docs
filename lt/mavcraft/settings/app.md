# Programa, žurnalai ir pagalba

> Keiskite MavCraft GCS temą, kalbą ir matavimo vienetus, valdykite įskiepius ir naujinimus, raskite ir atkurkite skrydžių žurnalus bei siųskite diagnostiką palaikymo tarnybai.

Šie skydeliai yra kairiojoje juostoje. Jie susiję su pačia MavCraft programa, o ne su vienu aparatu.

## Išvaizda

![Skyrius Išvaizda: tema Tamsi arba Šviesi, sąsajos dydis nuo 80 iki 150, kalba ir įjungtas Pradžios ekranas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/app-appearance.webp)

- **Tema:** tamsi arba šviesi, kai šviesu dieną.
- **Sąsajos dydis:** padaro viską didesnį arba mažesnį. Tą patį daro **Ctrl +**, **Ctrl −** ir **Ctrl 0**.
- **Kalba:** MavCraft kalba 36 kalbomis. Pakeitimas įsigalioja iš karto.
- **Pradžios ekranas:** rodomas skirtuke **Skrydis**, kai nėra prijungto drono, ir jame matote savo dronus bei tai, su kuo dirbote paskutinį kartą.

## Matavimo vienetai

![Skyrius Matavimo vienetai: sistemos Metrinė, Imperinė ir Aviacinė bei pasirinkimas atstumui, aukščiui, greičiui, kilimo greičiui ir temperatūrai](https://docs.uavmatrix.com/lt/img/mavcraft/settings/app-units.webp)

Pasirinkite **Sistemą** arba nustatykite kiekvieną vienetą atskirai. **Aviacinė** sistema naudoja pėdas aukščiui, mazgus ir pėdas per minutę, o atstumui – metrus.

Vienetai keičia tik tai, ką matote. Aparato parametrai išlaiko savo vienetus.

## Įskiepiai

![Skyrius Įskiepiai: Išjungti visus įskiepius, nustatyta Išjungta, ir mygtukas Atverti įskiepius](https://docs.uavmatrix.com/lt/img/mavcraft/settings/app-plugins.webp)

**Išjungti visus įskiepius** sustabdo visus įskiepius iš karto. Naudokite jį, kad sužinotumėte, ar problemą sukelia įskiepis. **Atverti įskiepius** parodo sąrašą įskiepių, kuriuos galite įdiegti. Žr. [Įskiepiai](https://docs.uavmatrix.com/lt/mavcraft/plugins/).

### Skrydžio įskiepių ribos

![Skyrius Skrydžio įskiepių ribos: didžiausias aukštis 120 m, toliausias atstumas nuo namų padėties 500 m, didžiausias greitis 15 m/s, mažiausias akumuliatoriaus įkrovimas 25%, didžiausias posvyris 60° ir ilgiausia užduotis 30 minučių](https://docs.uavmatrix.com/lt/img/mavcraft/settings/app-limits.webp)

Joks įskiepis, kuris skraido droną, negali išeiti už šių ribų, įskaitant AI agentus. Taip pat kiekvienam dronui ir kiekvienam įskiepiui atskirai pasirenkate, ar jis apskritai gali skraidyti. Žr. [Agentų valdymas](https://docs.uavmatrix.com/lt/mavcraft/plugins/agent-control/).

## Naujinimai

- **Tikrinti, ar yra naujinimų** ieško naujos versijos, kai programa paleidžiama, ir kas kelias valandas. Nieko neatsisiunčiama ir neįdiegiama, kol nepasirenkate.
- **Kanalas:** **Stabili** skirta visiems. **Beta** gauna naujas funkcijas anksčiau.
- **Tikrinti dabar** patikrina iš karto.

Naujinimas niekada neįdiegiamas, kai aparatas armuotas.

## Atidaryti failus

MavCraft atidaro telemetrijos žurnalus (`.tlog`), skrydžių žurnalus (`.bin`, `.ulg`) ir misijas (`.plan`, `.waypoints`), kai du kartus spustelite juos. Kad ji taptų numatytąja programa:

**Windows**

Dešiniuoju pelės mygtuku spustelėkite žurnalą ir pasirinkite **Atidaryti naudojant › Pasirinkti kitą programą**. Pasirinkite MavCraft GCS ir pažymėkite **Visada**.

**macOS**

Pasirinkite žurnalą Finder programoje ir paspauskite **⌘I**. Skiltyje **Atidaryti naudojant** pasirinkite MavCraft GCS, tada spustelėkite **Keisti visus**.

**Linux**

Dešiniuoju pelės mygtuku spustelėkite žurnalą ir pasirinkite **Atidaryti naudojant**. Pasirinkite MavCraft GCS ir nustatykite ją kaip numatytąją. Tam reikalingas paketas `.deb` arba `.rpm`.

## Žurnalai

Skydelis **Žurnalai** įrašo kiekvieną skrydį ir leidžia jį atkurti.

### Įrašymas

![Skyrius Įrašymas: telemetrijos žurnalas Visada, aplankas, įjungta Išsaugoti žurnalą po kiekvieno skrydžio, Ištrinti senus žurnalus nustatyta Niekada ir išjungta Įrašyti CSV žurnalą](https://docs.uavmatrix.com/lt/img/mavcraft/settings/logs-recording.webp)

- **Telemetrijos žurnalas:** **Visada** įrašo viską nuo prisijungimo akimirkos. **Tik kai armuota** išsaugo tik tas sesijas, kuriose aparatas buvo armuotas.
- **Aplankas:** vieta, kur išsaugomi žurnalai. Aplanko piktograma jį atveria.
- **Išsaugoti žurnalą po kiekvieno skrydžio:** kiekvienam skrydžiui sukuriamas atskiras failas.
- **Ištrinti senus žurnalus:** pašalina telemetrijos žurnalus, senesnius nei nurodytas laikas. Iš aparato atsisiųsti žurnalai išlieka.
- **Įrašyti CSV žurnalą:** taip pat įrašo failą, kurį galima atverti skaičiuoklėje.
- **Pridėti žymę:** pažymi šią akimirką žurnale. Skrydžio metu paspauskite **B**.

### Operacijų žurnalas

![Skyrius Operacijų žurnalas, dar tuščias: čia rodomos komandos, režimų keitimai, parametrų įrašymai ir žymos](https://docs.uavmatrix.com/lt/img/mavcraft/settings/logs-operator.webp)

Čia matote, ką atlikote: komandas, režimų pakeitimus, pakeistus parametrus ir žymas, su laiku ir aparato atsakymu.

### Žurnalo failai

![Skyrius Žurnalai su mygtuku Atverti žurnalą atkūrimui](https://docs.uavmatrix.com/lt/img/mavcraft/settings/logs-files.webp)

Jūsų žurnalai, pradedant naujausiais. **Atkūrimas** atkartoja skrydį žemėlapyje ir HUD. **Eksportuoti** išsaugo jį kaip CSV, KML („Google Earth“) arba GPX.

## Pagalba

Skydelyje **Pagalba** rasite versijos numerį, nuorodas ir spartiuosius klavišus, o kai kas nors neveikia, – ir pagalbos.

### Diagnostika

![Skyrius Diagnostika: Atsisiųsti diagnostiką, Kopijuoti diagnostiką, Atverti problemų puslapį, išjungtas išsamus įrašymas ir programos žurnalas su mygtuku Rodyti](https://docs.uavmatrix.com/lt/img/mavcraft/settings/help-diagnostics.webp)

Jei kas nors neveikia:

1. Įjunkite **Išsamus įrašymas**.
2. Iš naujo sukelkite problemą.
3. Spustelėkite **Atsisiųsti diagnostiką** ir išsiųskite failą palaikymo tarnybai arba pridėkite jį prie problemos GitHub.

Raktai, prieigos žetonai ir slaptažodžiai iš failo pašalinami. Niekas neišsiunčiama savaime. Pažymėkite **Įtraukti naujausią skrydžio žurnalą**, tik jei norite pasidalyti, kur skraidėte.

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/app/
