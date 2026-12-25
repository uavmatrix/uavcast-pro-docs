# Lyd

> Legg til lyd fra en USB-mikrofon eller et webkamera i direkte forhåndsvisning i UAVcast-Pro, og send den til bakkestasjoner som Opus eller AAC over RTP på Videoport + 2.

UAVcast-Pro kan legge til lyd fra en USB-mikrofon eller fra den innebygde mikrofonen i et USB-kamera. Lyden kodes som Opus eller AAC, som krever lite CPU og båndbredde. Den spilles alltid av i **Direkte forhåndsvisning**, og du kan også sende den til bakkestasjonene dine som en egen RTP-strøm. Du finner den i kortet **Lyd** under **Kamera → Kamerainnstillinger**.

## Slå på lyd

1. Koble til en USB-mikrofon, eller bruk et webkamera med innebygd mikrofon.
2. Under **Kamera → Kamerainnstillinger** slår du på **Lyd**.
3. La **Lydenhet** stå på **Auto (kameraets mikrofon hvis den finnes)**, eller velg en enhet. Bruk **Testtone (ingen mikrofon nødvendig)** for å teste lydveien uten mikrofon.
4. Følg med på indikatoren. **Lyd direkte** med en bevegelig nivåmåler betyr at lyden blir tatt opp.
5. I **Direkte forhåndsvisning** slår du på lyden i spilleren. Nettlesere starter forhåndsvisningen uten lyd.

![Lyd-kortet på Kamera-siden med lydbryteren av og statusen Lyd av](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Lyd, slått av. Slå den på for å velge mikrofon og bitrate.*

En mikrofon som feiler, avbryter aldri videoen. Indikatoren viser **Lydfeil** med årsaken i stedet.

## Send lyd til bakkestasjoner

Slå på **Send lyd til bakkestasjoner**. UAVcast-Pro sender da en egen RTP-strøm til hver bakkestasjon som mottar video, på den destinasjonens **Videoport + 2**. Med standard videoport er det `5602`. To mål på samme datamaskin må derfor ha videoporter som er minst 3 fra hverandre, for eksempel `5600` og `5603`.

QGroundControl og Mission Planner ignorerer lyd. Spill den av med GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Strømmen er Opus på 48 kHz, med RTP-nyttelasttype 97. VLC kan spille den av med en SDP-fil som beskriver disse verdiene.

## Velg Opus eller AAC

> **merknad**
>
> Innstillingen **Format** krever UAVcast-Pro v6.6.5 eller nyere.

**Format** bestemmer hvordan lyden kodes. Behold **Opus**, med mindre mottakeren ikke støtter Opus. Mange strømmetjenere støtter ikke Opus. Da velger du **AAC**. Det gir litt mer forsinkelse.

Strømmetjenere og opptakere får både bildet og lyden i én strøm når de [henter den over RTSP](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Denne kommandoen sender H.264-video og AAC-lyd videre til en RTMP-server uten å kode dem på nytt:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Med **Send lyd til bakkestasjoner** på sendes AAC til samme port som Opus, med nyttelasttype 98. Spill den av med GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Det er AAC-LC på 48 kHz i stereo, sendt som `mpeg4-generic` (RFC 3640). De tilhørende [SDP-linjene](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/vlc-and-rtsp/) finnes på VLC-siden.

- MavCraft spiller av begge formatene. Oppdater den først: eldre versjoner gjenkjenner ikke AAC over UDP eller den direkte forbindelsen.
- **Direkte forhåndsvisning** på Kamera-siden har lyd med begge formatene. Nettlesere kan ikke spille AAC over WebRTC, så mediaserverens egen side på port 8889 er uten lyd med AAC.

## Innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Lyd** | Av | På, av | Endring av en lydinnstilling starter kameratjenesten på nytt. |
| **Lydenhet** | **Auto (kameraets mikrofon hvis den finnes)** | Auto, oppdagede lydopptaksenheter, **Testtone (ingen mikrofon nødvendig)** | En lagret enhet som er koblet fra, vises som *(ikke tilkoblet)*. |
| **Format** | **Opus** | Opus, AAC | AAC er for strømmetjenere og spillere uten støtte for Opus. Krever v6.6.5 eller nyere. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps er nok for tale og motorstøy. |
| **Send lyd til bakkestasjoner** | Av | På, av | RTP (Opus eller AAC) til Videoport + 2 på hver destinasjon der video er slått på. |

## Feilsøking

- *Fant ingen lydopptaksenhet*: koble til en USB-mikrofon eller et kamera med innebygd mikrofon. På dronen viser `arecord -l` enhetene for lydopptak.
- **Ingen signal**: enheten er åpen, men stille. Sjekk mikrofonens lydbryter, eller prøv **Testtone**.
- Lyd i forhåndsvisningen, men ikke på bakkestasjonen: kontroller at **Send lyd til bakkestasjoner** er på, at destinasjonen har **Aktiver video** på, og at mottakeren lytter på Videoport + 2 og forventer valgt **Format**.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/
