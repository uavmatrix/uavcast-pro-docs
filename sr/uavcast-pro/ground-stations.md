# Zemaljske stanice

> Dodajte odredišta zemaljskih stanica u UAVcast-Pro da šaljete MAVLink telemetriju (UDP 14550) i H.264 video (UDP 5600) u Mission Planner, QGroundControl ili na više računara.

Odredište kaže UAVcast-Pro gde da šalje telemetriju i video. Svako odredište je IP adresa plus port za telemetriju i port za video. UAVcast-Pro šalje na sva uključena odredišta istovremeno preko UDP-a, pa Mission Planner na jednom laptopu i QGroundControl na tabletu mogu oboje da primaju podatke sa drona. Otvorite **Zemaljske stanice** u bočnoj traci.

![Stranica Zemaljska stanica sa dve kartice odredišta i dugmetom Dodaj odredište](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dve kartice odredišta: jedna isključena i prazna, i jedno uključeno odredište sa telemetrijom i videom.*

## Dodavanje odredišta

1. Izaberite **Dodaj odredište**. Pojavljuje se nova kartica. (Sveža instalacija već ima jednu praznu karticu.)
2. Unesite **Naziv**, na primer `Pilot laptop`.
3. Unesite IPv4 adresu računara zemaljske stanice u **Odredišna IP adresa ili host** i pritisnite Enter. Zelena kvačica znači da je sačuvano.
4. Proverite **Port telemetrije** (podrazumevano `14550`) i **Video port** (podrazumevano `5600`). Koristite portove na kojima vaša zemaljska stanica sluša.
5. Uključite **Uključi telemetriju** i, ako želite video, **Uključi video**.

Svako polje se čuva kada pritisnete Enter ili izađete iz njega. Dugme za čuvanje ne postoji. Preusmeravanje telemetrije primeni promenu za nekoliko sekundi.

> **Koristite IPv4 adresu, a ne ime hosta**
>
> Uprkos natpisu **Odredišna IP adresa ili host**, UAVcast-Pro prihvata samo IPv4 adresu, na primer `192.168.1.20`, ili VPN adresu, na primer `10.147.17.5`. Imena hostova se odbijaju uz poruku *Enter a valid IPv4 address, for example 192.168.1.10.*

## Koju IP adresu koristiti

| Gde je zemaljska stanica | Koristite |
| --- | --- |
| Ista Wi-Fi ili Ethernet mreža kao dron | LAN adresu zemaljske stanice, na primer `192.168.1.20`. |
| Bilo gde, preko 4G/LTE-a | VPN adresu zemaljske stanice (vaša sopstvena ZeroTier ili Tailscale mreža). Pogledajte [VPN](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/). |
| Više računara | Jedno odredište za svaki računar. |

## Podešavanja odredišta

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Uključi krajnju tačku** | Uključeno | Uključeno, isključeno | Glavni prekidač. Isključeno zaustavlja telemetriju, video i zvuk za ovo odredište, ali zadržava njegova podešavanja. |
| **Naziv** | prazno | do 49 znakova | Prikazuje se na kartici i na kontrolnoj tabli. |
| **Odredišna IP adresa ili host** | prazno | IPv4 adresa | Obavezno pre nego što uključite telemetriju ili video. |
| **Port telemetrije** | `14550` | 1–65535 | UDP port na kojem zemaljska stanica sluša MAVLink. |
| **Video port** | `5600` | 1–65535 | UDP port za H.264 RTP video (kamera 1). |
| **Video port (kamera 2)** | prazno = Video port + 1 | 1–65535 | Prikazuje se samo kada je uključen [dvostruki prenos](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/). |
| **Uključi video** | Isključeno | Uključeno, isključeno | Šalje tok kamere na ovo odredište. |
| **Uključi telemetriju** | Isključeno | Uključeno, isključeno | Šalje MAVLink na ovo odredište i prihvata komande sa njega. |
| **Samo čitanje** | Isključeno | Uključeno, isključeno | Zahteva **Uključi telemetriju**. Zemaljska stanica prima telemetriju, ali ne može ništa da promeni na vozilu: komande, armovanje, promene režima, upis parametara, upis misije, RC override i ručno upravljanje sa nje su blokirani. Ovo važi od UAVcast-Pro 6.5.3; na ranijim verzijama Samo čitanje ne blokira upis parametara. |

Zvuk, kada uključite **Pošalji zvuk zemaljskim stanicama** na stranici Kamera, ide na svako odredište koje prima video, na **Video port + 2** (na primer `5602`). Pogledajte [Zvuk](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/).

Zato svako odredište zauzima tri video porta: **Video port**, + 1 (kamera 2) i + 2 (zvuk). Ako dva odredišta gledaju na isti računar, razmaknite video portove za 3, na primer `5600` i `5603`. Pogledajte [Dve stanice na jednom računaru](https://docs.uavmatrix.com/sr/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Podešavanje prijemne strane

Izaberite program koji koristite na zemlji. Svaka stranica ima tačna podešavanja, korak sa zaštitnim zidom i rešenja za uobičajene greške.

| Zemaljska stanica | Telemetrija | Video | Stranica |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer izvor na 5600 | [Mission Planner](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, povezuje se sam | UDP h.264 na 5600 | [QGroundControl](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android tablet ili telefon | QGroundControl, UDP 14550 | UDP h.264 na 5600 | [Android](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/android/) |
| GStreamer na Windows-u | – | `gst-launch-1.0` na 5600 | [GStreamer na Windows-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer na Linux-u | – | `gst-launch-1.0` na 5600 | [GStreamer na Linux-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer na macOS-u | – | `gst-launch-1.0` na 5600 | [GStreamer na macOS-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC ili povlačenje RTSP-a sa drona | – | SDP datoteka, ili RTSP na 8554 | [VLC i RTSP](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Šta dron šalje

| Tok | Format | Port na zemaljskoj stanici |
| --- | --- | --- |
| Telemetrija | MAVLink preko UDP-a | **Port telemetrije** (podrazumevano `14550`) |
| Video kamere 1 | H.264 u RTP-u, tip payload-a 96, preko UDP-a | **Video port** (podrazumevano `5600`) |
| Video kamere 2 (dvostruki prenos) | H.264 u RTP-u, tip payload-a 96, preko UDP-a | **Video port (kamera 2)** (podrazumevano Video port + 1, `5601`) |
| Zvuk (neobavezno) | Opus u RTP-u, tip payload-a 97, 48 kHz, preko UDP-a. Uz [AAC](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/#aac): tip payload-a 98 | Video port + 2 (`5602`) |

Dron svaki tok šalje ka odredištu. Ništa ne treba da se poveže sa dronom, ali zaštitni zid zemaljske stanice mora da propusti UDP pakete.

## Više zemaljskih stanica

Dodajte jedno odredište za svaki računar. Ako dve zemaljske stanice rade na **istom** računaru (na primer QGroundControl i alat za beleženje), dajte im različite portove za telemetriju, na primer `14550` i `14551`, i u svakoj aplikaciji podesite njen port.

Koristite **Samo čitanje** za posmatrače, operatere tereta ili drugi ekran: vide sve, ali ne mogu da upravljaju vozilom.

## Odobrite direktnu vezu iz Fleet Manager-a

Kada je dron upariven sa Fleet Manager-om, MavCraft zemaljska stanica može da mu dođe preko direktne veze drona. Zahtev koji čeka pojavljuje se na ovoj stranici pod **Direct link**: izaberite **Allow** i potvrdite šestocifreni kod da biste ga odobrili. Pogledajte [Povežite zemaljsku stanicu sa Fleet Manager-om](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).

## Provera da podaci teku

- Red **Zemaljska stanica** na [Kontrolnoj tabli](https://docs.uavmatrix.com/sr/uavcast-pro/dashboard/) prikazuje *Sending · 16 packets/s* ili *Sending to 2 · … packets/s*.
- **Kontroler leta → Veza → Provera veze** prikazuje svako odredište sa njegovom brzinom paketa.
- *1 podešen · čeka se kontroler leta* znači da je odredište u redu, ali kontroler leta još ne šalje telemetriju.

Korisnici sa pravom samo čitanja vide ovu stranicu, ali je ne mogu menjati.

## Rešavanje problema

- [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/)
- [Nema videa u QGroundControl-u ili Mission Planner-u](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/
