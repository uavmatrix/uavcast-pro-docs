# Vlastný pipeline GStreamer

> Použite vlastný pipeline GStreamer v UAVcast-Pro na streamovanie z IP kamery s RTSP, termokamery, H.265 alebo testovacieho obrazca. Nájdete tu príklady a vysvetlenie, ako sa správa náhľad a cieľové stanice.

Ak vstavaná podpora kamier nepokrýva vašu kameru, zadajte do UAVcast-Pro vlastný pipeline GStreamer. Typické prípady sú IP alebo gimbalová kamera s RTSP, termokamera, H.265 alebo odosielanie na pevnú adresu. UAVcast-Pro spustí pipeline ako službu kamery, pri zlyhaní ju reštartuje a stále môže napájať živý náhľad aj nahrávanie.

> **Kamera IP alebo gimbal s RTSP nepotrebuje pipeline**
>
> Pridajte ju namiesto toho ako [sieťovú kameru](https://docs.uavmatrix.com/sk/uavcast-pro/camera/network-camera/). Potom využíva zoznam pozemných staníc, priame spojenie, dvojitý stream a prepínanie cez RC ako každá iná kamera a sama sa znovu pripojí.

## Nastavenie vlastného pipeline

1. Otvorte **Kamera → Nastavenia kamery**.
2. Kliknite na políčko **CAM 1** a vyberte **Zadajte vlastný pipeline**.
3. Napíšte pipeline do poľa **Vlastný pipeline** bez predpony `gst-launch-1.0`. (Ak ju vložíte aj s predponou, UAVcast-Pro ju odstráni.)
4. Vyberte **Spustiť** (alebo **Reštartovať**) a v **Záznamoch akcií** skontrolujte chyby.

> **Vlastný pipeline ignoruje váš zoznam pozemných staníc**
>
> Pipeline určuje, kam video pôjde. **Port videa** a **Zapnúť video** na [Pozemných riadiacich staniciach](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) nemajú žiadny účinok: adresu a port pozemnej stanice vložte do `udpsink` pipeline.

Pipeline vyskúšajte cez SSH pomocou `gst-launch-1.0 -v <pipeline>` skôr, ako ho vložíte. Chybové hlásenia sú tam zrozumiteľnejšie.

## Príklady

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

Nahraďte IP adresy adresami svojich pozemných staníc (adresy VPN cez 4G).

## Živý náhľad a nahrávanie

Keď je zaškrtnuté **Zapnúť živý náhľad?**, UAVcast-Pro pridá do vášho pipeline vetvu, ktorá posiela zakódované video do vstavaného mediálneho servera. Vďaka tomu fungujú náhľad, okno videa na Letovej mape aj nahrávanie. Miesto nájde automaticky:

- Ak váš pipeline obsahuje `tee name=t`, pridá vetvu z tohto tee.
- Inak rozdelí stream tesne pred `rtph264pay` alebo `rtph265pay`.
- Pri zdroji RTSP bez rozpoznaného parsera pipeline nechá tak, ako je, a náhľad nebude.

Pre najpredvídateľnejší výsledok ukončite zakódovaný stream prvkom `h264parse` a `tee name=t` a vlastný `udpsink` umiestnite na vetvu tohto tee.

## Obmedzenia

- Dvojitý stream, prepínanie cez RC a nastavenia pre jednotlivé kamery sa na vlastný pipeline nevzťahujú. Pipeline je celé nastavenie videa.
- Rozlíšenie, FPS, bitová rýchlosť a nastavenia prevrátenia sú skryté, pretože ich nastavuje pipeline.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/camera/custom-pipeline/
