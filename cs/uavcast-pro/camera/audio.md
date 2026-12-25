# Zvuk

> Přidejte zvuk z USB mikrofonu nebo vestavěného mikrofonu webkamery do živého náhledu UAVcast-Pro a posílejte ho pozemním stanicím jako Opus nebo AAC přes RTP na Video Port + 2.

UAVcast-Pro umí přidat zvuk z USB mikrofonu nebo z vestavěného mikrofonu USB kamery. Zvuk se kóduje jako Opus nebo AAC, což zatěžuje CPU i datové spojení jen málo. V živém náhledu se přehrává vždy a navíc ho můžete posílat pozemním stanicím jako samostatný stream RTP. Najdete ho v kartě **Zvuk** na **Kamera → Nastavení kamery**.

## Zapnutí zvuku

1. Připojte USB mikrofon, nebo použijte webkameru s vestavěným mikrofonem.
2. Na **Kamera → Nastavení kamery** zapněte **Zvuk**.
3. Nechte **Zvukové zařízení** na **Auto (mikrofon kamery, pokud je)**, nebo vyberte zařízení. Pomocí **Zkušební tón (mikrofon není potřeba)** otestujete cestu zvuku bez mikrofonu.
4. Sledujte indikátor. **Zvuk živě** s pohybujícím se ukazatelem úrovně znamená, že se zvuk zachytává.
5. V panelu **Živý náhled** zrušte ztlumení přehrávače. Prohlížeče spouštějí náhled ztlumený.

![Karta Zvuk na stránce Kamera s vypnutým přepínačem Zvuk a stavem Zvuk vypnuto](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Zvuk, vypnuto. Zapněte ho, když chcete vybrat mikrofon a datový tok.*

Mikrofon, který selže, nikdy nepřeruší video. Místo toho indikátor ukáže **Chyba zvuku** s důvodem.

## Posílání zvuku pozemním stanicím

Zapněte **Posílat zvuk pozemním stanicím**. UAVcast-Pro pak pošle samostatný stream RTP každé pozemní stanici, která přijímá video, na jejím **Video Port + 2**. Při výchozím video portu je to `5602`. Dvě cílová místa na jednom počítači proto potřebují video porty s odstupem alespoň 3, například `5600` a `5603`.

QGroundControl a Mission Planner zvuk ignorují. Přehrajte ho pomocí GStreameru:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Stream je Opus s vzorkováním 48 kHz, typ užitečného obsahu RTP 97. VLC ho umí přehrát pomocí souboru SDP, který tyto hodnoty popisuje.

## Volba Opus nebo AAC

> **poznámka**
>
> Nastavení **Formát** vyžaduje UAVcast-Pro verze 6.6.5 nebo novější.

**Formát** určuje, jak se zvuk kóduje. Ponechte **Opus**, pokud přijímač Opus zvládá. Mnoho streamovacích serverů Opus nepodporuje, pak zvolte **AAC**. Přidá o něco větší zpoždění.

Streamovací servery a rekordéry dostanou obraz i zvuk v jednom streamu, když si ho [stáhnou přes RTSP](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Tento příkaz předá video H.264 a zvuk AAC RTMP serveru bez nového kódování:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Když je zapnuté **Posílat zvuk pozemním stanicím**, AAC jde na stejný port jako Opus, s typem užitečného obsahu 98. Přehrajte ho pomocí GStreameru:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Jde o AAC-LC s 48 kHz ve stereu, odesílané jako `mpeg4-generic` (RFC 3640). Odpovídající [řádky SDP](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/vlc-and-rtsp/) jsou na stránce VLC.

- MavCraft přehraje oba formáty. Nejprve ho aktualizujte: starší verze nerozpoznají AAC přes UDP ani přímé spojení.
- **Živý náhled** na stránce Kamera má zvuk u obou formátů. Prohlížeče neumí přehrát AAC přes WebRTC, takže vlastní stránka mediálního serveru na portu 8889 je s AAC bez zvuku.

## Přehled nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zvuk** | Vypnuto | Zapnuto, vypnuto | Změna jakéhokoli nastavení zvuku restartuje službu kamery. |
| **Zvukové zařízení** | **Auto (mikrofon kamery, pokud je)** | Auto, nalezená zachytávací zařízení, **Zkušební tón (mikrofon není potřeba)** | Uložené zařízení, které je odpojené, se zobrazí jako *(nepřipojeno)*. |
| **Formát** | **Opus** | Opus, AAC | AAC je pro streamovací servery a přehrávače bez podpory Opus. Vyžaduje verzi 6.6.5 nebo novější. |
| **Datový tok** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps stačí pro řeč i hluk motoru. |
| **Posílat zvuk pozemním stanicím** | Vypnuto | Zapnuto, vypnuto | RTP (Opus nebo AAC) na Video Port + 2 na každém cíli se zapnutým **Zapnout video**. |

## Řešení problémů

- *Nenalezeno žádné zachytávací zařízení zvuku*: připojte USB mikrofon nebo kameru s vestavěným mikrofonem. Na dronu zachytávací zařízení vypíše `arecord -l`.
- **Bez signálu**: zařízení je otevřené, ale tiché. Zkontrolujte vypínač ztlumení na mikrofonu, nebo zkuste **Zkušební tón**.
- Zvuk je v náhledu, ale ne na pozemní stanici: ověřte, že je zapnuté **Posílat zvuk pozemním stanicím**, že má cíl zapnuté **Zapnout video** a že váš přijímač poslouchá na Video Port + 2 a očekává zvolený **Formát**.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/
