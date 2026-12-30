# Pozivanje tima

> Pozovite pilote, operatere i kupce e-poštom u organizaciju u aplikaciji Fleet Manager, promijenite uloge, opozovite pozivnice i prenesite vlasništvo.

Svaka osoba se prijavljuje vlastitim računom UAVmatrix i u vašoj organizaciji dobiva ulogu: **Administrator** ili **Promatrač** (postoji točno jedan **Vlasnik**). Fleet Manager ne ograničava broj članova, a članovi ne troše licence. Vidi [Uloge i dopuštenja](https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/) za točno ono što svaka uloga smije.

Sve se to radi na stranici **Tim** (naslov stranice **Upravljanje timom**). Vlasnici i administratori mogu upravljati članovima. Promatrači vide samo popis članova.

![Stranica Upravljanje timom s popisom članova organizacije, njihovim ulogama i pozivnicama na čekanju](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Upravljanje timom za operatera s 13 članova: jedan Vlasnik, četiri Administratora i osam Promatrača.*

## Pozivanje člana

1. Na stranici **Tim** odaberite **Pozovi člana**.
2. U dijalogu **Pozovi člana tima** upišite adresu e-pošte osobe, odaberite **Organizacija** (ako upravljate s više njih) i **Uloga**: **Administrator** ili **Promatrač**.
3. Odaberite **Pošalji pozivnicu**.

![Dijalog Pozovi člana tima s poljima za e-poštu, organizaciju i ulogu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dijalog Pozovi člana tima s ulogom Promatrač za kontakt kupca.*

Fleet Manager šalje poveznicu za pozivnicu e-poštom. Pozivnica je navedena pod **Pozivnice na čekanju** dok se ne prihvati, a istječe nakon **7 dana**. Drugu pozivnicu ne možete poslati na adresu koja već ima pozivnicu na čekanju: prvo opozovite staru.

> **Pozovite s adresom e-pošte kojom je kupljena licenca**
>
> Ako ta osoba posjeduje licence UAVcast-Pro za dronove koje želite upariti, pozovite je s istom adresom e-pošte koju je koristila u trgovini UAVmatrix. Fleet Manager vlasnike licenci povezuje s članovima prema adresi e-pošte. Vidi [Licence](https://docs.uavmatrix.com/hr/fleet-manager/licenses/).

## Prihvaćanje pozivnice

Pozvana osoba otvara poveznicu iz e-poruke. Stranica pozivnice prikazuje organizaciju, **Pozivnica poslana na** i **Vaša uloga** s kratkim opisom.

- Ako ste već prijavljeni, odaberite **Prihvati pozivnicu**.
- Ako niste prijavljeni, odaberite **Prijava** ispod **Prijavite se da biste prihvatili ovu pozivnicu**. Novi korisnici odabiru **Stvori račun**, što otvara registraciju u UAVmatrix s već unesenom adresom e-pošte, a zatim se vraćaju na pozivnicu.

![Stranica pozivnice s nazivom organizacije, pozvanom adresom, opisom uloge i gumbom Prihvati pozivnicu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Stranica pozivnice kako je vidi pozvana osoba: Vaša uloga Promatrač, pristup dronovima i podacima o floti samo za pregled, te gumb Prihvati pozivnicu.*

Ako stranica kaže **Pozivnica je istekla**, **Pozivnica je već iskorištena** ili **Već ste član**, zatražite od vlasnika ili administratora novu pozivnicu ili se samo prijavite.

## Promjena uloge člana

Otvorite izbornik uz člana i odaberite **Promijeni ulogu → Administrator** ili **Promatrač**. Promjena vrijedi odmah; možda će morati ponovno učitati stranicu da je vide. Administratori mogu mijenjati ulogu drugih administratora. Nitko ne može promijeniti ulogu vlasnika: umjesto toga [prenesite vlasništvo](https://docs.uavmatrix.com/hr/fleet-manager/team/#transfer-ownership).

![Izbornik člana s opcijama Promijeni ulogu, Prenesi vlasništvo i Ukloni člana](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Izbornik člana koji je otvorio vlasnik, s opcijama Promijeni ulogu, Prenesi vlasništvo i Ukloni člana.*

## Uklanjanje člana ili opozivanje pozivnice

- **Uklanjanje člana:** otvorite izbornik člana i odaberite **Ukloni člana**. Odmah gubi pristup. Vlasnik se ne može ukloniti.
- **Opozivanje pozivnice:** pod **Pozivnice na čekanju** odaberite **Opozovi**. Poveznica prestaje raditi.

> **Nema koraka potvrde**
>
> **Ukloni člana** i **Prenesi vlasništvo** djeluju čim ih odaberete. Prije klika provjerite naziv.

Uklanjanje člana ne dira dronove. Ali ako ta osoba posjeduje licence za dronove koje želite kasnije upariti, uparivanje tih dronova neće uspjeti dok ponovno ne postane član.

## Prijenos vlasništva

Ovo može samo vlasnik. Otvorite izbornik člana koji treba preuzeti i odaberite **Prenesi vlasništvo**. Taj član postaje **Vlasnik**, a vi postajete **Administrator**.

Koristite to kad osoba koja je postavila organizaciju odlazi ili prije brisanja računa UAVmatrix: Fleet Manager neće izbrisati račun koji još posjeduje organizaciju.

## Rad s kupcima i partnerima

Korisnik može biti član bilo koliko organizacija, s drugačijom ulogom u svakoj. Uobičajene postavke:

- **Pružatelj usluga:** vaše osoblje su administratori u vašoj organizaciji. Svaki kupac dobiva ulogu Promatrač kako bi uživo na karti pratio svoje letove.
- **Podizvođač:** partner vašeg pilota poziva ga kao administratora u svoju organizaciju. Pilot se između obje prebacuje pomoću preklopnika organizacija.

Source: https://docs.uavmatrix.com/hr/fleet-manager/team/
