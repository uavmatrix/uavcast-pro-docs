# NTRIP / RTK korekcije

> Strimujte RTCM3 korekcije sa NTRIP servera preko 4G/LTE do kontrolera leta za RTK Fixed pozicioniranje. Podešavanja servera, tačke montiranja, VRS i GGA.

UAVcast-Pro ima ugrađeni NTRIP klijent. Povezuje se na NTRIP v1 ili v2 server preko internet veze drona, prima RTCM3 korekcije i prosleđuje ih kontroleru leta kao MAVLink `GPS_RTCM_DATA`, na isti način kao „Inject GPS“ u Mission Planner-u, ali direktno sa drona. Ne treba vam zemaljska stanica ni bazna stanica na terenu. Otvorite ga pod **Kontroler leta → NTRIP / RTK**.

## Pre početka

- GPS prijemnik sa RTK podrškom na kontroleru leta: višefrekventni prijemnik sa merenjem faze nosioca, kao što su u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ ili Septentrio Mosaic. Standardni M8/M10 GPS ignoriše korekcije.
- Nalog kod NTRIP servera: nacionalna CORS mreža, komercijalna usluga (Trimble, Hexagon, Topcon i drugi) ili [RTK2go](http://rtk2go.com/). Treba vam host, port, tačka montiranja i obično korisničko ime i lozinka.
- Internet na dronu i povezan kontroler leta.

## Podesite NTRIP klijent

1. Idite na **Kontroler leta → NTRIP / RTK**.
2. Pod **Server**, unesite **Host servera** (na primer `ntrip.example.com`) i **Port** (`2101` za većinu servera).
3. Unesite **Korisničko ime** i **Lozinka** pod **Autentifikacija**. Izaberite **Proveri vezu** da proverite: *Server je prihvatio podatke za prijavu.*
4. Izaberite **Pregledaj tačke montiranja**, izaberite najbližu tačku na listi i izaberite **Izaberi**. Ili je upišite u **Tačka montiranja**.
5. Ako je tačka montiranja VRS ili „najbliža baza“ strim (kolona **NMEA** kaže **Obavezno**), ostavite uključeno **Šalji GGA uzvodno**.
6. Uključite **Uključi NTRIP klijent**.

Kartica **Status** menja se u **Prenose se korekcije** i prikazuje **Ukupno primljeno**, **Protok**, **Poslednji RTCM okvir** i **Nedavne vrste poruka**. Uz čist nebo, **RTK fiks na kontroleru leta** prelazi sa **3D fiks** na **RTK float**, a zatim na **RTK fiksirano**, obično za minut ili dva.

![Kartica NTRIP / RTK sa panelom stanja Isključeno i nultim brojačima, i karticom kvaliteta GPS-a](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Kontroler leta → NTRIP / RTK pre podešavanja servera: stanje Isključeno, brojači na nuli i bez GPS fiksa.*

## Podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Uključi NTRIP klijent** | Isključeno | Uključeno, isključeno |  |
| **Host servera** | prazno | ime hosta ili IP | Obavezno. |
| **Port** | `2101` | 1–65535 | Neki serveri sa TLS-om koriste 2102 ili 443. |
| **Tačka montiranja** | prazno | naziv tačke montiranja servera | Obavezno. Koristite **Pregledaj tačke montiranja** da pročitate listu servera (sourcetable). |
| **Koristi TLS (HTTPS)** | Isključeno | Uključeno, isključeno | Za servere koji traže TLS. Većina javnih servera koristi običan TCP. |
| **Korisničko ime** / **Lozinka** | prazno |  | Ostavite prazno za servere bez prijave. RTK2go traži pravu e-adresu kao korisničko ime i bez lozinke. |
| **Šalji GGA uzvodno** | Uključeno | Uključeno, isključeno | Šalje vaš položaj kao NMEA `$GPGGA`, pa VRS i serveri sa najbližom tačkom mogu da naprave korekcije za vašu lokaciju. |
| **Interval slanja (sekunde)** | `10` | sekunde | Koliko često se šalje GGA. |
| **Izvor pozicije** | **Pozicija uživo sa kontrolera leta** | **Pozicija uživo sa kontrolera leta**, **Fiksna ručno unesena pozicija** |  |
| **Geografska širina** / **Geografska dužina** / **Visina (m)** | `0` |  | Ručni položaj. Koristi se i kao rezerva dok kontroler leta nema GPS fiks. |

## Čitajte karticu kvaliteta GPS-a

**Kvalitet GPS-a** prikazuje uživo fiks sa kontrolera leta, plus merenje koje se ne oslanja na sopstvenu procenu prijemnika:

- **Tip fiksa** i **Sateliti**.
- **Horizontalna tačnost** i **Vertikalna tačnost**: procena samog prijemnika.
- **Stabilnost pozicije (1σ)**: koliko se položaj zaista pomera dok dron stoji, mereno kratko vreme. U letu prikazuje **Pokreće se**.
- **Poslednja korekcija**: vreme od poslednjeg RTCM okvira koji je prosleđen. Ako ovo stalno raste, korekcije su prestale.

Ako vidite **Prijemnik ne javlja RTK stanje**, kontroler leta nikad nije javio RTK stanje. Obično GPS nije sa RTK podrškom. Korekcije se i dalje prosleđuju.

## Preko mobilne veze

Korekcije su male (obično 1 do 5 kbit/s), pa lako stanu pored telemetrije i videa. Posle kratkog pada interneta klijent se ponovo povezuje za nekoliko sekundi. Tihu vezu sa serverom program otkriva za 15 sekundi i ponovo je otvara.

[Kontrolna tabla](https://docs.uavmatrix.com/sr/uavcast-pro/dashboard/) prikazuje stanje klijenta u redu **RTK korekcije**.

## Rešavanje problema

| Simptom | Proverite |
| --- | --- |
| Status **Greška**, **Odgovor servera** prikazuje `401` | Pogrešno korisničko ime ili lozinka, ili nalog nema pravo na ovu tačku montiranja. |
| **Povezano**, ali nema RTCM okvira | Tačka montiranja traži GGA. Uključite **Šalji GGA uzvodno** i proverite da kontroler leta ima 3D fiks, ili postavite ručni položaj. |
| Stižu RTCM okviri, a fiks ostaje na **3D fiks** | GPS nema RTK podršku, ili GNSS sistemi tačke montiranja ne odgovaraju vašem prijemniku. Proverite kolonu **GNSS** u listi servera (sourcetable). |
| **RTK float**, nikad **RTK fiksirano** | Bazna stanica je predaleko (ciljajte na manje od 20 do 30 km), loš pogled na nebo ili višestruke refleksije signala (multipath). Probajte bližu tačku montiranja. |

**Dnevnik NTRIP servisa** na dnu stranice prikazuje svaku vezu, ponovno povezivanje i odgovor servera.

Više provera: [RTK korekcije ne stižu](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/ntrip-rtk/
