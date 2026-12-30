# Pasirinktinis GStreamer pipeline

> Naudokite pasirinktinį GStreamer pipeline UAVcast-Pro, kad perduotumėte RTSP IP kameros, šiluminės kameros, H.265 ar bandymo vaizdo srautą. Pateikiami pavyzdžiai ir paaiškinama, kaip elgiasi peržiūra ir paskirties vietos.

Kai integruotas kameros palaikymas nepadengia jūsų kameros, UAVcast-Pro galite nurodyti savo GStreamer pipeline. Tipiniai atvejai: RTSP IP ar gimbalo kamera, šiluminė kamera, H.265 arba siuntimas į fiksuotą adresą. UAVcast-Pro paleidžia pipeline kaip kameros paslaugą, paleidžia ją iš naujo, jei ji sugenda, ir vis tiek gali perduoti vaizdą tiesioginei peržiūrai bei įrašymo įrenginiui.

> **IP kamera arba gimbalas su RTSP nereikalauja pipeline**
>
> Pridėkite jį kaip [tinklo kamerą](https://docs.uavmatrix.com/lt/uavcast-pro/camera/network-camera/). Tada jis naudoja jūsų antžeminių stočių sąrašą, tiesioginį ryšį, dvigubą srautą ir RC perjungimą kaip bet kuri kita kamera ir prisijungia iš naujo savaime.

## Nustatykite pasirinktinį pipeline

1. Eikite į **Kamera → Kameros nustatymai**.
2. Spustelėkite lizdą **KAM 1** ir pasirinkite **Įveskite pasirinktinį pipeline**.
3. Įveskite pipeline lauke **Pasirinktinis pipeline**, be priešdėlio `gst-launch-1.0`. (Jei įklijuosite su priešdėliu, UAVcast-Pro jį pašalins.)
4. Pasirinkite **Pradėti** (arba **Perkrauti**) ir patikrinkite klaidas skiltyje **Veiksmų žurnalai**.

> **Pasirinktinis pipeline ignoruoja jūsų antžeminių valdymo stočių sąrašą**
>
> Pipeline nusprendžia, kur keliaus vaizdas. **Vaizdo prievadas** ir **Įjungti vaizdą** puslapyje [Antžeminės valdymo stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) neturi jokio poveikio: antžeminės stoties adresą ir prievadą įrašykite į pipeline `udpsink`.

Pipeline patikrinkite per SSH su `gst-launch-1.0 -v <pipeline>`, prieš įklijuodami jį. Ten klaidų pranešimai aiškesni.

## Pavyzdžiai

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

Pakeiskite IP adresus į savo antžeminių stočių adresus (per 4G VPN adresai).

## Tiesioginė peržiūra ir įrašymas

Kai pažymėtas **Įjungti tiesioginę peržiūrą?**, UAVcast-Pro į jūsų pipeline prideda šaką, kuri siunčia užkoduotą vaizdą į integruotą medijos serverį. Taip peržiūra, vaizdo langas Skrydžio žemėlapyje ir įrašymas toliau veikia. Šaką programa parenka automatiškai:

- Jei jūsų pipeline yra `tee name=t`, šaka pridedama nuo to tee.
- Kitu atveju srautas padalijamas prieš `rtph264pay` arba `rtph265pay`.
- RTSP šaltiniui be atpažįstamo parserio pipeline paliekamas nepakeistas, todėl peržiūros nebus.

Kad rezultatas būtų labiausiai nuspėjamas, užkoduotą srautą baikite `h264parse` ir `tee name=t`, o savo `udpsink` įdėkite į vieną iš to tee šakų.

## Apribojimai

- Dvigubas srautas, RC perjungimas ir kiekvienos kameros nustatymai į pasirinktinį pipeline netaikomi. Pipeline yra visa vaizdo sąranka.
- Skiriamoji geba, kadrų dažnis (FPS), bitų srautas ir apvertimo nustatymai paslepiami, nes juos nustato pipeline.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/camera/custom-pipeline/
