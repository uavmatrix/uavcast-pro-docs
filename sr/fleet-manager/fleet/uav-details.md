# Detalji o dronu

> Stranica drona u aplikaciji Fleet Manager prikazuje telemetriju uživo i stanje pratećeg računara, SSH terminal i MAVLink zapis, a nudi ponovno pokretanje ili uklanjanje.

Svaki dron ima svoju stranicu. Otvorite je dugmetom **Detalji** na kartici u [Flota](https://docs.uavmatrix.com/sr/fleet-manager/fleet/), sa kontrolne table ili dugmetom **Prikaži dron** na kraju uparivanja.

Zaglavlje prikazuje ime, oznaku statusa uživo, **Potrebno ponovno uparivanje** ako je potrebno, organizaciju, **ID** uređaja i **Poslednji put viđen**. Vlasnici i administratori dobijaju i **Preimenuj** i **Ukloni**.

Stranica ima četiri jezička: **Pregled**, **Terminal**, **Zapisi** i **Radnje**.

## Pregled

Podaci uživo, prikazuju se u pregledaču čim stignu.

![Jezičak Pregled na stranici detalja drona sa karticom UAVcast aplikacija i karticom MAVLink / Kontroler leta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Jezičak Pregled za armovanu VTOL letelicu u režimu AUTO: kartica UAVcast aplikacija sa Temp. CPU, CPU, Memorija i Disk, i kartica MAVLink / Kontroler leta sa baterijom, GPS-om, visinom i pravcem.*

**UAVcast aplikacija** opisuje prateći računar: stanje veze (**Povezano**, **Čekaju se podaci...** ili **Povezivanje...**), **Ime hosta**, **Vreme rada**, **Temp. CPU**, **CPU**, **Memorija** i **Disk** (zauzeće), UAVcast-Pro servise i njihovo stanje, kao i mrežne adrese drona (LAN i VPN). Tu su i dugmad za [daljinsko otvaranje UAVcast-Pro](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-uavcast/): **Otvori preko proksija** i, kada je dron na VPN-u, **Otvori preko VPN-a**.

**MAVLink / Kontroler leta** prikazuje šta kontroler leta javlja: **ARMOVANO** ili **DISARMOVANO**, oznake **FAILSAFE** i **GCS failsafe**, **Baterija**, **GPS** (sateliti i fiks), **Visina** i **Pravac**.

> **Pratite Temp. CPU na vrelim danima**
>
> Raspberry Pi koji se pregreje usporava, a video je prva stvar koja trpi. Ako **Temp. CPU** raste tokom leta, pogledajte [Podnapon i throttling](https://docs.uavmatrix.com/sr/troubleshooting/undervoltage-and-throttling/).

### Povezane zemaljske stanice

Ispod kartica, **Povezane zemaljske stanice** prikazuje zemaljske stanice koje primaju strimove ovog drona, sa prekidačima **Video** i **Telemetrija** i dugmadima **Pauziraj** / **Nastavi**. **Dodaj GCS** (vlasnici i administratori) povezuje još jednu zemaljsku stanicu sa ovim dronom. Pravi istu dodelu strima kao **Mreža → Dodele strimova**, sa sledećim slobodnim portovima na toj zemaljskoj stanici, i šalje novo odredište dronu. Pogledajte [Dodele strimova](https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/).

## Terminal

SSH sesija u pregledaču ka pratećem računaru, preko šifrovane veze aplikacije Fleet Manager. Ne treba prosleđivanje portova ni VPN. Samo vlasnici i administratori. Dron mora biti na mreži.

Izaberite **Poveži** da otvorite shell. Dugmad za brze komande pokreću uobičajene provere umesto vas: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` i `ps aux`. **Prekini vezu** zatvara sesiju.

![Jezičak Terminal sa SSH sesijom koja prikazuje ispis df -h i dugmad za brze komande](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Jezičak Terminal povezan sa terenskim dronom, posle brze komande df -h.*

> **Ovo je shell uživo na letelici**
>
> Terminal je pravi shell na pratećem računaru. Ponovno pokretanje servisa ili mreže dok je dron u vazduhu može prekinuti telemetriju i video. Koristite ga na zemlji, osim ako znate šta komanda radi.

## Zapisi

Prikaz uživo telemetrijskih i heartbeat poruka koje dron šalje aplikaciji Fleet Manager, sa filterima **Telemetrija** i **Heartbeat**, **Automatsko pomeranje**, **Pauziraj** i čišćenjem. **Preuzmi zapise** čuva ono što je na ekranu u tekstualnu datoteku (`mavlink-log-<id>-<time>.txt`), što je korisno da pošaljete podršci imejlom uz broj vaše prijave (prijave primaju samo slike).

Ovo je zapis uživo, a ne arhiva zapisa letova. Fleet Manager čuva telemetriju za [istoriju letova](https://docs.uavmatrix.com/sr/fleet-manager/map/flight-history/), ali ne čuva niti izvozi DataFlash ili `.tlog` datoteke. Te datoteke ostaju na kontroleru leta i u softveru zemaljske stanice.

![Jezičak Zapisi sa listom telemetrijskih i heartbeat unosa i prekidačima Telemetrija, Heartbeat i Automatsko pomeranje](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Jezičak Zapisi sa tokom poruka TELEMETRY i HEARTBEAT, uz uključene Telemetrija, Heartbeat i Automatsko pomeranje.*

## Radnje

**Sistemske radnje** imaju **Ponovo pokreni** (ponovo pokreće prateći računar) i **Isključi** (isključuje prateći računar). Obe zahtevaju da dron bude na mreži. Za potvrdu ukucate naziv radnje.

Ove radnje utiču samo na prateći računar, a ne na kontroler leta. Isključivanje se ne može poništiti daljinski: neko mora fizički da isključi i ponovo uključi dron.

![Jezičak Radnje sa karticom Sistemske radnje i dugmadima Ponovo pokreni i Isključi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Jezičak Radnje sa otvorenim dijalogom Potvrdi ponovno pokretanje, koji traži da se ukuca reboot za potvrdu.*

## Preimenovanje

Izaberite **Preimenuj**, unesite novo ime u **Izmeni dron** i sačuvajte. Ime se sinhronizuje sa UAVcast-Pro kada je dron na mreži.

## Uklanjanje

**Ukloni** briše dron iz organizacije i poništava njegovo uparivanje. Pogledajte [Ponovno uparivanje, uklanjanje ili prenos drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/sr/fleet-manager/fleet/uav-details/
