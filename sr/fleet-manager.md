# Fleet Manager

> UAVmatrix Fleet Manager prati svaki dron sa programom UAVcast-Pro na jednoj živoj mapi, uz daljinsko upravljanje, misije, veze sa zemaljskim stanicama i uloge u timu.

UAVmatrix Fleet Manager je veb aplikacija na adresi [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) za vođenje više dronova sa jednog mesta. Svaki dron sa programom UAVcast-Pro može da se upari sa vašom organizacijom. Posle toga vidite dron na živoj mapi, otvarate njegov terminal, šaljete komande, otpremate misije i usmeravate njegov video i telemetriju ka zemaljskim stanicama koje vaši piloti koriste.

![Kontrolna tabla aplikacije Fleet Manager sa karticama statistike, listom statusa dronova i nedavnim aktivnostima](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Kontrolna tabla: kartice statistike, lista Status drona i Nedavne aktivnosti od više članova tima.*

## Šta možete da radite

[Dodajte prvi dronUparite UAVcast-Pro dron sa 8-cifrenim kodom za oko dva minuta.](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/)[Pratite flotu uživoSvi dronovi na jednoj mapi, sa prstenovima statusa, 5-minutnim tragom i režimom praćenja.](https://docs.uavmatrix.com/sr/fleet-manager/map/)[Upravljajte dronovima daljinskiRežimi leta, armovanje i disarmovanje, misije i kalibracija pre leta iz pregledača.](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-control/)[Povežite zemaljsku stanicuLetite iz MavCraft-a preko direktne veze drona ili iz QGroundControl-a ili Mission Planner-a preko sopstvenog VPN-a.](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/)[Pozovite timUloge vlasnika, administratora i posmatrača za svaku organizaciju.](https://docs.uavmatrix.com/sr/fleet-manager/team/)[Planirajte misijeCrtajte putne tačke, sačuvajte misije za organizaciju i otpremite ih na bilo koji dron.](https://docs.uavmatrix.com/sr/fleet-manager/missions/)

## Kako se sve uklapa

Fleet Manager nikada ne razgovara direktno sa kontrolerom leta. To radi UAVcast-Pro na prateći računar drona, i on održava jednu šifrovanu vezu ka Fleet Manageru:

1. **Uparivanje.** UAVcast-Pro traži kod za uparivanje od Fleet Managera. Vi unosite kod u Fleet Manager. Fleet Manager zatim dronu predaje sopstveni klijentski sertifikat.
2. **Kontrolni kanal.** Dron se povezuje sa MQTT brokerom Fleet Managera preko TLS-a na portu **8883**, uz autentifikaciju tim sertifikatom. Telemetrija, heartbeat-ovi, komande, terminalske sesije i daljinski pristup veb interfejsu programa UAVcast-Pro prolaze kroz ovu vezu. Radi kroz NAT i mobilne mreže, jer se dron uvek povezuje ka spolja.
3. **Softver za zemaljsku kontrolu (opciono).** Da biste dron leteli i iz softvera na sopstvenom računaru, MavCraft se povezuje preko direktne veze drona, a QGroundControl ili Mission Planner preko sopstvenog VPN-a drona. Fleet Manager ne treba nijedno od toga da bi prikazao i kontrolisao dron. Pogledajte [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).

## Pojmovi

| Pojam | Šta znači u aplikaciji Fleet Manager |
| --- | --- |
| **Organizacija** | Vaša kompanija ili tim. Dronovi, misije i članovi pripadaju jednoj organizaciji. Svaki korisnik može da poseduje jednu organizaciju i da bude član bilo kog broja drugih. |
| **UAV** | Dron (ili rover, brod ili drugo vozilo) sa programom UAVcast-Pro, upareno sa jednom organizacijom u datom trenutku. Fleet Manager ga prepoznaje po ID-u uređaja koji UAVcast-Pro izvodi iz serijskog broja procesora prateći računar i sistemskog diska za pokretanje, pa zadržava identitet posle ponovnog pokretanja i promena mreže. |
| **Uparivanje** | Povezivanje UAV-a sa organizacijom 8-cifrenim kodom koji prikazuje UAVcast-Pro. Kod važi 5 minuta. |
| **Zemaljska stanica (GCS)** | Laptop ili računar sa MavCraft-om, QGroundControl-om, Mission Planner-om ili sličnim programom koji prima video i telemetriju drona. Pogledajte [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/). |
| **Connect ID** | Kod koji identifikuje direktnu vezu drona. Unesite ga u MavCraft da biste leteli dronom bez VPN-a. |
| **Uloge** | **Vlasnik**, **Administrator** ili **Posmatrač**, podešeno za svaku organizaciju. Posmatrači mogu da gledaju; administratori i vlasnik mogu da upare, kontrolišu i podešavaju. Pogledajte [Uloge i dozvole](https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/). |
| **Licence i mesta** | Svaki upareni UAV treba aktivnu licencu za UAVcast-Pro u vlasništvu člana organizacije. Članovi tima ne troše mesta. Pogledajte [Licence i mesta](https://docs.uavmatrix.com/sr/fleet-manager/licenses/). |
| **Status i upozorenja** | Oznake za van mreže, bez MAVLink-a i GPS upozorenja na mapi i listi flote, plus sistemska obaveštenja. Pogledajte [Indikatori statusa i obaveštenja](https://docs.uavmatrix.com/sr/fleet-manager/alerts-and-status/). |

## Šta vam treba

Fleet Manager je uključen u vašu licencu za UAVcast-Pro: bez posebne pretplate i bez dodatnih mesta.

> Fleet Manager je uključen u licencu za UAVcast-Pro. Svaki dron koji uparite zahteva svoju licencu.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/sr-Latn/checkout) · [Pogledajte pakete i cene](https://uavmatrix.com/sr-Latn/products)

- UAVmatrix nalog (isti koji koristite na [uavmatrix.com](https://uavmatrix.com/) za kupovinu licenci).
- Najmanje jedan prateći računar sa instaliranim programom UAVcast-Pro i aktiviranom licencom. Pogledajte [Instalacija](https://docs.uavmatrix.com/sr/get-started/installation/) i [Aktivirajte licencu](https://docs.uavmatrix.com/sr/get-started/license-activation/).
- Internet na dronu sa odlaznim HTTPS-om (443) i otvorenim TCP **8883**.

## Počnite ovde

1. [Podesite organizaciju](https://docs.uavmatrix.com/sr/fleet-manager/set-up-organization/)
2. [Dodajte prvi dron](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/)
3. [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/)
4. [Pozovite tim](https://docs.uavmatrix.com/sr/fleet-manager/team/)

Source: https://docs.uavmatrix.com/sr/fleet-manager/
