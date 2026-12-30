# Fleet Manager

> UAVmatrix Fleet Manager prati svaki dron s UAVcast-Pro na jednoj karti uživo, uz daljinsko upravljanje, misije, povezivanje zemaljskih stanica i uloge u timu.

UAVmatrix Fleet Manager je web aplikacija na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) za upravljanje većim brojem dronova s jednog mjesta. Svaki dron s UAVcast-Pro može se upariti s vašom organizacijom. Nakon toga ga vidite na karti uživo, otvarate njegov terminal, šaljete naredbe, učitavate misije i usmjeravate njegov video i telemetriju do zemaljskih stanica koje koriste vaši piloti.

![Nadzorna ploča aplikacije Fleet Manager s karticama statistike, popisom statusa dronova i nedavnim aktivnostima](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Nadzorna ploča: kartice statistike, Status dronova i Nedavne aktivnosti nekoliko članova tima.*

## Što s njim možete raditi

[Dodajte prvi dronUparite dron s UAVcast-Pro 8-znamenkastim kodom za otprilike dvije minute.](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/)[Pratite flotu uživoSvi dronovi na jednoj karti sa statusnim prstenovima, 5-minutnim tragom i načinom praćenja.](https://docs.uavmatrix.com/hr/fleet-manager/map/)[Upravljajte dronovima na daljinuNačini leta, armiranje i disarmiranje, misije i kalibracija prije leta iz preglednika.](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-control/)[Spojite zemaljsku stanicuLetite iz MavCraft-a preko izravne veze drona ili iz QGroundControl-a ili Mission Plannera preko vlastitog VPN-a drona.](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/)[Pozovite timUloge Vlasnik, Administrator i Promatrač po organizaciji.](https://docs.uavmatrix.com/hr/fleet-manager/team/)[Planirajte misijeCrtajte putne točke, spremajte misije za organizaciju i pošaljite ih na bilo koji dron.](https://docs.uavmatrix.com/hr/fleet-manager/missions/)

## Kako sve to funkcionira

Fleet Manager nikad ne komunicira izravno s kontrolerom leta. To radi UAVcast-Pro na pomoćnom računalu drona, a on održava jednu šifriranu vezu s Fleet Managerom:

1. **Uparivanje.** UAVcast-Pro traži kod za uparivanje. Vi taj kod unesete u Fleet Manager. Fleet Manager zatim dronu daje vlastiti klijentski certifikat.
2. **Kontrolni kanal.** Dron se spaja na MQTT posrednika aplikacije Fleet Manager preko TLS-a na portu **8883**, s tim certifikatom za autentikaciju. Telemetrija, heartbeat, naredbe, terminalske sesije i udaljeni pristup web sučelju UAVcast-Pro prolaze ovom vezom. Radi kroz NAT i mobilne mreže, jer se dron uvijek spaja prema van.
3. **Upravljački programi zemaljske stanice (neobavezno).** Za letenje dronom i iz softvera na vlastitom računalu, MavCraft se spaja preko izravne veze drona, a QGroundControl ili Mission Planner preko VPN-a samog drona. Fleet Manager za prikaz i upravljanje dronom ne treba nijedno od toga. Pogledajte [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).

## Pojmovi

| Pojam | Što znači u aplikaciji Fleet Manager |
| --- | --- |
| **Organizacija** | Vaša tvrtka ili tim. Dronovi, misije i članovi pripadaju jednoj organizaciji. Svaki korisnik može biti vlasnik jedne organizacije i član bilo kojeg broja drugih. |
| **UAV** | Dron (ili rover, brod ili drugo vozilo) s UAVcast-Pro, upareni s jednom organizacijom u isto vrijeme. Fleet Manager ga prepoznaje po ID-u uređaja koji UAVcast-Pro izvodi iz serijskog broja CPU-a i diska za pokretanje pomoćnog računala. ID tako ostaje isti nakon ponovnog pokretanja i promjene mreže. |
| **Uparivanje** | Povezivanje UAV-a s organizacijom 8-znamenkastim kodom koji prikazuje UAVcast-Pro. Kod vrijedi 5 minuta. |
| **Zemaljska stanica (GCS)** | Laptop ili računalo s programom MavCraft, QGroundControl, Mission Planner ili sličnim koje prima video i telemetriju drona. Pogledajte [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/). |
| **Connect ID** | Kod koji identificira izravnu vezu drona. Zalijepite ga u MavCraft da letite dronom bez VPN-a. |
| **Uloge** | **Vlasnik**, **Administrator** ili **Promatrač**, postavljeni po organizaciji. Promatrači mogu pratiti; administratori i vlasnik mogu uparivati, upravljati i podešavati. Pogledajte [Uloge i dopuštenja](https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/). |
| **Licence i mjesta** | Svaki upareni UAV treba aktivnu licencu za UAVcast-Pro u vlasništvu člana organizacije. Članovi tima ne troše mjesta. Pogledajte [Licence](https://docs.uavmatrix.com/hr/fleet-manager/licenses/). |
| **Status i obavijesti** | Stanja na mreži, izvan mreže, bez MAVLinka i GPS upozorenja na karti i popisu flote, uz obavijesti sustava. Pogledajte [Statusni pokazatelji i obavijesti](https://docs.uavmatrix.com/hr/fleet-manager/alerts-and-status/). |

## Što vam treba

Fleet Manager je uključen u vašu licencu za UAVcast-Pro: nema zasebne pretplate ni dodatnih mjesta.

> Fleet Manager je uključen uz licencu UAVcast-Pro. Svaki dron koji uparite treba jednu licencu.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/hr/checkout) · [Pogledajte pakete i cijene](https://uavmatrix.com/hr/products)

- UAVmatrix račun (isti onaj koji koristite na [uavmatrix.com](https://uavmatrix.com/) za kupnju licenci).
- Najmanje jedno pomoćno računalo s instaliranim UAVcast-Pro i aktiviranom licencom. Pogledajte [Instalacija](https://docs.uavmatrix.com/hr/get-started/installation/) i [Aktivirajte licencu](https://docs.uavmatrix.com/hr/get-started/license-activation/).
- Internet na dronu s dopuštenim izlaznim HTTPS-om (443) i otvorenim TCP portom **8883**.

## Počnite ovdje

1. [Postavite organizaciju](https://docs.uavmatrix.com/hr/fleet-manager/set-up-organization/)
2. [Dodajte prvi dron](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/)
3. [Spojite zemaljsku stanicu](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/)
4. [Pozovite tim](https://docs.uavmatrix.com/hr/fleet-manager/team/)

Source: https://docs.uavmatrix.com/hr/fleet-manager/
