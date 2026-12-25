# Pojmovnik

> Jednostavna objašnjenja pojmova u dokumentaciji za UAVcast-Pro i Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Visina iznad tla (ovde: iznad tačke poletanja) i iznad srednjeg nivoa mora. UAVcast-Pro koristi ove pojmove od v6.5.0, umesto REL i MSL.

### APN (naziv pristupne tačke)

Ime prolaza mobilnog operatera kroz koji se povezuje mobilni modem. UAVcast-Pro ga automatski otkriva kada je polje **Naziv pristupne tačke (APN, neobavezno)** prazno.

### ArduPilot

Autopilot otvorenog koda za multikoptere, avione, VTOL letelice, rovere i brodove. UAVcast-Pro radi sa ArduPilot-om i sa bilo kojim drugim MAVLink kontrolerom leta, na primer PX4. Dugmad za režime leta koriste nazive režima ArduPilot-a.

### Auth ključ

Tailscale ključ koji prijavljuje uređaj u tailnet bez pretraživača. Fleet Manager koristi auth ključeve da stavi zemaljske stanice na VPN organizacije.

### Protok

Koliko bita u sekundi enkoder za video proizvodi. Mora da stane u kapacitet slanja vaše veze, uz rezervu.

### CSI kamera

Kamera na konektoru sa fleksibilnim kablom na Raspberry Pi-ju, na primer Camera Module 3.

### Odredište

U programu UAVcast-Pro, unos zemaljske stanice pod **Zemaljske stanice**: IP adresa sa portom za telemetriju i portom za video.

### Dvostruki prenos

Slanje dve kamere zemaljskoj stanici istovremeno, na dva video porta.

### Fleet Manager

UAVmatrix veb kontrolna tabla za praćenje i upravljanje sa mnogo dronova na kojima radi UAVcast-Pro, u jednoj organizaciji.

### GCS (zemaljska kontrolna stanica)

Softver, i računar na kojem radi, kojim pratite i upravljate dronom: QGroundControl, Mission Planner, MAVProxy.

### GCS failsafe

Podešavanje kontrolera leta zbog kojeg dron sam deluje (vraća se, sleće ili zadržava položaj) kada prestane da čuje zemaljsku stanicu.

### GGA

NMEA rečenica sa vašim položajem. VRS i NTRIP kasteri sa najbližom tačkom montiranja traže je da izračunaju korekcije za vašu lokaciju.

### H.264

Format kompresije videa koji UAVcast-Pro šalje. Svaka uobičajena zemaljska stanica ga dekodira.

### Heartbeat

MAVLink poruka koju kontroler leta šalje otprilike jednom u sekundi da kaže „Tu sam“. *Nema heartbeat-a* znači da veza ne nosi čitljiv MAVLink.

### HiLink modem

USB modem sa ugrađenim ruterom koji se sam povezuje i u Linux-u se prikazuje kao mrežni adapter.

### Injektor

Osluškivač u programu UAVcast-Pro (HTTP, UDP ili serijski) koji vaše vrednosti senzora pretvara u MAVLink poruke `NAMED_VALUE_FLOAT`.

### Ključni kadar

Potpun video kadar od kojeg dekoder može da počne. Češći ključni kadrovi brže se oporavljaju od gubitka paketa. Podešava se opcijom **Brzina oporavka prenosa**.

### MAVLink

Protokol za razmenu poruka između kontrolera leta i zemaljskih stanica.

### Tačka montiranja

Imenovani tok korekcija na NTRIP kasteru, obično vezan za jednu baznu stanicu ili jednu VRS uslugu.

### MQTT

Protokol za razmenu poruka koji dronovi koriste za komunikaciju sa aplikacijom Fleet Manager, šifrovan TLS-om na portu 8883.

### NTRIP / NTRIP kaster

Protokol, i server, za slanje GNSS korekcija preko interneta.

### Kod za uparivanje

Osmocifreni kod koji UAVcast-Pro prikaže kada povežete dron sa aplikacijom Fleet Manager. Važi 5 minuta i može se iskoristiti jednom.

### Samo čitanje (odredište)

Odredište zemaljske stanice koje prima telemetriju, ali ne može ništa da promeni na letelici: komande, promene režima, upisi parametara i misija iz njega su blokirani. Ovo važi od UAVcast-Pro 6.5.3; u ranijim verzijama opcija Samo čitanje ne blokira upis parametara.

### Samo čitanje (korisnik)

Uloga korisnika u programu UAVcast-Pro koja može da gleda stranice, ali ne može da menja podešavanja niti da upravlja dronom.

### RTCM3

Standardni format poruka za GNSS korekcije.

### RTK, RTK Float, RTK Fixed

Pozicioniranje u realnom vremenu sa korekcijama. Float je približan izračun; Fixed je izračun na nivou centimetra.

### RTP / UDP

Transport koji UAVcast-Pro koristi za video i telemetriju: brz, bez ponovnog slanja, što održava malo kašnjenje.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilot parametri koji određuju šta serijski port koristi (2 = MAVLink2) i kojom brzinom.

### Dodela strima

U aplikaciji Fleet Manager, veza koja šalje video i telemetriju jednog drona jednoj zemaljskoj stanici na sopstvenim portovima.

### sysid / compid

MAVLink ID sistema (koje vozilo) i ID komponente (koji deo vozila). Kontroler leta je obično sysid 1, compid 1.

### Tailnet

Privatna Tailscale mreža.

### Tailscale

VPN zasnovan na WireGuard-u. UAVcast-Pro može da se pridruži vašem tailnet-u ili mreži organizacije iz aplikacije Fleet Manager.

### UAVnet

Hostovani kontroler ZeroTier mreže kompanije UAVmatrix na adresi uavnet.uavmatrix.com. Gasi se u korist Fleet Manager VPN-a; postojeći korisnici treba da pređu na Fleet Manager.

### VRS (virtuelna referentna stanica)

Usluga korekcija koja računa korekcije za vaš položaj na osnovu mreže baznih stanica. Zahteva slanje GGA uzvodno.

### ZeroTier

Peer-to-peer VPN. UAVcast-Pro može da se pridruži vašoj ZeroTier mreži.

Source: https://docs.uavmatrix.com/sr/reference/glossary/
