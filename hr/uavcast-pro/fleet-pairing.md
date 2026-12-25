# Uparivanje s aplikacijom Fleet Manager

> Povežite dron s UAVcast-Pro na UAVmatrix Fleet Manager: dobijte kod za uparivanje na dronu, unesite ga u aplikaciju, provjerite vezu, preimenujte ili prekinite uparivanje.

Uparivanjem se dron s UAVcast-Pro povezuje s vašom organizacijom u aplikaciji [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/), nadzornoj ploči za vašu flotu u oblaku. Nakon uparivanja dron s aplikacijom Fleet Manager održava šifriranu vezu provjerenu certifikatom i sam se ponovno povezuje nakon ponovnog pokretanja ili promjene mreže. Uparivanje počinjete na dronu, a završavate u aplikaciji Fleet Manager. Traje oko dvije minute.

## Prije početka

- UAVcast-Pro s **aktiviranom licencom** na dronu. Bez nje uparivanje se odbija (*Nije pronađena valjana licenca. Najprije aktivirajte licencu.*).
- Korisnik s ulogom **Administrator** u UAVcast-Pro. **Upravljanje flotom** skriveno je korisnicima samo za čitanje.
- Račun u aplikaciji Fleet Manager s ulogom **Vlasnik** ili **Administrator** u organizaciji. Licenca drona mora pripadati članu te organizacije.
- Internet na dronu, uz dopušten izlazni TCP **8883** (MQTT preko TLS-a) i HTTPS (443).

## Uparivanje drona

1. Na web sučelju drona idite na **Upravljanje → Upravljanje flotom**.
2. Odaberite **Povežite se s Fleet Managerom**. Dron traži od Fleet Managera kod i prikazuje **Kod za uparivanje** s odbrojavanjem **Istječe za**, zatim *Čeka se da Manager potvrdi uparivanje...*.
3. U drugoj kartici prijavite se na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) i idite na **Flota → Upari uređaj**.
4. Unesite kod s drona i potvrdite da se podaci o uređaju (naziv računala, arhitektura, verzija UAVcast-Pro) podudaraju s dronom pred vama.
5. Dovršite korake u aplikaciji Fleet Manager (izbor VPN-a i naziv).
6. Na dronu se stranica prebacuje na **Veza s flotom** sa statusom **Povezano**.

![Kartica za povezivanje s Fleet Managerom s gumbom Povežite se s Fleet Managerom](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Upravljanje → Upravljanje flotom na dronu koji još nije uparen. Odabir gumba Povežite se s Fleet Managerom zamjenjuje ovu karticu 8-znamenkastim kodom za uparivanje i odbrojavanjem Istječe za.*

> **Kod vrijedi 5 minuta**
>
> Ako istekne prije nego ga unesete, ponovno odaberite **Povežite se s Fleet Managerom** za novi kod.

Dio za aplikaciju Fleet Manager, uključujući organizacije, VPN i što učiniti s dronom kad je u floti, opisan je u [Dodavanje prvog drona u aplikaciju Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/).

## Nakon uparivanja

Kartica **Veza s flotom** prikazuje:

| Polje | Značenje |
| --- | --- |
| **Povezano** / **Odspojeno** | Je li dron trenutno u vezi s aplikacijom Fleet Manager. |
| **Naziv uređaja** | Naziv koji se prikazuje u aplikaciji Fleet Manager. Uredite ga ovdje ili u aplikaciji Fleet Manager. *Upravlja Fleet Manager* znači da je naziv postavljen tamo. |
| **Naziv računala**, **ID uređaja** | Kako aplikacija Fleet Manager prepoznaje ovaj dron. |
| **URL managera** | Instanca aplikacije Fleet Manager s kojom je dron upariven. |
| **Zadnje povezivanje** | Kad je dron zadnji put dosegao aplikaciju Fleet Manager. |

Aplikacija Fleet Manager od drona dobiva telemetriju uživo (položaj, bateriju, GPS, stanje leta), status sustava UAVcast-Pro i daljinsko upravljanje servisima. Odredišta zemaljske stanice koja aplikacija Fleet Manager stvori kroz dodjele streamova prikazuju se na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) s ikonom oblaka.

Ako dron kasnije želite pridružiti VPN-u vaše organizacije, koristite karticu **Fleet Manager** na [Virtualnoj privatnoj mreži](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/).

## Prekidanje uparivanja

1. Idite na **Upravljanje → Upravljanje flotom**.
2. Odaberite **Prekini vezu s flotom** i potvrdite.

Time se uklanja uparivanje i certifikati drona. Da biste dron ponovno koristili u aplikaciji Fleet Manager, uparite ga ponovno s novim kodom. Uklonite dron i iz svoje flote u aplikaciji Fleet Manager da ne ostane na popisu kao izvan mreže.

## Rješavanje problema

| Simptom | Provjerite |
| --- | --- |
| *Nije pronađena valjana licenca. Najprije aktivirajte licencu.* | Aktivirajte licencu na stranici **Aplikacija**. Vidi [Licenca i aktivacija](https://docs.uavmatrix.com/hr/get-started/license-activation/). |
| Fleet Manager kaže da nijedan član ove organizacije nije vlasnik licence | Licenca je kupljena s e-poštom koja nije član organizacije. Dodajte tu e-poštu u aplikaciji Fleet Manager (vidi [Licence](https://docs.uavmatrix.com/hr/fleet-manager/licenses/)) ili pozovite taj račun u organizaciju. |
| Kod je istekao | Ponovno odaberite **Povežite se s Fleet Managerom**. |
| Upareno, ali status ostaje **Odspojeno** | Dron ne može doći do aplikacije Fleet Manager na TCP 8883. Neke mreže to blokiraju. Provjerite internetsku vezu drona i vatrozid. |

Dodatna pomoć: [Kod za uparivanje nije valjan](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/) i [Dron izvan mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/fleet-pairing/
