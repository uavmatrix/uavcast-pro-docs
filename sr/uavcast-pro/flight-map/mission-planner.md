# Kartica Planiranje misije

> Isplanirajte misiju sa putnim tačkama na kartici Planiranje misije u UAVcast-Pro, podesite referentnu visinu i poluprečnik, sačuvajte je kao .waypoints datoteku i otpremite na ArduPilot kontroler leta.

Kartica Planiranje misije omogućava vam da u pregledaču isplanirate jednostavnu misiju sa putnim tačkama i otpremite je na kontroler leta preko UAVcast-Pro, sa bilo kog mesta gde je veb-interfejs dostupan. Misije se čuvaju u istom `.waypoints` formatu (QGC WPL 110) koji koriste Mission Planner i QGroundControl, pa ih možete prebacivati između alata. Otvorite **Mapa leta → Planiranje misije**.

![Kartica Planiranje misije sa satelitskom mapom, praznom tabelom putnih tačaka i dugmadima Sačuvaj, Učitaj, Otpremi, Pročitaj i Obriši](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--mission-planner.webp)

*Mapa leta → Planiranje misije pre dodavanja putne tačke. Kliknite na mapu da dodate jednu.*

## Pravljenje misije

1. Kliknite na mapu tamo gde treba da bude prva putna tačka. Prvi put **Podesi podrazumevane vrednosti** traži **Podrazumevana visina (metri)**, **Poluprečnik putne tačke (metri)** i **Referentna visina**. Izaberite **Nastavi**.
2. Nastavite da klikćete i dodajete putne tačke. Prevucite oznaku da je pomerite.
3. Podesite svaku putnu tačku u tabeli: **Vis (m)**, **Okvir** i **Poluprečnik (m)**. Uklonite putnu tačku u koloni **Radnja**.
4. Proverite **Putne tačke** i **Rastojanje** za ukupnu rutu.

| Podrazumevano | Vrednost | Opcije |
| --- | --- | --- |
| **Podrazumevana visina (metri)** | `100` | bilo koja |
| **Poluprečnik putne tačke (metri)** | `30` | bilo koja |
| **Referentna visina** | **Relativna** | **Relativna** (iznad početnog položaja), **Apsolutna** (iznad srednjeg nivoa mora), **Teren** (iznad tla, potrebni su podaci o terenu na kontroleru leta) |

U tabeli se okviri skraćuju na **Rel**, **Abs** i **Ter**. Putne tačke se šalju kao `MAV_CMD_NAV_WAYPOINT`.

## Otpremanje na kontroler leta

1. Pod **Kontroler leta** izaberite **Otpremi**.
2. Potvrdite **Otpremi misiju**. Dijalog upozorava da ona zamenjuje misiju na kontroleru leta.
3. Vidite *Misija je otpremljena na kontroler leta*.

- **Pročitaj** preuzima misiju koja je na kontroleru leta u planer.
- **Obriši** uklanja putne tačke iz planera.

Za let misije koristite **Pokreni** na kartici **Radnje** mape leta, ili prebacite na AUTO sa svog daljinskog upravljača ili zemaljske stanice.

## Čuvanje i učitavanje datoteka

Pod **Datoteke**:

- **Sačuvaj** preuzima misiju kao `mission.waypoints`.
- **Učitaj** otvara `.waypoints` ili `.txt` datoteku u QGC WPL formatu, na primer onu sačuvanu u Mission Planner-u.

## Ograničenja

Ovaj planer radi samo sa običnim putnim tačkama. **Učitaj** zadržava položaj, visinu, okvir i poluprečnik svakog reda, ali svaki red pretvara u običnu putnu tačku: komande poletanja, sletanja, kruženja i DO komande (okidač kamere, servo) se ne zadržavaju, a komanda bez položaja postaje putna tačka na 0, 0. Za komande poletanja i sletanja, DO komande, mreže za snimanje terena, geoograde i rezervne tačke (rally) planirajte i otpremajte direktno iz Mission Planner-a ili QGroundControl-a.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/mission-planner/
