# Uloge i dopuštenja

> Potpuna matrica dopuštenja za uloge Vlasnik, Administrator i Promatrač u aplikaciji Fleet Manager: uparivanje, naredbe leta, terminal, misije, VPN i tim.

Fleet Manager ima tri uloge, postavljene po organizaciji. Osoba može biti Administrator u jednoj organizaciji, a Promatrač u drugoj.

| Uloga | Ukratko |
| --- | --- |
| **Vlasnik** | Sve što može administrator, plus brisanje organizacije i prijenos vlasništva. Točno jedan po organizaciji: osoba koja ju je stvorila ili ona kojoj je vlasništvo preneseno. |
| **Administrator** | Upravlja flotom: uparuje i uklanja dronove, šalje naredbe, otvara terminal, planira i šalje misije, upravlja VPN-om i dodjelama streamova te upravlja timom. |
| **Promatrač** | Samo čitanje. Vidi nadzornu ploču, flotu, kartu uživo, povijest letova, misije, mrežu i tim, ali ne može ništa mijenjati ni zadavati naredbe. |

Nove članove pozivate kao Administratora ili Promatrača. Uloga Vlasnika prelazi na drugu osobu samo putem [Prijenosa vlasništva](https://docs.uavmatrix.com/hr/fleet-manager/team/#transfer-ownership).

## Matrica dopuštenja

Matrica proizlazi iz pravila dopuštenja koja Fleet Manager provodi na poslužitelju, pa skriven gumb nikad nije jedina prepreka.

| Radnja | Vlasnik | Administrator | Promatrač |
| --- | --- | --- | --- |
| **Flota i dronovi** |  |  |  |
| Pregled nadzorne ploče, popisa flote, stranica dronova i karte uživo | ✓ | ✓ | ✓ |
| Gledanje reprodukcije povijesti letova | ✓ | ✓ | ✓ |
| Spremanje, preimenovanje i brisanje imenovanih letova | ✓ | ✓ | – |
| Uparivanje drona (**Upari uređaj**) | ✓ | ✓ | – |
| Preimenovanje drona, promjena boje na karti | ✓ | ✓ | – |
| Uklanjanje drona | ✓ | ✓ | – |
| **Naredbe** |  |  |  |
| Promjena načina leta, RTL, Loiter, Krug | ✓ | ✓ | – |
| Armiranje, disarmiranje, prisilno armiranje | ✓ | ✓ | – |
| Kalibracija prije leta | ✓ | ✓ | – |
| Pokretanje, zaustavljanje i čitanje misija na dronu | ✓ | ✓ | – |
| Ponovno pokretanje ili isključivanje pomoćnog računala | ✓ | ✓ | – |
| SSH **Terminal** na stranici drona | ✓ | ✓ | – |
| **Otvori preko proxyja** (web sučelje UAVcast-Pro kroz Fleet Manager) | ✓ | ✓ | – |
| **Misije** |  |  |  |
| Pregled spremljenih misija | ✓ | ✓ | ✓ |
| Stvaranje, uređivanje i brisanje misija | ✓ | ✓ | – |
| **Pošalji na dron** | ✓ | ✓ | – |
| **Mreža i VPN** |  |  |  |
| Pregled stranice Mreža, uređaja i dodjela streamova | ✓ | ✓ | ✓ |
| Pregled VPN autentikacijskog ključa i **Naredba za spajanje GCS-a** | ✓ | ✓ | – |
| Uključivanje VPN-a, generiranje autentikacijskih ključeva, **Pošalji na dron** | ✓ | ✓ | – |
| Preimenovanje, promjena vrste ili uklanjanje VPN uređaja | ✓ | ✓ | – |
| Dodavanje, pauziranje ili uklanjanje dodjela streamova | ✓ | ✓ | – |
| Brisanje VPN mreže | ✓ | ✓ | – |
| **Tim** |  |  |  |
| Pregled članova i uloga | ✓ | ✓ | ✓ |
| Pozivanje članova (kao Administrator ili Promatrač) | ✓ | ✓ | – |
| Promjena uloge člana (osim uloge vlasnika) | ✓ | ✓ | – |
| Uklanjanje članova (osim vlasnika), opozivanje pozivnica | ✓ | ✓ | – |
| Prijenos vlasništva | ✓ | – | – |
| **Organizacija i postavke** |  |  |  |
| Preimenovanje organizacije, uređivanje opisa | ✓ | ✓ | – |
| Promjena zadržavanja telemetrije, čišćenje ili brisanje povijesti | ✓ | ✓ | – |
| Brisanje organizacije | ✓ | – | – |
| **Svi** |  |  |  |
| Korištenje FleetBota, stvaranje i zatvaranje vlastitih zahtjeva za podršku | ✓ | ✓ | ✓ |
| Uređivanje vlastitog profila (u računu UAVmatrix) | ✓ | ✓ | ✓ |

> **Administratori mogu upravljati drugim administratorima**
>
> Administrator može pozvati nove administratore, spustiti drugog administratora na Promatrača i ukloniti druge administratore. Ulogu administratora dodijelite samo osobama kojima biste povjerili cijelu flotu. Vlasnik je jedini član kojeg administrator ne može promijeniti.

> **Što vide promatrači**
>
> Promatrači dobivaju iste stranice bez upravljačkih gumba. Upravljačka ploča drona promatraču prikazuje status uživo i zapise, ali bez gumba za način leta, misiju ili armiranje i bez kartice Terminal. Na stranici **Mreža** promatrači ne vide VPN autentikacijski ključ: *VPN autentikacijski ključ vide samo vlasnici i administratori.* Fleet Manager osim toga provjerava svaku naredbu na poslužitelju, pa promatrač ne može poslati naredbu ni na drugi način.

## Odabir uloga za poslovnu flotu

| Osoba | Preporučena uloga |
| --- | --- |
| Voditelj flote ili operacija | Vlasnik (jedna osoba) |
| Piloti, tehničari, osoba koja upari nove letjelice | Administrator |
| Kupci koji uživo prate svoj posao, uprava, revizori | Promatrač |
| Izvođači koji trebaju letjeti vašim dronovima | Administrator, uklonjen kad posao završi |

## Nije uloga: super administrator

Osoblje UAVmatrixa ima zasebnu ulogu podrške u svim organizacijama. Koristi se za zadatke podrške, na primjer [dodavanje dodatnih adresa e-pošte za licence](https://docs.uavmatrix.com/hr/fleet-manager/licenses/#licenses-bought-with-another-email) računu. Nije dio vaše organizacije i ne može se dodijeliti.

Source: https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/
