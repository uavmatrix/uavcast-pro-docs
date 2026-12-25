# Audio

> Adăugați sunet de la un microfon USB sau de la microfonul integrat al unei camere web în previzualizarea în direct UAVcast-Pro și trimiteți-l stațiilor de sol ca Opus sau AAC prin RTP, pe Port video + 2.

UAVcast-Pro poate adăuga sunet de la un microfon USB sau de la microfonul integrat al unei camere USB. Sunetul se codifică în Opus sau AAC, ceea ce consumă puțin CPU și lățime de bandă. Se redă întotdeauna în previzualizarea în direct, iar îl puteți trimite și stațiilor de sol, ca flux RTP separat. Îl găsiți în cardul **Audio**, din **Cameră → Setări cameră**.

## Activarea sunetului

1. Conectați un microfon USB sau folosiți o cameră web cu microfon integrat.
2. În **Cameră → Setări cameră**, activați **Audio**.
3. Lăsați **Dispozitiv audio** pe **Auto (microfonul camerei, dacă există)** sau alegeți un dispozitiv. Folosiți **Ton de test (fără microfon)** ca să verificați traseul sunetului fără microfon.
4. Urmăriți indicatorul. **Audio în direct**, cu un indicator de nivel care se mișcă, înseamnă că sunetul este captat.
5. În **Previzualizare în direct**, activați sunetul din player. Browserele pornesc previzualizarea fără sunet.

![Cardul Audio din pagina Cameră, cu comutatorul Audio oprit și starea Audio oprit](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Cameră → Audio, oprit. Porniți-l ca să alegeți microfonul și rata de biți.*

Un microfon defect nu întrerupe niciodată video-ul. În schimb, indicatorul afișează **Eroare audio** împreună cu motivul.

## Trimiterea sunetului către stațiile de sol

Activați **Trimite sunetul către stațiile de sol**. UAVcast-Pro trimite atunci un flux RTP separat către fiecare stație de sol care primește video, pe **Port video + 2** al destinației respective. Cu portul video implicit, acesta este `5602`. Două destinații de pe același calculator au nevoie, deci, de porturi video cu cel puțin 3 unități distanță, de exemplu `5600` și `5603`.

QGroundControl și Mission Planner ignoră sunetul. Redați-l cu GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Fluxul este Opus la 48 kHz, cu tipul de payload RTP 97. VLC îl poate reda cu un fișier SDP care descrie aceste valori.

## Alegerea între Opus și AAC

> **notă**
>
> Setarea **Format** necesită UAVcast-Pro v6.6.5 sau mai nou.

**Format** stabilește cum se codifică sunetul. Păstrați **Opus**, dacă dispozitivul care îl primește acceptă Opus. Multe servere de streaming nu acceptă, iar atunci alegeți **AAC**. Adaugă puțină întârziere în plus.

Serverele de streaming și înregistratoarele primesc imaginea și sunetul într-un singur flux atunci când le [preiau prin RTSP](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Comanda următoare trimite mai departe video H.264 și sunet AAC către un server RTMP, fără a le recodifica:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Cu **Trimite sunetul către stațiile de sol** pornit, AAC merge pe același port ca Opus, cu tipul de payload 98. Redați-l cu GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Este AAC-LC la 48 kHz, stereo, trimis ca `mpeg4-generic` (RFC 3640). [Liniile SDP](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/vlc-and-rtsp/) corespunzătoare sunt pe pagina despre VLC.

- MavCraft redă ambele formate. Actualizați-l mai întâi: versiunile mai vechi nu recunosc AAC peste UDP sau legătura directă.
- **Previzualizarea în direct** din pagina Cameră are sunet în ambele formate. Browserele nu pot reda AAC prin WebRTC, așa că pagina proprie a serverului media, de pe portul 8889, este fără sunet cu AAC.

## Setări de referință

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Audio** | Oprit | Pornit, oprit | Schimbarea oricărei setări audio repornește serviciul camerei. |
| **Dispozitiv audio** | **Auto (microfonul camerei, dacă există)** | Auto, dispozitivele de captură detectate, **Ton de test (fără microfon)** | Un dispozitiv salvat, dar scos din priză, apare ca *(neconectat)*. |
| **Format** | **Opus** | Opus, AAC | AAC este pentru serverele de streaming și pentru playerele fără suport Opus. Necesită v6.6.5 sau mai nou. |
| **Rata de biți** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps sunt suficienți pentru vorbire și pentru zgomotul motoarelor. |
| **Trimite sunetul către stațiile de sol** | Oprit | Pornit, oprit | RTP (Opus sau AAC) către Port video + 2, pe fiecare destinație cu video activat. |

## Depanare

- *Nu s-a găsit niciun dispozitiv de captură audio*: conectați un microfon USB sau o cameră cu microfon integrat. Pe dronă, `arecord -l` listează dispozitivele de captură.
- **Fără semnal**: dispozitivul este deschis, dar tace. Verificați comutatorul de mut al microfonului sau încercați **Ton de test**.
- Sunet în previzualizare, dar nu la stația de sol: verificați ca **Trimite sunetul către stațiile de sol** să fie pornit, ca destinația să aibă **Activează video-ul** pornit și ca receptorul să asculte pe Port video + 2 și să aștepte formatul ales.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/
