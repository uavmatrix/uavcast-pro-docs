# Prilagođeni GStreamer pipeline

> Koristite prilagođeni GStreamer pipeline u programu UAVcast-Pro za RTSP IP kameru, termalnu kameru, H.265 ili test sliku, uz primere i ponašanje pregleda i odredišta.

Kad ugrađena podrška za kamere ne pokriva vašu kameru, unesite sopstveni GStreamer pipeline. Tipični slučajevi su RTSP IP ili gimbal kamera, termalna kamera, H.265 ili slanje na fiksnu adresu. UAVcast-Pro pokreće pipeline kao servis kamere, ponovo ga pokreće ako otkaže i može i dalje da hrani pregled uživo i snimač.

> **RTSP IP kamera ili gimbal ne treba pipeline**
>
> Dodajte je umesto toga kao [mrežnu kameru](https://docs.uavmatrix.com/sr/uavcast-pro/camera/network-camera/). Tada koristi vašu listu zemaljskih stanica, direktnu vezu, dvostruki prenos i prebacivanje preko RC kanala kao svaka druga kamera i sama se ponovo povezuje.

## Podesite prilagođeni pipeline

1. Idite na **Kamera → Podešavanja kamere**.
2. Kliknite na slot **CAM 1** i izaberite **Unesite prilagođeni pipeline**.
3. Ukucajte pipeline u **Prilagođeni pipeline**, bez prefiksa `gst-launch-1.0`. (Ako ga nalepite sa prefiksom, UAVcast-Pro ga uklanja.)
4. Izaberite **Pokreni** (ili **Ponovo pokreni**) i proverite greške u **Zapisi akcija**.

> **Prilagođeni pipeline ignoriše vašu listu zemaljskih stanica**
>
> Pipeline određuje kuda ide video. **Video port** i **Uključi video** na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) nemaju nikakav uticaj: adresu i port zemaljske stanice upišite u `udpsink` deo pipeline-a.

Testirajte pipeline preko SSH-a pomoću `gst-launch-1.0 -v <pipeline>` pre nego što ga nalepite. Poruke o greškama su tamo jasnije.

## Primeri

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

Zamenite IP adrese adresama vaših zemaljskih stanica (VPN adrese preko 4G-a).

## Pregled uživo i snimanje

Kad je uključeno **Uključiti pregled uživo?**, UAVcast-Pro dodaje granu u vaš pipeline koja šalje kodirani video ugrađenom medijskom serveru. Tako pregled, prozor videa na mapi leta i snimanje i dalje rade. Mesto pronalazi sam:

- Ako vaš pipeline ima `tee name=t`, dodaje granu iz tee-ja.
- Inače deli strim tačno pre `rtph264pay` ili `rtph265pay`.
- Za RTSP izvor bez prepoznatog parsera ostavlja pipeline kakav jeste, pa pregleda nema.

Za najpredvidljiviji rezultat završite kodirani strim sa `h264parse` i `tee name=t`, a svoj `udpsink` stavite na granu tee-ja.

## Ograničenja

- Dvostruki prenos, prebacivanje preko RC kanala i podešavanja po kameri ne važe za prilagođeni pipeline. Pipeline je ceo video podešavanje.
- Rezolucija, FPS, protok i preslikavanje su sakriveni, jer ih određuje pipeline.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/camera/custom-pipeline/
