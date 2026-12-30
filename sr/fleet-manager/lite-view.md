# Lite prikaz

> Lite prikaz je kontrolni ekran aplikacije Fleet Manager za telefon: lista flote, baterija, GPS, visina i brzina uživo, režimi leta i pokretanje, pauza i RTL misije.

**Lite kontrola** je verzija aplikacije Fleet Manager prilagođena telefonu za rad na terenu: velika dugmad, samo osnovno i podaci uživo preko mobilnog interneta vašeg telefona.

## Otvorite Lite prikaz

Na telefonu se prijavite u Fleet Manager, otvorite meni i izaberite **Flota → Lite prikaz**. Možete i direktno na `https://fleet-manager.uavmatrix.com/lite`. Dodajte ga na početni ekran za pristup jednim dodirom.

## Lista flote

Lista prikazuje svaki dron sa statusom i baterijom (narandžasto ispod 40 %, crveno ispod 20 %), oznakom **Ažuriranja uživo su aktivna** i brojem **n na mreži / n ukupno**. Dodirnite dron da otvorite njegov kontrolni ekran.

![Lista flote u Lite prikazu na telefonu sa više dronova, statusom i baterijom](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Lite prikaz na telefonu 390 × 844: lista flote sa 33 na mreži / 46 ukupno, režim leta i baterija za svaki dron.*

## Ekran drona

- Trake za **Vozilo je armovano** i **Failsafe je aktivan**.
- Kartice za **Baterija**, **GPS**, **Visina** i **Brzina**.
- **ID uređaja**, **Organizacija**, **Pozicija** i **Prikaži sve detalje** (otvara punu stranicu drona).

![Ekran drona u Lite prikazu sa trakom armovano, karticama statusa i dugmadima za kontrolu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Lite prikaz za armovan dron u režimu AUTO: traka Vozilo je armovano, kartice Baterija, GPS, Visina i Brzina, i kontrole režima i misije.*

### Bezbednosni status

Lite prikaz pokazuje **ARMOVANO** (*Motori su aktivni – budite oprezni*) ili **DISARMOVANO** (*Bezbedno je prići*), ali nema dugme za armovanje ni disarmovanje: **Radi bezbednosti, armovanje/disarmovanje treba obavljati preko zemaljske stanice (QGC, Mission Planner).**

### Režim leta (vlasnik i administrator)

**Brzi pristup** prikazuje režime koje najviše koristite za tip vozila, a **Svi režimi** celu listu. Bezbedni režimi se menjaju posle jednostavne potvrde. Režimi za navigaciju i opasni režimi traže **Promeniti na *MODE*?** uz jaču proveru, kao u [kontrolnom panelu](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-control/#flight-mode).

### Kontrola misije (vlasnik i administrator)

Za misiju koja je već na dronu:

- **Pokreni** / **Nastavi**, **Pauziraj**, **RTL** i **Prekini**, svako uz potvrdu. Roveri za pauzu i prekid koriste HOLD umesto LOITER.
- **Skok na putnu tačku**: izaberite broj pomoću − i +, pa **Skoči na WP n**. **Trenutno na putnoj tački n** prikazuje napredak.
- **Osveži podatke o misiji** učitava misiju ponovo sa drona.

Ako dron nema misiju, vidite **Nijedna misija nije učitana**. Prvo na računaru otpremite jednu iz odeljka [Misije](https://docs.uavmatrix.com/sr/fleet-manager/missions/).

Source: https://docs.uavmatrix.com/sr/fleet-manager/lite-view/
