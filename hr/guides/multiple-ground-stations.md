# Slanje telemetrije i videa na više zemaljskih stanica

> Šaljite telemetriju i video uživo s jednog drona na više stanica QGroundControl ili Mission Planner uz UAVcast-Pro, s promatračima koji samo gledaju.

Jedan dron, više ekrana: pilot u programu Mission Planner, operater tereta u programu QGroundControl, nadzornik gleda iz ureda. UAVcast-Pro šalje telemetriju i video na svako odredište koje dodate, svako sa svojim prekidačima.

## Kako to funkcionira

Svaki unos pod **Zemaljske stanice** jedno je odredište: IPv4 adresa plus telemetrijski port i video port. UAVcast-Pro šalje:

- MAVLink telemetriju preko UDP-a na **Port za telemetriju** (zadano 14550) kad je uključeno **Omogući telemetriju**,
- H.264 video preko RTP/UDP-a na **Video port** (zadano 5600) kad je uključeno **Omogući video**,
- ništa kad je **Omogući krajnju točku** isključeno.

Naredbe s bilo kojeg odredišta dolaze do kontrolera leta, osim ako je to odredište **Samo čitanje**.

## 1. Dodavanje odredišta za svaku stanicu

1. Otvorite **Zemaljske stanice** i pritisnite **Dodaj odredište** jednom za svaku stanicu.
2. Svakoj dajte **Naziv** koji ćete prepoznati u polju, na primjer *Pilot – Mission Planner* i *Teret – QGC*.
3. Upišite IPv4 adresu svakog računala u **Odredišni IP ili host**. Preko 4G-a koristite VPN adrese.
4. Uključite **Omogući telemetriju** i **Omogući video** tamo gdje su potrebni. Stanica kojoj treba samo telemetrija štedi propusnost ako je video isključen.

![Stranica Zemaljske stanice s dvije kartice odredišta i gumbom Dodaj odredište](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Zemaljske stanice s dvije kartice odredišta. Dodaj odredište dodaje jednu karticu za svaku stanicu.*

## 2. Promatrači samo za čitanje

Za svakoga tko treba gledati, ali nikad letjeti, uključite **Samo čitanje** na njegovom odredištu. Stanica i dalje prima telemetriju uživo, ali ne može ništa promijeniti na letjelici: naredbe, promjene načina leta, armiranje, pisanje parametara, pisanje misije i RC nadjačavanja iz nje su blokirani. Ovo vrijedi od UAVcast-Pro 6.5.3; na ranijim verzijama Samo čitanje ne blokira pisanje parametara. Softver zemaljske stanice u ovom načinu može prikazati upozorenja, jer neki njegovi zahtjevi (na primjer preuzimanje parametara ili misije) ostaju bez odgovora.

> **Dva pilota, jedan dron**
>
> Bez opcije Samo čitanje svaka stanica može davati naredbe dronu. Dogovorite tko leti i neka sve ostale stanice budu samo za čitanje.

## 3. Dvije stanice na jednom računalu

Dva programa na jednom računalu ne mogu slušati na istom portu. Dodajte dva odredišta s istom IP adresom i različitim portovima, na primjer:

| Odredište | Port za telemetriju | Video port |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Zatim drugi program postavite da sluša na tim portovima (u QGroundControlu dodajte UDP comm link na 14551 i postavite video UDP port na 5603).

Video portove razmaknite za 3 (5600, 5603, 5606 …). Svako odredište koristi svoj video port, plus video port + 1 za drugu kameru u [dvostrukom toku](https://docs.uavmatrix.com/hr/guides/dual-camera-rc-switching/) i video port + 2 za [zvuk](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/). Portovi koji su bliže jedan drugome sudaraju se čim uključite dvostruki tok ili zvuk.

## 4. Pazite na uplink

Svako video odredište je zasebna kopija toka. Tri video odredišta na 1500 kbps trebaju oko 4,5 Mbit/s uplinka s drona. Preko 4G-a šaljite video samo stanicama kojima treba, ili smanjite bitrate u **Kamera → Postavke kamere**. **Nadzorna ploča → Mrežni promet** pokazuje što modem zapravo šalje.

## 5. Provjera da svaka stanica dobiva podatke

Na **Nadzornoj ploči** redak **Zemaljska stanica** pokazuje *Šalje na n · x paketa/s*. **Provjera veze** pod **Kontroler leta → Veza** navodi izlaz prema svakoj zemaljskoj stanici i svako odredište koje je preskočeno jer mu je adresa neispravna.

## S aplikacijom Fleet Manager

U aplikaciji Fleet Manager svaki dron povežite s MavCraftom pomoću njegovog Connect ID-a, bez VPN-a. Za QGroundControl ili Mission Planner postavite VPN samog drona u UAVcast-Pro i dodajte svaku zemaljsku stanicu kao odredište sa svojim portovima. Pogledajte [Spajanje zemaljske stanice](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/hr/guides/multiple-ground-stations/
