# RTK GPS preko 4G-a sa NTRIP kasterom

> Prenosite RTCM3 korekcije sa NTRIP kastera preko LTE-a do kontrolera leta pomoću UAVcast-Pro za RTK fiksirano, bez bazne stanice na terenu.

UAVcast-Pro može da preuzima RTCM3 korekcije sa NTRIP kastera preko sopstvene internet veze drona i da ih prosledi kontroleru leta. Dobijate pozicioniranje RTK float ili RTK fiksirano bez nošenja bazne stanice ili zasebnog radija. Radi svaki standardni NTRIP v1 ili v2 kaster.

```text
NTRIP caster ──RTCM3 over TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► flight controller ──► RTK GPS
      ▲                                    │
      └──────── GGA position (VRS) ────────┘
```

**Potrebno vam je:**

- GPS sa podrškom za RTK na kontroleru leta, na primer modul u-blox F9P, Here3+ ili Septentrio Mosaic. Standardni navigacioni moduli M8N/M10 ne mogu da rade RTK.
- UAVcast-Pro sa kontrolerom leta u stanju **Povezano** i internetom na dronu.
- Nalog kod kastera: nacionalna CORS mreža, komercijalna usluga (Trimble, Hexagon, Topcon …) ili besplatni kaster zajednice rtk2go.com.

## 1. Unesite kaster

1. Otvorite **Kontroler leta → NTRIP / RTK**.
2. Unesite **Host servera** i **Port** (obično `2101`).
3. Uključite **Koristi TLS (HTTPS)** samo ako to zahteva vaš dobavljač. Komercijalni kasteri to često traže, javni retko.
4. Unesite **Korisničko ime** i **Lozinka**. Za rtk2go.com kao korisničko ime koristite svoju adresu e-pošte, a lozinku ostavite praznu.
5. Pritisnite **Proveri vezu**. Sačekajte **Server je prihvatio podatke za prijavu.**

## 2. Izaberite tačku montiranja

1. Pritisnite **Pregledaj tačke montiranja**. UAVcast-Pro učitava listu kastera.
2. Izaberite tačku montiranja najbližu mestu gde letite. Lista prikazuje **Format**, **GNSS**, **Država**, **Lokacija** i da li traži poziciju (**NMEA**: **Obavezno**).
3. Pritisnite **Izaberi**. Naziv se upisuje u polje **Tačka montiranja**.

![Kartica kastera sa Uključi NTRIP klijent, hostom servera, portom 2101, poljem za tačku montiranja, dugmetom Pregledaj tačke montiranja i Koristi TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Kartica kastera. Dugme Pregledaj tačke montiranja, pored polja Tačka montiranja, otvara listu tačaka montiranja.*

## 3. Pošaljite svoju poziciju (VRS i kasteri sa najbližom tačkom)

VRS i kasteri sa najbližom tačkom prave korekcije za vašu lokaciju, pa im je potrebna vaša pozicija kao NMEA GGA rečenica.

1. Ostavite **Šalji GGA uzvodno** uključeno (podrazumevano) sa **Interval slanja (sekunde)** na 10.
2. Ostavite **Izvor pozicije** na **Pozicija uživo sa kontrolera leta**.
3. Unesite **Geografska širina**, **Geografska dužina** i **Visina (m)** i pod ručnom pozicijom. UAVcast-Pro ih koristi dok kontroler leta ne dobije GPS fiks.

Za jednu fiksnu baznu stanicu GGA ne šteti, ali je možete isključiti.

## 4. Pokrenite tok

Uključite **Uključi NTRIP klijent**. Za nekoliko sekundi panel sa statusom treba da prikaže:

1. **Status**: **Prenose se korekcije**, sa **Odgovor servera** kao `ICY 200 OK`.
2. Brojač **Prosleđene RTCM poruke** raste, a **Poslednji RTCM okvir** pokazuje *upravo*.
3. **Nedavne vrste poruka** sa vašim satelitskim konstelacijama, na primer 1005, 1077, 1087, 1097.
4. Oznaka RTK fiksa prelazi sa **3D fiks** na **RTK float**, pa na **RTK fiksirano** pod otvorenim nebom.

![Kartica NTRIP / RTK sa panelom statusa koji pokazuje Isključeno i brojače na nuli, i karticom kvaliteta GPS-a koja pokazuje Nema fiksa](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Panel statusa i kartica kvaliteta GPS-a, prikazani pre podešavanja kastera (Isključeno, bez GPS fiksa). Kad korekcije počnu da teku, ova polja treba pratiti.*

Kartica **Kvalitet GPS-a** dodaje tačnost koju javlja prijemnik i izmerenu **Stabilnost pozicije (1σ)**, koja ne zavisi od sopstvene procene prijemnika. Kontrolna tabla prikazuje stanje pod **RTK korekcije**, a tip fiksa pod **GPS**.

## Gotova podešavanja

```text
Caster host   rtk2go.com
Port          2101
TLS           off
Username      you@example.com
Password      (empty)
Mountpoint    nearest one from Browse mountpoints
```

```text
Caster host   provider host name
Port          2101 (sometimes 2102 or 443)
TLS           as the provider says
Username      provider account
Password      provider password
Mountpoint    the provider's VRS mountpoint
GGA upstream  on, 10 s, live position from flight controller
```

## Dobro je znati

- Korekcije putuju istom MAVLink vezom kao telemetrija, pa veza sa kontrolerom leta mora biti aktivna.
- Posle kratkog prekida interneta korekcije se nastavljaju za nekoliko sekundi. Ako kaster prestane da šalje, UAVcast-Pro se sam ponovo povezuje.
- Tačnost opada sa udaljenošću od bazne stanice. Izaberite najbližu tačku montiranja ili koristite VRS uslugu.

## Rešavanje problema

Zaglavljeno na **Povezivanje**, odgovor `401`, nema RTCM podataka ili nema RTK fiksa: [RTK korekcije ne stižu](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/). Sva podešavanja sa ove stranice opisana su u [NTRIP / RTK](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/sr/guides/rtk-ntrip-caster/
