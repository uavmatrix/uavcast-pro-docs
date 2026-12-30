# Zvuk

> Dodajte zvuk sa USB mikrofona ili ugrađenog mikrofona kamere u pregled uživo programa UAVcast-Pro i šaljite ga zemaljskim stanicama kao Opus ili AAC preko RTP-a na Video port + 2.

UAVcast-Pro može da doda zvuk sa USB mikrofona ili ugrađenog mikrofona USB kamere. Zvuk se kodira kao Opus ili AAC, što troši malo procesorske snage i propusnosti. Uvek se pušta u pregledu uživo, a možete ga poslati i zemaljskim stanicama kao poseban RTP strim. Nalazi se u kartici **Zvuk** na **Kamera → Podešavanja kamere**.

## Uključite zvuk

1. Priključite USB mikrofon ili koristite veb-kameru sa ugrađenim mikrofonom.
2. Na **Kamera → Podešavanja kamere** uključite **Zvuk**.
3. Ostavite **Audio uređaj** na **Automatski (mikrofon kamere ako postoji)** ili izaberite uređaj. Koristite **Test ton (mikrofon nije potreban)** da proverite putanju zvuka bez mikrofona.
4. Pratite indikator. **Zvuk uživo** sa pokretnim meračem nivoa znači da se zvuk snima.
5. U **Pregled uživo** uključite zvuk u plejeru. Pregledači pokreću pregled bez zvuka.

![Kartica Zvuk na stranici Kamera, sa isključenim prekidačem Zvuk i statusom Isključeno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Zvuk, isključeno. Uključite ga da izaberete mikrofon i protok.*

Neispravan mikrofon nikad ne prekida video. Indikator umesto toga prikazuje **Greška zvuka** i razlog.

## Pošaljite zvuk zemaljskim stanicama

Uključite **Pošalji zvuk zemaljskim stanicama**. UAVcast-Pro tada šalje poseban RTP strim svakoj zemaljskoj stanici koja prima video, na **Video port + 2** tog odredišta. Sa podrazumevanim video portom to je `5602`. Dva odredišta na istom računaru zato moraju imati video portove udaljene najmanje 3, na primer `5600` i `5603`.

QGroundControl i Mission Planner ignorišu zvuk. Pustite ga pomoću programa GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Strim je Opus na 48 kHz, RTP tip sadržaja 97. VLC ga može pustiti preko SDP datoteke koja opisuje te vrednosti.

## Izaberite Opus ili AAC

> **napomena**
>
> Podešavanje **Format** zahteva UAVcast-Pro v6.6.5 ili noviju verziju.

**Format** određuje kako se zvuk kodira. Ostavite **Opus** osim ako prijemnik ne podržava Opus. Mnogi strim serveri ga ne podržavaju, pa tada izaberite **AAC**. On dodaje malo više kašnjenja.

Strim serveri i snimači dobijaju sliku i zvuk u jednom strimu kada ih [povuku preko RTSP-a](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Ova komanda prosleđuje H.264 video i AAC zvuk RTMP serveru bez ponovnog kodiranja:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Uz **Pošalji zvuk zemaljskim stanicama** uključeno, AAC ide na isti port kao Opus, sa tipom sadržaja 98. Pustite ga pomoću programa GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

To je AAC-LC na 48 kHz u stereu, poslat kao `mpeg4-generic` (RFC 3640). Odgovarajući [SDP redovi](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/vlc-and-rtsp/) su na stranici o VLC-u.

- MavCraft pušta oba formata. Prvo ga ažurirajte: starije verzije ne prepoznaju AAC preko UDP-a ili direktne veze.
- **Pregled uživo** na stranici Kamera ima zvuk u oba formata. Pregledači ne mogu da puste AAC preko WebRTC-a, pa je sopstvena stranica medijskog servera na portu 8889 bez zvuka kod AAC-a.

## Podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Zvuk** | Isključeno | Uključeno, isključeno | Promena bilo koje postavke zvuka ponovo pokreće servis kamere. |
| **Audio uređaj** | **Automatski (mikrofon kamere ako postoji)** | Automatski, pronađeni uređaji za snimanje, **Test ton (mikrofon nije potreban)** | Sačuvan uređaj koji je isključen prikazuje se kao *(nije povezano)*. |
| **Format** | **Opus** | Opus, AAC | AAC je za strim servere i plejere bez podrške za Opus. Zahteva v6.6.5 ili noviju. |
| **Protok** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps je dovoljno za govor i šum motora. |
| **Pošalji zvuk zemaljskim stanicama** | Isključeno | Uključeno, isključeno | RTP (Opus ili AAC) na Video port + 2 na svakom odredištu sa uključenim videom. |

## Rešavanje problema

- *No audio capture device found*: priključite USB mikrofon ili kameru sa ugrađenim mikrofonom. Na dronu `arecord -l` prikazuje uređaje za snimanje.
- **Nema signala**: uređaj je otvoren, ali bez zvuka. Proverite prekidač za isključivanje zvuka na mikrofonu ili probajte **Test ton**.
- Zvuk je u pregledu, ali ne stiže do zemaljske stanice: proverite da je uključeno **Pošalji zvuk zemaljskim stanicama**, da odredište ima uključeno **Uključi video** i da prijemnik sluša na Video port + 2 i očekuje izabrani **Format**.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/
