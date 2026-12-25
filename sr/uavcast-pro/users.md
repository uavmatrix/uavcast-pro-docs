# Korisnici i pristup

> Zaštitite veb-interfejs UAVcast-Pro prijavom administratora, dodajte korisnike samo za čitanje koji mogu da prate telemetriju i video ali ne mogu da upravljaju dronom, i promenite ili resetujte lozinke.

Nova instalacija UAVcast-Pro nema korisnike i nema prijavu: svako ko može da otvori veb-interfejs ima pun administratorski pristup. Dodajte administratora da uključite prijavu. Posle toga možete dodati korisnike **Samo čitanje** za posmatrače, kupce ili operatere tereta koji treba da vide sve, a ništa ne menjaju. Otvorite **Upravljanje → Korisnici**.

![Stranica Korisnici sa otvorenim dijalogom Dodaj novog korisnika, sa poljima za korisničko ime, lozinku, potvrdu lozinke i ulogu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Upravljanje → Korisnici sa otvorenim dijalogom Dodaj novog korisnika.*

## Uključite prijavu

1. Idite na **Korisnici** i izaberite **Dodaj korisnika**.
2. Unesite **Korisničko ime** (najmanje 3 znaka), **Lozinka** (najmanje 6 znakova) i **Potvrdi lozinku**.
3. Izaberite **Kreiraj korisnika**. Prvi korisnik je uvek **Administrator** (*Prvi korisnik mora biti administrator*).

Od tada svaki posetilac dobija stranicu za prijavu. Prijava traje 7 dana u tom pregledaču, ili dok ne izaberete **Odjavi se** u korisničkom meniju pri dnu bočne trake.

> **Veb-interfejs koristi običan HTTP**
>
> Prijave i podešavanja putuju nešifrovano. To je u redu na vašoj LAN mreži ili unutar [VPN-a](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/), ali nikad ne prosleđujte port veb-interfejsa na internet.

## Uloge

| Može… | **Administrator** | **Samo čitanje** |
| --- | --- | --- |
| Vidi stranice Kontrolna tabla, Tokovi podataka, Kontroler leta, Mapa leta, Zemaljske stanice i Kamera | Da | Da |
| Gleda video i telemetriju uživo, pregleda kontrolne table i snimke | Da | Da |
| Menja bilo koje podešavanje | Da | Ne |
| Armuje, disarmuje, menja režim, pokreće ili briše misije | Da | Ne |
| Pokreće ili zaustavlja snimanje | Da | Ne |
| Otvara Modem, Virtuelnu privatnu mrežu, Dinamički DNS, Mreže, Upravljanje flotom, Korisnike i Aplikaciju | Da | Ne (skriveno) |

Ne možete napraviti korisnika **Samo čitanje** pre nego što postoji administrator (*Prvo napravite administratorskog korisnika, pa tek onda dodajte korisnike samo za čitanje*).

Korisnici samo za čitanje na vebu nisu isto što i prekidač **Samo čitanje** na odredištu zemaljske stanice, koji blokira komande iz programa zemaljske stanice. Pogledajte [Zemaljske stanice](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/).

## Promenite lozinku

Izaberite **Promeni lozinku**, unesite **Trenutna lozinka** i **Nova lozinka** dva puta, pa izaberite **Ažuriraj lozinku**. Lozinke se čuvaju kao bcrypt heševi.

## Obrišite korisnika

Izaberite **Obriši** u redu korisnika i potvrdite.

- Ne možete obrisati sopstveni nalog dok postoje drugi korisnici.
- Brisanje **poslednjeg** korisnika ponovo isključuje prijavu: *Posle brisanja aplikacija će biti otvorena bez autentifikacije dok se ne napravi novi korisnik.*

## Zaboravljena lozinka administratora

Nema linka za resetovanje jer dron nema e-poštu, a oporavak lozinke ne ide preko samoposluge.

- Ako drugi administrator još može da se prijavi, može da obriše vaš korisnik pod **Korisnici** i da ga napravi ponovo.
- Ako niko sa administratorskom ulogom ne može da se prijavi, kontaktirajte podršku na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Navedite svoj ključ licence (ili e-adresu sa kojom ste ga kupili), ime hosta ili naziv uređaja kako se vidi pod **Aplikacija → Upravljanje licencama → Aktivirani uređaji**, verziju UAVcast-Pro i da li možete da dođete do uređaja preko SSH-a.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/users/
