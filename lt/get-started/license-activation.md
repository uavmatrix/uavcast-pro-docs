# Licencijavimas ir aktyvinimas

> Kaip nusipirkti UAVcast-Pro licenciją, aktyvinti ją ant drono, patikrinti įrenginių vietas, pratęsti ją ir perkelti į naują Raspberry Pi ar SD kortelę išregistravus seną įrenginį.

UAVcast-Pro kiekvienam dronui reikia aktyvuoto licencijos rakto. Licenciją nusipirkite UAVmatrix parduotuvėje, įklijuokite raktą į **Programa → Licencijų tvarkytuvė** ant drono ir pasirinkite **Patikrinti**. Kiekviena licencija turi tam tikrą įrenginių vietų skaičių. Aktyvavus droną, naudojama viena vieta; išregistravus droną, vieta atlaisvinama kitam dronui.

> Dronui aktyvinti reikia UAVcast-Pro licencijos. Įsigykite ją UAVmatrix parduotuvėje.
>
> [Įsigyti UAVcast-Pro](https://uavmatrix.com/lt/checkout) · [Žr. planus ir kainas](https://uavmatrix.com/lt/products)

## Licencijos įsigijimas

Licencijos parduodamos adresu [uavmatrix.com/products](https://uavmatrix.com/products/). Kiekvienoje licencijoje yra viso jos galiojimo laikotarpio naujinimai ir [Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/), įskaitant VPN, per kurį pasiekiate droną per 4G.

| Planas | Įrenginių vietos | Galioja |
| --- | --- | --- |
| Basic | 1 | 1 metus |
| Silver | 2 | 1 metus |
| Gold | 4 | 2 metus |

Parduotuvės puslapyje visada rodomi dabartiniai planai ir kainos. Bandomosios licencijos nėra.

Sumokėjus gausite užsakymo patvirtinimo el. laišką su **licencijos raktu** – penkiomis grupėmis po keturis simbolius.

Raktas taip pat yra jūsų parduotuvės paskyroje skiltyje **Licencijos** kartu su įrenginių vietomis ir galiojimo pabaigos data.

> **Licencijos laikotarpis prasideda nuo pirmo aktyvinimo**
>
> Licencija, nupirkta šiandien ir aktyvinta kitą mėnesį, pasibaigs vieną laikotarpį nuo aktyvinimo datos, o ne nuo pirkimo datos.

## Licencijos aktyvinimas ant drono

Aktyvinimo metu dronui reikia interneto ryšio (Wi-Fi, Ethernet ar modemu).

1. Atidarykite UAVcast-Pro žiniatinklio sąsają. Neaktyvuotas įrenginys visada atsidaro puslapyje **Programa**.
2. Skiltyje **Licencijų tvarkytuvė** įklijuokite raktą į lauką **Įveskite licencijos raktą**.
3. Pasirinkite **Patikrinti**. Pamatysite *License activated successfully*, o likusi šoninės juostos dalis atsirakins.

![UAVcast-Pro licencijų tvarkytuvė, rodanti aktyvią licenciją su registruotu pavadinimu, leidžiamais ir likusiais įrenginiais, galiojimo pabaigos data ir aktyvintų įrenginių lentelę](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Programa → Licencijų tvarkytuvė po aktyvinimo. Dabartinis įrenginys lentelėje „Aktyvinti įrenginiai“ pažymėtas kaip Dabartinis.*

**Licencijos duomenys** rodo:

| Laukas | Reikšmė |
| --- | --- |
| **Registruotas pavadinimas** | Parduotuvės paskyra, kuriai priklauso licencija. |
| **Licencijos būsena** | **Aktyvi**, **Neaktyvi** arba **Baigėsi**. |
| **Leidžiami įrenginiai** | Visos įrenginių vietos. |
| **Likę įrenginiai** | Laisvos vietos. |
| **Aktyvinimo data** / **Galiojimo pabaigos data** | Kada prasidėjo ir baigiasi licencijos laikotarpis. |

**Aktyvinti įrenginiai** rodo visus šios licencijos dronus su **Įrenginio pavadinimas**, **Serverio pavadinimas** ir **Aktyvinimo data**. Dronas, prie kurio esate, pažymėtas **Dabartinis**. Pasirinkite **Redaguoti**, kad įrenginiui suteiktumėte pažįstamą pavadinimą.

### Aktyvinimo klaidos

| Pranešimas | Ką daryti |
| --- | --- |
| *Maximum activations reached. Please deactivate another device first or upgrade your license.* | Visos vietos užimtos. [Išregistruokite įrenginį](https://docs.uavmatrix.com/lt/get-started/license-activation/#unregister-a-device) arba pridėkite vietų. |
| *Invalid license key* | Patikrinkite, ar nėra klaidų ar papildomų tarpų. Raktą nukopijuokite iš savo parduotuvės paskyros. |
| *License already activated on this device* | Nieko daryti nereikia. Šis įrenginys jau turi vietą (pavyzdžiui, po iš naujo įdiegimo su ta pačia SD kortele). |
| *Network error! Could not fetch license details…* | Įrenginys neturi interneto. Patikrinkite skiltį **Tinklai** ir bandykite dar kartą. |

## Kaip tikrinama licencija

- Dronas licenciją tikrina UAVmatrix licencijų serveryje kas **4 valandas**.
- Jei serveris nepasiekiamas, dronas išlaiko paskutinę žinomą būseną. Galite skristi visiškai be interneto ryšio; kol esate neprisijungę, niekas neužrakinama.
- Įrenginys identifikuojamas pagal procesoriaus serijos numerį ir įkrovimo disko (SD kortelės ar SSD) serijos numerį. Iš naujo įdiegus UAVcast-Pro tame pačiame Pi ir toje pačioje kortelėje, tapatybė ir vieta išlieka. Nauja SD kortelė ar SSD laikoma **nauju įrenginiu**.
- Licencijos duomenys drone šifruojami pagal tą tapatybę, todėl [duomenų bazės atsarginė kopija](https://docs.uavmatrix.com/lt/uavcast-pro/application-settings/#database), atkurta ant kitos aparatinės įrangos, reikalauja licencijos aktyvinimo iš naujo.

## Įrenginio išregistravimas

Išregistravus vieta iš karto atlaisvinama. Galite išregistruoti **bet kurį** licencijos įrenginį iš **bet kurio** drono, kuriame licencija aktyvi, o ne tik to drono, prie kurio esate.

1. Eikite į **Programa → Licencijų tvarkytuvė → Aktyvinti įrenginiai**.
2. Raskite įrenginį ir pasirinkite **Išregistruoti**. Pamatysite *Device unregistered successfully*.

Jei išregistruojate droną, su kuriuo dirbate, jis tampa neturintis licencijos, o žiniatinklio sąsaja užrakinama ties puslapiu **Programa**, kol vėl neaktyvinsite rakto.

> **Parduotuvėje išregistruoti negalima**
>
> Parduotuvė rodo registruotus įrenginius, bet jų pašalinti negali. Išregistruokite juos iš UAVcast-Pro vieno iš licencijos įrenginių. Jei visi licencijos įrenginiai pamesti ar ištrinti, parašykite palaikymo tarnybai adresu [support@uavmatrix.com](mailto:support@uavmatrix.com) su savo licencijos raktu.

## Licencijos perkėlimas į naują aparatinę įrangą

Naudokite, kai keičiate Pi, pakeičiate SD kortelę ar perkeliate įrenginį iš bandymų stendo į orlaivį.

1. Ant **senojo** įrenginio eikite į **Programa → Licencijų tvarkytuvė** ir pasirinkite **Išregistruoti** šalia jo. Tai atlikite prieš valydami kortelę.
2. Įdiekite UAVcast-Pro naujoje aparatinėje įrangoje. Žr. [Diegimas](https://docs.uavmatrix.com/lt/get-started/installation/).
3. Aktyvinkite tą patį raktą naujame įrenginyje.

Jei senas įrenginys sugedęs, išregistruokite jį iš kito tos pačios licencijos drono arba kreipkitės į palaikymo tarnybą.

## Pratęsimas ar atnaujinimas

Iš savo parduotuvės paskyros atidarykite licenciją ir pasirinkite **Atnaujinimo parinktys**:

- **Pratęsti prenumeratą** prideda dar vieną laikotarpį. Jei licencija dar galioja, naujas laikotarpis pridedamas prie dabartinės galiojimo pabaigos datos; jei ji jau baigėsi, laikotarpis prasideda pratęsimo dieną. Raktas lieka tas pats.
- **Pridėti įrenginių** prideda licencijai vietų. Pasibaigusią licenciją pirmiausia reikia pratęsti.
- **Pakelti planą** perkelia licenciją į planą su daugiau vietų.

Dronas naują galiojimo pabaigos datą ir vietas gaus kitos patikros metu, per 4 valandas. Norėdami atnaujinti iš karto, **Licencijų tvarkytuvėje** pasirinkite **Keisti**, įveskite tą patį raktą ir pasirinkite **Patikrinti**.

## Kai licencija pasibaigia

> **Pasibaigusi licencija užrakina UAVcast-Pro**
>
> Pasibaigus licencijai, UAVcast-Pro nebegalima naudoti nė viename iš jos dronų. Ji toliau neveikia įdiegtoje versijoje.

Kai licencijos serveris praneša, kad licencija pasibaigusi, dronas pažymi save kaip neturintį licencijos: žiniatinklio sąsaja atsidaro tik puslapyje **Programa**, o telemetrija, vaizdas, NTRIP ir dinaminis DNS sustoja kitą kartą paleidus jų paslaugas. Kad nebūtų prastovų, pratęskite licenciją prieš galiojimo pabaigos datą, o norėdami ją atrakinti, ant drono iš naujo patikrinkite raktą (arba palaukite kitos patikros, per 4 valandas).

## Licencijos ir Fleet Manager

Fleet Manager įeina į UAVcast-Pro licenciją ir naudoja tą pačią licenciją. Droną galima susieti su organizacija tik tuo atveju, jei jo licencija priklauso tos organizacijos nariui. Jei licenciją įsigijote su kitu el. pašto adresu, nei tuo, kuriuo prisijungiate prie Fleet Manager, pridėkite tą el. pašto adresą Fleet Manager (žr. [Licencijos programoje Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/licenses/)). Žr. [Drono susiejimas su Fleet Manager](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/).

Aktyvinimo problemos: žr. [Licencijos aktyvinimas nepavyko](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/lt/get-started/license-activation/
