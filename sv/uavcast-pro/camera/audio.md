# Ljud

> Lägg till ljud från en USB-mikrofon eller en webbkamera med inbyggd mikrofon i UAVcast-Pro:s direktförhandsvisning, och skicka det till markstationer som Opus eller AAC över RTP på Videoport + 2.

UAVcast-Pro kan lägga till ljud från en USB-mikrofon eller från den inbyggda mikrofonen i en USB-kamera. Ljudet kodas som Opus eller AAC, vilket kostar lite processorkraft och bandbredd. Det spelas alltid upp i direktförhandsvisningen, och du kan också skicka det till markstationerna som en separat RTP-ström. Du hittar det i kortet **Ljud** under **Kamera → Kamerainställningar**.

## Slå på ljud

1. Anslut en USB-mikrofon, eller använd en webbkamera med inbyggd mikrofon.
2. Under **Kamera → Kamerainställningar** slår du på **Ljud**.
3. Låt **Ljudenhet** stå på **Auto (kamerans mikrofon om en finns)**, eller välj en enhet. Använd **Testton (ingen mikrofon behövs)** för att testa vägen utan mikrofon.
4. Titta på indikatorn. **Ljud live** med en rörlig nivåmätare betyder att ljud fångas upp.
5. Slå på ljudet i **Live-förhandsvisning**. Webbläsare startar förhandsvisningen utan ljud.

![Kortet Ljud på sidan Kamera med ljudreglaget avstängt och statusen Ljud av](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Ljud, avstängt. Slå på det för att välja mikrofon och bitrate.*

En mikrofon som slutar fungera avbryter aldrig videon. Indikatorn visar i stället **Ljudfel** med orsaken.

## Skicka ljud till markstationer

Slå på **Skicka ljud till markstationer**. UAVcast-Pro skickar då en separat RTP-ström till varje markstation som tar emot video, på mållets **Videoport + 2**. Med standardporten för video blir det `5602`. Två mål på samma dator behöver därför videoportar som ligger minst 3 från varandra, till exempel `5600` och `5603`.

QGroundControl och Mission Planner ignorerar ljud. Spela upp det med GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Strömmen är Opus med 48 kHz och RTP-payloadtyp 97. VLC kan spela upp den med en SDP-fil som beskriver de värdena.

## Välj Opus eller AAC

> **anteckning**
>
> Inställningen **Format** kräver UAVcast-Pro v6.6.5 eller nyare.

**Format** anger hur ljudet kodas. Behåll **Opus** om inte mottagaren saknar stöd för Opus. Många streamingservrar gör det, och då är **AAC** rätt val. Det ger lite mer fördröjning.

Streamingservrar och inspelare får bild och ljud i en och samma ström när de [hämtar den över RTSP](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Följande kommando skickar H.264-video och AAC-ljud vidare till en RTMP-server utan att koda om dem:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

När **Skicka ljud till markstationer** är på går AAC till samma port som Opus, med payloadtyp 98. Spela upp det med GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Det är AAC-LC med 48 kHz i stereo, skickat som `mpeg4-generic` (RFC 3640). De motsvarande [SDP-raderna](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/vlc-and-rtsp/) finns på VLC-sidan.

- MavCraft spelar upp båda formaten. Uppdatera den först: äldre versioner känner inte igen AAC över UDP eller över direktlänken.
- **Live-förhandsvisning** på sidan Kamera har ljud med båda formaten. Webbläsare kan inte spela upp AAC över WebRTC, så mediaserverns egna sida på port 8889 är tyst med AAC.

## Inställningsreferens

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Ljud** | Av | På, av | Om du ändrar någon ljudinställning startas kameratjänsten om. |
| **Ljudenhet** | **Auto (kamerans mikrofon om en finns)** | Auto, hittade inspelningsenheter, **Testton (ingen mikrofon behövs)** | En sparad enhet som är urkopplad visas som *(inte ansluten)*. |
| **Format** | **Opus** | Opus, AAC | AAC är för streamingservrar och spelare utan stöd för Opus. Kräver v6.6.5 eller nyare. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps räcker gott för tal och motorljud. |
| **Skicka ljud till markstationer** | Av | På, av | RTP (Opus eller AAC) till Videoport + 2 på varje mål där video är aktiverad. |

## Felsökning

- *Ingen ljudinspelningsenhet hittades*: anslut en USB-mikrofon eller en kamera med inbyggd mikrofon. På drönaren visar `arecord -l` vilka inspelningsenheter som finns.
- **Ingen signal**: enheten är öppen men tyst. Kontrollera mikrofonens avstängningsknapp, eller prova **Testton**.
- Ljud i förhandsvisningen men inte på markstationen: kontrollera att **Skicka ljud till markstationer** är på, att målet har **Aktivera video** på, och att din mottagare lyssnar på Videoport + 2 och förväntar sig det valda **Format**.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/
