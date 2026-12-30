# Zemaljske stanice

> Dodajte odredišta zemaljske stanice u UAVcast-Pro za slanje MAVLink telemetrije (UDP 14550) i H.264 videa (UDP 5600) na Mission Planner, QGroundControl ili više računala.

Odredište određuje kamo UAVcast-Pro šalje telemetriju i video. Svako odredište čine IP adresa, port za telemetriju i video port. UAVcast-Pro istovremeno šalje na svako omogućeno odredište preko UDP-a, pa Mission Planner na jednom prijenosnom računalu i QGroundControl na tabletu mogu oboje primati dron. Otvorite **Zemaljske stanice** u bočnoj traci.

![Stranica Zemaljske stanice s dvije kartice odredišta i gumbom Dodaj odredište](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dvije kartice odredišta: jedna isključena i prazna te jedno omogućeno odredište s uključenom telemetrijom i videom.*

## Dodavanje odredišta

1. Odaberite **Dodaj odredište**. Pojavljuje se nova kartica. (Čista instalacija već ima jednu praznu karticu.)
2. Unesite **Naziv**, na primjer `Pilot laptop`.
3. Unesite IPv4 adresu računala zemaljske stanice u **Odredišni IP ili host** i pritisnite Enter. Zelena kvačica znači da je spremljeno.
4. Provjerite **Port za telemetriju** (zadano `14550`) i **Video port** (zadano `5600`). Koristite portove na kojima vaša zemaljska stanica sluša.
5. Uključite **Omogući telemetriju** i, ako želite video, **Omogući video**.

Svako polje se sprema kad pritisnete Enter ili izađete iz njega. Gumba za spremanje nema. Usmjeravanje telemetrije primijeni promjenu unutar nekoliko sekundi.

> **Koristite IPv4 adresu, a ne naziv hosta**
>
> Unatoč oznaci **Odredišni IP ili host**, UAVcast-Pro prihvaća samo IPv4 adresu, na primjer `192.168.1.20` ili VPN adresu poput `10.147.17.5`. Nazivi hostova se odbijaju porukom *Unesite valjanu IPv4 adresu, na primjer 192.168.1.10.*

## Koju IP adresu koristiti

| Gdje je zemaljska stanica | Koristite |
| --- | --- |
| Ista Wi-Fi ili Ethernet mreža kao dron | LAN adresu zemaljske stanice, na primjer `192.168.1.20`. |
| Bilo gdje, preko 4G/LTE-a | VPN adresu zemaljske stanice (vlastiti ZeroTier ili Tailscale). Pogledajte [VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/). |
| Više računala | Jedno odredište po računalu. |

## Postavke odredišta

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Omogući krajnju točku** | Uključeno | Uključeno, isključeno | Glavni prekidač. Isključeno zaustavlja telemetriju, video i zvuk za ovo odredište, ali zadržava njegove postavke. |
| **Naziv** | prazno | do 49 znakova | Prikazuje se na kartici i na nadzornoj ploči. |
| **Odredišni IP ili host** | prazno | IPv4 adresa | Obavezno prije nego što možete uključiti telemetriju ili video. |
| **Port za telemetriju** | `14550` | 1–65535 | UDP port na kojem zemaljska stanica sluša MAVLink. |
| **Video port** | `5600` | 1–65535 | UDP port za H.264 RTP video (kamera 1). |
| **Video port (kamera 2)** | prazno = Video port + 1 | 1–65535 | Prikazuje se samo kad je uključen [dvostruki stream](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/). |
| **Omogući video** | Isključeno | Uključeno, isključeno | Šalje stream kamere na ovo odredište. |
| **Omogući telemetriju** | Isključeno | Uključeno, isključeno | Šalje MAVLink na ovo odredište i prihvaća naredbe s njega. |
| **Samo čitanje** | Isključeno | Uključeno, isključeno | Treba **Omogući telemetriju**. Zemaljska stanica prima telemetriju, ali ne može mijenjati ništa na vozilu: naredbe, armiranje, promjene načina, pisanje parametara, pisanje misija, RC override i ručno upravljanje s nje su blokirani. Ovo vrijedi od UAVcast-Pro 6.5.3; na starijim verzijama Samo čitanje ne blokira pisanje parametara. |

Zvuk se, kad na stranici Kamera uključite **Šalji zvuk zemaljskim stanicama**, šalje na svako odredište koje prima video, na **Video port + 2** (na primjer `5602`). Pogledajte [Zvuk](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/).

Zato svako odredište zauzima tri video porta: **Video port**, + 1 (kamera 2) i + 2 (zvuk). Ako dva odredišta pokazuju na isto računalo, razmaknite video portove za 3, na primjer `5600` i `5603`. Pogledajte [Dvije stanice na jednom računalu](https://docs.uavmatrix.com/hr/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Postavljanje na strani prijema

Odaberite program koji koristite na zemlji. Svaka stranica ima točne postavke, korak s vatrozidom i rješenja za česte greške.

| Zemaljska stanica | Telemetrija | Video | Stranica |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | GStreamer izvor na 5600 | [Mission Planner](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, spaja se sam | UDP h.264 na 5600 | [QGroundControl](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/qgroundcontrol/) |
| Android tablet ili telefon | QGroundControl, UDP 14550 | UDP h.264 na 5600 | [Android](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/android/) |
| GStreamer na Windowsu | – | `gst-launch-1.0` na 5600 | [GStreamer na Windowsu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer na Linuxu | – | `gst-launch-1.0` na 5600 | [GStreamer na Linuxu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer na macOS-u | – | `gst-launch-1.0` na 5600 | [GStreamer na macOS-u](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC ili povlačenje RTSP-a s drona | – | SDP datoteka ili RTSP na 8554 | [VLC i RTSP](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Što šalje dron

| Stream | Format | Port na zemaljskoj stanici |
| --- | --- | --- |
| Telemetrija | MAVLink preko UDP-a | **Port za telemetriju** (zadano `14550`) |
| Video kamere 1 | H.264 u RTP-u, tip payloada 96, preko UDP-a | **Video port** (zadano `5600`) |
| Video kamere 2 (dvostruki stream) | H.264 u RTP-u, tip payloada 96, preko UDP-a | **Video port (kamera 2)** (zadano Video port + 1, `5601`) |
| Zvuk (neobavezno) | Opus u RTP-u, tip payloada 97, 48 kHz, preko UDP-a. Uz [AAC](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac): tip payloada 98 | Video port + 2 (`5602`) |

Dron šalje svaki stream na odredište. Ništa se ne mora spajati na dron, ali vatrozid zemaljske stanice mora pustiti UDP pakete unutra.

## Više zemaljskih stanica

Dodajte jedno odredište po računalu. Ako se dvije zemaljske stanice izvode na **istom** računalu (na primjer QGroundControl i alat za bilježenje), dajte im različite portove za telemetriju, kao `14550` i `14551`, i u svakoj aplikaciji postavite njezin port.

Koristite **Samo čitanje** za promatrače, operatere tereta ili drugi zaslon: vide sve, ali ne mogu zapovijedati vozilu.

## Odobravanje izravne veze iz Fleet Managera

Kad je dron uparen s Fleet Managerom, zemaljska stanica MavCraft može doći do njega preko izravne veze drona. Zahtjev na čekanju pojavljuje se na ovoj stranici pod **Direct link**: odaberite **Allow** i potvrdite 6-znamenkasti kod da biste ga odobrili. Pogledajte [Spajanje zemaljske stanice na Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/).

## Provjera protoka podataka

- Redak **Zemaljska stanica** na [nadzornoj ploči](https://docs.uavmatrix.com/hr/uavcast-pro/dashboard/) pokazuje *Šalje · 16 paketa/s* ili *Šalje na 2 · … paketa/s*.
- **Kontroler leta → Veza → Provjera veze** navodi svako odredište s brzinom paketa.
- *1 postavljeno · čeka se kontroler leta* znači da je odredište u redu, ali s kontrolera leta još ne dolazi telemetrija.

Korisnici s pravom samo čitanja vide ovu stranicu, ali je ne mogu mijenjati.

## Rješavanje problema

- [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/)
- [Nema videa u programu QGroundControl ili Mission Planner](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/
