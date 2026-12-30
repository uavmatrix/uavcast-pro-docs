# Povijest letova

> Reproducirajte snimljeni let drona na karti, pročitajte trajanje, maksimalnu visinu i brzinu, spremite imenovane letove i postavite koliko dugo se čuva telemetrija.

Fleet Manager bilježi telemetriju svakog drona jednom u sekundi dok je dron spojen: položaj, visinu, brzinu, smjer, bateriju, način leta, stanje armiranja i GPS. **Povijest letova** reproducira to snimanje na karti.

## Otvaranje povijesti drona

Na **Karta flote** odaberite oznaku drona, zatim **Povijest** u skočnom prozoru. Na dnu karte otvara se bočna ploča ***naziv* - Povijest letova**.

![Bočna ploča povijesti letova ispod karte s izbornikom sesija, kontrolama reprodukcije, statistikom i reproduciranom putanjom leta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Povijest letova za drona za inspekciju: spremljeni let Turbine blade inspection odabran, reprodukcija na 4x te Trajanje, Maks. vis., Maks. brzina i Pros. baterija.*

## Odabir sesije

**Odaberite sesiju leta** prikazuje:

1. Najprije **spremljene letove** (s ikonom oznake), koje je vaš tim imenovao.
2. Zatim po jedan unos za svaki **dan** sa snimljenom telemetrijom, za zadnjih 30 dana.

Dan grupira svu telemetriju s tog datuma, pa se nekoliko letova istog dana prikazuje kao jedna sesija. Dio koji vas zanima spremite kao imenovani let da ga kasnije brže nađete.

## Reprodukcija

- Pokrenite i pauzirajte reprodukciju, idite unatrag ili unaprijed za 5 % sesije ili skočite na početak ili kraj. Povucite vremensku traku za brzo pregledavanje.
- Brzine: **0,5x**, **1x** (u stvarnom vremenu), **2x**, **4x**, **8x**, **10x** i **20x**.
- Tipkovnica: **Space** reprodukcija/pauza, **←** / **→** korak, **Esc** zatvaranje.

Na karti zelena oznaka **Početak** i crvena oznaka **Kraj** obuhvaćaju let. Dio koji je već prikazan iscrtan je cijanom, ostatak sivom isprekidanom linijom, a ikona drona s oznakom visine pomiče se duž putanje.

Panel sa statistikom prikazuje **Trajanje**, **Maks. vis.**, **Maks. brzina** i **Pros. baterija**, a **Trenutna pozicija** prikazuje **Vis.**, **Brzina**, **Smjer** i **Način** na točki reprodukcije.

## Spremanje, preimenovanje i brisanje letova

Vlasnici i administratori mogu spremati, preimenovati i brisati imenovane letove. Promatrači ih mogu samo reproducirati.

- **Spremi i imenuj ovaj let** sprema trenutačni vremenski raspon pod nazivom (do 100 znakova), na primjer „Mapiranje polja A”. Dva spremljena leta ne mogu se preklapati: **Za ovaj vremenski raspon već postoji spremljena sesija**.
- **Preimenuj let** mijenja naziv.
- **Izbriši spremljeni let** briše samo naziv. **Izbrisati spremljeni let?** objašnjava da se sama telemetrija ne briše.

## Koliko dugo se povijest čuva

Vlasnici i administratori postavljaju zadržavanje po organizaciji u **Postavke → Povijest** (**Povijest telemetrije**):

- **Zadržavanje:** 7, 14, 30, 60 ili 90 dana, **6 mjeseci** ili **1 godinu**. Zadano i najdulje zadržavanje je 1 godina.
- **Izbriši sada** odmah briše podatke starije od 7, 14, 30, 60 ili 90 dana (zadano 30), nakon potvrde **Izbriši staru povijest**.
- **Izbriši povijest drona** (ikona koša uz svaki dron) ili **Odaberi sve** → **Izbriši odabrane (n)** briše povijest za odabrane dronove.
- Kartice prikazuju stavke **Iskorištena pohrana**, **Ukupno zapisa** i **Zadržavanje**.

Fleet Manager jednom dnevno uklanja podatke starije od razdoblja zadržavanja. Stariji podaci sažimaju se nakon 7 dana, tako da godina povijesti za veliku flotu ostaje praktična za rad.

![Kartica Povijest u postavkama s izbornikom zadržavanja, opcijama čišćenja i popisom povijesti po dronu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Postavke → Povijest za organizaciju s 46 dronova: Iskorištena pohrana, Ukupno zapisa, Zadržavanje 90 dana i popis po dronu s gumbima Izbriši.*

> **Nema izvoza zapisa**
>
> Fleet Manager ne izvozi povijest letova kao datoteku i ne sprema video ni zapise kontrolera leta (`.tlog`, DataFlash). Njih čuvajte u softveru zemaljske stanice ili na SD kartici kontrolera leta. Za video snimke na dronu vidi [Snimke i pregled leta](https://docs.uavmatrix.com/hr/guides/recording-flight-review/).

Uklanjanje drona briše cijelu njegovu povijest, uključujući spremljene letove. Vidi [Ponovno uparivanje, uklanjanje i premještanje drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/hr/fleet-manager/map/flight-history/
