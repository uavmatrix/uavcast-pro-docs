# Lite prikaz

> Lite prikaz je kontrolni zaslon aplikacije Fleet Manager u veličini telefona: popis flote, baterija, GPS i visina uživo, načini leta te pokretanje, pauza i RTL misije.

**Lite kontrola** je verzija aplikacije Fleet Manager prilagođena telefonu, za rad na terenu: veliki gumbi, samo bitno i ažuriranja uživo preko mobilnih podataka na vašem telefonu.

## Otvaranje Lite prikaza

Na telefonu se prijavite u Fleet Manager, otvorite izbornik i odaberite **Flota → Lite prikaz**. Možete otići i izravno na `https://fleet-manager.uavmatrix.com/lite`. Dodajte to na početni zaslon za pristup jednim dodirom.

## Popis flote

Popis prikazuje svaki dron sa statusom i baterijom (narančasto ispod 40 %, crveno ispod 20 %), oznaku **Ažuriranja uživo aktivna** i broj **n na mreži / n ukupno**. Dodirnite dron da otvorite njegov kontrolni zaslon.

![Popis flote u Lite prikazu na telefonu s nekoliko dronova, statusom i baterijom](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Lite prikaz na telefonu 390 × 844: popis flote s 33 na mreži / 46 ukupno, načinom leta i baterijom po dronu.*

## Zaslon drona

- Trake za **Vozilo je armirano** i **Failsafe aktivan**.
- Kartice za **Baterija**, **GPS**, **Visina** i **Brzina**.
- **ID uređaja**, **Organizacija**, **Pozicija** i **Prikaži sve pojedinosti** (otvara punu stranicu drona).

![Zaslon drona u Lite prikazu s trakom armiranja, karticama statusa i gumbima za upravljanje](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Lite prikaz armiranog drona u načinu AUTO: traka Vozilo je armirano, kartice Baterija, GPS, Visina i Brzina te kontrole načina i misije.*

### Sigurnosni status

Lite prikaz pokazuje **ARMIRANO** (*Motori su aktivni - budite oprezni*) ili **DISARMIRANO** (*Sigurno je prići*), ali nema gumb za armiranje ni disarmiranje: **Radi sigurnosti armiranje/disarmiranje treba obaviti putem zemaljske kontrolne stanice (QGC, Mission Planner).**

### Način leta (vlasnik i administrator)

**Brzi pristup** prikazuje načine koje najčešće koristite za tip vozila, a **Svi načini** puni popis. Sigurni načini mijenjaju se nakon jednostavne potvrde. Navigacijski i opasni načini traže **Promijeniti u *NAČIN*?** uz jaču provjeru, kao na [upravljačkoj ploči](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-control/#flight-mode).

### Upravljanje misijom (vlasnik i administrator)

Za misiju koja je već na dronu:

- **Pokreni** / **Nastavi**, **Pauziraj**, **RTL** i **Zaustavi**, svaki uz potvrdu. Roveri za pauzu i zaustavljanje koriste HOLD umjesto LOITER.
- **Skok na putnu točku:** odaberite broj pomoću − i +, zatim **Skok na WP n**. **Trenutno na putnoj točki n** prikazuje napredak.
- **Osvježi podatke o misiji** ponovno učitava misiju s drona.

Ako dron nema misiju, vidite **Nema učitane misije**. Najprije na računalu u [Misijama](https://docs.uavmatrix.com/hr/fleet-manager/missions/) pripremite i pošaljite jednu.

Source: https://docs.uavmatrix.com/hr/fleet-manager/lite-view/
