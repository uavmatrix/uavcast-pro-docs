# Podešavanje organizacije

> Prijavite se u aplikaciju Fleet Manager sa UAVmatrix nalogom, napravite organizaciju kojoj pripadaju vaši dronovi i tim, pa je prebacujte, preimenujte ili izbrišite.

Sve u aplikaciji Fleet Manager pripada organizaciji: dronovima, misijama, VPN mreži, dodelama strimova i članovima tima. Napravite organizaciju pre nego što uparite prvi dron.

## Prijava

Fleet Manager nema posebnu lozinku. Prijavljuje vas preko vašeg UAVmatrix naloga, istog onog koji koristite na [uavmatrix.com](https://uavmatrix.com/) za kupovinu i upravljanje licencama za UAVcast-Pro.

1. Idite na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) i izaberite **Prijavi se** (ili **Započnite**).
2. Prijavite se na UAVmatrix stranici na koju se preusmerite. Ako još nemate nalog, napravite ga tamo.
3. Vraćate se na **Kontrolnu tablu** aplikacije Fleet Manager.

> **Prijavite se e-adresom koja poseduje vaše licence**
>
> Fleet Manager prihvata dron samo kada njegovu licencu za UAVcast-Pro poseduje član organizacije, po e-adresi. Ako se prijavite nalogom sa kojim ste kupili licence, uštedećete sebi zahtev za podršku kasnije. Pogledajte [Licence i mesta](https://docs.uavmatrix.com/sr/fleet-manager/licenses/).

Podaci profila (ime, e-adresa, lozinka) upravljaju se u vašem UAVmatrix nalogu, a ne u aplikaciji Fleet Manager. **Podešavanja → Profil** vodi tamo.

## Napravite organizaciju

1. Otvorite biračku organizacije na vrhu bočne trake i izaberite **Napravi organizaciju**. Ako još nemate organizaciju, stranice poput **Flota** i **Mreža** prikazuju i **Još nemate organizaciju** sa dugmetom **Napravi organizaciju**.
2. Unesite **Ime organizacije** (od 2 do 50 znakova), na primer naziv vaše kompanije ili „Survey Operations North“. Dodajte **Opis (opciono)** ako želite.
3. Izaberite **Napravi**.

![Dijalog Napravi organizaciju sa poljima Ime organizacije i Opis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dijalog Napravi organizaciju, popunjen nazivom kompanije, na primer Nordic Aerial Survey AS.*

Postajete **Vlasnik** organizacije. Fleet Manager u pozadini pravi i privatnu VPN mrežu za organizaciju. Ona ostaje isključena dok [ne uključite VPN](https://docs.uavmatrix.com/sr/fleet-manager/network/).

> **Jedna organizacija po vlasniku**
>
> Svaki korisnik može da napravi (poseduje) jednu organizaciju. Ako pokušate drugu, Fleet Manager odgovara **Već posedujete organizaciju**. I dalje možete biti administrator ili posmatrač u bilo kom broju drugih organizacija, na primer kod kupca ili partnera.

## Prebacivanje između organizacija

Ako pripadate većem broju organizacija, biračka na vrhu bočne trake ih navodi pod **Organizacije**. Organizacija koju izaberete određuje šta prikazuju **Flota**, **Mapa flote**, **Misije**, **Mreža** i kontrolna tabla. Fleet Manager pamti vaš izbor u ovom pregledaču.

![Biračka organizacija otvorena u bočnoj traci, sa listom dve organizacije](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Biračka organizacija otvorena, sa dve organizacije: Nordwind Aerial Services i Nordwind R&D Sandbox.*

## Preimenovanje ili brisanje organizacije

Idite na **Podešavanja → Organizacije**. Kartica navodi organizacije u kojima ste vlasnik ili administrator.

- **Preimenovanje ili promena opisa:** vlasnik ili administrator. Izmenite **Ime** ili **Opis** i izaberite **Sačuvaj izmene**.
- **Brisanje:** samo vlasnik. Izaberite **Izbriši organizaciju** i potvrdite. Time se brišu svi dronovi, njihova istorija telemetrije, misije, dodele strimova i članstva u timu, i to se ne može poništiti.

![Kartica Organizacije u podešavanjima sa imenom, opisom i dugmetom Izbriši organizaciju](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Podešavanja → Organizacije za vlasnika, sa dugmadima Sačuvaj izmene i Izbriši organizaciju.*

> **Otparite dronove pre nego što izbrišete organizaciju**
>
> Brisanje organizacije ne javlja dronovima. Oni i dalje pokušavaju da se povežu dok na svakom ne izaberete **Prekini vezu sa flotom** u UAVcast-Pro. Prvo uklonite dronove sa njihove stranice drona (pogledajte [Uklanjanje ili prenos drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/)), pa će Fleet Manager umesto vas da ih otpari.

Ako organizaciju želite da predate nekome drugom, umesto toga [prenesite vlasništvo](https://docs.uavmatrix.com/sr/fleet-manager/team/#transfer-ownership).

## Sledeći koraci

- [Dodajte prvi dron](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/)
- [Pozovite tim](https://docs.uavmatrix.com/sr/fleet-manager/team/)

Source: https://docs.uavmatrix.com/sr/fleet-manager/set-up-organization/
