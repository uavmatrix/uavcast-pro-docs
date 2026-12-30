# Brugerdefineret GStreamer-pipeline

> Brug en brugerdefineret GStreamer-pipeline i UAVcast-Pro til at streame et RTSP IP-kamera, et termisk kamera, H.265 eller et testmønster, med eksempler og forklaring af, hvordan forhåndsvisning og destinationer opfører sig.

Når den indbyggede kameraunderstøttelse ikke dækker dit kamera, giver du UAVcast-Pro din egen GStreamer-pipeline. Typiske tilfælde er et RTSP IP-kamera eller gimbalkamera, et termisk kamera, H.265 eller afsendelse til en fast adresse. UAVcast-Pro kører pipelinen som kameratjenesten, genstarter den, hvis den fejler, og kan stadig levere til live-forhåndsvisningen og optageren.

> **Et RTSP IP-kamera eller gimbal behøver ikke en pipeline**
>
> Tilføj det i stedet som [netværkskamera](https://docs.uavmatrix.com/da/uavcast-pro/camera/network-camera/). Så bruger det din jordstationsliste, den direkte forbindelse, dobbelt stream og RC-skift som ethvert andet kamera, og det genopretter forbindelsen af sig selv.

## Opsæt en brugerdefineret pipeline

1. Gå til **Kamera → Kameraindstillinger**.
2. Klik på **CAM 1**-pladsen, og vælg **Indtast brugerdefineret pipeline**.
3. Skriv pipelinen i **Brugerdefineret pipeline**, uden præfikset `gst-launch-1.0`. (Hvis du indsætter den med præfikset, fjerner UAVcast-Pro det.)
4. Vælg **Start** (eller **Genstart**), og kontrollér **Handlingslogfiler** for fejl.

> **En brugerdefineret pipeline ignorerer din jordstationsliste**
>
> Pipelinen bestemmer, hvor videoen går hen. **Videoport** og **Aktivér video** under [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) har ingen effekt: Skriv jordstationens adresse og port i pipelinens `udpsink`.

Test pipelinen over SSH med `gst-launch-1.0 -v <pipeline>`, før du indsætter den. Fejlmeddelelserne er tydeligere dér.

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

Udskift IP-adresserne med dine jordstationers adresser (VPN-adresser over 4G).

## Live-forhåndsvisning og optagelse

Når **Aktivér live-forhåndsvisning?** er markeret, tilføjer UAVcast-Pro en gren til din pipeline, der sender den kodede video til den indbyggede medieserver. Så virker forhåndsvisningen, videovinduet i flykortet og optagelsen fortsat. Den finder selv det rigtige sted:

- Hvis din pipeline har `tee name=t`, tilføjer den en gren fra dette tee.
- Ellers deler den streamen lige før `rtph264pay` eller `rtph265pay`.
- For en RTSP-kilde uden en genkendt parser lader den pipelinen være, som den er, og der er ingen forhåndsvisning.

For det mest forudsigelige resultat skal din kodede stream slutte med `h264parse` og et `tee name=t`, og din egen `udpsink` skal sidde på en gren af tee'et.

## Begrænsninger

- Dobbelt stream, RC-skift og indstillinger pr. kamera gælder ikke for en brugerdefineret pipeline. Pipelinen er hele videoopsætningen.
- Opløsning, FPS, bitrate og spejlindstillinger er skjult, fordi pipelinen sætter dem.

Source: https://docs.uavmatrix.com/da/uavcast-pro/camera/custom-pipeline/
