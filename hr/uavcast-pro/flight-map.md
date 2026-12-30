# Karta leta

> Pratite dron uživo na Karti leta u UAVcast-Pro uz kokpit HUD, video prozore, armiranje i disarmiranje, načine leta, RTL, loiter, GCS failsafe i poruke kontrolera leta.

Karta leta je web zemaljska stanica ugrađena u UAVcast-Pro. Prikazuje dron na karti s njegovim tragom, aktivnom misijom i početnim položajem, kokpit HUD, video uživo i poruke kontrolera leta. Možete armirati i disarmirati, mijenjati način leta, pokrenuti misiju te aktivirati RTL ili loiter, a sve iza potvrdnih dijaloga. Otvorite **Karta leta → Prikaz karte**.

Namijenjena je praćenju i jednostavnim naredbama s bilo kojeg telefona, tableta ili prijenosnog računala. Za potpuno planiranje misija i rad s parametrima i dalje koristite Mission Planner ili QGroundControl uz nju.

![Karta leta s kartom, kokpit HUD-om s desne strane i karticom Status s karticama veze, baterije, kontrolera leta, telemetrije, GPS-a i stava](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Karta leta → Prikaz karte na klupnoj jedinici bez GPS fiksa, pa karta ne prikazuje položaj drona.*

## Izgled

- **Karta** (lijevo): dron sa smjerom, tragom, oznakom početnog položaja i misijom. **Sateliti** prikazuje broj satelita; **Automatsko pomicanje** drži dron u središtu. Slojeve mijenjate gumbom za slojeve (**Karta ulica**, **Satelit** i drugi). Ako dron nema fiks, vidite **Nema GPS fiksa**: *Potrebna su najmanje 4 satelita*.
- **Gornja traka**: gumbi za **Snimanje** (**Telemetrija**, **KAMERA 1**, **KAMERA 2**), slobodni prostor za snimanje, brzina ažuriranja telemetrije (**1 Hz** do **10 Hz**), trenutna brzina podataka i gumb koji otvara kartu u zasebnom prozoru.
- **Kokpit** (desno): HUD stava s trakama brzine i visine, trenutni način leta, stanje armiranja, napon baterije i posljednju poruku prije armiranja.
- **Bočne kartice**: **Status**, **Mjerač**, **Radnje**, **Poruke** i **Snimke**. Povucite rub panela da promijenite veličinu; dvostrukim klikom na ručicu vraćate zadano.
- **Video prozori**: jedan za svaki aktivni stream kamere. Povlačite ih, maksimizirajte, minimizirajte ili sakrijte; skriveni se prozori smještaju kao kartice na dnu karte.

Gornja traka na svakoj stranici također prikazuje **FC povezan**, **Armirano** ili **Disarmirano**, vrstu vozila, način leta te **GCS failsafe je uključen** ili **GCS failsafe je isključen**.

## Armiranje i disarmiranje

1. Otvorite karticu **Radnje** ili upotrijebite kontrolu armiranja ispod kokpita.
2. Odaberite **Armiraj**. Dijalog upozorava: *Propeleri se mogu početi okretati. Provjerite da nitko nije blizu drona i da je prostor oko njega slobodan.*
3. Potvrdite pritiskom na **Armiraj**.

Provjere prije armiranja kontrolera leta i dalje odlučuju. Ako odbije, vidite *Dron je odbio armiranje. Provjerite poruku PreArm na zaslonu.* Razlog se prikazuje ispod kokpita i u **Porukama**.

**Disarmiraj** odmah zaustavlja motore. Kontroler leta to odbija dok dron leti.

## Promjena načina leta

Odaberite način leta u kontroli načina leta. Popis odgovara vrsti vozila (Copter, Plane, Rover, Sub) i grupiran je u **Sigurni načini** (držanje položaja i stabilizacija), **Navigacija** (autonomni načini) i **Napredni** (ručni i hitni načini). Načini s većim rizikom označeni su ikonom upozorenja i prije slanja naredbe traže potvrdu.

## Kartica Radnje

| Grupa | Gumbi | Što se događa |
| --- | --- | --- |
| **Misija** | **Čitaj**, **Sakrij**, **Pokreni**, **Izbriši** | **Čitaj** učitava misiju s kontrolera leta na kartu. **Pokreni** je pokreće (uz potvrdu). **Izbriši** briše misiju s kontrolera leta i čeka njegovu potvrdu. |
| **Načini** | **Kruženje neograničeno**, **RTL** | Brze promjene načina. |
| **Prije leta** | **Kalibracija prije leta**, **Učitaj misiju**, **Izbriši misiju** | Kalibracija pokreće zemaljsku kalibraciju kontrolera leta (žiroskop, barometar). Samo na tlu. |
| **Hitne naredbe** | **Povratak na polazište**, **Neograničeno kruženje** | Iza potvrde. RTL vraća dron i sleti ga ili ga zadrži u kruženju prema postavkama kontrolera leta. Neograničeno kruženje kruži oko trenutnog položaja. |
| **Failsafe** | prekidač **GCS failsafe** | Zapisuje `FS_GCS_ENABLE` (Copter) i `FS_GCS_ENABL` (Plane) na kontroler leta. |

> **Uključite GCS failsafe za letove preko mobilne mreže**
>
> GCS failsafe se aktivira kad kontroler leta prestane primati heartbeat poruke od zemaljske stanice. Preko 4G/LTE-a veza može prekinuti u bilo kojem trenutku. Prije nego što se oslonite na failsafe, u zemaljskoj stanici konfigurirajte što on radi (akcija `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`).

Korisnici s pravom samo čitanja vide karticu **Radnje**, ali je ne mogu koristiti (*Korisnici s pravom samo čitanja ne mogu upravljati dronom*).

## Poruke

**Poruke** navodi svaku tekstualnu poruku kontrolera leta. **Aktivna upozorenja** prikazuju trenutne probleme (na primjer neuspjehe prije armiranja) odvojeno od **Dnevnika poruka**. Uključite **Samo problemi** da sakrijete rutinske poruke, a **Obriši dnevnik** da krenete ispočetka. Kartica prikazuje oznaku s brojem aktivnih upozorenja.

## Kartice Status i Mjerač

- **Status**: kartice za **VEZA** (gubitak paketa, povezano), **KONTROLER LETA** (armirano, način, vozilo), brzinu podataka telemetrije, položaj, **GPS** (fiks, sateliti, **VISINA (AGL)**, **VISINA (AMSL)**) i **BATERIJA**.
- **Mjerač**: okrugli instrumenti za iste podatke.

AGL je visina iznad točke polijetanja; AMSL je iznad srednje razine mora.

## Postavke karte

| Postavka | Što radi |
| --- | --- |
| **Automatsko pomicanje** | Drži dron u središtu karte. |
| **Prikaži smjer zrakoplova** | Crta liniju smjera od drona. |
| **Duljina traga** | Broj točaka u tragu leta. |
| **Boja traga** | Boja traga. **Izbriši trag leta** ga uklanja. |
| **Prikaži udaljenost od početnog položaja** | Prikazuje udaljenost do oznake početnog položaja. |
| **Vrati na zadane** | Vraća sve postavke karte. |

## Zasebni prozori

- **Prozor karte leta**: gumb s desne strane gornje trake otvara samo kartu u novom prozoru (`/flightmapwindow`), dimenzioniran za drugi monitor.
- **HUD prozor**: iz kokpita otvorite HUD u vlastitom prozoru (`/hud`).

![Kokpit HUD s indikatorom stava, trakama brzine i visine, smjerom i načinom leta](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Kokpit HUD na /hud. Horizont je ovdje okrenut naopako jer je kontroler leta na ovoj klupnoj jedinici montiran naopako.*

## Brzina ažuriranja telemetrije

Birač brzine na gornjoj traci (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) određuje koliko često UAVcast-Pro šalje telemetriju pregledniku. Ne mijenja ono što primaju zemaljske stanice. Na sporoj vezi s web sučeljem koristite nisku brzinu.

## Povezano

- [Kartica Planiranje misije](https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/mission-planner/)
- [Radio (RC kanali)](https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/radio/)
- [MAVLink inspektor](https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/inspector/)
- [Analiza leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/flight-analytics/)
- [Snimke i pregled leta](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/
