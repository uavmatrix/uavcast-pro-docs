# Dźwięk

> Dodaj dźwięk z mikrofonu USB lub wbudowanego mikrofonu kamery internetowej do podglądu na żywo UAVcast-Pro i wyślij go do stacji naziemnych jako strumień RTP/Opus na porcie Port Wideo + 2.

UAVcast-Pro może dodać dźwięk z mikrofonu USB lub wbudowanego mikrofonu kamery USB. Dźwięk jest kodowany w formacie Opus, który zużywa mało procesora i przepustowości. Zawsze jest odtwarzany w podglądzie na żywo, a dodatkowo możesz wysłać go do stacji naziemnych jako osobny strumień RTP. Znajdziesz go w karcie **Dźwięk** w sekcji **Kamera → Ustawienia kamery**.

## Włączanie dźwięku

1. Podłącz mikrofon USB lub użyj kamery internetowej z wbudowanym mikrofonem.
2. W sekcji **Kamera → Ustawienia kamery** włącz **Dźwięk**.
3. Pozostaw **Urządzenie audio** na **Auto (mikrofon kamery, jeśli jest)** lub wybierz urządzenie. Użyj **Ton testowy (bez mikrofonu)**, aby sprawdzić tor dźwiękowy bez mikrofonu.
4. Obserwuj wskaźnik. **Dźwięk na żywo** z poruszającym się miernikiem poziomu oznacza, że dźwięk jest przechwytywany.
5. W **Podglądzie na Żywo** odcisz odtwarzacz. Przeglądarki uruchamiają podgląd wyciszony.

![Karta Dźwięk na stronie Kamera z wyłączonym przełącznikiem Dźwięk i statusem Dźwięk wyłączony](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Dźwięk, wyłączony. Włącz go, aby wybrać mikrofon i bitrate.*

Mikrofon, który nie działa, nigdy nie przerywa wideo. Wskaźnik pokazuje wtedy **Błąd dźwięku** wraz z przyczyną.

## Wysyłanie dźwięku do stacji naziemnych

Włącz **Wysyłaj dźwięk do stacji naziemnych**. UAVcast-Pro wyśle wtedy osobny strumień RTP/Opus do każdej stacji naziemnej, która odbiera wideo, na porcie **Port Wideo + 2** danego miejsca docelowego. Przy domyślnym porcie wideo jest to `5602`. Dwa miejsca docelowe na tym samym komputerze muszą więc mieć porty wideo oddalone o co najmniej 3, na przykład `5600` i `5603`.

QGroundControl i Mission Planner ignorują dźwięk. Odtwórz go za pomocą GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Strumień to Opus o częstotliwości 48 kHz, z typem ładunku RTP 97. VLC może go odtworzyć za pomocą pliku SDP opisującego te wartości.

## Wybór Opus lub AAC

> **notatka**
>
> Ustawienie **Format** wymaga UAVcast-Pro v6.6.5 lub nowszej wersji.

**Format** określa sposób kodowania dźwięku. Pozostaw **Opus**, chyba że odbiorca go nie obsługuje. Wiele serwerów streamingowych nie obsługuje Opus; wtedy wybierz **AAC**. Daje on nieco większe opóźnienie.

Serwery streamingowe pobierają obraz i dźwięk w jednym strumieniu przez RTSP. To polecenie przekazuje wideo H.264 i dźwięk AAC do serwera RTMP bez ponownego kodowania:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Gdy wysyłanie dźwięku do stacji naziemnych jest włączone, AAC trafia na ten sam port co Opus, z typem ładunku 98. Odtwórz go w GStreamerze:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

- MavCraft odtwarza oba formaty. Najpierw go zaktualizuj: starsze wersje nie rozpoznają AAC przez UDP ani przez łącze bezpośrednie.
- Podgląd na stronie Kamera ma dźwięk w obu formatach. Własna strona serwera multimediów na porcie 8889 jest przy AAC bez dźwięku.

## Opis ustawień

| Ustawienie | Domyślnie | Wartości | Uwagi |
| --- | --- | --- | --- |
| **Dźwięk** | Wyłączony | Włączony, wyłączony | Zmiana dowolnego ustawienia dźwięku restartuje usługę kamery. |
| **Urządzenie audio** | **Auto (mikrofon kamery, jeśli jest)** | Auto, wykryte urządzenia przechwytujące, **Ton testowy (bez mikrofonu)** | Zapisane urządzenie, które zostało odłączone, pokazuje się jako *(nie połączono)*. |
| **Format** | **Opus** | Opus, AAC | AAC jest dla serwerów streamingowych i odtwarzaczy bez obsługi Opus. Wymaga v6.6.5 lub nowszej wersji. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps w zupełności wystarcza do mowy i szumu silnika. |
| **Wysyłaj dźwięk do stacji naziemnych** | Wyłączony | Włączony, wyłączony | RTP/Opus na Port Wideo + 2 w każdym miejscu docelowym z włączonym wideo. |

## Rozwiązywanie problemów

- *Nie znaleziono urządzenia do przechwytywania dźwięku*: podłącz mikrofon USB lub kamerę z wbudowanym mikrofonem. Na dronie `arecord -l` wyświetla urządzenia przechwytujące.
- **Brak sygnału**: urządzenie jest otwarte, ale ciche. Sprawdź przełącznik wyciszenia mikrofonu lub spróbuj **Ton testowy**.
- Dźwięk słychać w podglądzie, ale nie na stacji naziemnej: upewnij się, że **Wysyłaj dźwięk do stacji naziemnych** jest włączone, że w miejscu docelowym włączono **Włącz Wideo** i że odbiornik nasłuchuje na porcie Port Wideo + 2.

Source: https://docs.uavmatrix.com/pl/uavcast-pro/camera/audio/
