# Pojmovnik

> Jednostavna objašnjenja pojmova iz dokumentacije za UAVcast-Pro i Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Visina iznad tla (ovdje: iznad točke polijetanja) i iznad srednje razine mora. UAVcast-Pro koristi te pojmove od verzije v6.5.0, umjesto REL i MSL.

### APN (Access Point Name)

Naziv pristupne točke mobilnog operatera preko kojeg se mobilni modem spaja. UAVcast-Pro ga automatski pronalazi kad je **Naziv pristupne točke (neobavezno)** prazan.

### ArduPilot

Autopilot firmver otvorenog koda za multikoptere, avione, VTOL, rovere i čamce. UAVcast-Pro radi s ArduPilotom i s bilo kojim drugim MAVLink kontrolerom leta, na primjer PX4. Njegovi gumbi za načine leta koriste nazive ArduPilotovih načina.

### Auth ključ

Tailscale ključ koji prijavljuje uređaj u tailnet bez preglednika. Fleet Manager koristi auth ključeve kako bi zemaljske stanice stavio na VPN organizacije.

### Bitrate

Koliko bitova u sekundi video enkoder proizvodi. Mora stati u uplink vaše veze, uz određenu rezervu.

### CSI kamera

Kamera na trakastom konektoru Raspberry Pi-ja, na primjer Camera Module 3.

### Odredište

U UAVcast-Pro: unos zemaljske stanice pod **Zemaljske stanice**, odnosno IP adresa s portom za telemetriju i portom za video.

### Dvostruki tok

Istovremeno slanje dviju kamera zemaljskoj stanici, na dva video porta.

### Fleet Manager

UAVmatrixova web nadzorna ploča za praćenje i upravljanje mnogim UAVcast-Pro dronovima u jednoj organizaciji.

### GCS (ground control station)

Program i računalo na kojem radi, a kojim pratite i upravljate dronom: QGroundControl, Mission Planner, MAVProxy.

### GCS failsafe

Postavka kontrolera leta zbog koje dron sam djeluje (vraća se, slijeće ili lebdi) kad prestane čuti zemaljsku stanicu.

### GGA

NMEA rečenica s vašom pozicijom. VRS i NTRIP poslužiteljima s najbližim mountpointom potrebna je za izračun korekcija za vašu lokaciju.

### H.264

Format za kompresiju videa koji UAVcast-Pro šalje. Svaka uobičajena zemaljska stanica može ga dekodirati.

### Heartbeat

MAVLink poruka koju kontroler leta šalje otprilike jednom u sekundi i kojom kaže „tu sam”. *Nema heartbeata* znači da veza ne nosi čitljiv MAVLink.

### HiLink modem

USB modem s ugrađenim routerom koji se spaja sam i u Linuxu se pojavljuje kao mrežni adapter.

### Injektor

Prihvatnik UAVcast-Pro (HTTP, UDP ili serijski) koji vaše vrijednosti senzora pretvara u MAVLink poruke `NAMED_VALUE_FLOAT`.

### Ključni kadar

Potpuni video okvir od kojeg dekoder može započeti. Češći ključni kadrovi brže se oporavljaju od gubitka paketa. Postavlja se pomoću **Brzina oporavka toka**.

### MAVLink

Protokol za poruke između kontrolera leta i zemaljskih stanica.

### Mountpoint

Imenovani tok korekcija na NTRIP poslužitelju, obično vezan uz jednu baznu stanicu ili VRS uslugu.

### MQTT

Protokol za razmjenu poruka kojim dronovi komuniciraju s Fleet Managerom, šifriran TLS-om na portu 8883.

### NTRIP / NTRIP poslužitelj

Protokol i poslužitelj za prijenos GNSS korekcija preko interneta.

### Kod za uparivanje

Kod od 8 znamenki koji UAVcast-Pro prikazuje kad spajate dron s Fleet Managerom. Vrijedi 5 minuta i može se iskoristiti jednom.

### Samo čitanje (odredište)

Odredište zemaljske stanice koje prima telemetriju, ali ne može mijenjati ništa na vozilu: naredbe, promjene načina leta te upisi parametara i misija s njega su blokirani. Vrijedi od UAVcast-Pro 6.5.3; u starijim verzijama opcija Samo čitanje ne blokira upise parametara.

### Samo čitanje (korisnik)

Uloga korisnika u UAVcast-Pro koja može pregledavati stranice, ali ne može mijenjati postavke niti upravljati dronom.

### RTCM3

Standardni format poruka za GNSS korekcije.

### RTK, RTK Float, RTK Fixed

Kinematičko pozicioniranje u stvarnom vremenu s korekcijama. Float je približno rješenje; Fixed je rješenje na razini centimetara.

### RTP / UDP

Prijenos koji UAVcast-Pro koristi za video i telemetriju: brz je, bez ponovnog slanja, što održava nisku latenciju.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilot parametri koji određuju što serijski port govori (2 = MAVLink2) i kojom brzinom.

### Dodjela streama

U Fleet Manageru: veza koja šalje video i telemetriju jednog drona jednoj zemaljskoj stanici na njezinim vlastitim portovima.

### sysid / compid

MAVLink ID sustava (koje vozilo) i ID komponente (koji dio vozila). Kontroler leta obično ima sysid 1 i compid 1.

### Tailnet

Privatna Tailscale mreža.

### Tailscale

VPN temeljen na WireGuardu. UAVcast-Pro se može pridružiti vašem tailnetu ili mreži organizacije Fleet Manager.

### UAVnet

ZeroTier kontroler mreže koji UAVmatrix drži na uavnet.uavmatrix.com. Ukida se u korist VPN-a Fleet Managera; postojeći korisnici trebali bi prijeći na Fleet Manager.

### VRS (virtualna referentna stanica)

Usluga korekcija koja računa korekcije za vaš položaj iz mreže baznih stanica. Treba GGA uzvodno.

### ZeroTier

Peer-to-peer VPN. UAVcast-Pro se može pridružiti vašoj vlastitoj ZeroTier mreži.

Source: https://docs.uavmatrix.com/hr/reference/glossary/
