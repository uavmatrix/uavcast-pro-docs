# Uparivanje sa aplikacijom Fleet Manager

> Povežite UAVcast-Pro dron sa aplikacijom UAVmatrix Fleet Manager: dobijte kod za uparivanje na dronu, unesite ga u Fleet Manager, proverite vezu, preimenujte dron ili prekinite uparivanje.

Uparivanje povezuje dron sa UAVcast-Pro sa vašom organizacijom u [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/), veb kontrolnoj tabli za vašu flotu. Kad je uparen, dron održava šifrovanu vezu sa Fleet Managerom, overenu sertifikatom, i sam se ponovo povezuje posle ponovnog pokretanja ili promene mreže. Uparivanje počinjete na dronu, a završavate u Fleet Manageru. Traje oko dva minuta.

## Pre početka

- UAVcast-Pro sa **aktivnom licencom** na dronu. Uparivanje se odbija bez nje (*Nije pronađena valjana licenca. Prvo aktivirajte licencu.*).
- **Administrator** korisnik u UAVcast-Pro. **Upravljanje flotom** je skriveno za korisnike samo za čitanje.
- Nalog u Fleet Manageru sa ulogom **Vlasnik** ili **Administrator** u organizaciji. Licenca drona mora pripadati članu te organizacije.
- Internet na dronu, sa dozvoljenim odlaznim TCP **8883** (MQTT preko TLS-a) i HTTPS (443).

## Uparite dron

1. Na veb-interfejsu drona idite na **Upravljanje → Upravljanje flotom**.
2. Izaberite **Poveži se sa Fleet Manager-om**. Dron traži kod od Fleet Managera i prikazuje **Kod za uparivanje** sa odbrojavanjem **Ističe za**, pa *Čeka se da Manager potvrdi uparivanje...*.
3. U drugom tabu prijavite se na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) i idite na **Flota → Upari uređaj**.
4. Unesite kod sa drona i proverite da se podaci o uređaju (ime hosta, arhitektura, verzija UAVcast-Pro) poklapaju sa dronom ispred vas.
5. Završite korake u Fleet Manageru (izbor VPN-a i naziv).
6. Na dronu stranica prelazi na **Veza sa flotom** sa statusom **Povezano**.

![Kartica Poveži se sa Fleet Manager-om sa dugmetom Poveži se sa Fleet Manager-om](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Upravljanje → Upravljanje flotom na dronu koji još nije uparen. Izborom Poveži se sa Fleet Manager-om kartica se menja u 8-cifreni kod za uparivanje sa odbrojavanjem Ističe za.*

> **Kod važi 5 minuta**
>
> Ako istekne pre nego što ga unesete, ponovo izaberite **Poveži se sa Fleet Manager-om** za novi kod.

Deo u aplikaciji Fleet Manager, uključujući organizacije, VPN i šta raditi sa dronom kad je u floti, opisan je u [Dodavanje prvog drona u aplikaciju Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/).

## Posle uparivanja

Kartica **Veza sa flotom** prikazuje:

| Polje | Značenje |
| --- | --- |
| **Povezano** / **Veza prekinuta** | Da li dron trenutno razgovara sa Fleet Managerom. |
| **Naziv uređaja** | Naziv koji se prikazuje u Fleet Manageru. Izmenite ga ovde ili u Fleet Manageru. *Upravlja Fleet Manager* znači da je naziv podešen tamo. |
| **Ime hosta**, **ID uređaja** | Kako Fleet Manager prepoznaje ovaj dron. |
| **URL menadžera** | Instanca aplikacije Fleet Manager sa kojom je dron uparen. |
| **Poslednja veza** | Kad je dron poslednji put dospeo do Fleet Managera. |

Fleet Manager dobija od drona: telemetriju uživo (položaj, baterija, GPS, stanje leta), stanje sistema UAVcast-Pro i daljinsko upravljanje servisima. Odredišta zemaljskih stanica koja Fleet Manager napravi preko veza strimova pojavljuju se na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) sa ikonicom oblaka.

Da kasnije dron uključite u VPN vaše organizacije, koristite karticu **Fleet Manager** na [Virtuelnoj privatnoj mreži](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/).

## Prekid uparivanja

1. Idite na **Upravljanje → Upravljanje flotom**.
2. Izaberite **Prekini vezu sa flotom** i potvrdite.

Ovo briše uparivanje i sertifikate drona. Da ponovo koristite dron u Fleet Manageru, uparite ga ponovo novim kodom. Uklonite dron iz flote i u Fleet Manageru, da ne ostane prikazan kao van mreže.

## Rešavanje problema

| Simptom | Proverite |
| --- | --- |
| *Nije pronađena valjana licenca. Prvo aktivirajte licencu.* | Aktivirajte licencu na stranici **Aplikacija**. Pogledajte [Licenciranje i aktivacija](https://docs.uavmatrix.com/sr/get-started/license-activation/). |
| Fleet Manager javlja da licenca ne pripada članu organizacije | Licenca je kupljena e-adresom koja nije član. Dodajte tu e-adresu u Fleet Manageru (pogledajte [Licence](https://docs.uavmatrix.com/sr/fleet-manager/licenses/)) ili pozovite taj nalog u organizaciju. |
| Kod je istekao | Ponovo izaberite **Poveži se sa Fleet Manager-om**. |
| Uparen je, ali status ostaje **Veza prekinuta** | Dron ne može da dođe do Fleet Managera na TCP 8883. Neke mreže to blokiraju. Proverite internet vezu drona i zaštitni zid. |

Više pomoći: [Kod za uparivanje nije valjan](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/) i [Dron je van mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/fleet-pairing/
