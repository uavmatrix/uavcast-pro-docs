# QGroundControl

> Dovedite telemetriju i H.264 video UAVcast-Pro drona uživo u QGroundControl na Windowsu, macOS-u ili Linuxu: automatsko spajanje na UDP 14550, izvor videa UDP h.264 na portu 5600, način niske latencije i rješenja.

QGroundControl podrazumijevano sluša MAVLink na UDP portu 14550, pa se dron UAVcast-Pro pojavi čim stigne njegova telemetrija. Za video jednom postavite izvor videa na **UDP h.264 Video Stream** na portu 5600. QGroundControl ima GStreamer ugrađen, pa ništa drugo ne morate instalirati. Isto vrijedi na Windowsu, macOS-u i Linuxu; za tablete pogledajte [Android](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/android/).

## Prije početka

- Na dronu odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) s IP adresom ovog računala (VPN adresa preko 4G-a), uključeno **Omogući telemetriju**, a za video i **Omogući video**.
- Kamera je uključena za stream na **Kamera → Postavke kamere**.
- QGroundControl s [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetrija

Pokrenite QGroundControl. Unutar nekoliko sekundi od prvog paketa pojavi se vozilo, a alatna traka prikazuje njegov način leta i bateriju.

![Prikaz QGroundControl Fly spojen na ArduPilot vozilo: alatna traka s Not Ready i Stabilize, misija s pet putnih točaka na karti s No GPS Lock for Vehicle, te prozor videa u donjem lijevom kutu s WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetrija radi: alatna traka prikazuje stanje vozila i način leta (Not Ready, Stabilize). Ovo je klupna postava bez GPS-a, pa piše No GPS Lock for Vehicle. Prozor videa (dolje lijevo) piše WAITING FOR VIDEO dok video ne postavite u nastavku.*

Ništa se ne pojavi? Provjerite je li automatsko UDP spajanje uključeno: ikona **Q** → **Application Settings**, zatim **AutoConnect to the following devices** → **UDP** označeno (zadano). Ovisno o verziji programa QGroundControl, popis AutoConnecta nalazi se na stranici **Comm Links** ili na stranici **General**. Ako ste na dronu postavili **Port za telemetriju** različit od 14550, umjesto toga dodajte vezu: **Application Settings** → **Comm Links** → **Add**, upišite **UDP**, port koji ste odabrali, pa **Connect**.

## Video

1. Kliknite ikonu **Q** (gore lijevo) → **Application Settings**.
2. Otvorite stranicu **Video**. U starijim verzijama video je odjeljak **Video** na stranici **General**.
3. Postavite **Source** na **UDP h.264 Video Stream**.
4. Provjerite UDP adresu. Zadana `0.0.0.0:5600` sluša na portu 5600, što odgovara zadanom **Video port** na dronu. Ako ste na dronu promijenili **Video port**, upišite taj port ovdje. Novije verzije polje zovu **UDP URL**; starije prikazuju broj **UDP Port**.
5. Vratite se na prikaz **Fly**. Video se pojavi u malom prozoru u kutu. Kliknite ga da zamijenite video i kartu.

*Ilustracija postavki aplikacije QGroundControl: stranica Video s Source postavljenim na UDP h.264 Video Stream, UDP adresom 0.0.0.0:5600 i Low Latency Mode.*

*Ilustracija QGroundControl, pojednostavljeno. (1) Ikona Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL s portom 5600.*

### Način niske latencije

U istim postavkama videa uključite **Low Latency Mode**. QGroundControl tada odbacuje kasne sličice umjesto da ih sprema u međumemoriju, pa kašnjenje na dobroj vezi osjetno pada. Na slaboj 4G vezi slika može zastajkivati; ako se to dogodi, ponovno ga isključite.

## Vatrozid

- **Windows**: dopustite QGroundControl za **Private** i **Public** mreže kad Windows pita. VPN adapteri (ZeroTier, Tailscale) često su označeni kao Public. Da ručno otvorite portove, pogledajte [Mission Planner: vatrozid Windowsa](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); vrijede ista pravila.
- **macOS**: dopustite dolazne veze za QGroundControl kad macOS pita.
- **Linux**: ako je `ufw` aktivan, pokrenite `sudo ufw allow 14550/udp` i `sudo ufw allow 5600:5602/udp`.

## Druga kamera i zvuk

QGroundControl reproducira jedan video stream. S uključenim [dvostrukim streamom](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/) kamera 2 ide na port 5601: promijenite UDP port na `5601` da je gledate, ili otvorite kameru 2 u GStreamer prozoru ([Windows](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-macos/)) uz QGroundControl.

QGroundControl ignorira zvuk. Reproducirajte ga pomoću GStreamera na Video port + 2 (`5602`).

## Česti problemi

| Simptom | Uzrok i rješenje |
| --- | --- |
| *Waiting For Vehicle Connection* | Telemetrija ne dolazi do ovog računala. Provjerite IP odredišta (VPN IP preko 4G-a), **Omogući telemetriju** i vatrozid. |
| Telemetrija radi, prozor videa kaže da nema videa | **Omogući video** je isključeno, kamera nije pokrenuta, izvor nije **UDP h.264 Video Stream** ili je UDP 5600 blokiran. |
| Video se pojavi, pa se preko 4G-a smrzava | Gubitak paketa. Smanjite bitrate na dronu, postavite **Brzina oporavka toka** na 15–30 sličica i isključite **Low Latency Mode**. |
| Vozilo se pojavi dvaput | Dva odredišta pokazuju na ovo računalo ili druga veza duplicira automatsko spajanje. Uklonite jedno. |
| Video prestane kad pokrenete GStreamer test | Samo jedan program može slušati na UDP portu. Zatvorite jedan od njih. |

Više provjera: [Nema videa u programu QGroundControl ili Mission Planner](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/qgroundcontrol/
