# Wideo

> Skonfiguruj wideo z drona w MavCraft GCS: znajdź kamerę albo wpisz adres RTSP, UDP lub MJPEG, nałóż HUD na obraz, wybierz dekoder i nagrywaj na dysk.

Karta **Wideo** na prawej krawędzi określa, skąd pochodzi obraz oraz jak jest pokazywany i nagrywany. Aby wysłać wideo dalej do widzów, zobacz [Transmituj na żywo](https://docs.uavmatrix.com/pl/mavcraft/settings/go-live/) i [Wyjście HUD](https://docs.uavmatrix.com/pl/mavcraft/settings/hud-output/).

## Źródło

![Sekcja Źródło: pole adresu z udp://0.0.0.0:5600, przyciski Pokaż i Zatrzymaj oraz Stan: Wideo wyłączone](https://docs.uavmatrix.com/pl/img/mavcraft/settings/video-source.webp)

Wpisz lub wklej adres swojego strumienia i kliknij **Pokaż**. **Stan** informuje, co się dzieje.

Jeśli nie znasz adresu, użyj **Znajdź źródła wideo** w następnej sekcji.

```text
udp://0.0.0.0:5600                        H.264 lub H.265 przez RTP, wysyłane na port 5600 tego komputera
udp://239.255.0.1:5600                    to samo, z grupy multicast
rtsp://192.168.1.20:8554/main             kamera lub serwer RTSP
rtsp://user:password@192.168.1.20/stream  kamera RTSP z logowaniem
http://192.168.1.20:8080/video            MJPEG na stronie internetowej
```

Dron z UAVcast-Pro na [bezpośrednim połączeniu](https://docs.uavmatrix.com/pl/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) nie potrzebuje adresu. Jego wideo uruchamia się samo.

## Źródła

![Sekcja Źródła: Nie znaleziono jeszcze wideo, przycisk Znajdź źródła wideo, przycisk Urządzenia przechwytywania USB oraz włączone Uruchamiaj wideo automatycznie](https://docs.uavmatrix.com/pl/img/mavcraft/settings/video-sources.webp)

- **Znajdź źródła wideo** szuka strumieni w sieci i wyświetla ich listę. Kliknij jeden, aby go pokazać, albo dodaj go jako kolejny strumień.
- **Urządzenia przechwytywania USB** pokazuje kamerki internetowe i sticki do przechwytywania HDMI podłączone do tego komputera, na przykład odbiornik analogowych lub cyfrowych gogli.
- **Uruchamiaj wideo automatycznie** pokazuje pierwszy znaleziony strumień: na UDP 5600 do 5602, przez RTSP na pojeździe albo ogłoszony przez kamerę pojazdu.

## Wyświetlanie

![Sekcja Wyświetlanie: Nakładka HUD Pełny, Podążaj za aktywnym pojazdem włączone, Najwięcej strumieni naraz 6, Widok główny Mapa, Proporcje obrazu Auto oraz głośność dźwięku wideo](https://docs.uavmatrix.com/pl/img/mavcraft/settings/video-display.webp)

- **Nakładka HUD:** wskaźniki nad obrazem. Wybierz **Pełny**, **Minimalny** albo **Wył.**
- **Podążaj za aktywnym pojazdem:** gdy przełączysz się na inny pojazd, wideo przełączy się na jego kamerę.
- **Najwięcej strumieni naraz:** ile kart wideo może działać jednocześnie. Obniż tę wartość na wolnym komputerze.
- **Widok główny:** czy mapa, czy wideo wypełnia okno. Kliknij dwukrotnie małe okno, aby zamienić je miejscami.
- **Proporcje obrazu:** zostaw **Auto**, chyba że obraz wygląda na rozciągnięty.
- **Głośność dźwięku wideo:** włącz dźwięk jednego wideo przyciskiem głośnika na tym wideo.

## Dekodowanie

![Sekcja Dekodowanie: Dekoder wideo Automatyczny oraz włączony Tryb niskiego opóźnienia](https://docs.uavmatrix.com/pl/img/mavcraft/settings/video-decoding.webp)

- **Dekoder wideo:** **Automatyczny** używa karty graficznej, gdy może, a w przeciwnym razie oprogramowania. Wybierz inny tylko wtedy, gdy obraz jest zniekształcony albo się zacina.
- **Tryb niskiego opóźnienia:** pomija spóźnione klatki, aby uzyskać najkrótsze opóźnienie. Wyłącz go, aby mieć gładszy obraz kosztem nieco większego opóźnienia, na przykład gdy tylko oglądasz lub nagrywasz.

## Lokalny zapis wideo

![Sekcja Lokalny zapis wideo: Format pliku nagrania MP4, Automatycznie usuwaj zapisane nagrania wyłączone oraz Maks. zajętość pamięci 20 GB](https://docs.uavmatrix.com/pl/img/mavcraft/settings/video-storage.webp)

- **Format pliku nagrania:** MP4 działa wszędzie i można je odtworzyć razem z logami lotów. MKV zachowuje to, co zostało nagrane, jeśli aplikacja albo komputer zatrzymają się w trakcie. Strumienie H.265 są zawsze zapisywane jako MKV.
- **Automatycznie usuwaj zapisane nagrania:** gdy to jest włączone, nowe nagranie usuwa najstarsze, gdy folder jest większy niż **Maks. zajętość pamięci**.

Nagranie uruchomisz z menu kontekstowego wideo, otwieranego prawym przyciskiem myszy.

Wideo jest wyłączone, dopóki go nie uruchomisz. [Demo](https://docs.uavmatrix.com/pl/mavcraft/connections/#demo) pokazuje symulowaną kamerę.

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/video/
