# Programos nustatymai, žurnalai ir atsarginės kopijos

> Pakeiskite UAVcast-Pro žiniatinklio prievadą ir kalbą, atsisiųskite žurnalus palaikymui su derinimo režimu ir sukurkite, atkurkite ar atstatykite nustatymų duomenų bazę puslapyje Programa.

Puslapyje **Programa** rasite viską, kas susiję su pačia UAVcast-Pro: licenciją, naujinimus, sąsajos nustatymus, žurnalų atsisiuntimą ir nustatymų duomenų bazę. Jį mato tik administratoriai, ir tai vienintelis puslapis, kuris veikia dar prieš licencijuojant įrenginį. Atidarykite **Valdymas → Programa**.

![Programos puslapis: kairėje Licencijų tvarkytuvė ir Atnaujinti programą, dešinėje kortelės Nustatymai, Žurnalavimas ir Duomenų bazė](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Valdymas → Programa.*

| Kortelė | Aprašyta |
| --- | --- |
| **Licencijų tvarkytuvė** | [Licencijos aktyvinimas](https://docs.uavmatrix.com/lt/get-started/license-activation/) |
| **Atnaujinti programą** | [UAVcast-Pro atnaujinimas](https://docs.uavmatrix.com/lt/get-started/updating/) |
| **Nustatymai**, **Žurnalavimas**, **Duomenų bazė** | Šis puslapis |

## Nustatymai

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Apžvalginis turas** |  |  | Iš naujo paleidžia vadovaujamą sąsajos apžvalgą. |
| **Tamsi tema** | Įjungta | Įjungta, išjungta | Išsaugoma kiekvienoje naršyklėje. Taip pat yra temos perjungiklis viršutinėje juostoje. |
| **Serverio prievadas** | `80` | 1–65535 | Žiniatinklio sąsajos prievadas. Žr. žemiau. |
| **Kalba** | Naršyklės kalba, o jei tokios nėra, anglų | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Taip pat yra naudotojo meniu šoninės juostos apačioje. |

### Keiskite žiniatinklio sąsajos prievadą

1. Įveskite naują prievadą lauke **Serverio prievadas**.
2. Pasirinkite **Pateikti ir paleisti serverį iš naujo**. Dialogo lange rodomas **Naujas URL** adresas, pavyzdžiui, `http://192.168.1.50:8080`.
3. Palaukite kelias sekundes ir atidarykite naują URL adresą.

Žymės ir nuorodos į senąjį adresą nebeveikia. Pakeitus prievadą, rodomas įspėjimas *Serverio prievadas pakeistas iš numatytojo 80.* Nuo UAVcast-Pro 6.5.3 prievadas išlieka atnaujinus programą; ankstesnėse versijose jis atstatomas į 80.

## Žurnalavimas

UAVcast-Pro kiekvienai paslaugai įrašo atskirą žurnalą. Kai kas nors neveikia, atsisiųskite žurnalus ir išsiųskite juos palaikymo tarnybai.

1. Įjunkite **Derinimo režimas**, kad matytumėte daugiau informacijos. Pakartokite problemą.
2. Lauke **Pasirinkite atsisiunčiamus žurnalus** palikite **Visi žurnalai** arba pasirinkite vieną paslaugą.
3. Lauke **Pasirinkite laiko intervalą** pasirinkite laikotarpį, kuris apima problemą (nuo **Paskutinės 10 minučių** iki **Visas laikas**).
4. Pasirinkite **Atsisiųsti**. Gausite zip failą.
5. Išsiųskite jį el. paštu adresu [support@uavmatrix.com](mailto:support@uavmatrix.com) su trumpu aprašymu, kas nutiko. Po to išjunkite **Derinimo režimas**.

Atsisiuntime yra `diagnostics.txt` momentinė kopija (nustatymai, nuoseklieji prievadai, maitinimo ir USB įvykiai), kuri padeda palaikymo tarnybai greičiau rasti problemą.

| Žurnalas | Ką apima |
| --- | --- |
| **Mavlink tvarkytuvė**, **Mavlink leidėjas** | Ryšys su skrydžio valdikliu, maršrutizavimas į antžemines stotis |
| **Kamerų serveris**, **Kamerų detektorius** | Vaizdo apdorojimo grandinė, kamerų aptikimas |
| **Modemo tvarkytuvė**, **Modemo detektorius** | Modemo ryšys, APN bandymai |
| **VPN tvarkytuvė** | ZeroTier ir Tailscale |
| **NTRIP klientas** | RTK pataisos |
| **DNS tvarkytuvė** | Dinaminio DNS atnaujinimai |
| **Licencijų tvarkytuvė** | Aktyvinimas ir licencijos patikrinimas kas 4 valandas |
| **Programos naujinimo tarnyba**, **Programų diegimo programa** | Naujinimai ir diegimai |
| **Vidinis API serveris** | Vidinė API |

**Išvalyti visus žurnalus** ištrina visus žurnalo failus. Tai neatšaukiama; jei norite švaraus žurnalo, atlikite šį veiksmą prieš kartodami problemą. Drone žurnalai saugomi kataloge `/opt/uavcast-pro/logs`.

Kiekviename puslapyje taip pat yra konsolė **Veiksmų žurnalai**, rodanti tiesioginį tos paslaugos žurnalą.

## Duomenų bazė

Visi nustatymai (antžeminės stotys, skrydžio valdiklis, kamera, modemas, VPN, NTRIP, naudotojai, skydeliai, injektoriai, licencijos duomenys) saugomi vienoje SQLite duomenų bazėje `/opt/uavcast-pro/uavcast.db`.

| Veiksmas | Ką daro |
| --- | --- |
| **Kurti duomenų bazės atsarginę kopiją** | Atsisiunčia duomenų bazę kaip `uavcast_backup.db`. |
| **Atkurti duomenų bazę** | Įkelia `.db` atsarginę kopiją ir pakeičia dabartinius nustatymus, įskaitant naudotojus. |
| **Atstatyti duomenų bazę** | Antžemines stotis, skrydžio valdiklį, kamerą, VPN ir Dinaminį DNS atstato į numatytąsias reikšmes. Naudotojai, licencija, modemas, NTRIP, įrašymo nustatymai, skydeliai, injektoriai ir susiejimas su Fleet Manager lieka. Neatšaukiama. |

Atsarginėmis kopijomis naudokitės, kad prieš pakeitimus išsaugotumėte patikimą konfigūraciją arba kad tiksliai taip pat nustatytumėte antrą droną. Atkūrę kopiją, paleiskite įrenginį iš naujo, kad kiekviena paslauga pradėtų veikti su atkurtais nustatymais.

> **Atkūrimas kitoje aparatinėje įrangoje**
>
> Licencijos duomenys duomenų bazėje susiję su įrenginiu, iš kurio jie kilę. Atkūrę atsarginę kopiją kitame Raspberry Pi arba SD kortelėje, aktyvinkite licenciją naujame įrenginyje. Atkūrus kopiją, iš jos taip pat perkeliami naudotojai ir slaptažodžiai.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/application-settings/
