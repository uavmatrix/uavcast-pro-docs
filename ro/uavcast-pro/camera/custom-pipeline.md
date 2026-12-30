# Pipeline GStreamer personalizat

> Folosiți un pipeline GStreamer personalizat în UAVcast-Pro ca să transmiteți o cameră IP RTSP, o cameră termică, H.265 sau o imagine de test, cu exemple și cu felul în care se comportă previzualizarea și destinațiile.

Când suportul încorporat pentru camere nu acoperă camera folosită, îi dați UAVcast-Pro propriul pipeline GStreamer. Cazurile tipice sunt o cameră IP sau o cameră de gimbal cu RTSP, o cameră termică, H.265 sau trimiterea către o adresă fixă. UAVcast-Pro rulează pipeline-ul ca serviciu al camerei, îl repornește dacă eșuează și poate alimenta în continuare previzualizarea în direct și înregistratorul.

> **O cameră IP RTSP sau de gimbal nu are nevoie de pipeline**
>
> Adăugați-o ca [cameră de rețea](https://docs.uavmatrix.com/ro/uavcast-pro/camera/network-camera/). Așa folosește lista dvs. de stații la sol, legătura directă, fluxul dublu și comutarea pe canal RC, ca orice altă cameră, și se reconectează singură.

## Configurarea unui pipeline personalizat

1. Mergeți la **Cameră → Setări cameră**.
2. Faceți clic pe slotul **CAM 1** și alegeți **Introdu pipeline-ul personalizat**.
3. Scrieți pipeline-ul în **Pipeline personalizat**, fără prefixul `gst-launch-1.0`. (Dacă îl lipiți cu prefix, UAVcast-Pro îl elimină.)
4. Selectați **Pornește** (sau **Repornește**) și verificați **Jurnale de acțiuni** pentru erori.

> **Pipeline-ul personalizat ignoră lista stațiilor de sol**
>
> Pipeline-ul decide unde ajunge video-ul. **Port video** și **Activează video-ul** din [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) nu au efect: puneți adresa și portul stației de sol în `udpsink`-ul pipeline-ului.

Testați pipeline-ul prin SSH cu `gst-launch-1.0 -v <pipeline>` înainte să îl lipiți. Acolo mesajele de eroare sunt mai clare.

## Exemple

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

Înlocuiți adresele IP cu adresele stațiilor de sol (adresele VPN, peste 4G).

## Previzualizarea în direct și înregistrarea

Cu **Activezi previzualizarea în direct?** bifat, UAVcast-Pro adaugă o ramură în pipeline, care trimite video-ul codificat către serverul media încorporat, astfel încât previzualizarea, fereastra video din **Harta de zbor** și înregistrarea continuă să funcționeze. Locul potrivit este găsit automat:

- Dacă pipeline-ul conține `tee name=t`, adaugă o ramură din acel tee.
- Altfel, desparte fluxul chiar înainte de `rtph264pay` sau `rtph265pay`.
- Pentru o sursă RTSP fără un parser recunoscut, lasă pipeline-ul neschimbat, iar previzualizarea lipsește.

Ca rezultatul să fie cel mai previzibil, terminați fluxul codificat cu `h264parse` și cu un `tee name=t`, iar `udpsink`-ul propriu puneți-l pe o ramură a acelui tee.

## Limite

- Flux dublu, comutarea pe canal RC și setările pentru fiecare cameră nu se aplică unui pipeline personalizat. Pipeline-ul este întreaga configurare video.
- Setările de rezoluție, FPS, rată de biți și inversare sunt ascunse, pentru că pipeline-ul le stabilește.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/camera/custom-pipeline/
