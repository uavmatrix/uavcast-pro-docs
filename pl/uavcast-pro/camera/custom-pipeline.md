# Niestandardowy pipeline GStreamer

> Użyj niestandardowego pipeline GStreamer w UAVcast-Pro, aby nadawać obraz z kamery IP RTSP, kamery termowizyjnej, H.265 lub generatora obrazu testowego, z przykładami i opisem działania podglądu oraz miejsc docelowych.

Gdy wbudowana obsługa kamer nie wystarcza, podaj UAVcast-Pro własny pipeline GStreamer. Typowe przypadki to kamera IP lub gimbal z protokołem RTSP, kamera termowizyjna, H.265 albo wysyłanie na stały adres. UAVcast-Pro uruchamia pipeline jako usługę kamery, restartuje ją w razie awarii i nadal może zasilać podgląd na żywo oraz rejestrator.

> **Kamera IP lub gimbal z RTSP nie potrzebuje pipeline'u**
>
> Dodaj ją zamiast tego jako [kamerę sieciową](https://docs.uavmatrix.com/pl/uavcast-pro/camera/network-camera/). Wtedy korzysta z listy stacji naziemnych, bezpośredniego łącza, podwójnego strumienia i przełączania RC jak każda inna kamera, i sama łączy się ponownie.

## Konfiguracja niestandardowego pipeline

1. Przejdź do **Kamera → Ustawienia kamery**.
2. Kliknij slot **CAM 1** i wybierz **Wprowadź niestandardowy pipeline**.
3. Wpisz pipeline w polu **Niestandardowy Pipeline**, bez prefiksu `gst-launch-1.0`. (Jeśli wkleisz go z prefiksem, UAVcast-Pro go usunie.)
4. Wybierz **Uruchom** (lub **Uruchom Ponownie**) i sprawdź w **Dzienniku Działań**, czy nie ma błędów.

> **Niestandardowy pipeline ignoruje listę stacji naziemnych**
>
> Pipeline decyduje, dokąd trafia wideo. **Port Wideo** i **Włącz Wideo** na [Stacjach Naziemnych](https://docs.uavmatrix.com/pl/uavcast-pro/ground-stations/) nie mają wpływu: adres i port stacji wpisz w `udpsink` pipeline.

Przetestuj pipeline przez SSH poleceniem `gst-launch-1.0 -v <pipeline>`, zanim go wkleisz. Komunikaty o błędach są tam czytelniejsze.

## Przykłady

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

Zamień adresy IP na adresy twoich stacji naziemnych (adresy VPN przy połączeniu 4G).

## Podgląd na żywo i nagrywanie

Gdy zaznaczone jest **Włączyć Podgląd na Żywo?**, UAVcast-Pro dodaje do pipeline gałąź, która wysyła zakodowane wideo do wbudowanego serwera mediów. Dzięki temu podgląd, okno wideo na Mapie Lotu i nagrywanie nadal działają. Miejsce podziału jest wybierane automatycznie:

- Jeśli pipeline zawiera `tee name=t`, gałąź jest dodawana z tego tee.
- W przeciwnym razie strumień jest dzielony tuż przed `rtph264pay` lub `rtph265pay`.
- W przypadku źródła RTSP bez rozpoznanego parsera pipeline pozostaje bez zmian i podglądu nie ma.

Dla najbardziej przewidywalnego wyniku zakończ zakodowany strumień elementem `h264parse` i `tee name=t`, a własny `udpsink` umieść na gałęzi tego tee.

## Ograniczenia

- Podwójny strumień, przełączanie RC i ustawienia dla poszczególnych kamer nie działają z niestandardowym pipeline. Pipeline stanowi całą konfigurację wideo.
- Ustawienia rozdzielczości, FPS, bitrate i odbicia są ukryte, ponieważ ustawia je pipeline.

Source: https://docs.uavmatrix.com/pl/uavcast-pro/camera/custom-pipeline/
