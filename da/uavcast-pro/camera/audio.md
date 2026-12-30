# Lyd

> Tilføj lyd fra en USB-mikrofon eller et webkameras indbyggede mikrofon til UAVcast-Pros live-forhåndsvisning, og send den til jordstationer som Opus eller AAC over RTP på Videoport + 2.

UAVcast-Pro kan tilføje lyd fra en USB-mikrofon eller et USB-kameras indbyggede mikrofon. Lyden kodes som Opus eller AAC, som kræver lidt CPU og båndbredde. Den afspilles altid i live-forhåndsvisningen, og du kan også sende den til jordstationerne som en separat RTP-stream. Find den i kortet **Lyd** under **Kamera → Kameraindstillinger**.

## Slå lyd til

1. Sæt en USB-mikrofon i, eller brug et webkamera med indbygget mikrofon.
2. Slå **Lyd** til under **Kamera → Kameraindstillinger**.
3. Lad **Lydenhed** stå på **Auto (kameramikrofon, hvis til stede)**, eller vælg en enhed. Brug **Testtone (ingen mikrofon nødvendig)** til at teste forløbet uden mikrofon.
4. Kig på indikatoren. **Lyd live** med en bevægelig niveaumåler betyder, at lyden bliver optaget.
5. Fjern dæmpningen i afspilleren under **Live-forhåndsvisning**. Browsere starter forhåndsvisningen dæmpet.

![Lydkortet på siden Kamera med lydkontakten slået fra og status Lyd fra](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Lyd, slået fra. Slå den til for at vælge mikrofon og bitrate.*

En mikrofon, der fejler, afbryder aldrig videoen. I stedet viser indikatoren **Lydfejl** med årsagen.

## Send lyd til jordstationer

Slå **Send lyd til jordstationer** til. UAVcast-Pro sender så en separat RTP-stream til hver jordstation, der modtager video, på den destinations **Videoport + 2**. Med standardvideoporten er det `5602`. To destinationer på samme computer skal derfor have videoporte mindst 3 fra hinanden, for eksempel `5600` og `5603`.

QGroundControl og Mission Planner ignorerer lyden. Afspil den med GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Streamen er Opus med 48 kHz og RTP-payloadtype 97. VLC kan afspille den med en SDP-fil, der beskriver disse værdier.

## Vælg Opus eller AAC

> **note**
>
> Indstillingen **Format** kræver UAVcast-Pro v6.6.5 eller nyere.

**Format** bestemmer, hvordan lyden kodes. Lad **Opus** stå, medmindre det, der modtager lyden, ikke understøtter Opus. Mange streamingservere gør ikke, og så er **AAC** det, du skal vælge. Den giver en lille smule mere forsinkelse.

Streamingservere og optagere får billede og lyd i én stream, når de [henter den over RTSP](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Det her sender H.264-video og AAC-lyd videre til en RTMP-server uden at kode dem igen:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Med **Send lyd til jordstationer** slået til går AAC til samme port som Opus, med payloadtype 98. Afspil den med GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Det er AAC-LC med 48 kHz i stereo, sendt som `mpeg4-generic` (RFC 3640). De tilsvarende [SDP-linjer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/vlc-and-rtsp/) står på VLC-siden.

- MavCraft afspiller begge formater. Opdater den først: ældre versioner kan ikke genkende AAC over UDP eller den direkte forbindelse.
- **Live-forhåndsvisning** på kamerasiden har lyd med begge formater. Browsere kan ikke afspille AAC over WebRTC, så medieserverens egen side på port 8889 er lydløs med AAC.

## Oversigt over indstillinger

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Lyd** | Fra | Til, fra | Hvis du ændrer en lydindstilling, genstarter kameratjenesten. |
| **Lydenhed** | **Auto (kameramikrofon, hvis til stede)** | Auto, fundne optagelsesenheder, **Testtone (ingen mikrofon nødvendig)** | En gemt enhed, der er taget ud, vises som *(ikke tilsluttet)*. |
| **Format** | **Opus** | Opus, AAC | AAC er til streamingservere og afspillere uden Opus-understøttelse. Kræver v6.6.5 eller nyere. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps er rigeligt til tale og motorstøj. |
| **Send lyd til jordstationer** | Fra | Til, fra | RTP (Opus eller AAC) til Videoport + 2 på hver destination med **Aktivér video** slået til. |

## Fejlfinding

- *Ingen lydoptagelsesenhed fundet*: sæt en USB-mikrofon eller et kamera med indbygget mikrofon i. På dronen viser `arecord -l` de lydoptagelsesenheder, der findes.
- **Intet signal**: enheden er åben, men stille. Tjek mikrofonens lydløs-kontakt, eller prøv **Testtone**.
- Lyd i forhåndsvisningen, men ikke på jordstationen: Kontrollér, at **Send lyd til jordstationer** er slået til, at destinationen har **Aktivér video** slået til, og at din modtager lytter på Videoport + 2 og forventer det valgte **Format**.

Source: https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/
