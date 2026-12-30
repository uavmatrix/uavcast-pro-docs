# UAVcast-Pro licencija neaktyvuojasi

> Ištaisykite klaidas Neteisingas licencijos raktas, Pasiektas didžiausias aktyvacijų skaičius ir Nepavyko aktyvuoti licencijos: raktas, internetas, laisvos vietos ir pakeista įranga.

Raktą įvedate **Programa → Licencijų tvarkytuvė**, paspaudžiate **Patikrinti** ir gaunate klaidą vietoj **Licencija sėkmingai aktyvuota**. Kol įrenginyje nėra aktyvios licencijos, visi puslapiai grąžina jus į **Programa**.

> Dronui aktyvinti reikia UAVcast-Pro licencijos. Įsigykite ją UAVmatrix parduotuvėje.
>
> [Įsigyti UAVcast-Pro](https://uavmatrix.com/lt/checkout) · [Žr. planus ir kainas](https://uavmatrix.com/lt/products)

![Programos puslapis Licencijų tvarkytuvė su licencijos rakto lauku, licencijos duomenimis ir aktyvintų įrenginių lentele](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Programa → Licencijų tvarkytuvė aktyvuotame įrenginyje: licencijos duomenys ir lentelė Aktyvinti įrenginiai, kurioje šis įrenginys pažymėtas kaip Dabartinis.*

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Neteisingas licencijos raktas arba neteisingas licencijos rakto formatas | Klaida rašant, tarpai arba kito produkto raktas | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/#check-1) |
| Pasiektas didžiausias aktyvacijų skaičius | Visos įrenginių vietos pagal raktą jau užimtos | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/#check-2) |
| Veikė anksčiau, bet po naujos SD kortelės ar plokštės vėl prašo aktyvinti | Įrenginys laikomas nauju | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/#check-3) |
| Nepavyko aktyvuoti licencijos arba nieko neįvyksta | Nėra interneto arba neteisingas laikas įrenginyje | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/#check-4) |
| Negalima prisijungti prie licencijų paslaugos | UAVcast-Pro fono paslauga neveikia | [Patikra 5](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/#check-5) |
| Licencijos būsena: Baigėsi | Terminuota licencija baigėsi | [Patikra 6](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/#check-6) |

## 1 patikra: pats raktas

1. Nukopijuokite raktą iš užsakymo laiško ar savo paskyros [uavmatrix.com](https://uavmatrix.com/) ir įklijuokite į lauką **Licencijos raktas**. Rankiniu būdu įvedant dažniausiai daromos klaidos.
2. Įsitikinkite, kad prieš raktą ir po jo nėra tarpų.
3. Paspauskite **Patikrinti**.

## 2 patikra: įrenginio vietos atlaisvinimas

Kiekviena licencija leidžia tam tikrą įrenginių skaičių (**Leidžiami įrenginiai**). Kai **Likę įrenginiai** yra 0, aktyvavimas nepavyksta su klaida **Pasiektas didžiausias aktyvacijų skaičius. Pirma deaktyvuokite kitą įrenginį arba atnaujinkite licenciją.**

1. Bet kuriame įrenginyje, kuriame licencija aktyvi, atidarykite **Programa → Licencijų tvarkytuvė → Aktyvinti įrenginiai**.
2. Raskite įrenginį, kurio nebenaudojate, ir paspauskite **Išregistruoti**. Vieta iš karto atlaisvinama.
3. Aktyvuokite naują įrenginį.

Jei nepasiekiate nė vieno aktyvuoto įrenginio, susisiekite el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, nurodydami licencijos raktą, ir jie gali atlaisvinti vietą. Norėdami pridėti vietų, įsigykite daugiau įrenginių šiai licencijai [uavmatrix.com](https://uavmatrix.com/).

## 3 patikra: pakeitėte SD kortelę ar plokštę

Licencija susieta su įranga, įskaitant saugyklos įrenginį. Nauja SD kortelė, naujas SSD ar nauja plokštė laikoma nauju įrenginiu ir užima naują vietą. Senąjį įrašą lentelėje **Aktyvinti įrenginiai** išregistruokite prieš perkeldami arba po perkėlimo, kaip nurodyta 2 patikroje. **Ši licencija jau aktyvuota šiame įrenginyje** nėra klaida: raktas čia jau buvo aktyvus.

## 4 patikra: interneto prieiga ir laikas

Aktyvavimas kreipiasi į UAVmatrix licencijų serverį per HTTPS (prievadas 443), todėl įrenginiui tuo metu reikia veikiančio interneto.

1. Įrenginyje paleiskite `curl -I https://uavmatrix.com`. Turėtumėte gauti HTTP atsakymą, o ne laiko viršijimą.
2. Jei naudojate mobilųjį modemą, patikrinkite, ar jis iš tikrųjų turi internetą: [4G modemas prijungtas, bet interneto nėra](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/).
3. Patikrinkite datą komanda `date`. Įrenginys su neteisingu laikrodžiu negali atidaryti HTTPS ryšių. Plokštės be realaus laikrodžio laiką nustato iš interneto po paleidimo, todėl palaukite minutę po įjungimo ir bandykite dar kartą.

## 5 patikra: negalima prisijungti prie licencijų paslaugos

Šis pranešimas reiškia, kad žiniatinklio sąsaja negali pasiekti UAVcast-Pro fono paslaugos, o ne interneto. Paleiskite ją iš naujo ir bandykite dar kartą:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Jei ji nelieka būsenoje **active (running)**, [surinkite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **Licencijų tvarkytuvė**.

## 6 patikra: pasibaigusi licencija

Licencijos duomenyse rodomi **Licencijos būsena:** ir **Galiojimo pabaigos data:**. Pasibaigusią licenciją reikia pratęsti [uavmatrix.com](https://uavmatrix.com/).

> **64 bitų operacinė sistema**
>
> UAVcast-Pro v6 veikia tik 64 bitų OS. Jei jau čia atėjote, OS tinka; 32 bitų OS diegimo programa jau sustoja su *No installation candidate*.

## Problema išlieka

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **Licencijų tvarkytuvė**. Juose yra licencijos serverio atsakymo kodas, pavyzdžiui, `code 550`, kai laisvų vietų nėra. Siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kartu su savo rakto pirmais ir paskutiniais keturiais simboliais.

Naudojate Fleet Manager? Licencija, kuri aktyvuojasi normaliai, gali būti atmesta susiejant. Žr. [Susiejimo kodas netinkamas arba pasibaigęs](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/).

Susiję: [Aktyvinkite licenciją](https://docs.uavmatrix.com/lt/get-started/license-activation/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/
