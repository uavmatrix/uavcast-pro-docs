# Kartica Planiranje misije

> Isplanirajte misiju s putnim točkama u kartici Planiranje misije u UAVcast-Pro, postavite referentnu visinu i radijus, spremite .waypoints datoteku i pošaljite je na ArduPilot kontroler leta.

Kartica Planiranje misije omogućuje vam planiranje jednostavne misije s putnim točkama u pregledniku i slanje na kontroler leta preko UAVcast-Pro, s bilo kojeg mjesta na kojem je web sučelje dostupno. Misije se spremaju u istom `.waypoints` formatu (QGC WPL 110) koji koriste Mission Planner i QGroundControl, pa ih možete prenositi između alata. Otvorite **Karta leta → Planiranje misije**.

![Kartica Planiranje misije sa satelitskom kartom, praznom tablicom putnih točaka i gumbima Spremi, Učitaj, Pošalji, Čitaj i Izbriši](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Karta leta → Planiranje misije prije dodavanja putnih točaka. Kliknite kartu da dodate jednu.*

## Planiranje misije

1. Kliknite na kartu na mjestu prve putne točke. Prvi put **Postavi zadane vrijednosti** traži **Zadana visina (metri)**, **Radijus putne točke (metri)** i **Referentna visina**. Odaberite **Nastavi**.
2. Nastavite klikati da dodate putne točke. Povucite oznaku da je pomaknete.
3. Podesite svaku putnu točku u tablici: **Vis (m)**, **Referenca** i **Radijus (m)**. Uklonite putnu točku u stupcu **Radnja**.
4. Provjerite **Putne točke** i **Udaljenost** za ukupnu rutu.

| Zadano | Vrijednost | Opcije |
| --- | --- | --- |
| **Zadana visina (metri)** | `100` | bilo koja |
| **Radijus putne točke (metri)** | `30` | bilo koji |
| **Referentna visina** | **Relativno** | **Relativno** (iznad početnog položaja), **Apsolutna** (iznad srednje razine mora), **Teren** (iznad tla, potrebni su podaci o terenu na kontroleru leta) |

U tablici se referentne visine skraćuju na **Rel**, **Abs** i **Ter**. Putne točke šalju se kao `MAV_CMD_NAV_WAYPOINT`.

## Slanje na kontroler leta

1. Pod **Kontroler leta** odaberite **Pošalji**.
2. Potvrdite **Pošalji misiju**. Dijalog upozorava da zamjenjuje misiju na kontroleru leta.
3. Vidite *Misija je poslana na kontroler leta*.

- **Čitaj** preuzima misiju koja je na kontroleru leta u planer.
- **Izbriši** uklanja putne točke iz planera.

Za let misije upotrijebite **Pokreni** na kartici **Radnje** na Karti leta ili prebacite na AUTO s odašiljača ili zemaljske stanice.

## Spremanje i učitavanje datoteka

Pod **Datoteke**:

- **Spremi** preuzima misiju kao `mission.waypoints`.
- **Učitaj** otvara `.waypoints` ili `.txt` datoteku u QGC WPL formatu, na primjer onu spremljenu u programu Mission Planner.

## Ograničenja

Ovaj planer obrađuje samo obične putne točke. **Učitaj** zadržava položaj, visinu, referentnu visinu i radijus svakog retka, ali svaki redak pretvara u običnu putnu točku: naredbe za polijetanje, slijetanje, kruženje i DO naredbe (okidač kamere, servo) se ne zadržavaju, a naredba bez položaja postaje putna točka na 0, 0. Za naredbe polijetanja i slijetanja, DO naredbe, mreže snimanja (survey), geoograde i pričuvne točke planirajte i šaljite izravno iz programa Mission Planner ili QGroundControl.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/mission-planner/
