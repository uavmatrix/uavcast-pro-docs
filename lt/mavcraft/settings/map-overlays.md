# Žemėlapio perdangos

> Rodykite oro erdvę, oro uostus, lietaus radarą, vėją ir oro eismą MavCraft GCS žemėlapyje, gaukite nemokamą openAIP raktą ir pasirinkite žymas, krypčių linijas bei planavimo numatytąsias reikšmes.

Šiuose skyriuose skirtuke **Žemėlapis** pasirenkama, kas piešiama ant žemėlapio. Patį žemėlapį žr. [Žemėlapis](https://docs.uavmatrix.com/lt/mavcraft/settings/map/).

## Oro erdvė ir oro uostai

![Skyrius Oro erdvė ir oro uostai: Oro erdvė įjungta, tipai Draudžiama, Ribojama, Pavojinga, Kontroliuojama ir Kita, slėpti virš 1500 m, užpildymas, misijos patikra ir laukas openAIP raktui](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-airspace.webp)

Oro erdvei reikia nemokamo openAIP rakto:

1. Susikurkite paskyrą [openaip.net](https://www.openaip.net/) ir prisijunkite.
2. Atidarykite savo profilį ir eikite į **API clients**.
3. Sukurkite klientą ir nukopijuokite jo **API key**.
4. Įklijuokite jį į **openAIP raktas** ir spustelėkite **Įrašyti**.

Tada pasirinkite, kurių tipų rodyti, ir slėpkite oro erdvę, prasidedančią aukštai virš jūsų, naudodami **Slėpti virš**. **Misijos patikra** Plane įspėja, kai maršrutas kerta oro erdvę arba artėja prie oro uosto.

- **Siųsti, kai žemėlapis juda** įkelia oro erdvę rodomoms šalims ir ją išsaugo skrydžiui be interneto.
- **OpenAir failai** importuoja failą iš jūsų aviacijos institucijos ar klubo. Raktas nereikalingas.
- **Oro uostai**, **Sraigtasparnių aikštelės** ir **Zona aplink oro uostus** raktų nereikia. Vieną kartą spustelėkite **Atnaujinti**, kad atsisiųstumėte oro uostų sąrašą.

> **įspėjimas**
>
> Tai skirta tik planavimui. Prieš skrydį visada patikrinkite oficialius žemėlapius ir NOTAM.

## Orai

![Pirmoji Orų skyriaus dalis: lietaus radaras su šaltiniu, nepermatomumu ir animacija, bei vėjas su aukščiu, stiliumi, tankiu, orų juosta ir prognoze](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-weather-radar.webp)

- **Rodyti lietaus radarą:** paskutinių dviejų valandų lietus, rodomas judančiu vaizdu. **Radaro šaltinis** taip pat gali būti NEXRAD JAV arba jūsų pačių adresas.
- **Rodyti vėją:** vėjas rodomas judančiomis linijomis ar rodyklėmis. **Aukštis: Auto** seka jūsų aparatą.
- **Oro juosta žemėlapyje:** laiko ir aukščio slankikliai tiesiai žemėlapyje.
- **Prognozė:** vėjas iki 12 valandų į priekį.

![Antroji Orų skyriaus dalis: pakilimo vietos apžvalgos vieta, mygtukas Atidaryti apžvalgą, Pridėti orų valdiklį ir Mano ribos vėjui, gūsiams, lietui, perkūnijai, temperatūrai ir Kp indeksui](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-weather-limits.webp)

**Atidaryti apžvalgą** rodo orus jūsų pakilimo vietoje valandą po valandos ir pagal **Mano ribos** palyginimą sako **Galima**, **Atsargiai** arba **Negalima**. Ribas nustatykite pagal savo drono instrukciją.

Vėjo žemėlapiai nemokami nekomerciniam naudojimui. Komerciniai naudotojai skyriaus apačioje įveda savo [Open-Meteo](https://open-meteo.com/en/pricing) raktą.

## Įskiepio sluoksniai

Įskiepiai gali pridėti savo žemėlapio sluoksnių, pavyzdžiui, NOTAM ar laivų eismo. Įdiegę įskiepį, čia matysite jo sluoksnius, kiekvieną su jungikliu. Žr. [Įskiepiai](https://docs.uavmatrix.com/lt/mavcraft/plugins/).

## Telemetrijos juosta

![Skyrius Telemetrijos juosta: Rodyti skrydžio rodinyje įjungta, teksto dydis Įprastas ir langelis kiekvienai reikšmei](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-tele-strip.webp)

Nedidelė kortelė skrydžio rodinyje su svarbiausiais skaičiais. Pasirinkite teksto dydį ir pažymėkite reikšmes, kurių norite.

## Krypčių linijos

![Skyrius Krypčių linijos: jungikliai kursui, nav, maršruto taškui, keliui ir posūkiui su spalvomis, linijos ilgis, vėjo rodyklė, detalės užvedus pelę, aparato piktograma ir piktogramos dydis](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-lines.webp)

Spalvotos linijos rodo, kur nukreiptas aparatas ir kur jis skrenda. **Rodyti legendą** ant žemėlapio uždeda linijų pavadinimus.

Šiame skyriuje taip pat yra **Vėjo rodyklė**, kliūtys iš **artumo** jutiklių, detalės, kurias matote užvedę pelę ant aparato, ir aparato piktogramos dydis bei išvaizda.

| Linija | Spalva | Rodo |
| --- | --- | --- |
| Kursas | Raudona | Kur nukreiptas nosis |
| Nav | Žalia | Kursas, kurio nori autopilotas |
| Maršruto taškas | Oranžinė | Kryptis į dabartinį maršruto tašką |
| Kelias | Juoda | Kur aparatas iš tikrųjų juda |
| Posūkis | Žydra | Kreivė, kuria jis skrenda dabar |

## Aparatų žymos

![Skyrius Aparatų žymos: rodyti nustatyta į Parkas, pasirinkti Pavadinimas, Režimas, Aukštis ir Akumuliatorius, %](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-vehicle-label.webp)

Žyma virš kiekvieno aparato. **Parkas** rodo žymas, kai aparatų yra daugiau nei vienas. Spustelėkite reikšmes, kurių norite žymoje. Čia taip pat rodomos jūsų pačių Lua skriptų reikšmės:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B eismas

![Skyrius ADS-B eismas: Rodyti eismą įjungta, Rodyti demonstracinį eismą, pozyvinis ženklas ir aukštis, eismo šaltinis Tik aparatas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-adsb.webp)

Rodo pilotuojamus orlaivius šalia jūsų. **Eismo šaltinis** nurodo, iš kur jie ateina:

- **Tik aparatas:** ADS-B imtuvas ant drono.
- **Vietinis imtuvas (SBS):** dump1090, readsb ar PiAware jūsų tinkle. Įveskite jo adresą ir prievadą, paprastai `30003`.
- **Internetas:** nemokamas, bet kelias sekundes vėluoja ir turi spragų. Niekada nenaudokite jo, kad išvengtumėte susidūrimo.

**Rodyti demonstracinį eismą** rodo išgalvotus orlaivius, kad pamatytumėte, kaip tai atrodo.

### Planeriai ir artumo įspėjimai

![Planeriai (OGN) su išjungta Rodyti planerius ir paraplanerius, ir artumo įspėjimų atstumai: įspėjimas, kai arčiau nei 1000 m ir 150 m vertikaliai, patarimas, kai arčiau nei 3000 m ir 300 m vertikaliai](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-ogn.webp)

- **Rodyti planerius ir paraplanerius:** prideda FLARM, FANET ir OGN sekiklius iš Open Glider Network per internetą.
- **Įspėjimas, jei arčiau nei** ir **Patarimas, jei arčiau nei:** kaip arti turi būti orlaivis, šonu ir aukščiu, kad būtumėte įspėti. Taip pat gausite įspėjimą, jei jo kryptis per 30 sekundžių priartins jį taip arti.

## Planavimas

![Skyrius Planavimas: numatytasis aukštis 30 m, pakilimo aukštis 10 m, aukščio atskaita Santykinė, tikrinti aukštį išjungta, maršruto taško tipas Tiesus, laikymas, priėmimo spindulys ir skrydžio greitis](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-planning.webp)

Pradinės reikšmės naujiems maršruto taškams [Plane](https://docs.uavmatrix.com/lt/mavcraft/plan/). Jau turimi maršruto taškai nesikeičia.

- **Aukščio atskaita:** nuo ko matuojamas aukštis: namų padėties, jūros lygio ar žemės po aparatu.
- **Tikrinti aukštį:** naujų maršruto taškų aukštis išlieka toks pat virš žemės, net kalvose.
- **Maršruto taško tipas:** **Tiesus** skrenda iš taško į tašką. **Splainas** skrenda sklandžia kreive (ArduCopter ir Rover).
- **Priėmimo spindulys:** 0 reiškia aparato nustatymą.
- **Skrydžio greitis (laikams):** naudojamas tik skrydžio trukmei apskaičiuoti.

## Žymeklio informacija

![Skyrius Žymeklio informacija: langelis Žymeklio informacija įjungtas, padėtis Žymeklis ir koordinatės Dešimtainės](https://docs.uavmatrix.com/lt/img/mavcraft/settings/map-cursor-info.webp)

Nedidelis langelis Plano žemėlapyje su padėtimi ir žemės aukščiu po pele bei atstumu nuo paskutinio maršruto taško ir nuo namų padėties. Jis gali sekti pelę arba likti kampe. **Koordinatės** gali būti dešimtainės, laipsniais, minutėmis ir sekundėmis arba MGRS.

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/map-overlays/
