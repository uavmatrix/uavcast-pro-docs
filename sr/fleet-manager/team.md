# Pozivanje tima

> Pozovite pilote, operatere i klijente u svoju organizaciju Fleet Manager imejlom, menjajte uloge, opozivajte pozivnice i prenosite vlasništvo.

Svaka osoba se prijavljuje sopstvenim nalogom UAVmatrix i dobija ulogu u vašoj organizaciji: **Admin** ili **Posmatrač** (tačno jedan **Vlasnik**). Fleet Manager ne ograničava broj članova, a članovi ne troše licence. Pogledajte [Uloge i dozvole](https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/) za tačno ono što svaka uloga može da radi.

Sve se radi na **Tim** (naslov stranice **Upravljanje timom**). Vlasnici i administratori mogu da upravljaju članovima. Posmatrači vide samo spisak članova.

![Stranica Upravljanje timom sa spiskom članova organizacije, ulogama i pozivnicama na čekanju](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Upravljanje timom za operatera sa 13 članova: jedan vlasnik, četiri administratora i osam posmatrača.*

## Pozivanje člana

1. Na **Tim** izaberite **Pozovi člana**.
2. U **Pozovi člana tima** unesite **Imejl adresu** osobe, izaberite **Organizacija** (ako upravljate većim brojem) i **Uloga**: **Admin** ili **Posmatrač**.
3. Izaberite **Pošalji poziv**.

![Dijalog Pozovi člana tima sa poljima za imejl, organizaciju i ulogu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dijalog Pozovi člana tima sa ulogom Posmatrač za kontakt klijenta.*

Fleet Manager šalje pozivnicu imejlom. Pozivnica se navodi pod **Pozivi na čekanju** dok se ne prihvati, a ističe posle **7 dana**. Ne možete poslati drugu pozivnicu na imejl koji već ima pozivnicu na čekanju: prvo opozovite staru.

> **Pozovite sa imejlom kojim su kupili licence**
>
> Ako ta osoba poseduje licence UAVcast-Pro za dronove koje želite da uparite, pozovite isti imejl koji je koristila u prodavnici UAVmatrix. Fleet Manager vlasnike licenci upoređuje sa članovima po imejlu. Pogledajte [Licence](https://docs.uavmatrix.com/sr/fleet-manager/licenses/).

## Prihvatanje pozivnice

Pozvana osoba otvara link iz imejla. Stranica pozivnice prikazuje organizaciju, **Poziv je poslat na** i **Vaša uloga** sa kratkim opisom.

- Ako ste već prijavljeni: izaberite **Prihvati poziv**.
- Niste prijavljeni: izaberite **Prijavi se** ispod **Prijavite se da biste prihvatili ovaj poziv**. Novi korisnici biraju **Napravi nalog**, što otvara registraciju za UAVmatrix sa već unetim imejlom, a zatim se vraćaju na pozivnicu.

![Stranica pozivnice sa nazivom organizacije, pozvanim imejlom, opisom uloge i dugmetom Prihvati poziv](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Stranica pozivnice kakvu vidi pozvani: Vaša uloga Posmatrač, samo pregled dronova i podataka flote, i dugme Prihvati poziv.*

Ako stranica kaže **Poziv je istekao**, **Poziv je već iskorišćen** ili **Već ste član**, zatražite novi poziv od vlasnika ili administratora, ili se samo prijavite.

## Promena uloge člana

Otvorite meni pored člana i izaberite **Promeni ulogu → Admin** ili **Posmatrač**. Promena važi odmah; možda će morati da osveže stranicu da bi je videli. Administratori mogu da menjaju ulogu drugih administratora. Niko ne može da promeni ulogu vlasnika: umesto toga [prenesite vlasništvo](https://docs.uavmatrix.com/sr/fleet-manager/team/#transfer-ownership).

![Meni člana sa opcijama Promeni ulogu, Prenesi vlasništvo i Ukloni člana](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Meni člana koji otvara vlasnik, sa opcijama Promeni ulogu, Prenesi vlasništvo i Ukloni člana.*

## Uklanjanje člana ili opozivanje pozivnice

- **Uklanjanje člana:** otvorite meni člana i izaberite **Ukloni člana**. Pristup odmah gubi. Vlasnik ne može biti uklonjen.
- **Opozivanje pozivnice:** pod **Pozivi na čekanju** izaberite **Opozovi**. Link prestaje da radi.

> **Nema koraka za potvrdu**
>
> **Ukloni člana** i **Prenesi vlasništvo** deluju čim ih izaberete. Proverite ime pre klika.

Uklanjanje člana ne utiče na dronove. Ali ako ta osoba poseduje licence za dronove koje kasnije želite da uparite, uparivanje tih dronova neće uspeti dok ponovo ne postane član.

## Prenos vlasništva

Ovo može samo vlasnik. Otvorite meni člana koji treba da preuzme i izaberite **Prenesi vlasništvo**. Taj član postaje **Vlasnik**, a vi postajete **Admin**.

Koristite ovo kada osoba koja je podesila organizaciju odlazi, ili pre nego što obrišete svoj nalog UAVmatrix: Fleet Manager neće obrisati nalog koji još poseduje organizaciju.

## Rad sa klijentima i partnerima

Korisnik može biti član bilo kog broja organizacija, sa drugačijom ulogom u svakoj. Uobičajena podešavanja:

- **Pružalac usluga:** vaše osoblje su administratori u vašoj organizaciji. Svaki klijent dobija ulogu posmatrača da bi pratio svoje letove uživo na mapi.
- **Podizvođač:** partner poziva vašeg pilota kao administratora u svojoj organizaciji. Vaš pilot se prebacuje između obe organizacije pomoću birača organizacije.

Source: https://docs.uavmatrix.com/sr/fleet-manager/team/
