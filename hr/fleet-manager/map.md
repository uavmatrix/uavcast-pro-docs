# Karta uživo

> Pratite sve dronove flote na jednoj karti uživo: statusni prsten, liniju smjera, trag leta od 5 minuta, praćenje i slojeve zračnog prostora OpenAIP.

**Karta flote** (bočna traka **Pregled → Karta flote**) prikazuje svaki dron u odabranoj organizaciji na jednoj karti, ažuriranu uživo kako stiže telemetrija. Namijenjena je kontrolnoj sobi: ostavite je otvorenu i odmah vidite koje su letjelice u zraku, kamo su usmjerene i koje trebaju pozornost.

![Karta flote s mnogo obojenih oznaka dronova, linijama smjera i tragovima leta preko regije](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Karta flote u tamnom stilu iznad luke Rotterdam: svaki dron u vlastitoj boji s linijom smjera i tragom, te sive oznake izvan mreže s oznakom koliko je prije viđen.*

## Čitanje oznake

Svaki dron prikazan je vlastitom bojom, s ikonom za vrstu vozila: quadcopter, heksakopter, avion, VTOL, rover, brod ili podmornica. Prstenovi i oznake oko oznake upozoravaju na probleme:

| Na oznaci | Značenje |
| --- | --- |
| Vlastita boja drona, bez prstena | Na mreži i u redu. |
| Siva oznaka, sivi isprekidani prsten i oznaka sata | **Izvan mreže**: ništa nije primljeno 20 sekundi. |
| Narančasti prsten s oznakom **!** | **NEMA MAVLINKA**: UAVcast-Pro je na mreži, ali već 10 sekundi nema telemetrije s kontrolera leta. Provjerite vezu s kontrolerom leta. |
| Crveni isprekidani prsten | **Izgubljen GPS**: nema satelita ili fiksiranja. |
| Žuti isprekidani prsten | **SLAB GPS**: manje od 6 satelita ili samo 2D fiksiranje. |
| Oznaka **H** | Početni položaj drona, postavlja se pri armiranju. Zadržite pokazivač iznad oznake da vidite visinu (AMSL). |

Oznaka sama ne prikazuje je li dron armiran ili disarmiran. Otvorite skočni prozor ili [upravljačku ploču](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-control/) da vidite **Armirano**.

Oznaka uz marker ima oblik `Name • FLIGHTMODE`, uz koju se dodaju **NEMA MAVLINKA**, **NEMA GPS-a** ili **SLAB GPS** kad vrijede, ili `Name • OFFLINE • 5 mins ago` za dron izvan mreže.

### Linija smjera i trag

- **Linija smjera** je isprekidana linija u boji drona koja pokazuje kamo je okrenut nos. Skrivena je kad je dron izvan mreže.
- **Trag leta** prikazuje posljednjih **5 minuta** putanje, kao isprekidanu liniju u boji drona (siva kad je izvan mreže). Nova točka dodaje se otprilike svakih 11 m kretanja.

## Skočni prozor drona

Odaberite oznaku da otvorite njezin skočni prozor: naziv, organizaciju i status, zatim **Baterija**, **Visina**, **Način**, **Armirano**, **GPS** (sateliti i vrsta fiksiranja: No Fix, 2D, 3D, DGPS ili RTK), **Signal** i, kad je izvan mreže, **Zadnji put viđen**. Prikazuje se i zadnja statusna poruka kontrolera leta, što je često najbrži način da pročitate neuspjelu provjeru prije armiranja.

**Signal** je vrijeme odziva između aplikacije Fleet Manager i drona, mjereno svakih 10 sekundi: odlično je ispod 100 ms, dobro ispod 300 ms, zadovoljavajuće ispod 600 ms, a loše iznad toga ili nakon tri propuštena pinga.

![Skočni prozor drona na karti s redovima baterije, visine, načina, armiranja, GPS-a i signala te gumbima Prati, Povijest i Kontrole](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Skočni prozor armiranog drona za mapiranje u načinu AUTO: Baterija 71 %, Visina 85,5 m, GPS 20 satelita (3D), Signal 61 ms (Odlično), s gumbima Prati, Povijest i Kontrole.*

Tri gumba:

- **Prati** drži dron u vidnom polju. Vidi dolje.
- **Povijest** otvara [povijest letova](https://docs.uavmatrix.com/hr/fleet-manager/map/flight-history/) za ovaj dron.
- **Kontrole** otvara [upravljačku ploču drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-control/).

## Praćenje drona

U skočnom prozoru odaberite **Prati**. Karta se približava (najmanje na razinu zumiranja 14) i centrira se na dron, a pomiče se tek kad se dron približi rubu zaslona, pa karta ne treperi. Pojavljuje se traka **Praćenje: *naziv***; odaberite njezin **X** ili **Prestani pratiti** za zaustavljanje. I otvaranje **Povijesti** prekida praćenje.

![Karta koja prati jedan dron s trakom Praćenje na vrhu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Način praćenja fiksnog krila koje mapira koridor, s trakom Praćenje i tragom iza njega.*

## Dronovi bez GPS-a

Dronovi koji su na mreži, ali još nemaju položaj, navedeni su u okviru **Dronovi bez GPS-a** na karti. Odaberite jedan da otvorite njegovu upravljačku ploču. Brojač **n dronova na karti** pokazuje koliko ih je ucrtano.

## Postavke karte

Odaberite gumb zupčanika u gornjem desnom kutu da otvorite **Postavke karte**. Vaši izbori spremaju se u ovom web pregledniku.

| Odjeljak | Opcija | Zadano |
| --- | --- | --- |
| **Slojevi** | **Slojevi zračnog prostora**: zračni prostor s ograničenjima, zračne luke, heliodromi | Isključeno |
| **Filtar dronova** | **Svi dronovi**, **Samo na mreži** ili **Samo izvan mreže** | Svi dronovi |
| **Opcije oznaka** | **Linija smjera** | Uključeno |
|  | **Opis oznake**: naziv na oznakama | Uključeno |
|  | **Uvijek vidljivo**: oznaka je stalno prikazana umjesto pri zadržavanju pokazivača | Uključeno |
|  | **Trag leta**: nedavna putanja leta (zadnjih 5 min) | Uključeno |
| **Stil karte** | **Satelitska**, **Svijetla** ili **Tamna** | Tamna |

![Panel Postavke karte s opcijama slojeva, filtra dronova, oznaka i stila karte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panel Postavke karte s uključenim slojevima zračnog prostora, filtrom Samo na mreži i stilom karte Satelitska.*

> **Za zauzetu kartu**
>
> Kad je više od 20 dronova na jednom području, isključite **Uvijek vidljivo** da se oznake pojavljuju samo pri zadržavanju pokazivača, a filtar **Samo na mreži** koristite za skrivanje parkiranih letjelica.

## Slojevi zračnog prostora

**Slojevi zračnog prostora** iscrtavaju zračni prostor s ograničenjima, zračne luke i heliodrome iz OpenAIP-a preko karte. Sloj se pojavljuje od razine zumiranja 7 i bliže. To je jedan zajednički sloj; kategorije ne možete uključivati i isključivati zasebno.

> **Nije zamjena za službene provjere zračnog prostora**
>
> Sloj zračnog prostora služi za bolju situacijsku svjesnost. Prije svakog leta provjerite NOTAM-e i nacionalnu kartu za dronove ili UTM uslugu.

Source: https://docs.uavmatrix.com/hr/fleet-manager/map/
