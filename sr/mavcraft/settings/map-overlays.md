# Slojevi mape

> Prikažite vazdušni prostor, aerodrome, radar kiše, vetar i vazdušni saobraćaj na mapi MavCraft GCS-a, dobijte besplatan openAIP ključ i izaberite oznake, linije pravca i podrazumevana podešavanja za planiranje.

Ovi odeljci na kartici **Mapa** biraju šta se crta preko mape. Za samu mapu pogledajte [Mapa](https://docs.uavmatrix.com/sr/mavcraft/settings/map/).

## Vazdušni prostor i aerodromi

![Odeljak Vazdušni prostor i aerodromi: Vazdušni prostor uključen, tipovi Zabranjeno, Ograničeno, Opasno, Kontrolisano i Ostalo, sakrij iznad 1500 m, popuna, provera misije i polje za openAIP ključ](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-airspace.webp)

Vazdušnom prostoru treba besplatan ključ sa openAIP-a:

1. Napravite nalog na [openaip.net](https://www.openaip.net/) i prijavite se.
2. Otvorite svoj profil i idite na **API clients**.
3. Napravite klijenta i kopirajte njegov **API key**.
4. Nalepite ga u **openAIP ključ** i kliknite **Sačuvaj**.

Zatim izaberite koje tipove želite da prikažete, a vazdušni prostor koji počinje daleko iznad vas sakrijte pomoću **Sakrij iznad**. **Provera misije** upozorava u Planu kad ruta prelazi vazdušni prostor ili prilazi aerodromu.

- **Preuzmi dok se mapa pomera** učitava vazdušni prostor za zemlje na ekranu i čuva ga za let van mreže.
- **OpenAir datoteke** uvoze datoteku od vaše vlasti ili kluba. Ne treba ključ.
- **Aerodromi**, **Heliodromi** i **Prsten oko aerodroma** ne traže ključ. Kliknite **Ažuriraj** jednom da preuzmete spisak aerodroma.

> **upozorenje**
>
> Ovo služi samo za planiranje. Uvek proverite zvanične mape i NOTAM-ove pre leta.

## Vremenske prilike

![Prvi deo odeljka Vremenske prilike: radar kiše sa izvorom, neprozirnošću i animacijom, i vetar sa visinom, stilom, gustinom, trakom vremena i prognozom](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-weather-radar.webp)

- **Prikaži radar kiše:** poslednja dva sata kiše, u pokretu. **Izvor radara** može biti i NEXRAD za SAD, ili vaša adresa.
- **Prikaži vetar:** vetar kao pokretne linije ili strelice. **Visina: Auto** prati vaše vozilo.
- **Traka vremena na mapi:** klizači za vreme i visinu, direktno na mapi.
- **Prognoza:** vetar do 12 sati unapred.

![Drugi deo odeljka Vremenske prilike: mesto za brifing o polazištu, Otvori brifing, Dodaj gadžet za vreme, i Moja ograničenja za vetar, udar, kišu, grmljavinu, temperaturu i Kp indeks](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-weather-limits.webp)

**Otvori brifing** prikazuje vremenske prilike na vašem polazištu sat po sat i kaže **Može**, **Oprez** ili **Ne može**, upoređujući ih sa **Moja ograničenja**. Postavite ograničenja prema priručniku vašeg drona.

Karte vetra su besplatne za nekomercijalnu upotrebu. Komercijalni korisnici na dnu odeljka dodaju svoj [Open-Meteo](https://open-meteo.com/en/pricing) ključ.

## Slojevi dodatka

Dodaci mogu da dodaju sopstvene slojeve mape, na primer NOTAM-ove ili saobraćaj brodova. Kad instalirate neki, prikazani su ovde, sa prekidačem za svaki. Pogledajte [Dodaci](https://docs.uavmatrix.com/sr/mavcraft/plugins/).

## Traka telemetrije

![Odeljak Traka telemetrije: Prikaži na prikazu Let uključeno, veličina teksta Normalna, i polje za štikliranje za svaku vrednost](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-tele-strip.webp)

Mala kartica na prikazu Let sa najvažnijim brojevima. Izaberite veličinu teksta i štiklirajte vrednosti koje želite.

## Linije pravca

![Odeljak Linije pravca: prekidači za linije pravca, navigacije, putne tačke, kursa i skretanja, sa njihovim bojama, dužinom linije, strelicom vetra, detaljima pri prelasku mišem, ikonom vozila i veličinom ikone](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-lines.webp)

Obojene linije pokazuju kuda vozilo gleda i kuda ide. **Prikaži legendu** stavlja nazive linija na mapu.

Ovaj odeljak takođe ima **Strelicu vetra**, prepreke sa senzora **Blizina**, detalje koje vidite kad pređete mišem preko vozila, i veličinu i izgled ikone vozila.

| Linija | Boja | Prikazuje |
| --- | --- | --- |
| Pravac | Crvena | Kuda gleda nos |
| Navigacija | Zelena | Pravac koji autopilot želi |
| Putna tačka | Narandžasta | Smer do trenutne putne tačke |
| Kurs | Crna | Kuda se vozilo zaista kreće |
| Skretanje | Tirkizna | Krivina kojom sada leti |

## Oznake vozila

![Odeljak Oznake vozila: Prikaži postavljeno na Flota, sa izabranim Ime, Režim, Visina i Baterija %](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-vehicle-label.webp)

Oznaka iznad svakog vozila. **Flota** prikazuje oznake kad ima više od jednog vozila. Kliknite vrednosti koje želite u oznaci. Vrednosti iz vaših sopstvenih Lua skripti pojavljuju se i ovde:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B saobraćaj

![Odeljak ADS-B saobraćaj: Prikaži saobraćaj uključeno, Prikaži demo saobraćaj, pozivni znak i visina, i izvor saobraćaja Samo vozilo](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-adsb.webp)

Prikazuje posade vazduhoplova u vašoj blizini. **Izvor saobraćaja** je odakle stižu:

- **Samo vozilo:** ADS-B prijemnik na dronu.
- **Lokalni prijemnik (SBS):** dump1090, readsb ili PiAware na vašoj mreži. Upišite njegovu adresu i port, obično `30003`.
- **Internet:** besplatan, ali sa zakašnjenjem od nekoliko sekundi i prekidima. Nikad ga ne koristite da izbegnete sudar.

**Prikaži demo saobraćaj** prikazuje izmišljene vazduhoplove, da vidite kako to izgleda.

### Jedrilice i upozorenja o blizini

![Jedrilice (OGN) sa isključenim Prikaži jedrilice i paraglajdere, i razdaljine upozorenja o blizini: upozorenje unutar 1000 m i 150 m po visini, obaveštenje unutar 3000 m i 300 m po visini](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-ogn.webp)

- **Prikaži jedrilice i paraglajdere:** dodaje FLARM, FANET i OGN uređaje za praćenje iz Open Glider Network-a, preko interneta.
- **Upozorenje unutar** i **Obaveštenje unutar:** koliko blizu vazduhoplov mora da bude, bočno i po visini, pre nego što dobijete upozorenje. Upozorenje dobijate i kad njegov kurs za 30 sekundi dovede vazduhoplov toliko blizu.

## Planiranje

![Odeljak Planiranje: podrazumevana visina 30 m, visina poletanja 10 m, okvir visine Relativna, provera visine isključena, tip putne tačke Prava, zadržavanje, poluprečnik prihvatanja i brzina krstarenja](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-planning.webp)

Početne vrednosti za nove putne tačke u [Planu](https://docs.uavmatrix.com/sr/mavcraft/plan/). Putne tačke koje već imate se ne menjaju.

- **Okvir visine:** od čega se visina meri: početni položaj, nivo mora ili tlo ispod.
- **Provera visine:** drži nove putne tačke na istoj visini iznad tla, i na brdima.
- **Tip putne tačke:** **Prava** ide od tačke do tačke. **Spline** leti glatku krivu (ArduCopter i Rover).
- **Poluprečnik prihvatanja:** 0 koristi podešavanje samog vozila.
- **Brzina krstarenja (za vremena):** koristi se samo za računanje vremena leta.

## Informacije o kursoru

![Odeljak Informacije o kursoru: okvir sa informacijama o kursoru uključen, položaj Kursor i koordinate Decimalne](https://docs.uavmatrix.com/sr/img/mavcraft/settings/map-cursor-info.webp)

Mali okvir na mapi u Planu sa položajem i visinom terena ispod miša, i razdaljinom od poslednje putne tačke i od početnog položaja. Može da prati miš ili da stoji u uglu. **Koordinate** mogu biti decimalne, stepeni-minuti-sekunde ili MGRS.

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/map-overlays/
