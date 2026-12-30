# Snimci i pregled leta

> Snimajte video kamere i MAVLink telemetriju na dronu pomoću UAVcast-Pro, automatski kad se armuje, na SD karticu ili USB SSD, i pregledajte letove sa videom, mapom i podacima.

UAVcast-Pro snima svaki let na samom dronu: video kamere i zapis telemetrije MAVLink-a (`.tlog`). Snimanje koristi strim koji je već kodiran, pa ne troši dodatni procesor i nikad ne prekida živi video ka zemaljskoj stanici. Pošto se datoteke upisuju na dronu, dobijate video punog kvaliteta čak i kad mobilna veza padne. Snimanje počinje automatski kad armujete, ili ručno sa mape leta. Zahteva v6.5.1 ili noviju verziju.

Otvorite **Kamera → Snimci**. Ima dve kartice: **Biblioteka** i **Podešavanja**.

![Biblioteka snimaka sa trakom skladišta i dva snimljena leta sa trajanjima, značkama CAM 1 i Telemetrija](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Snimci → Biblioteka sa dva snimljena leta.*

## Automatsko snimanje kad se armuje

Ovo je podrazumevano uključeno. Snimanje počinje kad se motori armuju, a staje kad se disarmuju. Ako veza padne u letu, snimanje nastavlja.

Pre nego što se oslonite na to:

- Proverite slobodan prostor u **Skladište snimaka** na mapi leta ili u **Podešavanjima**.
- Snimanje ne zahteva **Uključiti pregled uživo?**. Uz uključeno snimanje, kamera čuva kopiju strima u ugrađenom medijskom serveru i kad je pregled isključen.

## Ručno snimanje

Gornja traka mape leta ima grupu **Snimanje**: **CAM 1** (i **CAM 2** uz dvostruki prenos) za pokretanje i zaustavljanje videa, i **Telemetrija** za pokretanje i zaustavljanje zapisa telemetrije. Crvena tačka pokazuje šta se snima. Korisnici samo za čitanje ne mogu da pokreću snimanje.

## Podešavanja skladišta

Otvorite **Kamera → Snimci → Podešavanja**.

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Lokacija skladišta** | **Interno skladište** | Interno skladište, pronađeni USB disk ili SSD, **Ili druga fascikla** | Priključite disk i izaberite **Ponovo traži diskove** da se prikaže. Interno skladište je `/opt/uavcast-pro/recordings/video`. |
| **Ostavi slobodno** | `2` GB | 0.5–1000 GB | Snimanje nikad ne puni disk preko ove vrednosti. I sistemu treba prostor. |
| **Briši najstarije snimke kad ponestane prostora** | Uključeno | Uključeno, isključeno | Kao kod kamere u automobilu: snimanje nikad ne staje zbog nedostatka prostora. Isključeno: snimanje staje umesto toga. |
| **Briši snimke starije od** | `0` dana | 0–3650 dana | `0` čuva snimke dok god ne zatreba prostor. |
| **Snimaj automatski kad je armovano** | Uključeno | Uključeno, isključeno |  |
| **Snimaj kameru 1** | Uključeno | Uključeno, isključeno | Odnosi se na automatsko snimanje. |
| **Snimaj kameru 2** | Uključeno | Uključeno, isključeno | Samo kad je dvostruki prenos uključen. |
| **Dužina fajla** | `1` min | 1–30 min | Video se čuva u delovima ove dužine. Kraći delovi manje gube posle nestanka napajanja. |
| **Snimaj telemetriju** | **Dok je armovano** | **Dok je armovano**, **Uvek dok je povezano**, **Isključeno** | `.tlog` koji se prikazuje uz video. **Uvek** beleži i kad je dron na zemlji i pravi novu datoteku pri svakom armovanju, disarmovanju i svakog sata. |

![Podešavanja snimaka sa izabranim internim skladištem, 2 GB slobodnog prostora, uključenim brisanjem najstarijih snimaka i automatskim snimanjem pri armovanju](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Izabrano interno skladište, sa uključenim automatskim snimanjem pri armovanju.*

> **Snimanje na USB SSD**
>
> USB 3 SSD je brži i mnogo izdržljiviji od microSD kartice za neprekidan video. Priključite ga, izaberite **Ponovo traži diskove**, pa ga izaberite pod **Lokacija skladišta**.

## Formati datoteka

- Video se upisuje kao fragmentirani MP4 segmenti, koji ostaju čitljivi ako nestane napajanja usred leta. Preuzeti snimci su u MP4 formatu.
- Telemetrija je standardni MAVLink `.tlog`, koji mogu da čitaju programi Mission Planner, MAVExplorer, UAV Log Viewer i [Analiza leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/flight-analytics/).
- Snimak u biblioteci je jedan klip, ako se njegove datoteke nastavljaju jedna na drugu bez praznine duže od 15 sekundi.

## Pregled leta

Izaberite **Pusti** na snimku da otvorite **Pregled leta**: video, putanju na mapi, pogled iz kabine i podatke o letu na jednoj vremenskoj liniji.

- Vremenska linija označava **Armovano**, **Disarmovano** i promene režima leta.
- **Unazad 10 sekundi**, **Pusti**/**Pauziraj**, **Unapred 10 sekundi** i **Brzina reprodukcije** (od 0,5× do 4×).
- Uz dve kamere, **Promeni raspored videa** prebacuje između **Slika u slici** i **Jedno pored drugog**; **Prikaži ovu kameru veliko** menja ih mestima.
- Panel sa podacima prikazuje **Visina**, **Brzina**, **Baterija**, **Sateliti** i **Režim** za trenutak koji je na vremenskoj liniji.
- **Preuzmi** čuva klip u MP4 formatu.

![Plejer Pregled leta sa površinom videa, putanjom na mapi, pogledom iz kabine i vremenskom linijom sa upravljačkim dugmićima](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Pregled leta: video, mapa, kabina i telemetrija na jednoj vremenskoj liniji.*

Ako plejer kaže *Nema zapisa telemetrije za ovaj snimak*, telemetrija nije bila uključena u tom trenutku (podrazumevano se beleži samo dok je armovano).

## Brisanje snimaka

Izaberite **Obriši** na snimku. Ako ima zapis telemetrije, birate **Obriši samo video** ili **Obriši video i telemetriju**. Brisanje je trajno. Snimak koji još traje mora prvo da se zaustavi.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/
