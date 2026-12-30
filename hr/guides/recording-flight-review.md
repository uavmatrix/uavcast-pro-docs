# Snimanje letova i pregled

> Automatski snimajte video kamere i telemetriju na dronu kad se armira, spremite ih na USB ili SSD i reproducirajte video, kartu i podatke o letu na jednoj vremenskoj traci.

Od verzije 6.5.1 UAVcast-Pro snima na samom dronu: video kamere plus zapis telemetrije, jednim klikom na karti leta ili automatski pri svakom armiranju. Snimanje koristi tok koji je već kodiran, pa ne troši dodatni procesor i nikad ne prekida video uživo prema zemaljskoj stanici. Nakon leta, player za pregled leta prikazuje video, trag na karti, pogled iz kokpita i podatke o letu na jednoj vremenskoj traci.

## 1. Odabir mjesta za snimke

1. Priključite USB disk ili SSD ako želite snimati na njega. Snimke brzo pune prostor, a USB SSD je pouzdaniji od SD kartice.
2. Otvorite **Kamera → Snimke** i karticu **Postavke**.
3. Pod **Mjesto pohrane** odaberite disk ili **Unutarnja pohrana**. Pritisnite **Ponovno potraži diskove** ako je disk priključen nakon što se stranica otvorila. **Ili druga mapa** omogućuje unos putanje, a potvrđujete s **Koristi ovu mapu**.
4. Postavite **Zadrži slobodno** (zadano 2 GB). Snimanje nikad ne puni disk preko te granice.

![Kartica Postavke snimki s mjestom pohrane, zadrži slobodno, briši najstarije snimke, briši snimke starije od i snimaj automatski kad je armirano](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Snimke → Postavke s odabranom unutarnjom pohranom i uključenim Automatski snimaj kad je armirano.*

## 2. Odluka kada se snima

| Postavka | Zadano | Što radi |
| --- | --- | --- |
| **Automatski snimaj kad je armirano** | Uključeno | Počinje kad se motori armiraju i staje kad se disarmiraju. Ako veza padne u letu, snimanje se nastavlja. |
| **Snimaj kameru 1** / **Snimaj kameru 2** | Uključeno | Kamera 2 snima samo kad je uključen dvostruki tok. |
| **Briši najstarije snimke kad ponestane prostora** | Uključeno | Radi kao dashcam: snimanje nikad ne staje zbog nedostatka prostora. Kad je isključeno, snimanje staje. |
| **Briši snimke starije od** | 0 dana | 0 zadržava snimke dok ne zatreba prostor. |
| **Duljina datoteke** | 1 min | Snimke se spremaju u dijelovima od 1 do 30 minuta. Kraći dijelovi manje gube nakon nestanka struje. |
| **Snimaj telemetriju** | **Dok je armirano** | **Uvijek dok je spojeno** bilježi i na tlu, pa počinje novu datoteku pri svakom armiranju, disarmiranju i svakog sata. **Isključeno** snima samo video. |

## 3. Ručno snimanje

Na **Karti leta** gumbi **Snimanje** pokreću i zaustavljaju svaku kameru (**Snimaj kameru 1**, **Zaustavi snimanje kamere 1**) i zapis telemetrije. Korisnici samo za čitanje mogu gledati, ali ne mogu pokretati snimanje.

## 4. Pronalaženje leta

Otvorite **Kamera → Snimke → Knjižnica**. Svaki let je naveden sa svojim videom, sličicom i telemetrijom. Snimka u tijeku pokazuje oznaku **REC**.

![Knjižnica snimki sa stupcem za pohranu i dva snimljena leta, svaki s oznakama KAMERA 1 i Telemetrija te gumbom Reproduciraj](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Snimke → Knjižnica s dva snimljena leta, svaki s video snimkom kamere i telemetrijom.*

Iz knjižnice možete:

- **Reproducirati** let u playeru za pregled leta,
- **Preuzeti** video isječke kao MP4,
- **Izbrisati** snimku: **Izbriši samo video** ili **Izbriši video i telemetriju**.

## 5. Pregled leta

Player za pregled leta reproducira video uz trag na karti, pogled iz kokpita i podatke o letu (**Visina**, **Brzina**, **Baterija**, **Sateliti**, **Način**) na jednoj vremenskoj traci.

![Player za pregled leta s područjem videa, kartom, pogledom iz kokpita i vremenskom trakom s upravljanjem reprodukcijom](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Player za pregled leta: video, karta i pogled iz kokpita iznad jedne vremenske trake.*

- Vremenska traka označava armiranje, disarmiranje i promjene načina leta, pa možete skočiti na trenutak koji vam treba.
- Koristite **Unatrag 10 sekundi** i **Unaprijed 10 sekundi** te **Brzina reprodukcije** od 0,5× do 4×.
- Uz dvije kamere, **Promijeni raspored videa** prebacuje između **Slika u slici** i **Jedno uz drugo**; **Prikaži ovu kameru veliko** zamjenjuje ih.
- Ako snimka nema telemetriju, player kaže *Nema zapisa telemetrije za ovo snimanje. Telemetrija se bilježi dok je dron armiran.*

## Dobro je znati

- Snimke se spremaju na dron. Preuzmite ono što želite zadržati prije nego što **Briši najstarije snimke kad ponestane prostora** ukloni.
- Kartica **Pohrana** na nadzornoj ploči i sažetak **Pohrana snimaka** pokazuju slobodan prostor.
- Snimanje se nastavlja i kad je **Omogući pregled uživo?** isključeno.
- Ako servis snimanja prestane odgovarati, stranica kaže *Usluga snimanja ne odgovara.* Ponovno pokrenite servis kamere iz **Kamera → Postavke kamere** i [prikupite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) ako se to ponovi.

Source: https://docs.uavmatrix.com/hr/guides/recording-flight-review/
