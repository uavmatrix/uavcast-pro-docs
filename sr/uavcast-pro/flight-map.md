# Mapa leta

> Pratite dron uživo na mapi leta u UAVcast-Pro uz kokpit HUD, prozore sa videom, armovanje i disarmovanje, režime leta, RTL, kruženje, GCS failsafe i poruke kontrolera leta.

Mapa leta je zemaljska stanica u pregledaču, ugrađena u UAVcast-Pro. Prikazuje dron na mapi sa njegovim tragom, aktivnom misijom i početnim položajem, kokpit HUD, video uživo i poruke kontrolera leta. Možete armovati i disarmovati, menjati režim leta, pokrenuti misiju i aktivirati RTL ili kruženje, a sve to ide iza dijaloga za potvrdu. Otvorite **Mapa leta → Prikaz mape**.

Namenjena je praćenju i jednostavnim komandama sa bilo kog telefona, tableta ili laptopa. Za potpuno planiranje misija i rad sa parametrima i dalje koristite Mission Planner ili QGroundControl uz nju.

![Mapa leta sa mapom, kokpit HUD-om desno i karticom Status sa karticama za vezu, bateriju, kontroler leta, telemetriju, GPS i stav](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Mapa leta → Prikaz mape na test jedinici bez GPS fiksa, pa mapa ne pokazuje položaj drona.*

## Raspored

- **Mapa** (levo): dron sa pravcem, tragom, oznakom početnog položaja i misijom. **Sat** prikazuje broj satelita, a **Automatsko pomeranje** drži dron u centru. Slojeve menjate dugmetom za slojeve (**Ulična mapa**, **Satelit** i ostali). Ako dron nema fiksiranje, vidite **Nema GPS fiksa**: *Potrebno je najmanje 4 satelita*.
- **Gornja traka**: dugmad za **Snimanje** (**Telemetrija**, **CAM 1**, **CAM 2**), slobodan prostor za snimanje, brzina ažuriranja telemetrije (**1 Hz** do **10 Hz**), trenutna brzina podataka i dugme koje otvara mapu u zasebnom prozoru.
- **Kokpit** (desno): HUD sa stavom letelice, trakama brzine i visine, trenutni režim leta, stanje armovanja, napon baterije i poslednja poruka pre armovanja.
- **Bočne kartice**: **Status**, **Merač**, **Radnje**, **Poruke** i **Snimci**. Prevucite ivicu panela da promenite veličinu; dvaput kliknite na ručicu da vratite podrazumevanu.
- **Prozori sa videom**: jedan za svaki aktivni tok kamere. Prevucite ih, maksimizujte, minimizujte ili sakrijte; sakriveni prozori se smeštaju kao kartice na dnu mape.

Gornja traka na svim stranicama takođe prikazuje **FC povezan**, **Armovano** / **Disarmovano**, tip vozila, režim leta i **GCS failsafe je uključen** ili **GCS failsafe je isključen**.

## Armovanje i disarmovanje

1. Otvorite karticu **Radnje** ili upotrebite kontrolu za armovanje ispod kokpita.
2. Izaberite **Armuj**. Dijalog upozorava: *Propeleri mogu početi da se okreću. Proverite da niko nije blizu drona i da je prostor oko njega slobodan.*
3. Potvrdite sa **Armuj**.

Kontroler leta i dalje sam odlučuje na osnovu sopstvenih provera pre armovanja. Ako odbije, vidite *Dron je odbio armovanje. Proverite PreArm poruku na ekranu.* Razlog se pojavljuje ispod kokpita i na kartici **Poruke**.

**Disarmuj** odmah zaustavlja motore. Kontroler leta to odbija dok dron leti.

## Promena režima leta

Izaberite režim iz kontrole za režim leta. Lista zavisi od tipa vozila (Copter, Plane, Rover, Sub) i grupisana je u odeljke **Bezbedni režimi** (zadržavanje položaja i stabilizacija), **Navigacija** (autonomni režimi) i **Napredno** (ručni i hitni režimi). Režimi većeg rizika označeni su ikonicom upozorenja i traže potvrdu pre nego što se komanda pošalje.

## Kartica Radnje

| Grupa | Dugmad | Šta se dešava |
| --- | --- | --- |
| **Misija** | **Pročitaj**, **Sakrij**, **Pokreni**, **Obriši** | **Pročitaj** učitava misiju sa kontrolera leta na mapu. **Pokreni** je pokreće (uz potvrdu). **Obriši** briše misiju sa kontrolera leta i čeka njegovu potvrdu. |
| **Režimi** | **Kruženje bez ogr.**, **RTL** | Brze promene režima. |
| **Pre leta** | **Kalibracija pre leta**, **Učitaj misiju**, **Obriši misiju** | Kalibracija pokreće kalibraciju kontrolera leta na tlu (žiroskop, barometar). Samo na tlu. |
| **Hitne komande** | **Povratak na polazište**, **Kruženje bez ograničenja** | Uz potvrdu. RTL vraća dron, pa sleće ili kruži, zavisno od podešavanja kontrolera leta. Kruženje bez ograničenja kruži oko trenutnog položaja. |
| **Failsafe** | prekidač **GCS failsafe** | Upisuje `FS_GCS_ENABLE` (Copter) i `FS_GCS_ENABL` (Plane) na kontroler leta. |

> **Uključite GCS failsafe za letove preko mobilne mreže**
>
> GCS failsafe se aktivira kada kontroler leta prestane da prima MAVLink heartbeat od zemaljske stanice. Preko 4G/LTE-a veza može da pukne u bilo kom trenutku. Pre nego što se oslonite na failsafe, podesite u svojoj zemaljskoj stanici šta on radi (akcija `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`).

Korisnici sa pravom samo čitanja vide karticu Radnje, ali je ne mogu koristiti (*Korisnici sa pravom samo čitanja ne mogu da upravljaju dronom*).

## Poruke

**Poruke** prikazuju svaku tekstualnu poruku sa kontrolera leta. **Aktivna obaveštenja** prikazuju trenutne probleme (na primer greške pre armovanja) odvojeno od **Zapisa poruka**. Uključite **Samo problemi** da sakrijete rutinske poruke, a **Obriši zapis** da počnete ispočetka. Kartica prikazuje značku sa brojem aktivnih obaveštenja.

## Kartice Status i Merač

- **Status**: kartice za **VEZA** (gubitak paketa, povezanost), **KONTROLER LETA** (armovano, režim, vozilo), brzinu podataka telemetrije, položaj, **GPS** (fiksiranje, sateliti, **VISINA (AGL)**, **VISINA (AMSL)**) i **BATERIJA**.
- **Merač**: okrugli instrumenti sa istim podacima.

AGL je visina iznad tačke poletanja; AMSL je visina iznad srednjeg nivoa mora.

## Podešavanja mape

| Podešavanje | Šta radi |
| --- | --- |
| **Automatsko pomeranje** | Drži dron u centru mape. |
| **Prikaži pravac drona** | Crta liniju pravca od drona. |
| **Dužina traga** | Broj tačaka koje se čuvaju na tragu leta. |
| **Boja traga** | Boja traga. **Obriši trag leta** ga uklanja. |
| **Prikaži rastojanje do početnog položaja** | Prikazuje rastojanje do oznake početnog položaja. |
| **Vrati na podrazumevano** | Vraća sva podešavanja mape. |

## Prozori u zasebnom prikazu

- **Prozor mape leta**: dugme na desnoj strani gornje trake otvara samo mapu u novom prozoru (`/flightmapwindow`), podešenom za drugi monitor.
- **HUD prozor**: iz kokpita otvorite HUD u zasebnom prozoru (`/hud`).

![Kokpit HUD sa indikatorom stava, trakama brzine i visine, pravcem i režimom leta](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Kokpit HUD na /hud. Horizont je ovde naopako jer je kontroler leta na ovoj test jedinici montiran naopako.*

## Brzina ažuriranja telemetrije

Birač brzine na gornjoj traci (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) određuje koliko često UAVcast-Pro šalje telemetriju pregledaču. Ne menja ono što primaju vaše zemaljske stanice. Na sporoj vezi ka veb-interfejsu koristite nižu brzinu.

## Povezani članci

- [Kartica Planiranje misije](https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/mission-planner/)
- [Radio (RC kanali)](https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/radio/)
- [MAVLink inspektor](https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/inspector/)
- [Analitika leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/flight-analytics/)
- [Snimci i pregled leta](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/
