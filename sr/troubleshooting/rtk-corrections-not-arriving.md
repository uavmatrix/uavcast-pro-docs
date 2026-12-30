# RTK korekcije preko NTRIP-a ne stižu

> NTRIP stoji na Povezivanje, nema prosleđenih RTCM poruka ili nema RTK fiksiranja? Proverite host kastera, port, tačku montiranja, podatke za prijavu, GGA i GPS prijemnik.

Pod **Kontroler leta → NTRIP / RTK** status ne dostiže **Prenose se korekcije**, **Prosleđene RTCM poruke** ostaje na nuli, ili korekcije stižu, ali kontroler leta nikad ne prelazi preko **3D fiks** ili **RTK float**.

Lanac ima četiri karike: internet → kaster → UAVcast-Pro → kontroler leta → GPS prijemnik. Pronađite prvu koja puca.

![Kartica NTRIP / RTK sa panelom stanja, brojačima, redom odgovora kastera i karticom Kvalitet GPS-a](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Kontroler leta → NTRIP / RTK na uređaju bez podešenog kastera: status Onemogućeno, brojači na nuli i prazan Odgovor kastera. Ispravno je Prenose se korekcije, odgovor kastera 200 i brojači koji rastu.*

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Status Povezivanje ili Greška, nema odgovora kastera | Pogrešan host ili port, neslaganje TLS-a ili nema interneta | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Odgovor kastera 401 Unauthorized | Pogrešno korisničko ime, lozinka ili tačka montiranja | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| U zapisu piše da je kaster vratio sourcetable | Naziv tačke montiranja je pogrešan | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Povezano, ali nema RTCM podataka, ponovo se povezuje na nekoliko sekundi | Kaster prvo traži GGA poziciju | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM prosleđen, fiks ostaje na 3D fiks | Veza sa kontrolerom leta ne radi, ili prijemnik ne podržava RTK | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, nikad RTK fiksirano | Pogled na nebo, udaljenost do baze ili vreme | [Provera 5](https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Provera 1: Dođite do kastera

1. Proverite **Host servera** i **Port**. Većina javnih kastera koristi običan TCP na portu `2101`.
2. **Koristi TLS (HTTPS)** mora da odgovara kasteru. Komercijalni kasteri (Trimble, Hexagon, Topcon i drugi) često traže TLS, obično i dalje na portu 2101, ponekad 2102 ili 443. Javni kasteri obično ne koriste TLS.
3. Proverite da dron ima internet. **Kontrolna tabla → Mobilna mreža** treba da bude povezana. Ako nije, pogledajte [Modem je povezan, nema interneta](https://docs.uavmatrix.com/sr/troubleshooting/modem-no-internet/).
4. Neki mobilni paketi blokiraju neobične odlazne portove. Ako kaster nudi port 443, probajte ga.

## Provera 2: Podaci za prijavu i tačka montiranja

1. Pritisnite **Proveri vezu**. **Server je prihvatio podatke za prijavu.** znači da su korisničko ime i lozinka ispravni.
2. Za rtk2go.com, kao **Korisničko ime** koristite pravu e-adresu, a **Lozinku** ostavite praznu.
3. Pritisnite **Pregledaj tačke montiranja** i izaberite tačku sa spiska umesto da kucate ime. Birajte onu blizu mesta gde letite.

Ako kaster umesto podataka odgovori sourcetable-om, u NTRIP zapisu piše *caster returned sourcetable — check mountpoint*. Naziv tačke montiranja je pogrešan ili više ne postoji.

## Provera 3: Pošaljite GGA uzvodno

VRS i kasteri sa najbližom tačkom montiranja šalju korekcije tek kad znaju gde se nalazite. Kolona **NMEA** u pregledaču tačaka montiranja za te tačke piše **Obavezno**.

1. Uključite **Šalji GGA uzvodno** (podrazumevano je uključeno). **Interval slanja (sekunde)** je podrazumevano 10.
2. **Izvor pozicije**: **Pozicija uživo sa kontrolera leta** je ispravna u letu. Dok kontroler leta ne javi GPS fiks, UAVcast-Pro koristi **Fiksna ručno unesena pozicija**, pa za testove na radnom stolu unesite geografsku širinu i dužinu blizu vas.
3. Pratite da se **Poslednji poslati GGA** osvežava.

UAVcast-Pro se sam ponovo povezuje kad kaster prestane da šalje podatke, a u zapisu piše *no data from caster for …s — reconnecting*. Posle kratkog prekida interneta korekcije se nastavljaju za nekoliko sekundi.

## Provera 4: Od programa UAVcast-Pro do prijemnika

Korekcije do GPS-a stižu preko veze sa kontrolerom leta, kao MAVLink `GPS_RTCM_DATA`.

1. Kontroler leta mora da bude **Povezano** na **Kontroler leta → Veza**. Ako nije, pogledajte [Nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/).
2. Pogledajte karticu **Kvalitet GPS-a**. **Nema RTK statusa od prijemnika** znači da kontroler leta nikad nije javio RTK status. Povezani GPS obično ne podržava RTK: RTK treba prijemnik sa merenjem faze nosioca, kao što su u-blox F9P, Here3+ ili Septentrio Mosaic. Standardni navigacioni modul M8N ili M10 ne može da radi RTK.
3. **Nedavne vrste poruka** treba da sadrže sisteme satelita koje prijemnik koristi (na primer 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) i poruku o poziciji baze (1005 ili 1006).

## Provera 5: RTK float, ali nikad fiksirano

- Dajte anteni otvoreno nebo. Drveće, zgrade i sopstvena elektronika drona izazivaju višestruke refleksije signala i šum.
- Sačekajte. Hladan start može da traje minut ili dva i u dobrim uslovima.
- Izaberite bližu bazu. Tačnost i šansa za fiks opadaju sa udaljenošću od bazne stanice.
- **Poslednja korekcija** u **Kvalitet GPS-a** treba da ostane na nekoliko sekundi. Ako raste, korekcije se gube na vezi.

## Još uvek ne radi?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **NTRIP klijent** i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** zajedno sa dobavljačem kastera i modelom GPS-a. Celo podešavanje je u [Podešavanje RTK-a sa NTRIP kasterom](https://docs.uavmatrix.com/sr/guides/rtk-ntrip-caster/).

Srodno: [NTRIP / RTK podešavanja](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/rtk-corrections-not-arriving/
