# Uloge i dozvole

> Tačna matrica dozvola za uloge Vlasnik, Admin i Posmatrač u aplikaciji Fleet Manager: uparivanje, komande letenja, terminal, misije, VPN i tim.

Fleet Manager ima tri uloge, podešene po organizaciji. Osoba može biti Admin u jednoj organizaciji, a Posmatrač u drugoj.

| Uloga | Ukratko |
| --- | --- |
| **Vlasnik** | Sve što može Admin, plus brisanje organizacije i prenos vlasništva. Tačno jedan po organizaciji: osoba koja ju je napravila ili ona kojoj je vlasništvo preneto. |
| **Admin** | Vodi flotu: uparuje i uklanja dronove, šalje komande, otvara terminal, planira i otprema misije, upravlja VPN-om i dodelama strimova, i upravlja timom. |
| **Posmatrač** | Samo za čitanje. Vidi kontrolnu tablu, flotu, mapu uživo, istoriju letova, misije, mrežu i tim, ali ne može ništa da menja ni da komanduje. |

Novi članovi se pozivaju kao Admin ili Posmatrač. Uloga vlasnika menja nosioca samo preko opcije [Prenesi vlasništvo](https://docs.uavmatrix.com/sr/fleet-manager/team/#transfer-ownership).

## Matrica dozvola

Matrica dolazi iz pravila o dozvolama koje Fleet Manager primenjuje na serveru, pa sakriveno dugme nikada nije jedina prepreka.

| Radnja | Vlasnik | Admin | Posmatrač |
| --- | --- | --- | --- |
| **Flota i dronovi** |  |  |  |
| Vidi kontrolnu tablu, spisak flote, stranice dronova i mapu uživo | ✓ | ✓ | ✓ |
| Gleda reprodukciju istorije letova | ✓ | ✓ | ✓ |
| Čuva, preimenuje i briše imenovane letove | ✓ | ✓ | – |
| Upari dron (**Upari uređaj**) | ✓ | ✓ | – |
| Preimenuje dron, menja mu boju na mapi | ✓ | ✓ | – |
| Uklanja dron | ✓ | ✓ | – |
| **Komande** |  |  |  |
| Menja režim leta, RTL, Loiter, Krug | ✓ | ✓ | – |
| Armovanje, disarmovanje, prisilno armovanje | ✓ | ✓ | – |
| Kalibracija pre leta | ✓ | ✓ | – |
| Pokreće, prekida i čita misije na dronu | ✓ | ✓ | – |
| Ponovo pokreće ili isključuje prateći računar | ✓ | ✓ | – |
| SSH **Terminal** na stranici drona | ✓ | ✓ | – |
| **Otvori preko proksija** (veb-interfejs UAVcast-Pro preko aplikacije Fleet Manager) | ✓ | ✓ | – |
| **Misije** |  |  |  |
| Vidi sačuvane misije | ✓ | ✓ | ✓ |
| Pravi, menja i briše misije | ✓ | ✓ | – |
| **Otpremi na dron** | ✓ | ✓ | – |
| **Mreža i VPN** |  |  |  |
| Vidi stranicu Mreža, uređaje i dodele strimova | ✓ | ✓ | ✓ |
| Vidi VPN ključ za autentifikaciju i **Komanda za povezivanje GCS-a** | ✓ | ✓ | – |
| Uključuje VPN, generiše ključeve za autentifikaciju, **Pošalji na dron** | ✓ | ✓ | – |
| Preimenuje, menja tip ili uklanja VPN uređaje | ✓ | ✓ | – |
| Dodaje, pauzira ili uklanja dodele strimova | ✓ | ✓ | – |
| Briše VPN mrežu | ✓ | ✓ | – |
| **Tim** |  |  |  |
| Vidi članove i uloge | ✓ | ✓ | ✓ |
| Poziva članove (kao Admin ili Posmatrač) | ✓ | ✓ | – |
| Menja ulogu člana (osim vlasnika) | ✓ | ✓ | – |
| Uklanja članove (osim vlasnika), opoziva pozivnice | ✓ | ✓ | – |
| Prenosi vlasništvo | ✓ | – | – |
| **Organizacija i podešavanja** |  |  |  |
| Preimenuje organizaciju, menja njen opis | ✓ | ✓ | – |
| Menja rok čuvanja telemetrije, čisti ili briše istoriju | ✓ | ✓ | – |
| Briše organizaciju | ✓ | – | – |
| **Svi** |  |  |  |
| Koristi FleetBot, pravi i zatvara sopstvene prijave podršci | ✓ | ✓ | ✓ |
| Menja sopstveni profil (u nalogu UAVmatrix) | ✓ | ✓ | ✓ |

> **Administratori mogu da upravljaju drugim administratorima**
>
> Admin može da poziva nove administratore, da spusti drugog administratora na Posmatrača i da uklanja druge administratore. Ulogu Admin dodeljujte samo ljudima kojima biste poverili celu flotu. Vlasnik je jedini član koga administrator ne može da menja.

> **Šta vide posmatrači**
>
> Posmatrači dobijaju iste stranice, bez kontrola. Kontrolni panel drona posmatraču prikazuje stanje i zapise uživo, ali bez dugmadi za režim leta, misiju ili armovanje i bez jezička Terminal. Na stranici **Mreža** posmatrači ne vide VPN ključ za autentifikaciju: *Samo vlasnici i administratori mogu da vide VPN ključ za autentifikaciju.* Fleet Manager takođe proverava svaku komandu na serveru, pa posmatrač ne može da je pošalje ni na neki drugi način.

## Izbor uloga za poslovnu flotu

| Osoba | Preporučena uloga |
| --- | --- |
| Menadžer flote ili operacija | Vlasnik (jedna osoba) |
| Piloti, tehničari, osoba koja upari nove letelice | Admin |
| Klijenti koji prate svoj posao uživo, rukovodstvo, revizori | Posmatrač |
| Izvođači koji treba da lete vaše dronove | Admin, uklonjen kada posao završi |

## Nije uloga: super administrator

Osoblje UAVmatrix ima posebnu ulogu podrške u svim organizacijama. Koristi se za zadatke podrške, na primer [dodavanje dodatnih imejl adresa za licence](https://docs.uavmatrix.com/sr/fleet-manager/licenses/#licenses-bought-with-another-email) nalogu. Nije deo vaše organizacije i ne može se dodeliti.

Source: https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/
