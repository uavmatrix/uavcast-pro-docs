# Korisnici i pristup

> Zaštitite web sučelje UAVcast-Pro prijavom administratora, dodajte korisnike samo za čitanje koji mogu pratiti telemetriju i video, ali ne mogu upravljati dronom, te mijenjajte ili resetirajte lozinke.

Nova instalacija UAVcast-Pro nema korisnike ni prijavu: tko god može otvoriti web sučelje ima pune administratorske ovlasti. Dodajte administratora da uključite prijavu. Poslije možete dodati korisnike **Samo čitanje** za promatrače, kupce ili operatere tereta koji trebaju vidjeti sve, a ništa ne mijenjati. Otvorite **Upravljanje → Korisnici**.

![Stranica Korisnici s otvorenim dijalogom Dodaj korisnika, s poljima za korisničko ime, lozinku, potvrdu lozinke i ulogu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Upravljanje → Korisnici s otvorenim dijalogom Dodaj korisnika.*

## Uključite prijavu

1. Idite na **Korisnici** i odaberite **Dodaj korisnika**.
2. Unesite **Korisničko ime** (najmanje 3 znaka), **Lozinku** (najmanje 6 znakova) i **Potvrdite lozinku**.
3. Odaberite **Stvori korisnika**. Prvi korisnik je uvijek **Administrator** (*Prvi korisnik mora biti administrator*).

Od tada svaki posjetitelj dobiva stranicu za prijavu. Prijava traje 7 dana na tom pregledniku, ili dok ne odaberete **Odjava** u korisničkom izborniku na dnu bočne trake.

> **Web sučelje koristi običan HTTP**
>
> Prijave i postavke putuju nešifrirano. To je u redu na vlastitoj LAN mreži ili unutar [VPN-a](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/), ali port web sučelja nikad ne prosljeđujte na internet.

## Uloge

| Može… | **Administrator** | **Samo čitanje** |
| --- | --- | --- |
| Vidjeti stranice Nadzorna ploča, Tokovi podataka, Kontroler leta, Karta leta, Zemaljske stanice i Kamera | Da | Da |
| Gledati video i telemetriju uživo, pregledavati nadzorne ploče i snimke | Da | Da |
| Mijenjati bilo koju postavku | Da | Ne |
| Armirati, disarmirati, mijenjati način leta, pokretati ili brisati misije | Da | Ne |
| Pokretati ili zaustavljati snimanje | Da | Ne |
| Otvoriti Modem, Virtualnu privatnu mrežu, Dinamički DNS, Mreže, Upravljanje flotom, Korisnike i Aplikaciju | Da | Ne (skriveno) |

Korisnika **Samo čitanje** ne možete stvoriti prije nego postoji administrator (*Prvo stvorite administratorskog korisnika prije dodavanja korisnika samo za čitanje*).

Web korisnici samo za čitanje razlikuju se od prekidača **Samo čitanje** na odredištu zemaljske stanice, koji blokira naredbe iz programa zemaljske stanice. Vidi [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/).

## Promijenite lozinku

Odaberite **Promijeni lozinku**, upišite trenutnu lozinku u polje **Trenutna lozinka** i novu u polje **Nova lozinka** dvaput, zatim odaberite **Ažuriraj lozinku**. Lozinke se spremaju kao bcrypt hashevi.

## Izbrišite korisnika

Odaberite **Izbriši** u retku korisnika i potvrdite.

- Ne možete izbrisati vlastiti račun dok postoje drugi korisnici.
- Brisanje **zadnjeg** korisnika ponovno isključuje prijavu: *Nakon brisanja aplikacija će biti otvorena bez autentikacije dok se ne stvori novi korisnik.*

## Zaboravljena lozinka administratora

Nema poveznice za resetiranje jer dron nema e-poštu, a oporavak lozinke nije samoposlužan.

- Ako se još neki administrator može prijaviti, može izbrisati vaš račun pod **Korisnici** i stvoriti ga ponovno.
- Ako se nitko s ulogom administratora ne može prijaviti, obratite se podršci na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Navedite ključ licence (ili e-poštu kojom ste ga kupili), naziv računala (hostname) ili naziv uređaja kako piše pod **Aplikacija → Upravljanje licencama → Aktivirani uređaji**, verziju UAVcast-Pro i možete li doći do uređaja preko SSH-a.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/users/
