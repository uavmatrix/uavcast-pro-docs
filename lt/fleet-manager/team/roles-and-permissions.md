# Vaidmenys ir leidimai

> Tikslioji Fleet Manager vaidmenų Savininkas, Administratorius ir Stebėtojas leidimų lentelė: susiejimas, skrydžio komandos, terminalas, misijos, VPN ir komanda.

Fleet Manager turi tris vaidmenis, nustatomus kiekvienai organizacijai. Asmuo vienoje organizacijoje gali būti administratorius, o kitoje – stebėtojas.

| Vaidmuo | Trumpai |
| --- | --- |
| **Savininkas** | Viskas, ką gali administratorius, be to, ištrinti organizaciją ir perduoti nuosavybę. Organizacijoje būna tik vienas savininkas: asmuo, kuris ją sukūrė, arba tas, kam nuosavybė buvo perduota. |
| **Administratorius** | Valdo parką: susieja ir pašalina dronus, siunčia komandas, atidaro terminalą, planuoja ir įkelia misijas, tvarko VPN ir srautų priskyrimus bei valdo komandą. |
| **Stebėtojas** | Tik skaitymui. Mato suvestinę, parką, gyvą žemėlapį, skrydžių istoriją, misijas, tinklą ir komandą, bet nieko negali keisti ar valdyti. |

Naujus narius kviečiama kaip administratorius arba stebėtojas. Savininko vaidmuo perduodamas tik per [Nuosavybės perdavimą](https://docs.uavmatrix.com/lt/fleet-manager/team/#transfer-ownership).

## Leidimų matrica

Matrica sudaryta pagal leidimų taisykles, kurias Fleet Manager taiko serveryje, todėl paslėptas mygtukas nėra vienintelė apsauga.

| Veiksmas | Savininkas | Administratorius | Stebėtojas |
| --- | --- | --- | --- |
| **Parkas ir dronai** |  |  |  |
| Matyti suvestinę, parko sąrašą, drono puslapius ir gyvą žemėlapį | ✓ | ✓ | ✓ |
| Žiūrėti skrydžių istorijos atkūrimą | ✓ | ✓ | ✓ |
| Įrašyti, pervadinti ir ištrinti pavadintus skrydžius | ✓ | ✓ | – |
| Susieti droną (**Susieti įrenginį**) | ✓ | ✓ | – |
| Pervadinti droną, keisti jo spalvą žemėlapyje | ✓ | ✓ | – |
| Pašalinti droną | ✓ | ✓ | – |
| **Komandos** |  |  |  |
| Keisti skrydžio režimą, RTL, Loiter, Ratas | ✓ | ✓ | – |
| Armuoti, disarmuoti, priverstinis armavimas | ✓ | ✓ | – |
| Kalibravimas prieš skrydį | ✓ | ✓ | – |
| Dronui pradėti, sustabdyti ir nuskaityti misijas | ✓ | ✓ | – |
| Paleisti iš naujo arba išjungti borto kompiuterį | ✓ | ✓ | – |
| SSH **Terminalas** drono puslapyje | ✓ | ✓ | – |
| **Atidaryti per tarpinį serverį** (UAVcast-Pro žiniatinklio sąsaja per Fleet Manager) | ✓ | ✓ | – |
| **Misijos** |  |  |  |
| Matyti įrašytas misijas | ✓ | ✓ | ✓ |
| Kurti, redaguoti ir ištrinti misijas | ✓ | ✓ | – |
| **Įkelti į droną** | ✓ | ✓ | – |
| **Tinklas ir VPN** |  |  |  |
| Matyti tinklo puslapį, įrenginius ir srautų priskyrimus | ✓ | ✓ | ✓ |
| Matyti VPN autentifikavimo raktą ir **GCS prisijungimo komandą** | ✓ | ✓ | – |
| Įjungti VPN, generuoti autentifikavimo raktus, **Siųsti į droną** | ✓ | ✓ | – |
| Pervadinti VPN įrenginius, keisti jų tipą ar pašalinti juos | ✓ | ✓ | – |
| Pridėti, pristabdyti ar pašalinti srautų priskyrimus | ✓ | ✓ | – |
| Ištrinti VPN tinklą | ✓ | ✓ | – |
| **Komanda** |  |  |  |
| Matyti narius ir vaidmenis | ✓ | ✓ | ✓ |
| Kviesti narius (kaip administratorius ar stebėtojas) | ✓ | ✓ | – |
| Keisti nario vaidmenį (išskyrus savininko) | ✓ | ✓ | – |
| Pašalinti narius (išskyrus savininką), atšaukti kvietimus | ✓ | ✓ | – |
| Perduoti nuosavybę | ✓ | – | – |
| **Organizacija ir nustatymai** |  |  |  |
| Pervadinti organizaciją, redaguoti jos aprašymą | ✓ | ✓ | – |
| Keisti telemetrijos saugojimo trukmę, šalinti ar ištrinti istoriją | ✓ | ✓ | – |
| Ištrinti organizaciją | ✓ | – | – |
| **Visi** |  |  |  |
| Naudotis FleetBot, kurti ir uždaryti savo palaikymo bilietus | ✓ | ✓ | ✓ |
| Redaguoti savo profilį (UAVmatrix paskyroje) | ✓ | ✓ | ✓ |

> **Administratoriai gali valdyti kitus administratorius**
>
> Administratorius gali kviesti naujus administratorius, pažeminti kitą administratorių iki stebėtojo ir pašalinti kitus administratorius. Administratoriaus vaidmenį suteikite tik tiems, kuriais pasitikite visu parku. Savininko vaidmens administratorius pakeisti negali: tai vienintelis narys, kurio vaidmens administratorius negali keisti.

> **Ką mato stebėtojai**
>
> Stebėtojai mato tuos pačius puslapius, be valdymo elementų. Drono valdymo skydelyje stebėtojas mato gyvą būseną ir žurnalus, tačiau be skrydžio režimo, misijos ar armavimo mygtukų ir be skirtuko **Terminalas**. Skiltyje **Tinklas** stebėtojai nemato VPN autentifikavimo rakto: *VPN autentifikavimo raktą mato tik savininkai ir administratoriai.* Be to, Fleet Manager kiekvieną komandą tikrina serveryje, todėl stebėtojas negali jos išsiųsti kitais būdais.

## Vaidmenų parinkimas verslo parkui

| Asmuo | Siūlomas vaidmuo |
| --- | --- |
| Parko ar operacijų vadovas | Savininkas (vienas asmuo) |
| Piloteliai, technikai, asmuo, kuris susieja naujus orlaivius | Administratorius |
| Klientai, gyvai sekantys savo darbą, vadovybė, auditoriai | Stebėtojas |
| Rangovai, kuriems reikia skraidinti jūsų dronus | Administratorius, pašalinamas baigus darbą |

## Ne vaidmuo: super administratorius

UAVmatrix darbuotojai visose organizacijose turi atskirą palaikymo vaidmenį. Jis naudojamas palaikymo užduotims, pavyzdžiui, [papildomų licencijų el. pašto adresų pridėjimui](https://docs.uavmatrix.com/lt/fleet-manager/licenses/#licenses-bought-with-another-email) paskyrai. Jis nėra jūsų organizacijos dalis ir negali būti priskirtas.

Source: https://docs.uavmatrix.com/lt/fleet-manager/team/roles-and-permissions/
