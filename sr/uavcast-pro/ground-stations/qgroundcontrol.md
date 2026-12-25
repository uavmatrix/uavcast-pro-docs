# QGroundControl

> Prikažite UAVcast-Pro telemetriju i video uživo H.264 u QGroundControl-u na Windows-u, macOS-u ili Linux-u: automatsko povezivanje na UDP 14550, izvor UDP h.264 video na portu 5600, režim niskog kašnjenja i rešenja.

QGroundControl podrazumevano sluša MAVLink na UDP portu 14550, pa se dron UAVcast-Pro pojavi čim stigne njegova telemetrija. Za video jednom podesite izvor na **UDP h.264 Video Stream** na portu 5600. QGroundControl ima ugrađen GStreamer, pa ništa drugo ne treba da instalirate. Isto radi na Windows-u, macOS-u i Linux-u; za tablete pogledajte [Android](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/android/).

## Pre početka

- Na dronu odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) sa IP adresom ovog računara (VPN adresa preko 4G-a), uz **Uključi telemetriju**, a za video i **Uključi video**.
- Kamera je pokrenuta na **Kamera → Podešavanja kamere**.
- QGroundControl sa [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetrija

Pokrenite QGroundControl. Nekoliko sekundi posle prvog paketa pojavi se vozilo, a traka sa alatkama prikazuje njegov režim leta i bateriju.

![Prikaz Fly u QGroundControl-u povezan sa ArduPilot vozilom: traka sa alatkama sa Not Ready i Stabilize, misija sa pet putnih tačaka na mapi uz No GPS Lock for Vehicle, i prozor videa u donjem levom uglu sa WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetrija radi: traka sa alatkama prikazuje stanje vozila i režim leta (Not Ready, Stabilize). Ovo je probno podešavanje bez GPS-a, zato piše No GPS Lock for Vehicle. Prozor videa (dole levo) piše WAITING FOR VIDEO dok se video ne podesi ispod.*

Ništa se ne pojavljuje? Proverite da je automatsko UDP povezivanje uključeno: ikona **Q** → **Application Settings**, pa **AutoConnect to the following devices** → **UDP** štiklirano (podrazumevano je). U zavisnosti od verzije QGroundControl-a, lista AutoConnect je na stranici **Comm Links** ili na stranici **General**. Ako ste na dronu podesili **Port telemetrije** različit od 14550, umesto toga dodajte vezu: **Application Settings** → **Comm Links** → **Add**, izaberite **UDP**, port koji ste izabrali, pa **Connect**.

## Video

1. Kliknite na ikonu **Q** (gore levo) → **Application Settings**.
2. Otvorite stranicu **Video**. U starijim verzijama je video odeljak na stranici **General**.
3. Postavite **Source** na **UDP h.264 Video Stream**.
4. Proverite UDP adresu. Podrazumevano `0.0.0.0:5600` sluša na portu 5600, što se poklapa sa podrazumevanim **Video port** na dronu. Ako ste na dronu promenili **Video port**, ovde upotrebite taj port. Novije verzije polje zovu **UDP URL**; starije prikazuju broj u polju **UDP Port**.
5. Vratite se na prikaz **Fly**. Video se pojavljuje u malom prozoru u uglu. Kliknite na njega da zamenite video i mapu.

*Ilustracija podešavanja aplikacije QGroundControl: stranica Video sa izvorom UDP h.264 Video Stream, UDP adresom 0.0.0.0:5600 i režimom niskog kašnjenja (Low Latency Mode).*

*Ilustracija QGroundControl, pojednostavljeno. (1) Ikona Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL sa portom 5600.*

### Režim niskog kašnjenja

U istim podešavanjima videa uključite **Low Latency Mode**. QGroundControl tada odbacuje kasne kadrove umesto da ih baferuje, što primetno smanjuje kašnjenje na dobroj vezi. Na slaboj 4G vezi može da izazove trzanje slike; ako se to desi, ponovo ga isključite.

## Zaštitni zid

- **Windows**: dozvolite QGroundControl na **Private** i **Public** mrežama kada Windows to traži. VPN adapteri (ZeroTier, Tailscale) se često klasifikuju kao Public. Da otvorite portove ručno, pogledajte [Mission Planner: Windows zaštitni zid](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); važe ista pravila.
- **macOS**: dozvolite dolazne veze za QGroundControl kada macOS to traži.
- **Linux**: ako je `ufw` aktivan, pokrenite `sudo ufw allow 14550/udp` i `sudo ufw allow 5600:5602/udp`.

## Druga kamera i zvuk

QGroundControl prikazuje jedan video tok. Uz [dvostruki prenos](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/) uključen, kamera 2 ide na port 5601: promenite UDP port na `5601` da je gledate, ili otvorite kameru 2 u GStreamer prozoru ([Windows](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-macos/)) pored QGroundControl-a.

QGroundControl ignoriše zvuk. Pustite ga preko GStreamer-a na Video port + 2 (`5602`).

## Česti problemi

| Simptom | Uzrok i rešenje |
| --- | --- |
| *Waiting For Vehicle Connection* | Telemetrija ne stiže do ovog računara. Proverite IP adresu odredišta (VPN IP preko 4G-a), **Uključi telemetriju** i zaštitni zid. |
| Telemetrija radi, prozor videa kaže da nema videa | **Uključi video** je isključeno, kamera ne radi, izvor nije **UDP h.264 Video Stream** ili je UDP 5600 blokiran. |
| Video se pojavi, pa se zamrzne preko 4G-a | Gubitak paketa. Smanjite protok na dronu, postavite **Brzina oporavka prenosa** na 15–30 kadrova i isključite **Low Latency Mode**. |
| Vozilo se pojavi dvaput | Dva odredišta gledaju na ovaj računar, ili druga veza duplira automatsko povezivanje. Uklonite jednu. |
| Video stane kada pokrenete GStreamer test | Samo jedan program može da sluša UDP port. Zatvorite jedan od njih. |

Još provera: [Nema videa u QGroundControl-u ili Mission Planner-u](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/qgroundcontrol/
