# Susiejimas su Fleet Manager

> Prijunkite droną su UAVcast-Pro prie UAVmatrix Fleet Manager: gaukite susiejimo kodą drone, įveskite jį Fleet Manager, patikrinkite ryšį, pervardykite arba atsieskite.

Susiejimas prijungia droną su UAVcast-Pro prie jūsų organizacijos [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/) – debesies programos jūsų parkui. Susiejus, dronas palaiko sertifikatu patvirtintą, šifruotą ryšį su Fleet Manager ir pats prisijungia iš naujo po paleidimo iš naujo ar tinklo pakeitimo. Susiejimą pradedate drone, o baigiate Fleet Manager. Tai trunka apie dvi minutes.

## Prieš pradedant

- UAVcast-Pro su **aktyvinta licencija** drone. Be jos susiejimas atmetamas (*Nerasta galiojanti licencija. Pirmiausia aktyvinkite licenciją.*).
- **Administratorius** UAVcast-Pro. **Parko valdymas** paslėptas naudotojams tik skaitymui.
- Fleet Manager paskyra su **Savininkas** arba **Administratorius** vaidmeniu organizacijoje. Drono licencija turi priklausyti organizacijos nariui.
- Internetas drone, o išeinantis TCP **8883** (MQTT per TLS) ir HTTPS (443) ryšys turi būti leidžiamas.

## Susiekite droną

1. Drono žiniatinklio sąsajoje eikite į **Valdymas → Parko valdymas**.
2. Pasirinkite **Prisijungti prie Fleet Manager**. Dronas paprašo Fleet Manager kodo ir parodo **Susiejimo kodas** su laiko skaičiavimu **Baigiasi po**, tada *Laukiama, kol Manager patvirtins susiejimą...*.
3. Kitoje kortelėje prisijunkite prie [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) ir eikite į **Parkas → Susieti įrenginį**.
4. Įveskite kodą iš drono ir patvirtinkite įrenginio duomenis (serverio pavadinimą, architektūrą, UAVcast-Pro versiją), kad jie sutaptų su droną, kuris yra prieš jus.
5. Baikite žingsnius Fleet Manager (VPN pasirinkimas ir pavadinimas).
6. Grįžę prie drono, puslapis persijungia į **Parko ryšys** su būsena **Prisijungta**.

![Kortelė su mygtuku Prisijungti prie Fleet Manager, dronas dar nesusietas](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Valdymas → Parko valdymas drone, kuris dar nesusietas. Pasirinkus Prisijungti prie Fleet Manager, ši kortelė pakeičiama 8 skaitmenų Susiejimo kodu ir jo laiko skaičiavimu Baigiasi po.*

> **Kodas galioja 5 minutes**
>
> Jei jis baigiasi, kol jį įvedate, dar kartą pasirinkite **Prisijungti prie Fleet Manager**, kad gautumėte naują kodą.

Fleet Manager pusė, įskaitant organizacijas, VPN ir tai, ką daryti su droną, kai jis jau parke, aprašyta [Pirmojo drono pridėjimas prie Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/).

## Po susiejimo

Kortelėje **Parko ryšys** rodoma:

| Laukas | Reikšmė |
| --- | --- |
| **Prisijungta** / **Atjungta** | Ar dronas šiuo metu bendrauja su Fleet Manager. |
| **Įrenginio pavadinimas** | Pavadinimas, rodomas Fleet Manager. Redaguokite jį čia arba Fleet Manager. *Valdo Fleet Manager* reiškia, kad pavadinimas nustatytas ten. |
| **Serverio pavadinimas**, **Įrenginio ID** | Kaip Fleet Manager identifikuoja šį droną. |
| **Manager URL** | Fleet Manager egzempliorius, su kuriuo dronas susietas. |
| **Paskutinis prisijungimas** | Kada dronas paskutinį kartą pasiekė Fleet Manager. |

Fleet Manager iš drono gauna gyvą telemetriją (padėtį, akumuliatorių, GPS, skrydžio būseną), UAVcast-Pro sistemos būseną ir nuotolinį paslaugų valdymą. Antžeminės stoties paskirties vietos, kurias Fleet Manager sukuria per srautų susiejimus, rodomos puslapyje [Antžeminės valdymo stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) su debesies piktograma.

Vėliau droną prie savo organizacijos VPN galite prijungti skirtuke **Fleet Manager** puslapyje [Virtualus privatus tinklas](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/).

## Atsiejimas

1. Eikite į **Valdymas → Parko valdymas**.
2. Pasirinkite **Atjungti nuo parko** ir patvirtinkite.

Tai pašalina susiejimą ir drono sertifikatus. Norėdami vėl naudoti droną Fleet Manager, susiekite jį iš naujo su nauju kodu. Taip pat pašalinkite droną iš parko Fleet Manager, kad jis nelikų sąraše kaip neprisijungęs.

## Trikčių šalinimas

| Simptomas | Patikrinkite |
| --- | --- |
| *Nerasta galiojanti licencija. Pirmiausia aktyvinkite licenciją.* | Aktyvinkite licenciją puslapyje **Programa**. Žr. [Licencijos aktyvinimas](https://docs.uavmatrix.com/lt/get-started/license-activation/). |
| Fleet Manager sako, kad licencija nepriklauso organizacijos nariui | Licencija nupirkta el. pašto adresu, kuris nėra organizacijos narys. Pridėkite tą el. paštą Fleet Manager (žr. [Licencijos](https://docs.uavmatrix.com/lt/fleet-manager/licenses/)) arba pakvieskite tą paskyrą į organizaciją. |
| Kodas baigėsi | Dar kartą pasirinkite **Prisijungti prie Fleet Manager**. |
| Susieta, bet būsena lieka **Atjungta** | Dronas negali pasiekti Fleet Manager per TCP 8883. Kai kurie tinklai tai blokuoja. Patikrinkite drono interneto ryšį ir ugniasienę. |

Daugiau pagalbos: [Netinkamas susiejimo kodas](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/) ir [Dronas neprisijungęs prie Fleet Manager](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/
