# Pojedinosti o dronu

> Stranica drona u aplikaciji Fleet Manager prikazuje telemetriju uživo i stanje pomoćnog računala, SSH terminal i MAVLink zapis, a omogućuje ponovno pokretanje ili uklanjanje.

Svaki dron ima vlastitu stranicu. Otvorite je gumbom **Pojedinosti** na kartici drona na stranici [Flota](https://docs.uavmatrix.com/hr/fleet-manager/fleet/), s nadzorne ploče ili gumbom **Prikaži dron** na kraju uparivanja.

Zaglavlje prikazuje naziv, oznaku statusa uživo, **Potrebno ponovno uparivanje** ako treba, organizaciju, **ID** uređaja i **Zadnji put viđen**. Vlasnici i administratori dobivaju i **Preimenuj** i **Ukloni**.

Stranica ima četiri kartice: **Pregled**, **Terminal**, **Zapisi** i **Radnje**.

## Pregled

Podaci uživo, prikazuju se u web pregledniku čim stignu.

![Kartica Pregled pojedinosti o dronu s karticama Aplikacija UAVcast i MAVLink / kontroler leta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Kartica Pregled armiranog VTOL-a u načinu AUTO: kartica Aplikacija UAVcast s poljima Temp. CPU-a, CPU, Memorija i Disk te kartica MAVLink / kontroler leta s baterijom, GPS-om, visinom i smjerom.*

**Aplikacija UAVcast** opisuje pomoćno računalo: stanje veze (**Povezano**, **Čekaju se podaci...** ili **Spajanje...**), **Naziv hosta**, **Vrijeme rada**, **Temp. CPU-a**, **CPU**, stavke **Memorija** i **Disk** s iskorištenošću, UAVcast-Pro servise i njihovo stanje te mrežne adrese drona (LAN i VPN). Ima i gumbe za [otvaranje UAVcast-Pro na daljinu](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-uavcast/): **Otvori preko proxyja** i, kad je dron na VPN-u, **Otvori preko VPN-a**.

**MAVLink / kontroler leta** prikazuje što kontroler leta javlja: **ARMIRANO** ili **DISARMIRANO**, oznake **FAILSAFE** i **GCS FAILSAFE**, **Baterija**, **GPS** (sateliti i fiksiranje položaja), **Visina** i **Smjer**.

> **Pazite na temperaturu CPU-a za vrućih dana**
>
> Raspberry Pi koji se pregrijava uspori, a video je prvi koji strada. Ako se **Temp. CPU-a** tijekom leta penje, vidi [Podnapon i ograničenje performansi](https://docs.uavmatrix.com/hr/troubleshooting/undervoltage-and-throttling/).

### Spojene zemaljske stanice

Ispod kartica, **Spojene zemaljske stanice** prikazuje zemaljske stanice koje primaju streamove ovog drona, s prekidačima **Video** i **Telemetrija** te gumbima **Pauziraj** / **Nastavi**. Gumb **Dodaj GCS** (vlasnici i administratori) povezuje još jednu zemaljsku stanicu s ovim dronom. Stvara istu dodjelu streama kao **Mreža → Dodjele streamova**, s prvim slobodnim portovima na toj zemaljskoj stanici, i šalje novo odredište dronu. Vidi [Dodjele streamova](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/).

## Terminal

SSH sesija u web pregledniku na pomoćno računalo, preko šifrirane veze aplikacije Fleet Manager. Nije potrebno prosljeđivanje portova ni VPN. Samo vlasnici i administratori. Dron mora biti na mreži.

Odaberite **Spoji** da otvorite naredbenu ljusku. Gumbi za brze naredbe pokreću uobičajene provjere umjesto vas: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` i `ps aux`. **Prekini vezu** zatvara sesiju.

![Kartica Terminal sa SSH sesijom koja prikazuje izlaz df -h i gumbe za brze naredbe](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Kartica Terminal spojena na dron na terenu, nakon pokretanja brze naredbe df -h.*

> **Ovo je naredbena ljuska uživo na letjelici**
>
> Terminal je prava ljuska na pomoćnom računalu. Ponovno pokretanje servisa ili mreže dok je dron u zraku može prekinuti telemetriju i video. Koristite ga na tlu, osim ako znate što naredba radi.

## Zapisi

Prikaz uživo poruka telemetrije i heartbeata koje dron šalje aplikaciji Fleet Manager, s filtrima **Telemetrija** i **Heartbeat**, **Automatsko pomicanje**, **Pauziraj** i brisanje. **Preuzmi zapise** sprema ono što je na zaslonu u tekstualnu datoteku (`mavlink-log-<id>-<time>.txt`), što je korisno za slanje podršci e-poštom uz broj vašeg zahtjeva (zahtjevi za podršku primaju samo slike).

Ovo je zapis uživo, a ne arhiva zapisa leta. Fleet Manager sprema telemetriju za [povijest letova](https://docs.uavmatrix.com/hr/fleet-manager/map/flight-history/), ali ne sprema niti izvozi DataFlash ili `.tlog` datoteke. One ostaju na kontroleru leta i u softveru zemaljske stanice.

![Kartica Zapisi s pomičnim popisom unosa telemetrije i heartbeata te prekidačima Telemetrija, Heartbeat i Automatsko pomicanje](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Kartica Zapisi koja prikazuje unose TELEMETRY i HEARTBEAT uživo, s uključenim prekidačima Telemetrija, Heartbeat i Automatsko pomicanje.*

## Radnje

**Radnje sustava** imaju **Ponovno pokreni** (ponovno pokreće pomoćno računalo) i **Isključi** (isključuje pomoćno računalo). Oba zahtijevaju da dron bude na mreži. Za potvrdu upišete naziv radnje.

Te radnje djeluju samo na pomoćno računalo, a ne na kontroler leta. Isključivanje se na daljinu ne može poništiti: netko mora na licu mjesta isključiti pa ponovno uključiti napajanje drona.

![Kartica Radnje s karticom Radnje sustava i gumbima Ponovno pokreni i Isključi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Kartica Radnje s otvorenim dijalogom Potvrdi ponovno pokretanje, koji traži da upišete reboot za potvrdu.*

## Preimenovanje

Odaberite **Preimenuj**, unesite novi naziv u dijalogu **Uredi dron** i spremite. Naziv se sinkronizira s aplikacijom UAVcast-Pro kad je dron na mreži.

## Uklanjanje

**Ukloni** briše dron iz organizacije i prekida mu uparivanje. Vidi [Ponovno uparivanje, uklanjanje i premještanje drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/hr/fleet-manager/fleet/uav-details/
