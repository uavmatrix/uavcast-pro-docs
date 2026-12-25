# Snimajte letove i pregledajte ih

> Snimajte video kamere i telemetriju na dronu automatski kad je armovano, čuvajte ih na USB-u ili SSD-u i reprodukujte video, mapu i podatke o letu na jednoj vremenskoj liniji.

Od verzije v6.5.1, UAVcast-Pro snima na samom dronu: video kamere i zapis telemetrije, jednim klikom na mapi leta ili automatski svaki put kad armujete. Snimanje koristi tok koji je već enkodiran, pa ne troši dodatni procesor i nikad ne prekida video uživo ka zemaljskoj stanici. Posle toga, plejer za pregled leta prikazuje video, putanju na mapi, pogled iz kokpita i podatke o letu na jednoj vremenskoj liniji.

## 1. Izaberite gde idu snimci

1. Priključite USB disk ili SSD ako želite da snimate na njega. Snimci brzo popunjavaju prostor, a USB SSD je pouzdaniji od SD kartice.
2. Otvorite **Kamera → Snimci** i karticu **Podešavanja**.
3. Pod **Lokacija skladišta** izaberite disk ili **Interno skladište**. Pritisnite **Ponovo traži diskove** ako je disk priključen posle otvaranja stranice. **Ili druga fascikla** omogućava da unesete putanju i potvrdite je sa **Koristi ovu fasciklu**.
4. Podesite **Ostavi slobodno** (podrazumevano 2 GB). Snimanje nikad ne popuni disk preko ove vrednosti.

![Kartica Podešavanja snimaka sa lokacijom skladišta, opcijom Ostavi slobodno, brisanjem najstarijih snimaka, brisanjem snimaka starijih od i opcijom Snimaj automatski kad je armovano](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Snimci → Podešavanja, sa izabranim Interno skladište i uključenim Snimaj automatski kad je armovano.*

## 2. Odlučite kad da snimate

| Podešavanje | Podrazumevano | Šta radi |
| --- | --- | --- |
| **Snimaj automatski kad je armovano** | Uključeno | Počinje kad se motori armuju, a staje kad se disarmuju. Ako veza pukne u letu, snimanje se nastavlja. |
| **Snimaj kameru 1** / **Snimaj kameru 2** | Uključeno | Kamera 2 snima samo kad je dvostruki prenos uključen. |
| **Briši najstarije snimke kad ponestane prostora** | Uključeno | Radi kao dashcam: snimanje nikad ne staje zbog nedostatka prostora. Kad je isključeno, snimanje staje. |
| **Briši snimke starije od** | 0 dana | 0 čuva snimke dok prostor ne zatreba. |
| **Dužina fajla** | 1 min | Snimci se čuvaju u delovima od 1 do 30 minuta. Kraći delovi manje izgube posle nestanka struje. |
| **Snimaj telemetriju** | **Dok je armovano** | **Uvek dok je povezano** beleži i na zemlji, pa počinje novi fajl pri svakom armovanju, disarmovanju i svakog punog sata. **Isključeno** snima samo video. |

## 3. Snimajte ručno

Na **Mapa leta**, dugmad **Snimanje** pokreću i zaustavljaju svaku kameru (**Snimaj kameru 1**, **Zaustavi snimanje kamere 1**) i zapis telemetrije. Korisnici sa pravom samo čitanja mogu da gledaju, ali ne mogu da pokreću snimanje.

## 4. Pronađite let

Otvorite **Kamera → Snimci → Biblioteka**. Svaki let je naveden sa svojim videom, sličicom i telemetrijom. Snimak koji je u toku ima oznaku **REC**.

![Biblioteka snimaka sa trakom skladišta i dva snimljena leta, svaki sa oznakama CAM 1 i Telemetrija i dugmetom Pusti](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Snimci → Biblioteka sa dva snimljena leta, svaki sa videom kamere i telemetrijom.*

Iz biblioteke možete:

- **Pusti** let u plejeru za pregled leta,
- **Preuzmi** video isečke u MP4 formatu,
- **Obriši** snimak: **Obriši samo video** ili **Obriši video i telemetriju**.

## 5. Pregledajte let

Plejer za pregled leta pušta video uz putanju na mapi, pogled iz kokpita i podatke o letu (**Visina**, **Brzina**, **Baterija**, **Sateliti**, **Režim**) na jednoj vremenskoj liniji.

![Plejer za pregled leta sa površinom za video, mapom, pogledom iz kokpita i vremenskom linijom sa dugmadima za reprodukciju](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Plejer za pregled leta: video, mapa i pogled iz kokpita iznad jedne vremenske linije.*

- Na vremenskoj liniji su označena armovanja, disarmovanja i promene režima leta, pa možete da skočite na trenutak koji je važan.
- Koristite **Unazad 10 sekundi** i **Unapred 10 sekundi**, i **Brzina reprodukcije** od 0,5× do 4×.
- Sa dve kamere, **Promeni raspored videa** prebacuje između **Slika u slici** i **Jedno pored drugog**; **Prikaži ovu kameru veliko** ih zamenjuje.
- Ako snimak nema telemetriju, plejer prikazuje *Nema telemetrijskog zapisa za ovaj snimak. Telemetrija se beleži dok je dron armovan.*

## Dobro je znati

- Snimci se čuvaju na dronu. Preuzmite ono što želite da zadržite pre nego što **Briši najstarije snimke kad ponestane prostora** to obriše.
- Kartica **Skladište** na kontrolnoj tabli i pregled **Skladište snimaka** prikazuju slobodan prostor.
- Snimanje se nastavlja i kad je **Uključiti pregled uživo?** isključeno.
- Ako servis za snimanje prestane da odgovara, stranica prikazuje *Servis za snimanje ne odgovara.* Ponovo pokrenite servis kamere iz **Kamera → Podešavanja kamere** i [prikupite zapise za podršku](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) ako se to ponovi.

Source: https://docs.uavmatrix.com/sr/guides/recording-flight-review/
