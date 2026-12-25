# Fleet Manager

> UAVmatrix Fleet Manager prati svaki dron s UAVcast-Pro na jednoj karti uživo, uz daljinsko upravljanje, misije, streaming preko VPN-a do zemaljskih stanica i uloge u timu.

UAVmatrix Fleet Manager je web aplikacija na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) za upravljanje većim brojem dronova s jednog mjesta. Svaki dron s UAVcast-Pro može se upariti s vašom organizacijom. Nakon toga ga vidite na karti uživo, otvarate njegov terminal, šaljete naredbe, učitavate misije i usmjeravate njegov video i telemetriju do zemaljskih stanica koje koriste vaši piloti.

![Nadzorna ploča aplikacije Fleet Manager s karticama statistike, popisom statusa dronova i nedavnim aktivnostima](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Nadzorna ploča: kartice statistike, Status dronova i Nedavne aktivnosti nekoliko članova tima.*

## Što s njim možete raditi

[Dodajte prvi dronUparite dron s UAVcast-Pro 8-znamenkastim kodom za otprilike dvije minute.](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/)[Pratite flotu uživoSvi dronovi na jednoj karti sa statusnim prstenovima, 5-minutnim tragom i načinom praćenja.](https://docs.uavmatrix.com/hr/fleet-manager/map/)[Upravljajte dronovima na daljinuNačini leta, armiranje i disarmiranje, misije i kalibracija prije leta iz preglednika.](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-control/)[Šaljite streamove na zemaljske staniceŠaljite video i MAVLink s više dronova na QGroundControl ili Mission Planner preko VPN-a.](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/)[Pozovite timUloge Vlasnik, Administrator i Promatrač po organizaciji.](https://docs.uavmatrix.com/hr/fleet-manager/team/)[Planirajte misijeCrtajte putne točke, spremajte misije za organizaciju i pošaljite ih na bilo koji dron.](https://docs.uavmatrix.com/hr/fleet-manager/missions/)

## Kako sve to funkcionira

Fleet Manager nikad ne komunicira izravno s kontrolerom leta. To radi UAVcast-Pro na pomoćnom računalu drona, a on održava jednu šifriranu vezu s Fleet Managerom:

1. **Uparivanje.** UAVcast-Pro traži kod za uparivanje. Vi taj kod unesete u Fleet Manager. Fleet Manager zatim dronu daje vlastiti klijentski certifikat.
2. **Kontrolni kanal.** Dron se spaja na MQTT posrednika aplikacije Fleet Manager preko TLS-a na portu **8883**, s tim certifikatom za autentikaciju. Telemetrija, heartbeat, naredbe, terminalske sesije i udaljeni pristup web sučelju UAVcast-Pro prolaze ovom vezom. Radi kroz NAT i mobilne mreže, jer se dron uvijek spaja prema van.
3. **Podatkovni kanal (neobavezan).** Video i MAVLink prema zemaljskoj stanici idu izravno između uređaja preko privatnog VPN-a vaše organizacije, WireGuard mreže koju vodi Fleet Manager. Bez VPN-a Fleet Manager i dalje prikazuje i upravlja dronom, ali ne usmjerava streamove.

## Pojmovi

| Pojam | Što znači u aplikaciji Fleet Manager |
| --- | --- |
| **Organizacija** | Vaša tvrtka ili tim. Dronovi, misije, VPN mreža i članovi pripadaju jednoj organizaciji. Svaki korisnik može biti vlasnik jedne organizacije i član bilo kojeg broja drugih. |
| **UAV** | Dron (ili rover, brod ili drugo vozilo) s UAVcast-Pro, upareni s jednom organizacijom u isto vrijeme. Fleet Manager ga prepoznaje po ID-u uređaja koji UAVcast-Pro izvodi iz serijskog broja CPU-a i diska za pokretanje pomoćnog računala. ID tako ostaje isti nakon ponovnog pokretanja i promjene mreže. |
| **Uparivanje** | Povezivanje UAV-a s organizacijom 8-znamenkastim kodom koji prikazuje UAVcast-Pro. Kod vrijedi 5 minuta. |
| **Zemaljska stanica (GCS)** | Laptop ili računalo s programom QGroundControl, Mission Planner ili sličnim, spojeno na VPN vaše organizacije kako bi moglo primati streamove. |
| **Dodjela streamova** | Pravilo koje kaže „pošalji video i telemetriju ovog UAV-a na tu zemaljsku stanicu”. Svaka dodjela dobiva vlastite UDP portove, pa jedna zemaljska stanica može istovremeno primati više dronova. |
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
