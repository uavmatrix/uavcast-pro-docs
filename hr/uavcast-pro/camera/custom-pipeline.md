# Prilagođeni GStreamer cjevovod

> Koristite prilagođeni GStreamer cjevovod u UAVcast-Pro za RTSP IP kameru, termalnu kameru, H.265 ili testni uzorak, s primjerima te načinom rada pregleda i odredišta.

Kad ugrađena podrška za kamere ne pokriva vašu kameru, zadajte UAVcast-Pro vlastiti GStreamer cjevovod. Tipični slučajevi su RTSP IP ili gimbal kamera, termalna kamera, H.265 ili slanje na fiksnu adresu. UAVcast-Pro pokreće cjevovod kao servis kamere, ponovno ga pokreće ako zakaže i i dalje može slati video u pregled uživo i snimač.

> **IP kamera ili gimbal s RTSP-om ne treba cjevovod**
>
> Dodajte ga umjesto toga kao [mrežnu kameru](https://docs.uavmatrix.com/hr/uavcast-pro/camera/network-camera/). Tada koristi vaš popis zemaljskih stanica, izravnu vezu, dvostruki tok i RC prebacivanje kao svaka druga kamera te se sam ponovno spaja.

## Postavljanje prilagođenog cjevovoda

1. Idite na **Kamera → Postavke kamere**.
2. Kliknite utor **CAM 1** i odaberite **Unesite prilagođeni cjevovod**.
3. Upišite cjevovod u polje **Prilagođeni cjevovod**, bez prefiksa `gst-launch-1.0`. (Ako ga zalijepite s prefiksom, UAVcast-Pro ga uklanja.)
4. Odaberite **Pokreni** (ili **Ponovno pokreni**) i provjerite greške u **Zapisi radnji**.

> **Prilagođeni cjevovod zanemaruje popis zemaljskih stanica**
>
> Cjevovod određuje kamo ide video. Postavke **Video port** i **Omogući video** na stranici [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) nemaju učinak: adresu i port zemaljske stanice upišite u `udpsink` cjevovoda.

Cjevovod prvo provjerite preko SSH-a naredbom `gst-launch-1.0 -v <pipeline>`, prije nego ga zalijepite. Poruke o greškama su tamo jasnije.

## Primjeri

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

Zamijenite IP adrese adresama svojih zemaljskih stanica (VPN adrese preko 4G-a).

## Pregled uživo i snimanje

Kad je označena opcija **Omogućiti pregled uživo?**, UAVcast-Pro dodaje granu vašem cjevovodu koja šalje kodirani video ugrađenom medijskom poslužitelju. Tako pregled, prozor videa na Karti leta i snimanje i dalje rade. Mjesto za granu pronalazi automatski:

- Ako vaš cjevovod ima `tee name=t`, dodaje granu iz tog tee elementa.
- Inače dijeli tok tik prije `rtph264pay` ili `rtph265pay`.
- Za RTSP izvor bez prepoznatog parsera cjevovod ostaje kakav je i nema pregleda.

Za najpredvidljiviji rezultat završite kodirani tok s `h264parse` i `tee name=t`, a vlastiti `udpsink` stavite na granu tog tee elementa.

## Ograničenja

- Dvostruki tok, prebacivanje RC kanalom i postavke po kameri ne vrijede za prilagođeni cjevovod. Cjevovod je cjelokupno postavljanje videa.
- Razlučivost, FPS, bitni protok i postavke zrcaljenja su skrivene jer ih postavlja cjevovod.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/camera/custom-pipeline/
