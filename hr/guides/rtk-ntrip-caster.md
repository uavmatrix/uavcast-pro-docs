# RTK GPS preko 4G-a s NTRIP poslužiteljem

> Šaljite RTCM3 korekcije od NTRIP poslužitelja preko LTE-a do kontrolera leta uz UAVcast-Pro za RTK fiks, bez bazne stanice na terenu.

UAVcast-Pro može preuzeti RTCM3 korekcije od NTRIP poslužitelja preko vlastite internetske veze drona i proslijediti ih kontroleru leta. Dobivate RTK Float ili RTK Fixed pozicioniranje bez nošenja bazne stanice ili zasebnog radija. Radi svaki standardni NTRIP v1 ili v2 poslužitelj.

```text
NTRIP poslužitelj ──RTCM3 preko TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► kontroler leta ──► RTK GPS
      ▲                                         │
      └──────── GGA pozicija (VRS) ─────────────┘
```

**Trebat će vam:**

- RTK GPS na kontroleru leta, na primjer modul u-blox F9P, Here3+ ili Septentrio Mosaic. Standardni navigacijski moduli M8N/M10 ne mogu raditi RTK.
- UAVcast-Pro s kontrolerom leta **Povezano** i internetom na dronu.
- Račun kod poslužitelja: nacionalna CORS mreža, komercijalna usluga (Trimble, Hexagon, Topcon …) ili besplatni zajednički poslužitelj rtk2go.com.

## 1. Unos poslužitelja

1. Otvorite **Kontroler leta → NTRIP / RTK**.
2. Unesite **Adresa poslužitelja** i **Port** (obično `2101`).
3. Uključite **Koristi TLS (HTTPS)** samo ako to traži vaš pružatelj. Komercijalni poslužitelji to često traže, javni rijetko.
4. Unesite **Korisničko ime** i **Lozinka**. Za rtk2go.com kao korisničko ime upišite svoju e-mail adresu, a lozinku ostavite praznu.
5. Pritisnite **Testiraj vezu**. Pričekajte **Poslužitelj je prihvatio vjerodajnice.**

## 2. Odabir mountpointa

1. Pritisnite **Pregledaj mountpointe**. UAVcast-Pro učitava popis poslužitelja.
2. Odaberite mountpoint najbliži mjestu gdje letite. Popis prikazuje **Format**, **GNSS**, **Država**, **Lokacija** i traži li poziciju (**NMEA**: **Obavezno**).
3. Pritisnite **Odaberi**. Naziv se upisuje u **Mountpoint**.

![Kartica poslužitelja s Omogući NTRIP klijent, adresom poslužitelja, portom 2101, poljem mountpoint, gumbom Pregledaj mountpointe i Koristi TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Kartica Poslužitelj. Pregledaj mountpointe, pored polja Mountpoint, otvara popis mountpointa.*

## 3. Slanje vaše pozicije (VRS i poslužitelji s najbližim mountpointom)

VRS i poslužitelji s najbližim mountpointom grade korekcije za vašu lokaciju, pa im treba vaša pozicija kao NMEA GGA rečenica.

1. Ostavite **Šalji GGA uzvodno** uključeno (zadano) s **Interval slanja (sekunde)** na 10.
2. Ostavite **Izvor pozicije** na **Uživo pozicija s kontrolera leta**.
3. Unesite **Širina**, **Dužina** i **Visina (m)** i pod ručnu poziciju. UAVcast-Pro koristi nju dok kontroler leta nema GPS fiks.

Za jednu fiksnu baznu stanicu GGA ne smeta, ali je možete isključiti.

## 4. Pokretanje toka

Uključite **Omogući NTRIP klijent**. Unutar nekoliko sekundi panel statusa trebao bi pokazati:

1. **Status**: **Prijenos korekcija**, s **Odgovor poslužitelja** poput `ICY 200 OK`.
2. **Proslijeđene RTCM poruke** koje rastu i **Zadnji RTCM okvir** na *upravo sad*.
3. **Nedavne vrste poruka** s vašim satelitskim sustavima, na primjer 1005, 1077, 1087, 1097.
4. Oznaku RTK fiksa koja prelazi s **3D fiks** na **RTK float**, a zatim na **RTK fiks** pod otvorenim nebom.

![Kartica NTRIP / RTK s panelom statusa koji pokazuje Isključeno i nulte brojače te karticom Kvaliteta GPS-a koja pokazuje Nema fiksa](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Panel statusa i kartica kvalitete GPS-a, prikazani prije postavljanja poslužitelja (Isključeno, bez GPS fiksa). Kad teku korekcije, ova su polja koja pratite.*

Kartica **Kvaliteta GPS-a** dodaje točnost koju prijavljuje prijemnik i izmjerenu **Stabilnost pozicije (1σ)** koja ne ovisi o procjeni samog prijemnika. Nadzorna ploča prikazuje stanje pod **RTK korekcije**, a vrstu fiksa pod **GPS**.

## Predlošci

```text
Adresa poslužitelja   rtk2go.com
Port                  2101
TLS                   isključeno
Korisničko ime        you@example.com
Lozinka               (prazno)
Mountpoint            najbliži s popisa Pregledaj mountpointe
```

```text
Adresa poslužitelja   ime domaćina pružatelja
Port                  2101 (ponekad 2102 ili 443)
TLS                   kako kaže pružatelj
Korisničko ime        korisnički račun pružatelja
Lozinka               lozinka pružatelja
Mountpoint            VRS mountpoint pružatelja
GGA uzvodno           uključeno, 10 s, uživo pozicija s kontrolera leta
```

## Dobro je znati

- Korekcije putuju istom MAVLink vezom kao telemetrija, pa veza prema kontroleru leta mora raditi.
- Nakon kratkog pada interneta korekcije se nastavljaju unutar nekoliko sekundi. Ako poslužitelj utihne, UAVcast-Pro se sam ponovno spaja.
- Točnost opada s udaljenošću od bazne stanice. Odaberite najbliži mountpoint ili usluge VRS.

## Rješavanje problema

Zapelo na **Povezivanje**, odgovor `401`, nema RTCM podataka ili nema RTK fiksa: [RTK korekcije ne stižu](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/). Sve postavke na ovoj stranici opisane su u [NTRIP / RTK](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/hr/guides/rtk-ntrip-caster/
