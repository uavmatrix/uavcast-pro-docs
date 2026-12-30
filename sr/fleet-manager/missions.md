# Misije

> Crtajte misije sa putnim tačkama na mapi, birajte MAVLink komande i referencu visine, čuvajte misije za celu organizaciju i otpremajte ih na bilo koji dron na mreži.

**Misije** (bočna traka **Upravljanje flotom → Misije**) je planer putnih tačaka u pregledaču. Misije se čuvaju za organizaciju, pa svaki član tima može da ih učita, a vlasnik ili administrator može da ih otpremi na bilo koji dron na mreži.

![Planer misija sa obrascem pregleda putnih tačaka nacrtanim na satelitskoj mapi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Planer misija u Satellite stilu sa mrežom pregleda od 18 putnih tačaka, Takeoff i Return to Launch, a zaglavlje prikazuje 18 putnih tačaka i ukupnu distancu.*

Posmatrači mogu da otvore i pregledaju sačuvane misije. Čuvanje, otpremanje i brisanje traže vlasnika ili administratora.

## Planiranje misije

1. Izaberite **Napravi novu** (ili **Misije → Nova misija**).
2. Kliknite na mapu da dodate putne tačke. Prevucite putnu tačku da je pomerite. Dok postavljate, **Sled. WP** prikazuje distancu od prethodne putne tačke (**Preth.:**) i od početnog položaja (**Početni položaj:**).
3. Otvorite panel putnih tačaka (**n putnih tačaka**) da izmenite svaki red: **Komanda**, **Parametri**, **Vis.**, **Referenca visine** i **Poluprečnik**. Prevucite redove da ih poredate. Red **H** je početni položaj.
4. Podesite **Podrazumevano:** za nove putne tačke na vrhu panela: **Vis.** (podrazumevano 50 m) i **WP poluprečnik** (podrazumevano 30 m).

![Panel putnih tačaka sa kolonama za komandu, parametre, koordinate, visinu, referencu visine, poluprečnik i distancu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Panel putnih tačaka sa Takeoff, nekoliko redova Waypoint, Change Speed i Return to Launch, a referenca visine postavljena na Relativna.*

### Referenca visine

| Referenca | Visina se meri od |
| --- | --- |
| **Relativna** (podrazumevano) | Početnog položaja |
| **Apsolutna** | Srednjeg nivoa mora |
| **Teren** | Tla ispod putne tačke (potrebni su podaci o terenu na kontroleru leta) |

### Komande

**Komanda** je pretraživi birač koji prikazuje MAVLink komande za misije koje ArduPilot razume, grupisane ovako:

- **Navigacija:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay i još.
- **Uslovi:** Delay, Change Alt, Distance, Yaw.
- **Do komande:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition i druge.

Komande koje imaju parametre (na primer vreme kašnjenja, broj krugova, brzinu ili PWM servoa) dobijaju polja za izmenu u **Parametri**.

Ograničenja: visina od 0 do 10.000 m, poluprečnik od 1 do 1.000 m, najmanje jedna putna tačka.

## Čuvanje

Izaberite **Sačuvaj**, unesite **Ime** (do 100 znakova) i opciono **Opis**, pa potvrdite **Sačuvaj misiju**. Zaglavlje prikazuje **Nesačuvano** dok ima izmena; **Ažuriraj misiju** ih čuva. Sačuvane misije otvarate pod **Misije → Sačuvane misije**.

## Otpremanje na dron

1. Sačuvajte misiju. Nesačuvana misija ne može da se otprema (**Misija nije sačuvana**).
2. Izaberite **Otpremi na dron**, izaberite dron pod **Izaberite dron** i potvrdite.
3. Sačekajte potvrdu. Otpremanje ističe posle 30 sekundi ako dron ne odgovori.

![Dijalog Otpremanje misije na dron sa listom dronova na mreži](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dijalog Otpremanje misije na dron sa dronovima na mreži među kojima birate.*

Da biste je leteli, izaberite misiju na [kontrolnom panelu](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-control/#mission) drona i izaberite **Pokreni**. Ako se misija na dronu razlikuje od one koju ste izabrali, panel nudi **Otpremi i pokreni**.

## Čitanje misije sa drona

Pod **Misije → Pročitaj sa drona** izaberite dron na mreži. Njegova trenutna misija se učitava u planer kao **Misija iz *name***. Sačuvajte je da biste zadržali kopiju, na primer pre nego što je prepišete.

> **Proverite misiju u zemaljskoj stanici pre leta**
>
> Fleet Manager otprema tačno ono što ste isplanirali. Pre automatskog leta proverite misiju i failsafe-ove vozila u QGroundControl ili Mission Planner, kao i kod svakog drugog alata za planiranje.

Source: https://docs.uavmatrix.com/sr/fleet-manager/missions/
