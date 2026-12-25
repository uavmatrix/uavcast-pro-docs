# Duomenų srautai

> Kurkite UAVcast-Pro duomenų srautų skydelius su diagramomis, rodyklėmis ir plytelėmis bet kuriam MAVLink laukui ar NAMED_VALUE_FLOAT jutiklio reikšmei, su ribomis, istorija ir JSON importu bei eksportu.

Duomenų srautai leidžia kurti savo gyvus telemetrijos skydelius. Pridėkite skaitines plyteles, linijines diagramas, rodykles, juostas ir būsenos lemputes bei susiekite kiekvieną su bet kuria MAVLink reikšme, kurią siunčia skrydžio valdiklis, arba su bet kuriuo `NAMED_VALUE_FLOAT` signalu iš jutiklio ar [injektoriaus](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/injectors/). Skydeliai saugomi drone, todėl visi, kurie atidaro žiniatinklio sąsają, mato tuos pačius skydelius. Atidarykite **Duomenų srautai** šoninėje juostoje.

Tipiniai naudojimo atvejai: naudingosios apkrovos operatoriaus ekranas su jutiklių rodmenimis, LTE ryšio skydelis su RSRP ir SINR arba akumuliatoriaus ir maitinimo skydelis ilgiems skrydžiams.

![Duomenų srautų puslapis: dar nėra skydelių ir mygtukas Sukurti skydelį](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Duomenų srautai prieš pirmą skydelį: Sukurti skydelį sukuria jį.*

## Sukurkite skydelį

1. Pasirinkite **Sukurti skydelį** (arba **Naujas skydelis**, jei jau turite), įveskite **Pavadinimas** ir pasirinkite **Sukurti**.
2. Pasirinkite **Redaguoti**, kad įjungtumėte redagavimo režimą, tada **Pridėti elementą** ir pasirinkite tipą.
3. Skirtuke **Šaltinis** ieškokite signalo ir pasirinkite jį. Žalias taškas reiškia, kad mėginiai ateina.
4. Pavadinimą, vienetus ir skaitmenis nustatykite skirtuke **Rodymas**, ribas ir spalvų slenksčius – skirtuke **Diapazonas**, o diagramos parinktis – skirtuke **Diagrama**. Pasirinkite **Įrašyti**.
5. Tempkite ir keiskite elementų dydį, tada pasirinkite **Baigti**.

Skydelius kurti ir redaguoti gali tik administratoriai. Naudotojai tik skaitymui gali juos peržiūrėti.

## Valdiklių tipai

| Tipas | Rodo |
| --- | --- |
| **Skaitinė plytelė** | Dabartinę reikšmę didelėmis raidėmis, su pasirenkamu priesagos ar priešdėlio tekstu. |
| **Mini grafikas** | Mažą tendencijos liniją po reikšme. |
| **Linijinė diagrama** | Vieną ar kelis signalus per laiko intervalą. |
| **Rodyklė** | Reikšmę apvalioje skalėje su spalvotomis ribomis. |
| **Juostinis indikatorius** | Reikšmę kaip juostą tarp mažiausios ir didžiausios reikšmės. |
| **Būsena** | Spalvotą būseną pagal ribas, pavyzdžiui, OK / įspėjimas / pavojus. |
| **Pavadintų reikšmių lentelė** | Visus `NAMED_VALUE_FLOAT` signalus su **Reikšmė**, **Senumas** ir **Šalt.**. **Filtras** priima dalinį tekstą arba `*.glob` šabloną. |

Valdiklis rodo **Pasenę**, kai 5 sekundes nebuvo gauto nė vieno mėginio, ir *Mėginių dar nėra*, kai signalas dar niekada nebuvo matytas.

## Signalai

- **MAVLink laukai**: kiekvienas skaitinis laukas, kurį siunčia skrydžio valdiklis (orientacija, VFR HUD, akumuliatorius, GPS, namų padėtis, RTK, failsafe, heartbeat signalas ir būsenos reikšmės), rodomas automatiškai, su suprantamais pavadinimais ir vienetais, kai jie žinomi.
- **Pavadintos reikšmės**: `NAMED_VALUE_FLOAT` signalai, rodomi kaip `NAME@sysid:compid`, pavyzdžiui, `LTE_RSRP@1:194`.

Galite įvesti signalą, kuris dar nesiunčia, ir paspausti Enter, kad jį pridėtumėte. Taip skydelį galite paruošti dar prieš prijungdami jutiklį. Pasirinkto šaltinio pieštuko piktograma leidžia jam suteikti rodomą pavadinimą.

## Diagramos parinktys

| Parinktis | Reikšmės |
| --- | --- |
| **Langas** | **1 min**, **5 min**, **15 min**, **1 val.** arba **Pasirinktinis (sekundėmis)** |
| **Kreivė** | **Tiesinė**, **Glotni (monotoninė)**, **Laiptinė**, **Laiptai prieš**, **Laiptai po**, **Bazinis splainas** |
| Kita | **Rodyti legendą**, **Rodyti tinklelį**, **Linijos storis**, **Ploto užpildymas**, **Rodyti duomenų taškus**, **Slenksčių orientyrinės linijos**, **Y ašies etiketė** |

## Istorija

UAVcast-Pro drone saugo trumpą kiekvieno signalo istoriją (iki 3600 mėginių vienam signalui, maždaug valandą esant 1 Hz dažniui), todėl diagramos užpildomos iš karto atidarius skydelį, net perkrovus puslapį.

## Dalinkitės skydeliais

- **Eksportuoti JSON** nukopijuoja skydelį į iškarpinę.
- **Importuoti JSON** sukuria skydelį iš įklijuoto JSON. Naudokite tai, kad nukopijuotumėte skydelį į kitą droną.
- **Dubliuoti** ir **Pervadinti** yra įrankių juostoje; **Ištrinti** pašalina skydelį ir jo elementus.
- **Visas ekranas** paslepia kitą sąsajos dalį, kad skydelis tiktų atskiram monitoriui.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/data-streams/
