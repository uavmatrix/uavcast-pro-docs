# Naudotojai ir prieiga

> Apsaugokite UAVcast-Pro žiniatinklio sąsają administratoriaus prisijungimu, pridėkite naudotojus tik skaitymui, kurie mato telemetriją ir vaizdą, bet negali valdyti drono, ir keiskite ar atstatykite slaptažodžius.

Naujai įdiegtas UAVcast-Pro neturi naudotojų ir prisijungimo: kiekvienas, kuris gali atidaryti žiniatinklio sąsają, turi visas administratoriaus teises. Pridėkite administratoriaus naudotoją, kad įjungtumėte prisijungimą. Po to galite pridėti naudotojus **Tik skaitymui** stebėtojams, klientams ar naudingosios apkrovos operatoriams, kurie turi matyti viską, bet nieko nekeisti. Atidarykite **Valdymas → Naudotojai**.

![Naudotojų puslapis su atidarytu dialogu Pridėti naują naudotoją: naudotojo vardas, slaptažodis, slaptažodžio patvirtinimas ir vaidmens laukai](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Valdymas → Naudotojai su atidarytu dialogu Pridėti naują naudotoją.*

## Įjunkite prisijungimą

1. Eikite į **Naudotojai** ir pasirinkite **Pridėti naudotoją**.
2. Įveskite **Naudotojo vardas** (bent 3 simboliai), **Slaptažodis** (bent 6 simboliai) ir **Patvirtinkite slaptažodį**.
3. Pasirinkite **Sukurti naudotoją**. Pirmasis naudotojas visada yra **Administratorius** (*Pirmasis naudotojas turi būti administratorius*).

Nuo šiol kiekvienas lankytojas mato prisijungimo puslapį. Prisijungimas toje naršyklėje galioja 7 dienas arba tol, kol pasirinksite **Atsijungti** naudotojo meniu šoninės juostos apačioje.

> **Žiniatinklio sąsaja naudoja paprastą HTTP**
>
> Prisijungimo duomenys ir nustatymai perduodami neužšifruoti. Tai tinka jūsų vietiniame tinkle ar [VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/) viduje, bet niekada nenukreipkite žiniatinklio sąsajos prievado į internetą.

## Vaidmenys

| Gali… | **Administratorius** | **Tik skaitymui** |
| --- | --- | --- |
| Matyti puslapius Valdymo skydelis, Duomenų srautai, Skrydžio valdiklis, Skrydžio žemėlapis, Antžeminės stotys ir Kamera | Taip | Taip |
| Žiūrėti gyvą vaizdą ir telemetriją, peržiūrėti skydelius ir įrašus | Taip | Taip |
| Keisti bet kurį nustatymą | Taip | Ne |
| Armuoti, disarmuoti, keisti režimą, paleisti ar išvalyti misijas | Taip | Ne |
| Pradėti ar sustabdyti įrašus | Taip | Ne |
| Atidaryti Modemas, Virtualus privatus tinklas, Dinaminis DNS, Tinklai, Parko valdymas, Naudotojai ir Programa | Taip | Ne (paslėpta) |

Negalite sukurti naudotojo **Tik skaitymui**, kol nėra administratoriaus (*Prieš pridedant naudotojus tik skaitymui, pirmiausia sukurkite administratorių*).

Naudotojai tik skaitymui žiniatinklyje skiriasi nuo jungiklio **Tik skaitymui** antžeminės stoties paskirties vietoje, kuris blokuoja komandas iš antžeminės stoties programos. Žr. [Antžeminės valdymo stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/).

## Keiskite slaptažodį

Pasirinkite **Keisti slaptažodį**, du kartus įveskite **Dabartinis slaptažodis** ir **Naujas slaptažodis**, tada pasirinkite **Atnaujinti slaptažodį**. Slaptažodžiai saugomi kaip bcrypt maišai.

## Ištrinkite naudotoją

Pasirinkite **Ištrinti** naudotojo eilutėje ir patvirtinkite.

- Negalite ištrinti savo paskyros, kol yra kitų naudotojų.
- Ištrynus **paskutinį** naudotoją, prisijungimas vėl išjungiamas: *Ištrynus naudotoją, programa bus atidaryta be autentifikacijos, kol nebus sukurtas naujas naudotojas.*

## Pamiršote administratoriaus slaptažodį

Nuorodos slaptažodžiui atstatyti nėra, nes dronas neturi el. pašto, o slaptažodžio atkūrimas nėra savitarnos paslauga.

- Jei kitas administratorius vis dar gali prisijungti, jis gali ištrinti jūsų naudotoją skiltyje **Naudotojai** ir sukurti jį iš naujo.
- Jei niekas su administratoriaus vaidmeniu negali prisijungti, kreipkitės į palaikymo tarnybą adresu **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Nurodykite savo licencijos raktą (arba el. paštą, kuriuo ją įsigijote), įrenginio serverio pavadinimą arba vardą, kaip jis rodomas **Programa → Licencijų tvarkytuvė → Aktyvinti įrenginiai**, UAVcast-Pro versiją ir ar galite pasiekti įrenginį per SSH.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/users/
