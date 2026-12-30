# RTK korekcije ne stižu

> NTRIP zapeo na Povezivanju, nema proslijeđenih RTCM poruka ili nema RTK fiksa? Provjerite adresu poslužitelja, port, mountpoint, vjerodajnice, GGA uzvodno i GPS prijemnik.

Pod **Kontroler leta → NTRIP / RTK** status ne dolazi do **Prijenos korekcija**, **Proslijeđene RTCM poruke** ostaje na nuli, ili korekcije teku, ali kontroler leta nikad ne prelazi preko **3D fiks** ili **RTK float**.

Lanac ima četiri karike: internet → poslužitelj → UAVcast-Pro → kontroler leta → GPS prijemnik. Pronađite prvu koja puca.

![Kartica NTRIP / RTK sa statusnim panelom, brojačima, redom odgovora poslužitelja i karticom kvalitete GPS-a](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Kontroler leta → NTRIP / RTK na uređaju bez konfiguriranog poslužitelja: status Disabled, brojači na nuli i prazan odgovor poslužitelja. Ispravno stanje je Prijenos korekcija, odgovor poslužitelja 200 i brojači koji rastu.*

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Status Povezivanje ili Error, nema odgovora poslužitelja | Kriv domaćin ili port, neslaganje TLS-a ili nema interneta | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Odgovor poslužitelja 401 Unauthorized | Kriv korisnik, lozinka ili mountpoint | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Zapis kaže da je poslužitelj vratio sourcetable | Naziv mountpointa je kriv | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Spojeno, ali nema RTCM podataka, ponovno se spaja svakih nekoliko sekundi | Poslužitelj prvo treba GGA poziciju | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM proslijeđen, fiks ostaje na 3D fiks | Veza s kontrolerom leta ne radi ili prijemnik ne može RTK | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, nikad RTK fiks | Vidljivost neba, udaljenost od baze ili vrijeme | [Provjera 5](https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Provjera 1: Dođite do poslužitelja

1. Provjerite **Adresa poslužitelja** i **Port**. Većina javnih poslužitelja koristi običan TCP na portu `2101`.
2. **Koristi TLS (HTTPS)** mora odgovarati poslužitelju. Komercijalni poslužitelji (Trimble, Hexagon, Topcon i drugi) često traže TLS, obično i dalje na portu 2101, ponekad 2102 ili 443. Javni poslužitelji obično ne koriste TLS.
3. Provjerite ima li dron internet. Na **Nadzorna ploča → Mobilna mreža** trebalo bi biti spojeno. Ako nije, pogledajte [Modem spojen, bez interneta](https://docs.uavmatrix.com/hr/troubleshooting/modem-no-internet/).
4. Neki mobilni paketi blokiraju neobične izlazne portove. Ako poslužitelj nudi port 443, probajte njega.

## Provjera 2: Vjerodajnice i mountpoint

1. Pritisnite **Testiraj vezu**. **Poslužitelj je prihvatio vjerodajnice.** znači da su korisničko ime i lozinka ispravni.
2. Za rtk2go.com kao **Korisničko ime** upotrijebite stvarnu e-mail adresu, a **Lozinku** ostavite praznu.
3. Pritisnite **Pregledaj mountpointe** i odaberite mountpoint s popisa umjesto da upisujete naziv. Preferirajte onaj blizu mjesta na kojem letite.

Ako poslužitelj umjesto podataka odgovori svojim sourcetableom, zapis NTRIP-a kaže *caster returned sourcetable — check mountpoint*. Naziv mountpointa je krivi ili više ne postoji.

## Provjera 3: Pošaljite GGA uzvodno

Poslužitelji s VRS-om i poslužitelji s najbližim mountpointom šalju korekcije tek kad znaju gdje se nalazite. Stupac **NMEA** u pregledniku mountpointa za njih kaže **Obavezno**.

1. Uključite **Šalji GGA uzvodno** (zadano uključeno). **Interval slanja (sekunde)** zadano je 10.
2. **Izvor pozicije**: **Uživo pozicija s kontrolera leta** je ispravno u letu. Dok kontroler leta ne javi GPS fiks, UAVcast-Pro koristi **Fiksna ručna pozicija**, pa za testove na radnoj klupi upišite zemljopisnu širinu i dužinu blizu sebe.
3. Pratite kako se ažurira **Zadnji poslani GGA**.

UAVcast-Pro se sam ponovno spaja kad poslužitelj utihne, a zapis pokazuje *no data from caster for …s — reconnecting*. Nakon kratkog prekida interneta korekcije se nastavljaju unutar nekoliko sekundi.

## Provjera 4: Od UAVcast-Pro do prijemnika

Korekcije do GPS-a stižu preko veze s kontrolerom leta, kao MAVLink `GPS_RTCM_DATA`.

1. Kontroler leta mora biti **Povezano** na **Kontroler leta → Veza**. Ako nije, pogledajte [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/).
2. Pogledajte karticu **Kvaliteta GPS-a**. **Nema RTK stanja s prijemnika** znači da kontroler leta nikad nije javio RTK status. Spojeni GPS obično ne može raditi RTK: treba vam RTK prijemnik s mjerenjem faze nosioca, poput u-blox F9P, Here3+ ili Septentrio Mosaic. Standardni navigacijski modul M8N ili M10 ne radi RTK.
3. **Nedavne vrste poruka** trebale bi uključivati konstelacije koje vaš prijemnik koristi (na primjer 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) i poruku o poziciji baze (1005 ili 1006).

## Provjera 5: RTK float, ali nikad RTK fiks

- Dajte anteni otvoreno nebo. Drveće, zgrade i vlastita elektronika drona uzrokuju višestazni signal i šum.
- Pričekajte. Hladni start može trajati minutu ili dvije i u dobrim uvjetima.
- Odaberite bližu bazu. Točnost i šansa za fiks padaju s udaljenošću od bazne stanice.
- **Zadnja korekcija** u **Kvaliteta GPS-a** trebala bi ostati na nekoliko sekundi. Ako raste, korekcije se gube na vezi.

## Još uvijek ne radi?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **NTRIP klijent** i pošaljite ih, sa svojim pružateljem poslužitelja i modelom GPS-a, na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Cijela postava opisana je u [Postavljanje RTK-a s NTRIP poslužiteljem](https://docs.uavmatrix.com/hr/guides/rtk-ntrip-caster/).

Povezano: [Postavke NTRIP / RTK](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/rtk-corrections-not-arriving/
