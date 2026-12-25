# Fleet Manager susiejimo kodas netinkamas arba pasibaigęs

> Ištaisykite klaidas Netinkamas susiejimo kodas, Šio susiejimo kodo galiojimas baigėsi ir Licencija nepriklauso nė vienam šios organizacijos nariui susiejant droną su Fleet Manager.

Įvedėte UAVcast-Pro kodą Fleet Manager vedlyje **Susieti įrenginį**, ir jis buvo atmestas.

Susiejimas veikia taip: **UAVcast-Pro parodo kodą, o jūs jį įvedate Fleet Manager**. Kodą sudaro 8 skaitmenys, o galioja jis 5 minučių.

![Fleet Manager susiejimo vedlys su klaidos pranešimu Šio susiejimo kodo galiojimas baigėsi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager atmeta kodą: klaida rodoma pranešimu ties žingsniu Susiejimo kodas, čia – Šio susiejimo kodo galiojimas baigėsi.*

| Klaida Fleet Manager | Priežastis | Ką daryti |
| --- | --- | --- |
| **Susiejimo kodą turi sudaryti 8 skaitmenys** / **Įveskite tinkamą 8 skaitmenų kodą** | Per mažai skaitmenų arba yra raidžių | [1 patikra](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/#check-1) |
| **Netinkamas susiejimo kodas** | Klaida rašant arba kodo niekada nebuvo | [1 patikra](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/#check-1) |
| **Šio susiejimo kodo galiojimas baigėsi** | Praėjo daugiau nei 5 minutės | [2 patikra](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/#check-2) |
| **Šis susiejimo kodas jau panaudotas** | Kodas jau buvo panaudotas vieną kartą | [2 patikra](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/#check-2) |
| **Licencija nepriklauso nė vienam šios organizacijos nariui** | Drono licencija priklauso paskyrai ne iš organizacijos | [3 patikra](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/#check-3) |
| **Neteisingas licencijos raktas** / **Licencijos galiojimas baigėsi** / **Už licenciją grąžinti pinigai** | Drono licencija parduotuvėje negalioja | [4 patikra](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/#check-4) |
| **Šis dronas jau susietas su organizacija** | Dronas susietas su kita organizacija | [5 patikra](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/#check-5) |
| **Per daug bandymų. Palaukite minutę ir bandykite dar kartą.** | Ribojimas po kelių bandymų | Palaukite minutę |

## 1 patikra: įveskite dabartinį kodą

1. Programoje UAVcast-Pro eikite į **Parko valdymas** ir paspauskite **Prisijungti prie Fleet Manager**.
2. Nukopijuokite 8 skaitmenis, rodomus po **Susiejimo kodas**.
3. Fleet Manager eikite į **Parkas → Susieti įrenginį**, pasirinkite organizaciją ir įveskite kodą lauke **Įveskite susiejimo kodą**.

## 2 patikra: gaukite naują kodą

Kodas galioja 5 minučių ir veikia tik vieną kartą. Kai **Baigiasi po** pasiekia nulį, UAVcast-Pro vėl paspauskite **Prisijungti prie Fleet Manager** ir gausite naują kodą. Jei UAVcast-Pro apskritai negali gauti kodo, rodomas pranešimas *Unable to connect to Fleet Manager. Please check your internet connection.*: pirmiausia ištaisykite drono interneto ryšį.

## 3 patikra: licencija priklauso asmeniui ne iš organizacijos

Fleet Manager priima droną tik tada, kai UAVcast-Pro licenciją nusipirko organizacijos, į kurią susiejate, narys. Atitiktis nustatoma pagal parduotuvės paskyros, kuriai priklauso licencija, el. pašto adresą.

Ištaisykite vienu iš šių būdų:

- Pakvieskite licenciją nusipirkusią paskyrą į organizaciją (**Komanda**), tada susiekite iš naujo.
- Susiekite į organizaciją, kurios nariu yra licencijos savininkas.
- Jei licenciją nusipirkote kitu savo el. pašto adresu, paprašykite **[support@uavmatrix.com](mailto:support@uavmatrix.com)** pridėti tą adresą kaip licencijos el. paštą prie jūsų Fleet Manager naudotojo.

Žr. [Licencijos Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/licenses/).

## 4 patikra: licencija negalioja

Drone atidarykite **Programa → Licencijų tvarkytuvė** ir patikrinkite **Licencijos būsena**. Pasibaigusią ar grąžintą licenciją reikia atnaujinti [uavmatrix.com](https://uavmatrix.com/). Jei UAVcast-Pro pats neturi aktyvios licencijos, jis negali prašyti kodo (*No valid license found. Please activate your license first.*): žr. [Licencija neaktyvuojasi](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/).

## 5 patikra: dronas jau susietas kitur

Dronas priklauso vienai organizacijai. Norėdami jį perkelti, pirmiausia pašalinkite jį iš senosios organizacijos. Susiejimas iš naujo į tą pačią organizaciją leidžiamas ir išsaugo drono istoriją. Žr. [Drono pašalinimas ar perkėlimas](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/).

## Susiejimas vis dar atmetamas

Siųskite tikslų klaidos tekstą, drono pavadinimą (hostname) ir organizacijos pavadinimą el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Susiję: [Fleet Manager susiejimas UAVcast-Pro](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/) · [Pirmojo drono susiejimas](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/
