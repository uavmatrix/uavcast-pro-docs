# NTRIP / RTK korekcije

> Šaljite RTCM3 korekcije iz NTRIP poslužitelja preko 4G/LTE-a na kontroler leta za RTK Fixed pozicioniranje. Postavke poslužitelja, mountpointa, VRS-a i GGA-a.

UAVcast-Pro ima ugrađeni NTRIP klijent. Spaja se na NTRIP v1 ili v2 poslužitelj preko internetske veze drona, prima RTCM3 korekcije i prosljeđuje ih kontroleru leta kao MAVLink `GPS_RTCM_DATA`, na isti način kao Mission Plannerova funkcija „Inject GPS”, ali iz samog drona. Ne trebate zemaljsku ili baznu stanicu na terenu. Otvorite ga pod **Kontroler leta → NTRIP / RTK**.

## Prije početka

- GPS s podrškom za RTK na kontroleru leta: višefrekventni prijemnik s mjerenjem faze nosioca, na primjer u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ ili Septentrio Mosaic. Standardni M8/M10 GPS ignorira korekcije.
- Račun kod NTRIP poslužitelja: nacionalna CORS mreža, komercijalna usluga (Trimble, Hexagon, Topcon i drugi) ili [RTK2go](http://rtk2go.com/). Trebate host, port, mountpoint i obično korisničko ime i lozinku.
- Internet na dronu i spojen kontroler leta.

## Postavljanje NTRIP klijenta

1. Idite na **Kontroler leta → NTRIP / RTK**.
2. U odjeljku **Poslužitelj** upišite **Adresa poslužitelja** (na primjer `ntrip.example.com`) i **Port** (`2101` za većinu poslužitelja).
3. Upišite **Korisničko ime** i **Lozinku** pod **Autentifikacija**. Odaberite **Testiraj vezu** za provjeru: *Poslužitelj je prihvatio vjerodajnice.*
4. Odaberite **Pregledaj mountpointe**, na popisu označite najbliži i odaberite **Odaberi**. Ili ga upišite u polje **Mountpoint**.
5. Ako je mountpoint VRS ili stream „najbliža baza” (stupac **NMEA** kaže **Obavezno**), ostavite **Šalji GGA uzvodno** uključeno.
6. Uključite **Omogući NTRIP klijent**.

Kartica **Status** mijenja stanje u **Prijenos korekcija** i prikazuje **Ukupno primljeno**, **Propusnost**, **Zadnji RTCM okvir** i **Nedavne vrste poruka**. Uz čisto nebo, **RTK fiks** kontrolera leta prelazi s **3D fiks** na **RTK Float**, a zatim na **RTK Fixed**, obično za minutu ili dvije.

![Kartica NTRIP / RTK s panelom statusa koji prikazuje Isključeno i nulte brojače te karticom kvalitete GPS-a](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Kontroler leta → NTRIP / RTK prije postavljanja poslužitelja: status Isključeno, brojači na nuli i bez GPS fiksa.*

## Referenca postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Omogući NTRIP klijent** | Isključeno | Uključeno, isključeno |  |
| **Adresa poslužitelja** | prazno | ime računala ili IP | Obavezno. |
| **Port** | `2101` | 1–65535 | Neki TLS poslužitelji koriste 2102 ili 443. |
| **Mountpoint** | prazno | naziv mountpointa poslužitelja | Obavezno. Pomoću **Pregledaj mountpointe** pročitajte izvorni popis (sourcetable) poslužitelja. |
| **Koristi TLS (HTTPS)** | Isključeno | Uključeno, isključeno | Za poslužitelje koji traže TLS. Većina javnih poslužitelja koristi običan TCP. |
| **Korisničko ime** / **Lozinka** | prazno |  | Ostavite prazno za anonimne poslužitelje. RTK2go kao korisničko ime traži pravu e-adresu, a lozinku ne traži. |
| **Šalji GGA uzvodno** | Uključeno | Uključeno, isključeno | Šalje vašu poziciju kao NMEA `$GPGGA`, pa VRS i poslužitelji s najbližim mountpointom mogu izračunati korekcije za vašu lokaciju. |
| **Interval slanja (sekunde)** | `10` | sekunde | Koliko često se šalje GGA. |
| **Izvor pozicije** | **Uživo pozicija s kontrolera leta** | **Uživo pozicija s kontrolera leta**, **Fiksna ručna pozicija** |  |
| **Širina** / **Dužina** / **Visina (m)** | `0` |  | Ručna pozicija. Koristi se i kao zamjena dok kontroler leta nema GPS fiks. |

## Čitanje kartice kvalitete GPS-a

**Kvaliteta GPS-a** prikazuje uživo fiks s kontrolera leta i mjerenje koje se ne oslanja na vlastitu procjenu prijemnika:

- **Vrsta fiksa** i **Sateliti**.
- **Horizontalna točnost** i **Vertikalna točnost**: procjena samog prijemnika.
- **Stabilnost pozicije (1σ)**: koliko se pozicija zapravo pomiče dok dron stoji, mjereno kroz kratak prozor. U letu prikazuje **Pomicanje**.
- **Zadnja korekcija**: vrijeme od zadnjeg prosljeđenog RTCM okvira. Ako to stalno raste, korekcije su prestale.

Ako vidite **Nema RTK statusa s prijemnika**, kontroler leta nikad nije prijavio RTK status. Obično GPS nema podršku za RTK. Korekcije se i dalje prosljeđuju.

## Preko mobilne veze

Korekcije su male (obično 1 do 5 kbit/s), pa lako stanu uz telemetriju i video. Nakon kratkog prekida interneta klijent se ponovno spaja u roku od nekoliko sekundi. Tiha veza s poslužiteljem otkriva se unutar 15 sekundi i ponovno otvara.

[Nadzorna ploča](https://docs.uavmatrix.com/hr/uavcast-pro/dashboard/) prikazuje stanje klijenta u retku **RTK korekcije**.

## Rješavanje problema

| Simptom | Provjerite |
| --- | --- |
| Status **Greška**, **Odgovor poslužitelja** pokazuje `401` | Krivo korisničko ime ili lozinka, ili račun nema pristup ovom mountpointu. |
| **Povezano**, ali nema RTCM okvira | Mountpoint treba GGA. Uključite **Šalji GGA uzvodno** i provjerite ima li kontroler leta 3D fiks, ili postavite ručnu poziciju. |
| RTCM stiže, fiks ostaje na **3D fiks** | GPS nema podršku za RTK ili GNSS sustavi mountpointa ne odgovaraju vašem prijemniku. Provjerite stupac **GNSS** u izvornom popisu. |
| **RTK Float**, nikad **RTK Fixed** | Baza je predaleko (cilj je manje od 20 do 30 km), loš pogled na nebo ili višestruke refleksije (multipath). Probajte bliži mountpoint. |

**Dnevnik NTRIP usluge** na dnu stranice prikazuje svako povezivanje, ponovno povezivanje i odgovor poslužitelja.

Više provjera: [RTK korekcije ne stižu](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/ntrip-rtk/
