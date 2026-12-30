# Misije

> Crtajte misije s putnim točkama na karti, birajte MAVLink naredbe i referencu visine, spremajte misije za cijelu organizaciju i šaljite ih na bilo koji dron na mreži.

Stranica **Misije** (bočna traka **Upravljanje flotom → Misije**) je planer putnih točaka u pregledniku. Misije se spremaju za organizaciju, pa ih svi u timu mogu učitati, a vlasnik ili administrator može ih poslati na bilo koji dron na mreži.

![Planer misija s uzorkom pregleda površine nacrtanim na satelitskoj karti](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Planer misija u stilu Satellite s mrežom pregleda od 18 putnih točaka, Takeoff i Return to Launch, a u zaglavlju broj putnih točaka i ukupna udaljenost.*

Promatrači mogu otvoriti i pregledati spremljene misije. Spremanje, slanje i brisanje traže vlasnika ili administratora.

## Planiranje misije

1. Odaberite **Stvori novu** (ili **Misije → Nova misija**).
2. Kliknite na kartu da dodate putne točke. Povucite točku da je pomaknete. Dok postavljate, **Sljedeća WP** prikazuje udaljenost od prethodne točke (**Preth.:**) i od početnog položaja (**Početni:**).
3. Otvorite ladicu putnih točaka (**n putnih točaka**) da uredite svaki redak: **Naredba**, **Parametri**, **Vis.**, **Referenca visine** i **Polumjer**. Povucite retke da promijenite redoslijed. Redak **H** je početni položaj.
4. Postavite **Zadano:** za nove točke na vrhu ladice: **Vis.** (zadano 50 m) i **Radijus WP** (zadano 30 m).

![Ladica putnih točaka sa stupcima za naredbu, parametre, koordinate, visinu, referencu visine, radijus i udaljenost](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Ladica putnih točaka s retkom Takeoff, nekoliko Waypoint redaka, Change Speed i Return to Launch, s Frame postavljenim na Relative.*

### Reference visine

| Referenca visine | Visina se mjeri od |
| --- | --- |
| **Relative** (zadano) | Početnog položaja |
| **Absolute** | Srednje razine mora |
| **Terrain** | Tla ispod putne točke (treba podatke o terenu na kontroleru leta) |

### Naredbe

Birač **Command** ima pretragu i nudi MAVLink naredbe za misije koje ArduPilot razumije, grupirane ovako:

- **Navigacija:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay i ostale.
- **Uvjeti:** Delay, Change Alt, Distance, Yaw.
- **Do naredbe:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition i druge.

Naredbe koje imaju parametre (na primjer vrijeme kašnjenja, broj krugova, brzinu ili PWM servoa) dobivaju polja za uređivanje u stupcu **Parametri**.

Ograničenja: visina od 0 do 10 000 m, polumjer od 1 do 1 000 m, najmanje jedna putna točka.

## Spremanje

Odaberite **Spremi**, unesite **Naziv** (do 100 znakova) i, ako želite, **Opis**, pa potvrdite **Spremi misiju**. U zaglavlju piše **Nespremljeno** dok ima promjena. **Ažuriraj misiju** ih sprema. Spremljene misije otvorite pod **Misije → Spremljene misije**.

## Slanje dronu

1. Spremite misiju. Nespremljena misija ne može se poslati (**Misija nije spremljena**).
2. Odaberite **Pošalji na dron**, izaberite dron pod **Odaberite dron** i potvrdite.
3. Pričekajte potvrdu. Slanje istječe nakon 30 sekundi ako dron ne odgovori.

![Dijalog za slanje misije na dron s popisom dronova na mreži](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dijalog Pošalji misiju na dron s dronovima na mreži iz kojih možete odabrati.*

Za let misiju odaberite na [upravljačkoj ploči](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-control/#mission) drona i odaberite **Pokreni**. Ako se misija na dronu razlikuje od one koju ste odabrali, upravljačka ploča nudi **Pošalji i pokreni**.

## Čitanje misije s drona

Pod **Misije → Čitaj s drona** odaberite dron na mreži. Njegova trenutačna misija učitava se u planer kao **Misija iz *name***. Spremite je da zadržite kopiju, na primjer prije nego je prepišete.

> **Provjerite misiju u zemaljskoj stanici prije leta**
>
> Fleet Manager šalje točno ono što ste isplanirali. Prije automatskog leta provjerite misiju i failsafe funkcije vozila u QGroundControl ili Mission Planner, kao i u bilo kojem drugom alatu za planiranje.

Source: https://docs.uavmatrix.com/hr/fleet-manager/missions/
