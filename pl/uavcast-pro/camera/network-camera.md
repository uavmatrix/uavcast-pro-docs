# Kamery sieciowe (IP)

> Dodaj kamerę IP lub gimbal z RTSP, np. SIYI, ViewPro, Hikvision, Dahua lub Axis, do UAVcast-Pro i wysyłaj wideo H.264 lub H.265 do stacji naziemnych bez ponownego kodowania.

Kamera sieciowa to kamera IP lub gimbal, który wysyła wideo przez Ethernet w protokole RTSP: gimbale SIYI i ViewPro, kamery termowizyjne oraz kamery monitoringu Hikvision, Dahua, Axis i innych. UAVcast-Pro przejmuje to wideo i wysyła je dalej jak każdą inną kamerę: do listy stacji naziemnych, przez bezpośrednie łącze, do podglądu na żywo i do rejestratora. Działa samodzielnie, z [przełączaniem RC i podwójnym strumieniem](https://docs.uavmatrix.com/pl/uavcast-pro/camera/multi-camera/), albo obok kamery USB lub CSI.

Wideo H.264 i H.265 jest przekazywane bez zmian. Dron go nie dekoduje ani nie koduje, więc prawie nie dodaje opóźnienia i prawie nie obciąża procesora.

Kamery sieciowe wymagają UAVcast-Pro w wersji v6.6.7 lub nowszej.

## Podłącz kamerę

Podłącz kamerę do portu Ethernet drona albo do przełącznika, do którego podłączony jest też dron. Dron i kamera muszą mieć adresy w tym samym zakresie. Kamera ze stałym adresem IP, na przykład gimbal SIYI pod `192.168.144.25`, wymaga, żeby port Ethernet drona miał adres z tego zakresu, na przykład `192.168.144.20`.

Na płytce z NetworkManagerem (Raspberry Pi OS i większość innych systemów) ustaw to raz, przez SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Pierwsze polecenie wyświetla nazwy połączeń. W dwóch pozostałych użyj nazwy połączenia należącego do `eth0` lub `end0`.

> **Tylko dla portu Ethernet, który służy kamerze**
>
> Te polecenia nadają portowi Ethernet stały adres bez bramy. Jeśli dziś łączysz się z dronem lub internetem przez ten port, stracisz to połączenie. Przy modemie 4G lub Wi-Fi do internetu nic się nie zmienia.

Sprawdź, czy dron widzi kamerę, poleceniem `ping 192.168.144.25`.

## Dodaj kamerę

1. Przejdź do **Kamera → Ustawienia kamery**.
2. Kliknij slot **CAM 1** albo **Dodaj Kamerę** dla drugiej kamery i wybierz **Kamera sieciowa (RTSP)…**.
3. Wybierz kamerę w polu **Model kamery**. To uzupełni pole **Adres kamery**. Dla kamery IP zamień `CAMERA-IP` na adres IP kamery. Jeśli kamery nie ma na liście, wpisz adres RTSP z jej instrukcji.
4. Jeśli kamera wymaga logowania, wpisz **Nazwa użytkownika** i **Hasło**.
5. Wybierz **Testuj połączenie**. Po kilku sekundach zobaczysz **Kamera odpowiada** wraz z formatem, rozmiarem i liczbą klatek na sekundę, albo to, co jest nie tak i co sprawdzić.
6. Wybierz **Dodaj kamerę**.

![Okno kamery sieciowej z adresem kamery, nazwą użytkownika, zapisanym hasłem i zaliczonym testem połączenia, który pokazuje H.264, 1280×720 i 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Zaliczony test pokazuje, co wysyła kamera. Wideo H.264 tej kamery jest przekazywane bez zmian.*

Strumień startuje sam. Każda kamera sieciowa ma własny wiersz pod slotami kamer, z adresem, stanem i tym, co wysyła. **Edytuj** otwiera ustawienia ponownie.

![Dwie kamery sieciowe, Gimbal i Thermal, obie Na żywo, z adresem, formatem, rozmiarem i liczbą klatek na sekundę](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dwie kamery sieciowe w podwójnym strumieniu. Zielona kropka i napis Na żywo oznaczają, że kamera wysyła.*

### Adresy kamer

**Model kamery** zna te adresy. Wiele kamer ma główny strumień w pełnym rozmiarze i mniejszy pomocniczy strumień. Przez 4G pomocniczy strumień często jest lepszym wyborem.

| Kamera | Adres |
| --- | --- |
| SIYI A8 mini, ZR10 i inne | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termowizja), `/video2` (dzienna) |
| ViewPro (seria T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (pomocniczy strumień: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (pomocniczy strumień: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (pomocniczy strumień: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

To domyślne adresy producentów. Kamera ze zmienionymi ustawieniami lub innym firmware może mieć inny adres. Sprawdź go w instrukcji kamery albo na jej stronie ustawień.

## Przekaż dalej lub zakoduj ponownie

W sekcji **Wideo** wybierasz, co dron robi z wideo z kamery:

| Wybór | Co się dzieje | Kiedy używać |
| --- | --- | --- |
| **Przekaż dalej bez zmian** (domyślnie) | Wideo trafia do stacji naziemnych dokładnie tak, jak wysyła je kamera. Najmniejsze opóźnienie i prawie żadne obciążenie procesora. | Prawie zawsze. Rozmiar, liczbę klatek i bitrate ustaw w samej kamerze. |
| **Zakoduj ponownie w dronie** | Dron dekoduje wideo i koduje je do H.264 z ustawieniami **Rozdzielczość**, **Wybierz FPS** i **Przepływność** ze strony Kamera. Można też odwrócić lub obrócić obraz. Zużywa procesor i dodaje trochę opóźnienia. | Bitrate kamery jest za wysoki dla łącza, a w kamerze nie da się go obniżyć, albo stacja naziemna nie odtwarza H.265. |

Gdy obraz kamery jest przekazywany dalej bez zmian, ustawienia **Rozdzielczość**, **Wybierz FPS**, **Przepływność**, odbicie i obrót są ukryte na stronie Kamera, ponieważ dron nie zmienia obrazu. Wracają po wybraniu **Zakoduj ponownie w dronie**.

Wideo jest zawsze kodowane ponownie w dwóch przypadkach:

- Kamera wysyła MJPEG. Dron koduje go wtedy do H.264. Jeśli kamera potrafi wysyłać H.264 lub H.265, wybierz to w kamerze, żeby oszczędzić procesor.
- Dwie kamery z [przełączaniem RC](https://docs.uavmatrix.com/pl/uavcast-pro/camera/multi-camera/). Przełączanie wymaga jednego wspólnego obrazu. W podwójnym strumieniu każda kamera jest przekazywana bez zmian.

### Kamery H.265

H.265 jest przekazywane jako H.265, więc odbiornik musi się na to przygotować:

- **MavCraft GCS** odtwarza H.264 i H.265 na tym samym porcie. Nic nie trzeba zmieniać.
- **QGroundControl**: ustaw **Source** na **UDP h.265 Video Stream** zamiast **UDP h.264 Video Stream**. Zobacz [QGroundControl](https://docs.uavmatrix.com/pl/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: kliknij prawym przyciskiem HUD, wybierz **Video → Set GStreamer Source** i wklej ten pipeline. Zobacz [Mission Planner](https://docs.uavmatrix.com/pl/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Niektóre przeglądarki nie odtwarzają H.265. Podgląd na żywo wtedy zostaje czarny, a strona Kamera o tym informuje. Stacje naziemne nadal dostają wideo. Nagrania z kamery H.265 są plikami H.265: odtwórz je w VLC, jeśli przeglądarka nie daje rady.

## Więcej ustawień

| Ustawienie | Domyślnie | Wartości | Uwagi |
| --- | --- | --- | --- |
| **Nazwa** | Puste | Dowolny tekst | Widoczna w slocie kamery i w podglądzie, np. *Gimbal*. |
| **Połączenie** | **Automatyczne (UDP, potem TCP)** | Automatyczne, **UDP (najmniejsze opóźnienie)**, **TCP (bez utraty pakietów)** | Jak dron pobiera wideo z kamery. Wybierz TCP, gdy obraz rwie się między kamerą a dronem. |
| **Bufor** | **Brak (najmniejsze opóźnienie)** | Brak, 100 ms, 300 ms, 1000 ms | Wygładza zacinający się obraz z kamery. Dodaje tyle samo opóźnienia. |

## Gdy kamera nie odpowiada

Dron czeka na kamerę sieciową zamiast się zatrzymać. Po starcie uruchamia strumień, gdy tylko kamera odpowie. Jeśli kamera przestanie wysyłać w locie, dron łączy się z nią ponownie sam. W podwójnym strumieniu i przy przełączaniu RC druga kamera w tym czasie nadaje dalej. Wiersz kamery pokazuje przyczynę:

| Komunikat | Co sprawdzić |
| --- | --- |
| **Brak odpowiedzi z** adresu kamery | Kabel, zasilanie kamery i to, czy dron ma adres w tym samym zakresie co kamera. Zobacz [Podłącz kamerę](https://docs.uavmatrix.com/pl/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera odrzuciła logowanie** | Nazwa użytkownika i hasło. |
| **Kamera odpowiada, ale pod tym adresem nie ma wideo** | Część adresu po adresie IP. Różni się zależnie od modelu kamery. |
| **Kamera odpowiedziała, ale wideo nie dotarło na czas** | Spróbuj ponownie. Jeśli to się powtarza, ustaw **Połączenie** na TCP. |
| **Kamera wysyła format wideo, którego nie można użyć** | Ustaw kamerę na H.264 lub H.265 w jej własnych ustawieniach. |
| **Kamera przestała wysyłać** | Kabel i zasilanie kamery. |

## Hasło

Hasło kamery jest zapisane tylko na dronie. Nigdy nie jest wysyłane z powrotem do przeglądarki ani zapisywane w logach, więc później nie da się go odczytać z interfejsu webowego. Aby je zmienić, otwórz **Edytuj** i wpisz nowe. Puste pole zachowuje zapisane hasło, a **Usuń hasło** je usuwa.

## Ograniczenia

- Dźwięk z kamery sieciowej nie jest przekazywany. Dla dźwięku dodaj mikrofon na dronie: zobacz [Dźwięk](https://docs.uavmatrix.com/pl/uavcast-pro/camera/audio/).
- Kamery nie są wykrywane automatycznie. Wpisujesz adres albo wybierasz model kamery.
- Tylko kamery RTSP. Dla kamery wysyłającej coś innego użyj [niestandardowego pipeline](https://docs.uavmatrix.com/pl/uavcast-pro/camera/custom-pipeline/).

## Powiązane

- [Ustawienia kamery](https://docs.uavmatrix.com/pl/uavcast-pro/camera/)
- [Dwie kamery: przełączanie RC i podwójny strumień](https://docs.uavmatrix.com/pl/uavcast-pro/camera/multi-camera/)
- [Nagrania i przegląd lotu](https://docs.uavmatrix.com/pl/uavcast-pro/camera/recordings/)
- [Rozwiązywanie problemów: brak wideo w stacji naziemnej](https://docs.uavmatrix.com/pl/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/pl/uavcast-pro/camera/network-camera/
