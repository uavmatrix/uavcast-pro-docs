# Zvuk

> Dodajte zvuk s USB mikrofona ili ugrađenog mikrofona web kamere u pregled uživo UAVcast-Pro i šaljite ga zemaljskim stanicama kao Opus ili AAC preko RTP-a na Video port + 2.

UAVcast-Pro može dodati zvuk s USB mikrofona ili ugrađenog mikrofona USB kamere. Zvuk se kodira kao Opus ili AAC, što troši malo procesora i propusnosti. Uvijek se čuje u pregledu uživo, a možete ga poslati i zemaljskim stanicama kao zaseban RTP tok. Nalazi se u kartici **Zvuk** na stranici **Kamera → Postavke kamere**.

## Uključivanje zvuka

1. Priključite USB mikrofon ili koristite web kameru s ugrađenim mikrofonom.
2. Na stranici **Kamera → Postavke kamere** uključite **Zvuk**.
3. Ostavite **Zvučni uređaj** na **Automatski (mikrofon kamere ako postoji)** ili odaberite uređaj. Upotrijebite **Testni ton (mikrofon nije potreban)** za provjeru veze bez mikrofona.
4. Pogledajte indikator. **Zvuk uživo** s pomičnim mjeračem razine znači da se zvuk hvata.
5. U panelu **Pregled uživo** uključite zvuk u playeru. Preglednici pokreću pregled bez zvuka.

![Kartica Zvuk na stranici Kamera s isključenim prekidačem Zvuk i statusom Isključeno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Zvuk, isključeno. Uključite ga da biste odabrali mikrofon i bitni protok.*

Mikrofon koji zakaže nikad ne prekida video. Indikator umjesto toga prikazuje **Greška zvuka** s razlogom.

## Slanje zvuka zemaljskim stanicama

Uključite **Šalji zvuk zemaljskim stanicama**. UAVcast-Pro tada šalje zaseban RTP tok svakoj zemaljskoj stanici koja prima video, na **Video port + 2** tog odredišta. Sa zadanim video portom to je `5602`. Dva odredišta na istom računalu zato trebaju video portove koji su međusobno udaljeni najmanje 3, na primjer `5600` i `5603`.

QGroundControl i Mission Planner ignoriraju zvuk. Reproducirajte ga pomoću GStreamera:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Tok je Opus na 48 kHz, RTP tip payloada 97. VLC ga može reproducirati pomoću SDP datoteke koja opisuje te vrijednosti.

## Odabir Opus ili AAC

> **napomena**
>
> Postavka **Format** zahtijeva UAVcast-Pro v6.6.5 ili noviji.

**Format** određuje kako se zvuk kodira. Ostavite **Opus** osim ako ono što prima zvuk ne podržava Opus. Mnogi poslužitelji za streaming ga ne podržavaju, pa tada odaberite **AAC**. On dodaje nešto više kašnjenja.

Poslužitelji za streaming i snimači dobivaju sliku i zvuk u jednom toku kad ga [preuzmu preko RTSP-a](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Ova naredba prosljeđuje H.264 video i AAC zvuk RTMP poslužitelju bez ponovnog kodiranja:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Uz uključenu opciju **Šalji zvuk zemaljskim stanicama**, AAC ide na isti port kao Opus, s tipom payloada 98. Reproducirajte ga pomoću GStreamera:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Riječ je o AAC-LC formatu na 48 kHz u stereo zvuku, poslanom kao `mpeg4-generic` (RFC 3640). Odgovarajući [SDP redci](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/vlc-and-rtsp/) nalaze se na stranici za VLC.

- MavCraft reproducira oba formata. Prvo ga ažurirajte: starije verzije ne prepoznaju AAC preko UDP-a ni izravne veze.
- **Pregled uživo** na stranici Kamera ima zvuk s oba formata. Preglednici ne mogu reproducirati AAC preko WebRTC-a, pa je stranica medijskog poslužitelja na portu 8889 bez zvuka uz AAC.

## Referenca postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Zvuk** | Isključeno | Uključeno, isključeno | Promjena bilo koje postavke zvuka ponovno pokreće servis kamere. |
| **Zvučni uređaj** | **Automatski (mikrofon kamere ako postoji)** | Automatski, otkriveni ulazni uređaji, **Testni ton (mikrofon nije potreban)** | Spremljeni uređaj koji nije priključen prikazuje se kao *(nije povezano)*. |
| **Format** | **Opus** | Opus, AAC | AAC je za poslužitelje za streaming i playere bez podrške za Opus. Zahtijeva v6.6.5 ili noviji. |
| **Bitni protok** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps dovoljno je za govor i šum motora. |
| **Šalji zvuk zemaljskim stanicama** | Isključeno | Uključeno, isključeno | RTP (Opus ili AAC) na Video port + 2 na svakom odredištu s uključenim videom. |

## Rješavanje problema

- *Nije pronađen uređaj za hvatanje zvuka*: priključite USB mikrofon ili kameru s ugrađenim mikrofonom. Na dronu `arecord -l` prikazuje ulazne uređaje.
- **Nema signala**: uređaj je otvoren, ali je tih. Provjerite prekidač za utišavanje na mikrofonu ili isprobajte **Testni ton**.
- Zvuk u pregledu, ali ne na zemaljskoj stanici: provjerite je li uključena opcija **Šalji zvuk zemaljskim stanicama**, je li na odredištu uključen **Omogući video** i sluša li vaš prijemnik na Video port + 2 te očekuje li odabrani **Format**.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/
