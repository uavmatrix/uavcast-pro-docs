# Vlastní pipeline GStreameru

> Použijte v UAVcast-Pro vlastní pipeline GStreameru pro RTSP IP kameru, termokameru, H.265 nebo testovací obrazec, s příklady a popisem chování náhledu a cílů.

Když vestavěná podpora kamer nestačí, zadejte do UAVcast-Pro vlastní pipeline GStreameru. Typické případy jsou RTSP IP kamera nebo gimbal kamera, termokamera, H.265 nebo odesílání na pevnou adresu. UAVcast-Pro pipeline spouští jako službu kamery, restartuje ji při selhání a může dál napájet živý náhled i rekordér.

> **Kamera IP nebo gimbal s RTSP nepotřebuje pipeline**
>
> Přidejte ji místo toho jako [síťovou kameru](https://docs.uavmatrix.com/cs/uavcast-pro/camera/network-camera/). Použije pak seznam pozemních stanic, přímé spojení, dvojitý stream a přepínání RC jako každá jiná kamera a sama se znovu připojí.

## Nastavení vlastní pipeline

1. Přejděte na **Kamera → Nastavení kamery**.
2. Klikněte na slot **KAM 1** a vyberte **Zadejte vlastní pipeline**.
3. Napište pipeline do pole **Vlastní pipeline**, bez předpony `gst-launch-1.0`. (Pokud ji vložíte s předponou, UAVcast-Pro ji odstraní.)
4. Vyberte **Start** (nebo **Restartovat**) a zkontrolujte **Logy akcí**, jestli nejsou chyby.

> **Vlastní pipeline ignoruje seznam pozemních stanic**
>
> Pipeline určuje, kam video půjde. **Port videa** a **Zapnout video** u [pozemních stanic](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) nemají žádný účinek. Adresu a port pozemní stanice zapište do `udpsink` v pipeline.

Pipeline před vložením otestujte přes SSH příkazem `gst-launch-1.0 -v <pipeline>`. Chybová hlášení jsou tam srozumitelnější.

## Příklady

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

Nahraďte IP adresy adresami svých pozemních stanic (adresy VPN přes 4G).

## Živý náhled a nahrávání

Když je zaškrtnuté **Zapnout živý náhled?**, UAVcast-Pro přidá do vaší pipeline větev, která posílá zakódované video do vestavěného mediálního serveru. Náhled, okno videa na letové mapě i nahrávání tak dál fungují. Správné místo najde automaticky:

- Pokud má vaše pipeline `tee name=t`, přidá větev z tohoto tee.
- Jinak rozdělí stream těsně před `rtph264pay` nebo `rtph265pay`.
- U zdroje RTSP bez známého parseru pipeline nechá beze změny a náhled nebude.

Nejpředvídatelnější výsledek dostanete, když zakódovaný stream ukončíte `h264parse` a `tee name=t` a vlastní `udpsink` dáte na větev tohoto tee.

## Omezení

- Dvojitý stream, přepínání kamer kanálem RC a nastavení pro jednotlivé kamery se na vlastní pipeline nevztahují. Pipeline je celé nastavení videa.
- Rozlišení, FPS, datový tok a nastavení převrácení jsou skrytá, protože je nastavuje pipeline.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/camera/custom-pipeline/
