# Veze

> Povežite MavCraft GCS preko USB-a, UDP-a ili TCP-a ili s UAVcast dronom preko 4G ili 5G mreže pomoću Connect ID-ja. Dodajte vozila, spremite flote i isprobajte demo.

Otvorite bočnu ploču **Veze** klikom na oznaku veze u gornjoj traci. Ploča prikazuje s čim ste povezani, a ondje se povezujete, dodajete vozila i pokrećete demo.

![Bočna ploča Veze, povezana s UDP vezom](https://docs.uavmatrix.com/hr/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dva načina povezivanja

Odjeljak **Spoji** ima dvije kartice:

- **Lokalno:** vozilo u blizini, preko USB-a, telemetrijskog radija, Wi-Fi-ja ili mrežnog porta na ovom računalu.
- **UAVcast 4G/5G:** dron na kojem radi UAVcast-Pro, na bilo kojem mjestu na internetu, preko 4G ili 5G mreže, bez prosljeđivanja portova i bez VPN-a.

## Povezivanje lokalne veze

![Panel Spoji na kartici Lokalno: gumb Pronađi vozilo, potvrdni okvir Spoji pri pokretanju te ručne veze Serijski, UDP i TCP s portom za slušanje i gumbom Spoji](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Otvorite **Veze** i ostanite na kartici **Lokalno**.

2. Kliknite **Pronađi vozilo**. MavCraft traži vozilo na UDP-u 14550, na TCP-u 5760 i na USB autopilotima ili telemetrijskim radijima. Uključite **Spoji pri pokretanju** ako to želite pri svakom otvaranju aplikacije.

3. Ili odaberite vezu pod **Nedavno** ili otvorite **Ručna veza** i odaberite vrstu:

   - **Serijski:** odaberite port i brzinu prijenosa (baud) od 9600 do 921600.
   - **UDP:** port za slušanje (14550 je uobičajeni).
   - **TCP:** naziv računala i port. Simulator sluša na TCP-u 5760.

## Povezivanje s UAVcast dronom (4G/5G)

Prvo na dronu:

![Stranica UAVcast-Pro Zemaljske stanice: prekidač Izravna veza je uključen, a okvir Connect ID ima gumb Kopiraj](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. U UAVcast-Pro otvorite **Zemaljske stanice**.
2. Uključite prekidač **Izravna veza**, a zatim kopirajte **Connect ID** drona. Dug je 64 znaka, a sadrži znamenke od 0 do 9 i slova od a do f.

Zatim u MavCraftu:

![Panel Prebaci vezu na kartici UAVcast 4G/5G: okvir Connect ID, polje Naziv, onemogućeni gumb Dodaj vozilo i poveznica Prikaži Connect ID ovog računala](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Otvorite **Veze** i odaberite karticu **UAVcast 4G/5G**.
2. Zalijepite Connect ID. Dajte dronu naziv ako želite i odaberite **Spoji**.
3. MavCraft prikazuje **Čeka se odobrenje** i kod za odobrenje. U UAVcast-Pro, pod **Zemaljske stanice › Izravna veza**, upišite taj kod u zahtjev i dopustite ga.

![Upit za odobrenje u UAVcast-Pro: zahtjev aplikacije MavCraft traži povezivanje, sa šest polja za 6-znamenkasti kod te gumbima Odbij, Dopusti samo pregled i Dopusti](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Nakon što ga dopustite, telemetrija i video počinju sami od sebe. Oznaka veze pokazuje je li put **Izravno** ili **Relej**. Relej se koristi samo kad je izravni put blokiran, a veza je u oba slučaja šifrirana.

Ako vam treba kod, možete i kopirati Connect ID ovog računala pomoću **Prikaži Connect ID ovog računala**. Dopustite samo zahtjev koji prikazuje kod koji očekujete, jer se imena mogu lažirati.

> **napomena**
>
> Za uključivanje Izravne veze na dronu potreban je administratorski račun u UAVcast-Pro. Veza ostaje isključena na dronu bez takvog računa.

## Dodavanje vozila

Kliknite **Dodaj vozilo** da letite s više vozila istovremeno. Vozila koja su već povezana ostaju povezana. Novo vozilo pridružuje se floti samo, preko svoje veze: Connect ID-jem na kartici UAVcast ili UDP portom, TCP adresom ili USB portom na kartici Lokalno.

Svako vozilo treba svoju vezu. Ako dva vozila dijele isti ID sustava, MavCraft ponudi da jednom od njih dodijeli novi ID, što ponovno pokreće autopilot tog drona. Dron prije toga mora biti disarmiran.

## Kartica statusa

![Kartica statusa dok ste povezani: oznaka Povezano s gumbom Odspoji, gumb za spremanje i Dodaj vozilo te jedan red veze UDP s izbornikom ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Kartica statusa na vrhu prikazuje koliko je veza otvoreno i koliko je vozila u redu, na čekanju ili izgubljeno. Svaka veza je jedan red:

- **Filtriraj vozila** pronalazi vozilo po nazivu ili vezi.
- Izbornik **⋯** u redu sadrži radnje za tu vezu, kao što su kopiranje Connect ID-ja ili zatvaranje veze.
- Dvaput kliknite naziv da ga preimenujete.
- **Odspoji sve** zatvara sve veze.

## Spremljene flote

![Odjeljak Spremljene flote s flotom po imenu Survey team, tri veze te gumbima za spremanje u datoteku, brisanje i otvaranje, te gumbom Otvori datoteku flote](https://docs.uavmatrix.com/hr/img/mavcraft/settings/link-fleets.webp)

**Spremljene flote** čuva skup veza pod jednim nazivom, pa možete otvoriti nekoliko vozila zajedno. Povežite svoje dronove, zatim pritisnite gumb za spremanje pored **Dodaj vozilo**. Kliknite **Otvori** da se ponovno povežete sa svima njima ili spremite flotu u datoteku i otvorite je na drugom računalu.

## Vaš položaj

![Odjeljak Vaš položaj: izvor GPS preko serijskog/USB-a, serijski port, brzina 9600, Još nema fiksa i Položaj izgubljen nakon 3 sekunde](https://docs.uavmatrix.com/hr/img/mavcraft/settings/link-position.webp)

Govori MavCraftu gdje se **vi** nalazite. Funkcija Prati me i praćenje antenom to trebaju. Odaberite **Izvor**:

- **GPS preko serijskog/USB-a:** GPS prijemnik priključen na ovo računalo.
- **NMEA preko TCP-a** ili **UDP-a:** aplikacija na telefonu koja dijeli svoj GPS preko Wi-Fi-ja.
- **Lokacija ovog računala:** jednostavno, ali je često točno samo na nekoliko desetaka metara.

**Položaj izgubljen nakon** je koliko dugo funkcija Prati me čeka novi položaj prije nego što se vozilo zaustavi i zadrži.

## Demo

![Odjeljak Demo bočne ploče Veze: gumb Pokreni demo način i gumb koji otvara više simulatora, s kratkim opisom](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** pokreće četiri simulirana drona koji sami lete misijom, s videom, upozorenjima i simuliranim zračnim prometom. Ovdje se ništa ne dotiče pravog hardvera. U bilo kojem trenutku možete preuzeti upravljanje: promijeniti način, armirati ili učitati misiju. Povezivanje pravog vozila završava demo.

- **Pokreni demo način** pokreće demo s četiri drona.
- Pod **Više simulatora** možete pokrenuti jedan simulator ArduCopter ili PX4, roj od 2 do 20 multikoptera, ili let balona ili rakete.
- Za roj odaberite broj multikoptera, raspored na tlu (linija, mreža ili krug) i razmak među njima, od 3 do 50 m.

Demo se svuda gdje radi sam označava. Zaustavite ga s istog mjesta.

## Napredno

**Napredno** sadrži postavke koje većina ljudi nikad ne mijenja.

### Zemaljska stanica

![Postavke zemaljske stanice: MAVLink ID sustava 255, Šalji heartbeat uključeno, Samo pregled na ovom uređaju isključeno](https://docs.uavmatrix.com/hr/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink ID sustava:** ID kojim ova aplikacija šalje, od 1 do 255. 255 je uobičajeni ID zemaljske stanice. Koristite drugi ID kad dvije zemaljske stanice upravljaju istim vozilom.
- **Šalji heartbeat:** vozilu javlja da je zemaljska stanica tu. [Failsafe za GCS](https://docs.uavmatrix.com/hr/mavcraft/settings/safety/#gcs-link) to treba.
- **Samo pregled na ovom uređaju:** sprječava ovu aplikaciju da šalje bilo što što mijenja vozilo. Preko obične UDP ili TCP veze to provodi samo MavCraft, a ne vozilo.

### Prosljeđivanje MAVLink podataka

![Postavke prosljeđivanja: Omogući isključeno i naziv računala localhost:14445](https://docs.uavmatrix.com/hr/img/mavcraft/settings/link-forwarding.webp)

Šalje sve što vozilo šalje dalje drugom programu, na primjer programu QGroundControl ili vlastitoj skripti. Upišite adresu i port programa u **Naziv računala**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Postavke Cursor-on-Target: Šalji vozila uključeno, adresa 239.2.3.1:6969, pozivni znak UAV i Prikaži kao prijateljsko](https://docs.uavmatrix.com/hr/img/mavcraft/settings/link-cot.webp)

Prikazuje vaša vozila na karti u programima ATAK, WinTAK i iTAK.

1. Uključite **Šalji vozila**.
2. Ostavite adresu `239.2.3.1:6969` ako su TAK uređaji na istoj mreži. Inače upišite adresu jednog TAK uređaja ili UDP ulaza TAK poslužitelja.
3. Odaberite **Pozivni znak**. ID vozila dodaje mu se, na primjer UAV-1.

### Brzine telemetrije

![Postavke brzina telemetrije: Brzine Auto, oko 3,7 kB/s od vozila](https://docs.uavmatrix.com/hr/img/mavcraft/settings/link-rates.webp)

Koliko često vozilo šalje svoje podatke. **Auto** je ispravan za većinu veza. Odaberite **Prilagođeno** za spor radio i smanjujte brzine dok procjena ne stane. Radio na 57600 baud prenosi oko 5 kB/s. **Vozilo** ostavlja brzine onakvima kakve vozilo ima.

### Potpisivanje poruka

![Postavke potpisivanja poruka: polje za lozinku s gumbima Napravi ključ i Slučajni ključ, ključ, Pošalji ključ vozilu, Ukloni ključ s vozila, Potpisuj moje veze i Prihvati nepotpisane poruke](https://docs.uavmatrix.com/hr/img/mavcraft/settings/link-signing.webp)

Kad je potpisivanje uključeno, vozilom može upravljati samo zemaljska stanica s istim ključem.

1. Spojite se preko veze kojoj vjerujete, na primjer USB-om.
2. Upišite lozinku pa kliknite **Napravi ključ**, ili kliknite **Slučajni ključ**.
3. Kliknite **Pošalji ključ vozilu**.
4. Uključite **Potpisuj moje veze** i ponovno se spojite.

Ista lozinka daje isti ključ u programu Mission Planner. Sačuvajte kopiju. Ako izgubite ključ, spojite se na ArduPilot vozilo preko USB-a, što radi i bez njega, i ondje uklonite ključ.

Source: https://docs.uavmatrix.com/hr/mavcraft/connections/
