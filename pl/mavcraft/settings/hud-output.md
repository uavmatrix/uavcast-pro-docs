# Wyjście HUD

> Użyj Wyjścia HUD w MavCraft GCS, aby udostępnić wideo z HUD przez RTSP lub RTP/UDP albo je nagrać. Gotowe przykłady dla OBS, VLC, ffplay i QGroundControl.

**Wyjście HUD** wysyła wideo z HUD do innych programów na tym komputerze lub w Twojej sieci i może je nagrywać. Aby transmitować do YouTube albo innej usługi w internecie, użyj zamiast tego [Transmituj na żywo](https://docs.uavmatrix.com/pl/mavcraft/settings/go-live/).

Otwórz kartę **Wideo** na prawej krawędzi i rozwiń sekcję **Wyjście HUD**.

## Uruchamianie

![Sekcja Wyjście HUD: Wyślij ustawione na Wideo + HUD, serwer RTSP włączony, port 8554, Kto może oglądać: Ten komputer, link rtsp://127.0.0.1:8554/hud z przyciskiem kopiowania, RTP/UDP wyłączone, Nagrywaj wyłączone, rozmiar, liczba klatek, przepływność, styl HUD i przycisk Uruchom wyjście HUD](https://docs.uavmatrix.com/pl/img/mavcraft/settings/video-hud-out.webp)

1. Wybierz, co **Wyślij**: **Wideo + HUD**, **Tylko HUD** albo **Tylko wideo**.

2. Włącz jeden lub więcej sposobów wyjścia:

   - **Serwer RTSP:** inne programy otwierają link. To najprostszy sposób.
   - **RTP/UDP:** MavCraft wysyła wideo na jeden adres i port.
   - **Nagrywaj:** zapisuje plik w folderze Wideo.

3. Kliknij **Uruchom wyjście HUD**.

4. Skopiuj link przyciskiem obok i wklej go w drugim programie.

> **Kto może oglądać**
>
> **Ten komputer** zachowuje link prywatny dla programów na tym komputerze. **Inne komputery** pokazuje też linki z adresami sieciowymi tego komputera. Transmisja nie ma hasła, więc każdy, kto może połączyć się z tym komputerem, może ją wtedy oglądać.

## Otwieranie w innym programie

**OBS Studio**

1. W **Sources** kliknij **+** i wybierz **Media Source**.
2. Odznacz **Local File**.
3. Wklej link w polu **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Wybierz **Media › Open Network Stream** i wklej link albo uruchom VLC z terminala z krótkim buforowaniem:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

W MavCraft włącz **RTP/UDP** i ustaw **Wyślij do** na adres drugiego komputera oraz port 5600, na przykład `192.168.1.30:5600`. W QGroundControl otwórz **Application Settings › Video**, ustaw **Source** na **UDP h.264 Video Stream** i użyj portu 5600.

Na innym komputerze zastąp `127.0.0.1` adresem, który MavCraft pokaże po uruchomieniu wyjścia z zaznaczonym **Inne komputery**.

## Szczegóły RTP/UDP

Strumień to H.264 w RTP z typem ładunku 96. VLC nie otworzy go samym adresem. Kliknij **Kopiuj SDP dla VLC**, gdy MavCraft wysyła obraz, zapisz tekst jako `hud.sdp` i otwórz ten plik w VLC.

Przykład po stronie odbiorczej dla GStreamer:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Warto wiedzieć

- **Tylko wideo** przekazuje strumień kamery bez ponownego kodowania. Wymaga strumienia RTSP lub RTP/UDP w widoku głównym.
- Wyjście HUD i [Transmituj na żywo](https://docs.uavmatrix.com/pl/mavcraft/settings/go-live/) mogą działać jednocześnie.
- Odznaka **WYJ** na głównym obrazie pokazuje, że wyjście jest włączone.
- Nagrania używają formatu i limitu rozmiaru z sekcji [Wideo › Lokalny zapis wideo](https://docs.uavmatrix.com/pl/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/pl/mavcraft/settings/hud-output/
