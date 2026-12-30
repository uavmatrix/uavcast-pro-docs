# Hang

> Hang hozzáadása USB-mikrofonból vagy webkamera beépített mikrofonjából az UAVcast-Pro élő előnézetéhez, és küldése a földi állomásoknak Opus vagy AAC formátumban, RTP-n keresztül, a Videóport + 2 porton.

Az UAVcast-Pro USB-mikrofonról vagy USB-kamera beépített mikrofonjáról is vehet hangot. A hang Opus vagy AAC formátumban kódolódik, ami kevés processzort és sávszélességet igényel. Mindig lejátszódik az élő előnézetben, de külön RTP-adatfolyamként el is küldheti a földi állomásoknak. A beállítás a **Kamera → Kamerabeállítások** oldal **Hang** kártyáján található.

## A hang bekapcsolása

1. Csatlakoztasson egy USB-mikrofont, vagy használjon beépített mikrofonos webkamerát.
2. A **Kamera → Kamerabeállítások** oldalon kapcsolja be a **Hang** opciót.
3. Hagyja a **Hangeszköz** mezőt **Automatikus (ha van, a kamera mikrofonja)** értéken, vagy válasszon egy eszközt. A **Teszthang (mikrofon nélkül)** lehetőséggel mikrofon nélkül tesztelheti az útvonalat.
4. Figyelje a jelzőt. Ha a **Hang élő** felirat mellett mozog a szintmérő, a hang rögzítődik.
5. Az **Élő előnézet** részen szüntesse meg a némítást a lejátszón. A böngészők némítva indítják az előnézetet.

![Hang kártya a Kamera oldalon, a Hang kapcsoló kikapcsolva, az állapot Hang ki](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Hang, kikapcsolva. Kapcsolja be a mikrofon és a bitráta kiválasztásához.*

A meghibásodó mikrofon sosem szakítja meg a videót. Ehelyett a jelző a **Hanghiba** feliratot mutatja az okkal együtt.

## Hang küldése a földi állomásoknak

Kapcsolja be a **Hang küldése a földi állomásoknak** opciót. Az UAVcast-Pro ekkor külön RTP-adatfolyamot küld minden olyan földi állomásnak, amely fogadja a videót, a célhoz tartozó **Videóport + 2** porton. Az alapértelmezett videóporttal ez a `5602`. Ha két cél ugyanazon a számítógépen van, a videóportjaik legyenek legalább 3-mal eltolva egymástól, például `5600` és `5603`.

A QGroundControl és a Mission Planner figyelmen kívül hagyja a hangot. Játssza le GStreamerrel:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Az adatfolyam Opus, 48 kHz-es mintavételezéssel, RTP-payload típus 97. A VLC lejátssza egy olyan SDP-fájllal, amely leírja ezeket az értékeket.

## Opus vagy AAC kiválasztása

> **megjegyzés**
>
> A **Formátum** beállításhoz az UAVcast-Pro 6.6.5-ös vagy újabb verziója szükséges.

A **Formátum** határozza meg a hang kódolását. Maradjon az **Opus** mellett, hacsak a fogadó oldal nem támogatja. Sok streamelő szerver nem támogatja, ilyenkor az **AAC** a megfelelő választás. Ez kissé több késleltetést okoz.

A streamelő szerverek és rögzítők a képet és a hangot egy adatfolyamban kapják meg, ha [RTSP-n keresztül húzzák le](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Ez a parancs H.264 videót és AAC hangot továbbít egy RTMP-szervernek anélkül, hogy újrakódolná őket:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Ha a **Hang küldése a földi állomásoknak** be van kapcsolva, az AAC ugyanarra a portra megy, mint az Opus, 98-as payload-típussal. Játssza le GStreamerrel:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Az AAC-LC, 48 kHz-es sztereó, `mpeg4-generic` (RFC 3640) formátumban érkezik. A hozzá tartozó [SDP-sorok](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/vlc-and-rtsp/) a VLC oldalon találhatók.

- A MavCraft mindkét formátumot lejátssza. Előbb frissítse, mert a régebbi verziók nem ismerik fel az UDP-n vagy a közvetlen kapcsolaton érkező AAC-t.
- A Kamera oldal **Élő előnézete** mindkét formátummal szól. A böngészők nem tudják lejátszani az AAC-t WebRTC-n keresztül, ezért a médiaszerver saját oldala a 8889-es porton AAC esetén néma marad.

## Beállítások leírása

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Hang** | Ki | Be, ki | A hangbeállítások bármelyikének módosítása újraindítja a kameraszolgáltatást. |
| **Hangeszköz** | **Automatikus (ha van, a kamera mikrofonja)** | Automatikus, észlelt rögzítőeszközök, **Teszthang (mikrofon nélkül)** | A mentett, de le nem csatlakoztatott eszköz *(nincs csatlakoztatva)* állapotban jelenik meg. |
| **Formátum** | **Opus** | Opus, AAC | Az AAC streamelő szerverekhez és az Opus-támogatás nélküli lejátszókhoz kell. A 6.6.5-ös vagy újabb verzió szükséges. |
| **Bitráta** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps bőven elég beszédhez és motorzajhoz. |
| **Hang küldése a földi állomásoknak** | Ki | Be, ki | RTP (Opus vagy AAC) a Videóport + 2 porton, minden olyan célnak, ahol a videó engedélyezve van. |

## Hibaelhárítás

- *Nem található hangrögzítő eszköz*: csatlakoztasson USB-mikrofont vagy beépített mikrofonos kamerát. A drónon az `arecord -l` parancs listázza a rögzítőeszközöket.
- **Nincs jel**: az eszköz nyitva van, de néma. Ellenőrizze a mikrofon némító kapcsolóját, vagy próbálja ki a **Teszthang** lehetőséget.
- A hang hallatszik az előnézetben, de a földi állomáson nem: győződjön meg róla, hogy a **Hang küldése a földi állomásoknak** be van kapcsolva, a célon be van kapcsolva a **Videó engedélyezése**, és hogy a vevő a Videóport + 2 porton figyel, a kiválasztott **Formátum** szerint.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/camera/audio/
