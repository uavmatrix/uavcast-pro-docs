# Anpassad GStreamer-pipeline

> Använd en anpassad GStreamer-pipeline i UAVcast-Pro för att strömma från en RTSP-IP-kamera, en värmekamera, H.265 eller en testbild, med exempel och hur förhandsvisning och mål fungerar.

När det inbyggda kamerastödet inte täcker din kamera kan du ge UAVcast-Pro en egen GStreamer-pipeline. Typiska fall är en RTSP-IP-kamera eller gimbalkamera, en värmekamera, H.265 eller att skicka till en fast adress. UAVcast-Pro kör pipelinen som kameratjänst, startar om den om den slutar fungera, och kan fortfarande mata direktförhandsvisningen och inspelaren.

> **En RTSP-IP-kamera eller gimbal behöver ingen pipeline**
>
> Lägg till den i stället som en [nätverkskamera](https://docs.uavmatrix.com/sv/uavcast-pro/camera/network-camera/). Då använder den din lista med markstationer, direktlänken, dubbel ström och RC-byte som alla andra kameror, och ansluter på nytt av sig själv.

## Ställ in en anpassad pipeline

1. Gå till **Kamera → Kamerainställningar**.
2. Klicka på platsen **KAM 1** och välj **Ange anpassad pipeline**.
3. Skriv pipelinen i **Anpassad pipeline**, utan prefixet `gst-launch-1.0`. (Om du klistrar in den med prefixet tar UAVcast-Pro bort det.)
4. Välj **Start** (eller **Starta om**) och kontrollera **Åtgärdsloggar** för fel.

> **En anpassad pipeline ignorerar din lista över markstationer**
>
> Pipelinen avgör vart videon går. **Videoport** och **Aktivera video** under [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) har ingen effekt. Lägg markstationens adress och port i pipelinens `udpsink`.

Testa pipelinen över SSH med `gst-launch-1.0 -v <pipeline>` innan du klistrar in den. Felmeddelandena är tydligare där.

## Exempel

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

Byt ut IP-adresserna mot markstationernas adresser (VPN-adresser över 4G).

## Live-förhandsvisning och inspelning

Med **Aktivera live-förhandsvisning?** ikryssat lägger UAVcast-Pro till en gren i din pipeline som skickar den kodade videon till den inbyggda mediaservern. Förhandsvisningen, videofönstret på Flygkarta och inspelningen fortsätter därmed att fungera. Den hittar rätt plats automatiskt:

- Om pipelinen har `tee name=t` lägger den till en gren från den teen.
- Annars delar den strömmen precis före `rtph264pay` eller `rtph265pay`.
- För en RTSP-källa utan en känd parser lämnar den pipelinen som den är, och då finns ingen förhandsvisning.

För ett så förutsägbart resultat som möjligt avslutar du den kodade strömmen med `h264parse` och en `tee name=t`, och lägger din egen `udpsink` på en gren från den teen.

## Begränsningar

- Dubbel ström, kamerabyte via RC-kanal och inställningar per kamera gäller inte för en anpassad pipeline. Pipelinen är hela videouppsättningen.
- Inställningarna för upplösning, FPS, bitrate och spegling är dolda, eftersom pipelinen anger dem.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/camera/custom-pipeline/
