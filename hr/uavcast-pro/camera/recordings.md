# Snimke i pregled leta

> Snimajte video kamere i MAVLink telemetriju na dronu pomoću UAVcast-Pro, automatski kod armiranja, na SD karticu ili USB SSD, i pregledajte letove s videom, kartom i podacima.

UAVcast-Pro snima svaki let na samom dronu: video kamere i MAVLink telemetrijski zapis (`.tlog`). Snimanje koristi tok koji je već kodiran, pa ne troši dodatni procesor i nikad ne prekida uživo video prema zemaljskoj stanici. Budući da se datoteke zapisuju na dronu, dobivate video pune kvalitete i kad se mobilna veza prekine. Snimanje počinje automatski kad armirate, ili ručno s Karte leta. Potrebna je verzija v6.5.1 ili novija.

Otvorite **Kamera → Snimke**. Ima dvije kartice: **Knjižnica** i **Postavke**.

![Knjižnica snimki s trakom pohrane i dva snimljena leta s trajanjem te oznakama CAM 1 i Telemetrija](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Snimke → Knjižnica s dva snimljena leta.*

## Automatsko snimanje pri armiranju

Zadano je uključeno. Snimanje počinje kad se motori armiraju, a staje kad se disarmiraju. Ako veza u letu pukne, snimanje se nastavlja.

Prije nego se oslonite na to:

- Provjerite slobodan prostor u **Pohrana snimaka** na Karti leta ili u **Postavkama**.
- Snimanje ne treba **Omogućiti pregled uživo?**. Kad je snimanje uključeno, kamera čuva kopiju toka u ugrađenom medijskom poslužitelju i kad je pregled isključen.

## Ručno snimanje

Gornja traka Karte leta ima grupu **Snimanje**: **CAM 1** (i **CAM 2** uz dvostruki tok) za početak i zaustavljanje videa, te **Telemetrija** za početak i zaustavljanje telemetrijskog zapisa. Crvena točka pokazuje što se snima. Korisnici samo za čitanje ne mogu započeti snimanje.

## Postavke pohrane

Otvorite **Kamera → Snimke → Postavke**.

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Mjesto pohrane** | **Unutarnja pohrana** | Unutarnja pohrana, otkriveni USB disk ili SSD, **Ili druga mapa** | Priključite disk i odaberite **Ponovno potraži diskove** da ga vidite. Unutarnja pohrana je `/opt/uavcast-pro/recordings/video`. |
| **Zadrži slobodno** | `2` GB | 0,5–1000 GB | Snimanje nikad ne puni disk preko ove vrijednosti. I sustavu treba prostora. |
| **Briši najstarije snimke kad ponestane prostora** | Uključeno | Uključeno, isključeno | Kao kod kamere za automobil: snimanje nikad ne staje zbog nedostatka prostora. Isključeno: snimanje staje umjesto toga. |
| **Briši snimke starije od** | `0` dana | 0–3650 dana | `0` čuva snimke dok prostor ne zatreba. |
| **Automatski snimaj kad je armirano** | Uključeno | Uključeno, isključeno |  |
| **Snimaj kameru 1** | Uključeno | Uključeno, isključeno | Odnosi se na automatsko snimanje. |
| **Snimaj kameru 2** | Uključeno | Uključeno, isključeno | Samo kad je uključen dvostruki tok. |
| **Duljina datoteke** | `1` min | 1–30 min | Video se sprema u dijelovima ove duljine. Kraći dijelovi manje gube nakon nestanka struje. |
| **Snimaj telemetriju** | **Dok je armirano** | **Dok je armirano**, **Uvijek dok je spojeno**, **Isključeno** | `.tlog` koji se prikazuje uz video. **Uvijek** bilježi i dok je dron na tlu te počinje novu datoteku pri svakom armiranju, disarmiranju i svakog sata. |

![Postavke snimki s odabranom unutarnjom pohranom, 2 GB slobodno, uključenim brisanjem najstarijih snimki i automatskim snimanjem pri armiranju](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Odabrana unutarnja pohrana, uz automatsko snimanje pri armiranju.*

> **Snimanje na USB SSD**
>
> USB 3 SSD brži je i mnogo izdržljiviji od microSD kartice za kontinuirani video. Priključite ga, odaberite **Ponovno potraži diskove** pa ga zatim odaberite u odjeljku **Mjesto pohrane**.

## Datoteke i formati

- Video se zapisuje kao fragmentirani MP4 segmenti, koji ostaju čitljivi ako nestane struje usred leta. Preuzimanja su MP4.
- Telemetrija je standardni MAVLink `.tlog`, čitljiv u Mission Planneru, MAVExploreru, UAV Log Vieweru i [Analizi leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/flight-analytics/).
- Snimka u knjižnici je jedan isječak dok njezine datoteke slijede jedna za drugom bez praznine duže od 15 sekundi.

## Pregled leta

Odaberite **Reproduciraj** na snimci da otvorite **Pregled leta**: video, putanju na karti, pogled iz kokpita i podatke o letu na jednoj vremenskoj traci.

- Vremenska traka označava **Armirano**, **Disarmirano** i promjene načina leta.
- **Unatrag 10 sekundi**, **Reproduciraj**/**Pauziraj**, **Unaprijed 10 sekundi** i **Brzina reprodukcije** (0,5× do 4×).
- Uz dvije kamere, **Promijeni raspored videa** prebacuje između **Slika u slici** i **Jedno uz drugo**; **Prikaži ovu kameru veliko** zamjenjuje ih.
- Panel s podacima u trenutnom položaju prikazuje polja **Visina**, **Brzina**, **Baterija**, **Sateliti** i **Način** za trenutak na vremenskoj traci.
- **Preuzmi** sprema isječak kao MP4.

![Player za pregled leta s područjem videa, putanjom na karti, pogledom iz kokpita i vremenskom trakom s upravljanjem reprodukcijom](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Pregled leta: video, karta, kokpit i telemetrija na jednoj vremenskoj traci.*

Ako player kaže *Za ovu snimku nema telemetrijskog zapisa*, telemetrija se tada nije snimala (standardno se bilježi samo dok je dron armiran).

## Brisanje snimki

Odaberite **Izbriši** na snimci. Ako ima telemetrijski zapis, birate **Izbriši samo video** ili **Izbriši video i telemetriju**. Brisanje je trajno. Snimku koja je još u tijeku prvo morate zaustaviti.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/
