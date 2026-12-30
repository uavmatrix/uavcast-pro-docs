# Istorija letova

> Pustite snimljeni let drona na mapi aplikacije Fleet Manager, pročitajte trajanje, maksimalnu visinu i brzinu, sačuvajte imenovane letove i podesite rok čuvanja telemetrije.

Fleet Manager beleži telemetriju svakog drona jednom u sekundi dok je na mreži: položaj, visinu, brzinu, pravac, bateriju, režim leta, stanje armovanja i GPS. **Istorija letova** ponovo prikazuje taj zapis na mapi.

## Otvaranje istorije drona

Na **Mapa flote** izaberite oznaku drona, pa **Istorija** u iskačućem prozoru. Panel ***ime* - Istorija letova** otvara se pri dnu mape.

![Panel istorije letova ispod mape sa izborom sesije, kontrolama reprodukcije, statistikom i putanjom leta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Istorija letova za dron za inspekciju: sačuvan let Inspekcija lopatica turbine izabran, reprodukcija na 4x, i Trajanje, Maks. vis., Maks. brzina i Pros. baterija.*

## Izbor sesije

**Izaberite sesiju leta** nudi:

1. Prvo **sačuvane letove** (sa ikonicom oznake), one koje je tim imenovao.
2. Zatim po jedan unos za svaki **dan** sa snimljenom telemetrijom, za poslednjih 30 dana.

**Dan** objedinjuje svu telemetriju sa tog datuma, pa se više letova istog dana prikazuje kao jedna sesija. Deo koji vas zanima sačuvajte kao imenovan let da biste ga brzo ponovo našli.

## Reprodukcija

- Pustite i pauzirajte reprodukciju, idite unazad ili unapred za 5 % sesije, ili skočite na početak ili kraj. Prevucite vremensku liniju za pretragu.
- Brzine: **0.5x**, **1x** (u realnom vremenu), **2x**, **4x**, **8x**, **10x** i **20x**.
- Tastatura: **Space** pusti ili pauzira, **←** / **→** korak, **Esc** zatvori.

Na mapi zelena oznaka **Početak** i crvena oznaka **Kraj** uokviruju let. Odigrani deo je tirkizni, ostatak je isprekidan i siv, a ikona drona sa oznakom visine kreće se duž putanje.

Panel sa statistikom prikazuje **Trajanje**, **Maks. vis.**, **Maks. brzina** i **Pros. baterija**, a **Trenutna pozicija** prikazuje **Vis.**, **Brzina**, **Pravac** i **Režim** na tački reprodukcije.

## Čuvanje, preimenovanje i brisanje letova

Vlasnici i administratori mogu da čuvaju, preimenuju i brišu imenovane letove. Posmatrači mogu da ih reprodukuju.

- **Sačuvaj i imenuj ovaj let** čuva trenutni vremenski opseg pod imenom (do 100 znakova), na primer „Snimanje njive A“. Dva sačuvana leta ne mogu da se preklapaju: **Sačuvana sesija za ovaj vremenski opseg već postoji**.
- **Preimenuj let** menja ime.
- **Izbriši sačuvani let** briše samo ime. Dijalog **Izbrisati sačuvani let?** objašnjava da sama telemetrija nije obrisana.

## Koliko se istorija čuva

Vlasnici i administratori podešavaju rok čuvanja za svaku organizaciju u **Podešavanja → Istorija** (**Istorija telemetrije**):

- **Rok čuvanja:** 7, 14, 30, 60 ili 90 dana, **6 meseci** ili **1 godinu**. Podrazumevani i najduži rok je 1 godina.
- **Izbriši sada** odmah briše podatke starije od 7, 14, 30, 60 ili 90 dana (podrazumevano 30), posle potvrde **Izbriši staru istoriju**.
- **Izbriši istoriju drona** (ikona kante za smeće za svaki dron) ili **Izaberi sve** → **Izbriši izabrane (n)** briše istoriju za izabrane dronove.
- Kartice prikazuju **Zauzet prostor**, **Ukupno zapisa** i **Rok čuvanja**.

Fleet Manager jednom dnevno uklanja podatke starije od roka čuvanja. Stariji podaci se sažimaju posle 7 dana, pa godina istorije za veliku flotu ostaje upotrebljiva.

![Jezičak Istorija u podešavanjima sa izborom roka čuvanja, opcijama čišćenja i listom istorije po dronu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Podešavanja → Istorija za organizaciju sa 46 dronova: Zauzet prostor, Ukupno zapisa, Rok čuvanja 90 dana i spisak po dronu sa dugmadima Izbriši.*

> **Nema izvoza zapisa**
>
> Fleet Manager ne izvozi istoriju letova kao datoteku i ne čuva video ili zapise kontrolera leta (`.tlog`, DataFlash). Čuvajte ih iz softvera zemaljske stanice ili sa SD kartice kontrolera leta. Za video snimke na dronu pogledajte [Snimci i pregled leta](https://docs.uavmatrix.com/sr/guides/recording-flight-review/).

Uklanjanje drona briše celu njegovu istoriju, uključujući sačuvane letove. Pogledajte [Ponovno uparivanje, uklanjanje ili prenos drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/sr/fleet-manager/map/flight-history/
