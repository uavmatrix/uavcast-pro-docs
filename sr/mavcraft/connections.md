# Veze

> Povežite MavCraft GCS preko USB-a, UDP-a ili TCP-a, ili sa UAVcast dronom preko 4G ili 5G pomoću njegovog Connect ID-ja. Dodajte vozila, sačuvajte flote i isprobajte demo.

Otvorite panel **Veze** klikom na čip za vezu u gornjoj traci. Panel prikazuje šta ste povezali, a tu se povezujete, dodajete vozila i pokrećete demo.

![Panel Veze, povezan na UDP vezu](https://docs.uavmatrix.com/sr/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dva načina povezivanja

Odeljak **Poveži** ima dve kartice:

- **Lokalno:** vozilo u blizini, preko USB-a, telemetrijskog radija, Wi-Fi mreže ili mrežnog porta na ovom računaru.
- **UAVcast 4G/5G:** dron koji radi na UAVcast-Pro, bilo gde na internetu, preko 4G ili 5G, bez prosleđivanja portova i bez VPN-a.

## Povezivanje lokalne veze

![Panel Poveži na kartici Lokalno: dugme Pronađi vozilo, polje za potvrdu Poveži pri pokretanju i ručne veze Serijska, UDP i TCP sa portom za slušanje i dugmetom Poveži](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Otvorite **Veze** i ostanite na kartici **Lokalno**.

2. Kliknite **Pronađi vozilo**. MavCraft traži vozilo na UDP 14550, na TCP 5760 i na USB autopilotima ili telemetrijskim radijima. Uključite **Poveži pri pokretanju** ako želite da se ovo dešava svaki put kada se aplikacija otvori.

3. Ili izaberite vezu ispod **Nedavno**, ili otvorite **Ručna veza** i izaberite tip:

   - **Serijska:** izaberite port i brzinu prenosa (baud) od 9600 do 921600.
   - **UDP:** port za slušanje (14550 je najčešći).
   - **TCP:** adresa hosta i port. Simulator sluša na TCP 5760.

## Povezivanje sa UAVcast dronom (4G/5G)

Najpre, na dronu:

![Stranica UAVcast-Pro Zemaljske stanice: prekidač Direktna veza je uključen, a polje Connect ID ima dugme Kopiraj](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. U programu UAVcast-Pro otvorite **Zemaljske stanice**.
2. Uključite **Direktna veza** i kopirajte **Connect ID** drona. Ima 64 znaka, sa ciframa od 0 do 9 i slovima od a do f.

Zatim, u MavCraft GCS-u:

![Panel za povezivanje sa karticom UAVcast 4G/5G izabranom: polje Connect ID, polje Naziv, isključeno dugme Dodaj vozilo i veza Prikaži Connect ID ovog računara](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Otvorite **Veze** i izaberite karticu **UAVcast 4G/5G**.
2. Nalepite Connect ID. Ako želite, dajte dronu naziv i izaberite **Poveži**.
3. MavCraft prikazuje **Čeka se odobrenje** i kod za odobrenje. U programu UAVcast-Pro, u delu **Zemaljske stanice › Direktna veza**, upišite ovaj kod u zahtev i odobrite ga.

![Potvrda u programu UAVcast-Pro: zahtev MavCraft-a traži da se poveže, sa šest polja za šestocifreni kod i dugmadima Odbij, Dozvoli samo pregled i Dozvoli](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Kada odobrite, telemetrija i video počinju sami od sebe. Čip pokazuje da li je putanja **Direktno** ili **Relej**. Relej se koristi samo kada je direktna putanja blokirana, a veza je u oba slučaja šifrovana.

Ako vam treba kod, možete i da kopirate Connect ID ovog računara pomoću **Prikaži Connect ID ovog računara**. Odobravajte samo zahtev koji prikazuje kod koji očekujete, jer se imena mogu lažirati.

> **napomena**
>
> Za uključivanje Direktne veze na dronu potreban je administratorski nalog u programu UAVcast-Pro. Veza ostaje isključena na dronu bez takvog naloga.

## Dodavanje vozila

Kliknite **Dodaj vozilo** da letite sa više vozila istovremeno. Vozila koja su već povezana ostaju povezana. Novo vozilo se u flotu priključuje samo, preko sopstvene veze: Connect ID na kartici UAVcast, ili UDP port, TCP adresa ili USB port na kartici Lokalno.

Svako vozilo treba sopstvenu vezu. Ako dva vozila dele isti sistemski ID, MavCraft nudi da jednom od njih dodeli novi ID, što ponovo pokreće autopilot tog drona. Dron mora prvo da bude disarmovan.

## Kartica stanja

![Kartica stanja dok je povezano: oznaka Povezano sa dugmetom Prekini vezu, dugme za čuvanje i Dodaj vozilo, i jedan red UDP veze sa menijem ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Kartica stanja na vrhu prikazuje koliko je veza otvoreno i koliko vozila je u redu, čeka ili je izgubljeno. Svaka veza je jedan red:

- **Filtriraj vozila** pronalazi vozilo po nazivu ili vezi.
- Meni **⋯** u redu sadrži radnje za tu vezu, na primer kopiranje Connect ID-ja ili zatvaranje veze.
- **Dvaput kliknite** na naziv da ga promenite.
- **Prekini sve veze** zatvara sve veze.

## Sačuvane flote

![Odeljak Sačuvane flote sa flotom pod nazivom Tim za snimanje, tri veze i dugmadima za čuvanje u fajl, brisanje i otvaranje, i Otvori fajl flote](https://docs.uavmatrix.com/sr/img/mavcraft/settings/link-fleets.webp)

**Sačuvane flote** čuva skup veza pod jednim nazivom, pa možete da otvorite više vozila zajedno. Povežite svoje dronove, zatim pritisnite dugme za čuvanje pored **Dodaj vozilo**. Kliknite **Otvori** da se ponovo povežete sa svima, ili sačuvajte flotu u fajl i otvorite je na drugom računaru.

## Vaš položaj

![Odeljak Vaš položaj: izvor GPS preko serijskog/USB-a, serijski port, brzina 9600, Još nema fiksa i Položaj izgubljen posle 3 sekunde](https://docs.uavmatrix.com/sr/img/mavcraft/settings/link-position.webp)

Govori MavCraft-u gde se **vi** nalazite. Funkcije Prati me i antenski pratioci to zahtevaju. Izaberite **Izvor**:

- **GPS preko serijskog/USB-a:** GPS prijemnik priključen na ovaj računar.
- **NMEA preko TCP-a** ili **UDP-a:** aplikacija na telefonu koja deli svoj GPS preko Wi-Fi mreže.
- **Lokacija ovog računara:** jednostavno, ali je često tačno samo na desetine metara.

**Položaj izgubljen posle** je koliko dugo funkcija Prati me čeka novi položaj pre nego što vozilo stane i zadrži se.

## Demo

![Odeljak Demo u panelu Veze: dugme Pokreni demo režim i dugme koje otvara više simulatora, sa kratkim opisom](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** pokreće četiri simulirana drona koji sami lete misiju, sa videom, upozorenjima i simuliranim vazdušnim saobraćajem. Ništa ovde ne dira pravi hardver. U bilo kom trenutku možete da preuzmete kontrolu: promenite režim, armujte ili otpremite misiju. Povezivanje pravog vozila završava demo.

- **Pokreni demo režim** pokreće demo sa četiri drona.
- Ispod **Više simulatora** možete da pokrenete jedan ArduCopter ili PX4 simulator, roj od 2 do 20 multikoptera, ili let balona ili rakete.
- Za roj izaberite broj multikoptera, raspored na tlu (linija, mreža ili krug) i razmak između njih, od 3 do 50 m.

Demo se svuda obeležava kao demo dok radi. Zaustavite ga sa istog mesta.

## Napredno

**Napredno** sadrži podešavanja koja većina ljudi nikada ne menja.

### Zemaljska stanica

![Podešavanja zemaljske stanice: MAVLink System ID 255, Šalji heartbeat uključeno, Samo pregled na ovom uređaju isključeno](https://docs.uavmatrix.com/sr/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink System ID:** ID kojim ova aplikacija šalje, od 1 do 255. 255 je uobičajeni ID zemaljske stanice. Koristite drugi kada dve zemaljske stanice upravljaju istim vozilom.
- **Šalji heartbeat:** javlja vozilu da je zemaljska stanica tu. [GCS failsafe](https://docs.uavmatrix.com/sr/mavcraft/settings/safety/#gcs-link) to zahteva.
- **Samo pregled na ovom uređaju:** sprečava ovu aplikaciju da šalje bilo šta što menja vozilo. Preko obične UDP ili TCP veze ovo sprovodi samo MavCraft, ne i vozilo.

### Prosleđivanje MAVLink-a

![Podešavanja prosleđivanja MAVLink-a: Uključi isključeno i ime hosta localhost:14445](https://docs.uavmatrix.com/sr/img/mavcraft/settings/link-forwarding.webp)

Prosleđuje sve što vozilo šalje drugom programu, na primer QGroundControl-u ili vašoj skripti. Upišite adresu i port programa u **Ime hosta**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Prikaz vozila na TAK uređajima

![Podešavanja Cursor-on-Target: Šalji vozila uključeno, adresa 239.2.3.1:6969, pozivni znak UAV i Prikaži kao prijateljski](https://docs.uavmatrix.com/sr/img/mavcraft/settings/link-cot.webp)

Prikazuje vaša vozila na mapi u ATAK-u, WinTAK-u i iTAK-u.

1. Uključite **Šalji vozila**.
2. Ostavite adresu `239.2.3.1:6969` ako su TAK uređaji na istoj mreži. Inače upišite adresu jednog TAK uređaja ili UDP ulaza TAK servera.
3. Izaberite **Pozivni znak**. ID vozila se dodaje uz njega, na primer UAV-1.

### Brzine telemetrije

![Podešavanja brzina telemetrije: Brzine Auto, oko 3,7 kB/s od vozila](https://docs.uavmatrix.com/sr/img/mavcraft/settings/link-rates.webp)

Koliko često vozilo šalje svoje podatke. **Auto** je pravo za većinu veza. Izaberite **Prilagođeno** za spor radio i smanjujte brzine dok se procena ne uklopi. Radio na 57600 baud-a prenosi oko 5 kB/s. **Vozilo** ostavlja brzine onakve kakve vozilo ima.

### Potpisivanje poruka

![Podešavanja potpisivanja poruka: polje za lozinku sa Napravi ključ i Nasumični ključ, ključ, Pošalji ključ vozilu, Ukloni ključ iz vozila, Potpiši moje veze i Prihvataj nepotpisane poruke](https://docs.uavmatrix.com/sr/img/mavcraft/settings/link-signing.webp)

Kada je potpisivanje uključeno, vozilom može da upravlja samo zemaljska stanica sa istim ključem.

1. Povežite se preko veze kojoj verujete, na primer USB-a.
2. Upišite lozinku i kliknite **Napravi ključ**, ili kliknite **Nasumični ključ**.
3. Kliknite **Pošalji ključ vozilu**.
4. Uključite **Potpiši moje veze** i ponovo se povežite.

Ista lozinka daje isti ključ i u Mission Planner-u. Sačuvajte kopiju. Ako izgubite ključ, povežite se sa ArduPilot vozilom preko USB-a, što radi bez ključa, i uklonite ključ tamo.

Source: https://docs.uavmatrix.com/sr/mavcraft/connections/
