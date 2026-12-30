# Egendefinert GStreamer-pipeline

> Bruk en egendefinert GStreamer-pipeline i UAVcast-Pro til å strømme fra et RTSP-IP-kamera, et varmekamera, H.265 eller et testmønster, med eksempler og forklaring av hvordan forhåndsvisning og mål fungerer.

Når den innebygde kamerastøtten ikke dekker kameraet ditt, kan du gi UAVcast-Pro din egen GStreamer-pipeline. Typiske tilfeller er et RTSP-IP-kamera eller gimbalkamera, et varmekamera, H.265, eller sending til en fast adresse. UAVcast-Pro kjører pipelinen som kameratjenesten, starter den på nytt hvis den feiler, og kan fortsatt mate den direkte forhåndsvisningen og opptakeren.

> **Et RTSP-IP-kamera eller en gimbal trenger ikke en pipeline**
>
> Legg det til i stedet som et [nettverkskamera](https://docs.uavmatrix.com/nb/uavcast-pro/camera/network-camera/). Da bruker det bakkestasjonslisten din, den direkte forbindelsen, dobbel strøm og RC-bytte som alle andre kameraer, og det kobler seg til igjen av seg selv.

## Sette opp en egendefinert pipeline

1. Gå til **Kamera → Kamerainnstillinger**.
2. Klikk på plassen **KAM 1** og velg **Skriv inn egendefinert pipeline**.
3. Skriv pipelinen i **Egendefinert pipeline**, uten prefikset `gst-launch-1.0`. (Hvis du limer den inn med prefikset, fjerner UAVcast-Pro det.)
4. Velg **Start** (eller **Start på nytt**), og sjekk **Handlingslogger** for feil.

> **En egendefinert pipeline ignorerer listen over bakkestasjoner**
>
> Pipelinen bestemmer hvor videoen går. **Videoport** og **Aktiver video** under [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) har ingen effekt. Legg bakkestasjonens adresse og port inn i pipelinens `udpsink`.

Test pipelinen over SSH med `gst-launch-1.0 -v <pipeline>` før du limer den inn. Feilmeldingene er tydeligere der.

## Eksempler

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

Erstatt IP-adressene med adressene til bakkestasjonene dine (VPN-adresser over 4G).

## Direkte forhåndsvisning og opptak

Med **Aktiver direkte forhåndsvisning?** krysset av legger UAVcast-Pro til en gren i pipelinen din. Den sender den kodede videoen til den innebygde mediaserveren, slik at forhåndsvisningen, videovinduet i Flykart og opptaket fortsatt fungerer. Den finner riktig sted automatisk:

- Hvis pipelinen har `tee name=t`, legger den til en gren fra den teen.
- Ellers deler den strømmen rett før `rtph264pay` eller `rtph265pay`.
- For en RTSP-kilde uten en gjenkjent parser endrer den ikke pipelinen, og det blir ingen forhåndsvisning.

For det mest forutsigbare resultatet avslutter du den kodede strømmen med `h264parse` og en `tee name=t`, og legger din egen `udpsink` på en gren av den teen.

## Begrensninger

- Dobbel strøm, bytte med RC-kanal og innstillinger per kamera gjelder ikke for en egendefinert pipeline. Pipelinen er hele videooppsettet.
- Oppløsning, FPS, bitrate og speilinnstillinger er skjult, fordi pipelinen setter dem.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/camera/custom-pipeline/
