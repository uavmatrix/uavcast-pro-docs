# Prenos na više zemaljskih stanica

> Šaljite telemetriju i video uživo sa jednog drona na više QGroundControl ili Mission Planner stanica pomoću UAVcast-Pro, uz posmatrače sa pravom samo čitanja.

Jedan dron, više ekrana: pilot na Mission Planner-u, operater tereta na QGroundControl-u, nadzornik koji prati iz kancelarije. UAVcast-Pro šalje telemetriju i video na svako odredište koje dodate, a svako odredište ima svoje prekidače.

## Kako radi

Svaki unos pod **Zemaljske stanice** je jedno odredište: IPv4 adresa, plus telemetrijski port i video port. UAVcast-Pro šalje:

- MAVLink telemetriju preko UDP-a na **Port telemetrije** (podrazumevano 14550) kad je uključeno **Uključi telemetriju**,
- H.264 video preko RTP/UDP-a na **Video port** (podrazumevano 5600) kad je uključeno **Uključi video**,
- ništa uopšte kad je **Uključi krajnju tačku** isključeno.

Komande sa svakog odredišta stižu do kontrolera leta, osim ako je to odredište **Samo čitanje**.

## 1. Dodajte odredište za svaku stanicu

1. Otvorite **Zemaljske stanice** i pritisnite **Dodaj odredište** jednom za svaku stanicu.
2. Dajte svakoj **Naziv** koji ćete prepoznati u polju, na primer *Pilot – Mission Planner* i *Teret – QGC*.
3. Unesite IPv4 adresu svakog računara u **Odredišna IP adresa ili host**. Preko 4G-a koristite VPN adrese.
4. Uključite **Uključi telemetriju** i **Uključi video** tamo gde su potrebni. Stanica kojoj treba samo telemetrija štedi propusni opseg kad je video isključen.

![Stranica Zemaljska stanica sa dve kartice odredišta i dugmetom Dodaj odredište](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Zemaljska stanica sa dve kartice odredišta. Dugme Dodaj odredište dodaje jednu karticu za svaku stanicu.*

## 2. Napravite posmatrače samo za čitanje

Za svakoga ko treba da prati, ali nikad ne leti, uključite **Samo čitanje** na njegovom odredištu. Stanica i dalje prima telemetriju uživo, ali ne može ništa da promeni na letelici: komande, promene režima, armovanje, upisivanje parametara, upisivanje misije i RC preuzimanje kontrole sa nje su blokirani. Ovo važi od UAVcast-Pro 6.5.3; u ranijim verzijama Samo čitanje ne blokira upisivanje parametara. Softver zemaljske stanice u ovom režimu može da prikaže upozorenja, jer neki njegovi zahtevi (kao što je preuzimanje parametara ili misije) ostaju bez odgovora.

> **Dva pilota, jedan dron**
>
> Bez opcije Samo čitanje, svaka stanica može da šalje komande dronu. Dogovorite ko leti, a sve ostale stanice podesite kao samo za čitanje.

## 3. Dve stanice na jednom računaru

Dva programa na jednom računaru ne mogu da slušaju isti port. Dodajte dva odredišta sa istom IP adresom i različitim portovima, na primer:

| Odredište | Port telemetrije | Video port |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Zatim podesite drugi program da sluša te portove (u QGroundControl-u dodajte UDP komunikacionu vezu na 14551 i postavite UDP port za video na 5603).

Razmaknite video portove za **3** (5600, 5603, 5606 …). Svako odredište koristi svoj video port, plus video port + 1 za drugu kameru u [dvostrukom prenosu](https://docs.uavmatrix.com/sr/guides/dual-camera-rc-switching/) i video port + 2 za [zvuk](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/). Portovi koji su bliži jedan drugom sudaraju se čim uključite dvostruki prenos ili zvuk.

## 4. Pazite na uplink

Svako video odredište je zasebna kopija strima. Tri video odredišta na 1500 kbps traže oko 4,5 Mbit/s uplinka sa drona. Preko 4G-a šaljite video samo stanicama kojima je potreban, ili smanjite protok u **Kamera → Podešavanja kamere**. **Kontrolna tabla → Saobraćaj na mreži** pokazuje koliko modem zaista šalje.

## 5. Proverite da svaka stanica dobija podatke

Na **Kontrolna tabla**, red **Zemaljska stanica** prikazuje *Šalje se na n · x paketa/s*. **Provera veze** na **Kontroler leta → Veza** navodi izlaz svake zemaljske stanice i svako odredište koje je izostavljeno jer mu je adresa neispravna.

## Sa Fleet Manager-om

U Fleet Manager-u povežite svaki dron sa MavCraft-om preko njegovog Connect ID-ja, bez VPN-a. Za QGroundControl ili Mission Planner podesite sopstveni VPN drona u UAVcast-Pro i dodajte svaku zemaljsku stanicu kao odredište sa sopstvenim portovima. Pogledajte [Povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/sr/guides/multiple-ground-stations/
