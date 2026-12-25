# Slojevi karte

> Prikažite zračni prostor, zračne luke, radar kiše, vjetar i promet zrakoplova na karti MavCraft GCS-a, dobijte besplatni openAIP ključ te odaberite oznake, linije smjera i zadane vrijednosti za planiranje.

Ovi odjeljci kartice **Karta** biraju što se crta preko karte. Za samu kartu vidi [Karta](https://docs.uavmatrix.com/hr/mavcraft/settings/map/).

## Zračni prostor i zračne luke

![Odjeljak Zračni prostor i zračne luke: Zračni prostor uključen, vrste Zabranjeno, Ograničeno, Opasno, Kontrolirano i Ostalo, sakrij iznad 1500 m, ispuna, provjera misije i polje za openAIP ključ](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-airspace.webp)

Zračni prostor treba besplatan ključ s openAIP-a:

1. Napravite račun na [openaip.net](https://www.openaip.net/) i prijavite se.
2. Otvorite svoj profil i idite na **API clients**.
3. Napravite klijenta i kopirajte njegov **API key**.
4. Zalijepite ga u **openAIP ključ** i kliknite **Spremi**.

Zatim odaberite koje vrste želite prikazati i sakrijte zračni prostor koji počinje daleko iznad vas pomoću **Sakrij iznad**. **Provjera misije** upozorava u Planu kad ruta prelazi zračni prostor ili dolazi blizu zračne luke.

- **Dohvaćaj pri pomicanju karte** učitava zračni prostor za države u prikazu i zadržava ga za let bez interneta.
- **Datoteke OpenAir** uvoze datoteku od vašeg tijela ili kluba. Ne treba ključ.
- **Zračne luke**, **Heliodromi** i **Prsten oko zračnih luka** ne trebaju ključ. Kliknite **Ažuriraj** jednom da preuzmete popis zračnih luka.

> **upozorenje**
>
> Ovo je samo za planiranje. Uvijek provjerite službene karte i NOTAM-e prije leta.

## Vrijeme

![Prvi dio odjeljka Vrijeme: radar kiše s izvorom, neprozirnošću i animacijom te vjetar s visinom, stilom, gustoćom, trakom vremena i prognozom](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-weather-radar.webp)

- **Prikaži radar kiše:** zadnja dva sata kiše, u pokretu. **Izvor radara** može biti i NEXRAD za SAD ili vaša vlastita adresa.
- **Prikaži vjetar:** vjetar kao pokretne linije ili strelice. **Visina: Auto** prati vaše vozilo.
- **Traka vremena na karti:** klizači za vrijeme i visinu, odmah na karti.
- **Prognoza:** vjetar do 12 sati unaprijed.

![Drugi dio odjeljka Vrijeme: mjesto za brifing pri polasku, gumb Otvori brifing, gumb Dodaj gadget za vrijeme te Moja ograničenja za vjetar, udare, kišu, grmljavinu, temperaturu i Kp indeks](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-weather-limits.webp)

**Otvori brifing** prikazuje vrijeme na mjestu polaska sat po sat i kaže **Može**, **Oprez** ili **Ne može** tako da ga usporedi s **Moja ograničenja**. Postavite ta ograničenja prema priručniku vašeg drona.

Karte vjetra besplatne su za nekomercijalnu upotrebu. Komercijalni korisnici dodaju vlastiti ključ za [Open-Meteo](https://open-meteo.com/en/pricing) na dnu odjeljka.

## Slojevi dodatka

Dodaci mogu dodati vlastite slojeve karte, kao što su NOTAM-i ili promet brodova. Navedeni su ovdje s prekidačem za svaki, kad ste instalirali neki. Vidi [Dodaci](https://docs.uavmatrix.com/hr/mavcraft/plugins/).

## Traka telemetrije

![Odjeljak Traka telemetrije: Prikaži na prikazu Let uključeno, veličina teksta Normalno i potvrdni okvir za svaku vrijednost](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-tele-strip.webp)

Mala kartica na prikazu Let s najvažnijim brojevima. Odaberite veličinu teksta i označite vrijednosti koje želite.

## Linije smjera

![Odjeljak Linije smjera: prekidači za linije smjera, navigacije, putne točke, kursa i zaokreta s njihovim bojama, duljinom linije, strelicom vjetra, detaljima pri prelasku mišem, ikonom vozila i veličinom ikone](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-lines.webp)

Obojene linije pokazuju kamo vozilo gleda i kamo ide. **Prikaži legendu** stavlja nazive linija na kartu.

Ovaj odjeljak također sadrži **Strelica vjetra**, prepreke sa senzora **Blizina**, detalje koji se vide kad prijeđete mišem preko vozila te veličinu i izgled ikone vozila.

| Linija | Boja | Prikazuje |
| --- | --- | --- |
| Smjer | Crvena | Kamo gleda nos |
| Navigacija | Zelena | Smjer koji autopilot želi |
| Putna točka | Narančasta | Smjer do trenutne putne točke |
| Kurs | Crna | Kamo se vozilo zapravo kreće |
| Zaokret | Cijan | Krivulju kojom sad leti |

## Oznake vozila

![Odjeljak Oznake vozila: Prikaži postavljeno na Flota, s odabranim Naziv, Način, Visina i Baterija %](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-vehicle-label.webp)

Oznaka iznad svakog vozila. **Flota** prikazuje oznake kad ima više od jednog vozila. Kliknite vrijednosti koje želite u oznaci. Vrijednosti iz vlastitih Lua skripti također se pojavljuju ovdje:

```lua
gcs:send_named_float("TANK", 7.5)
```

## ADS-B promet

![Odjeljak ADS-B promet: Prikaži promet uključeno, Prikaži demo promet, pozivni znak i visina te izvor prometa Samo vozilo](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-adsb.webp)

Prikazuje letjelice s posadom u vašoj blizini. **Izvor prometa** je odakle dolaze:

- **Samo vozilo:** ADS-B prijemnik na dronu.
- **Lokalni prijemnik (SBS):** dump1090, readsb ili PiAware u vašoj mreži. Upišite njegovu adresu i port, obično `30003`.
- **Internet:** besplatno, ali s kašnjenjem od nekoliko sekundi i s prazninama. Nikad ga ne koristite da izbjegnete sudar.

**Prikaži demo promet** prikazuje izmišljene letjelice da vidite kako to izgleda.

### Jedrilice i upozorenja o blizini

![Jedrilice (OGN) s isključenim Prikaži jedrilice i paraglidere te udaljenostima upozorenja o blizini: upozorenje unutar 1000 m i 150 m okomito, savjet unutar 3000 m i 300 m okomito](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-ogn.webp)

- **Prikaži jedrilice i paraglidere:** dodaje FLARM, FANET i OGN pratitelje iz Open Glider Networka, preko interneta.
- **Upozorenje unutar** i **Savjet unutar:** koliko blizu letjelica mora biti, bočno i po visini, prije nego vas upozore. Dobit ćete upozorenje i kad će njezin kurs u roku od 30 sekundi dovesti letjelicu toliko blizu.

## Planiranje

![Odjeljak Planiranje: zadana visina 30 m, visina polijetanja 10 m, okvir visine Relativno, provjera visine isključena, vrsta putne točke Ravna, zadržavanje, polumjer prihvaćanja i brzina krstarenja](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-planning.webp)

Početne vrijednosti za nove putne točke u [Planu](https://docs.uavmatrix.com/hr/mavcraft/plan/). Postojeće putne točke se ne mijenjaju.

- **Okvir visine:** od čega se visina mjeri: od početnog položaja, razine mora ili tla ispod.
- **Provjeri visinu:** održava nove putne točke na istoj visini iznad tla, i u brdima.
- **Vrsta putne točke:** **Ravna** ide od točke do točke. **Spline** leti glatku krivulju (ArduCopter i Rover).
- **Polumjer prihvaćanja:** 0 koristi postavku samog vozila.
- **Brzina krstarenja (za vremena):** koristi se samo za izračun vremena leta.

## Podaci o kursoru

![Odjeljak Podaci o kursoru: okvir s podacima o kursoru uključen, položaj Kursor i koordinate Decimalne](https://docs.uavmatrix.com/hr/img/mavcraft/settings/map-cursor-info.webp)

Mali okvir na karti Plana s položajem i visinom tla ispod miša, te udaljenostima od zadnje putne točke i od početnog položaja. Može pratiti miš ili stajati u kutu. **Koordinate** mogu biti decimalne, stupnjevi, minute i sekunde ili MGRS.

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/map-overlays/
