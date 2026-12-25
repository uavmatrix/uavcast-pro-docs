# Video

> Sæt drone-video op i MavCraft GCS: find et kamera, eller skriv en RTSP-, UDP- eller MJPEG-adresse, læg HUD'et over videoen, vælg afkoderen og optag til disk.

Fanen **Video** på højre kant bestemmer, hvor videoen kommer fra, og hvordan den vises og optages. For at sende videoen videre til seere, se [Gå live](https://docs.uavmatrix.com/da/mavcraft/settings/go-live/) og [HUD-udgang](https://docs.uavmatrix.com/da/mavcraft/settings/hud-output/).

## Kilde

![Afsnittet Kilde: et adressefelt med udp://0.0.0.0:5600, en knap Vis og en knap Stop, og Tilstand: Video fra](https://docs.uavmatrix.com/da/img/mavcraft/settings/video-source.webp)

Skriv eller indsæt adressen på din stream, og klik på **Vis**. **Tilstand** fortæller, hvad der sker.

Kender du ikke adressen, så brug **Find videokilder** i næste afsnit.

```text
udp://0.0.0.0:5600                        H.264 eller H.265 over RTP, sendt til port 5600 på denne computer
udp://239.255.0.1:5600                    det samme, fra en multicastgruppe
rtsp://192.168.1.20:8554/main             et RTSP-kamera eller en RTSP-server
rtsp://user:password@192.168.1.20/stream  et RTSP-kamera med login
http://192.168.1.20:8080/video            MJPEG på en webside
```

En drone med UAVcast-Pro over en [direkte forbindelse](https://docs.uavmatrix.com/da/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) behøver ingen adresse. Videoen starter af sig selv.

## Kilder

![Afsnittet Kilder: Der er endnu ingen video fundet, en knap Find videokilder, en knap USB-optagelsesenheder og Start video automatisk slået til](https://docs.uavmatrix.com/da/img/mavcraft/settings/video-sources.webp)

- **Find videokilder** leder efter streams på netværket og lister dem. Klik på en for at vise den, eller tilføj den som en anden stream.
- **USB-optagelsesenheder** lister webkameraer og HDMI-optagestikke på denne computer, fx en modtager til analoge eller digitale briller.
- **Start video automatisk** viser den første stream, den finder: på UDP 5600 til 5602, over RTSP på køretøjet, eller annonceret af køretøjets kamera.

## Visning

![Afsnittet Visning: HUD-overlay Fuld, Følg aktivt køretøj slået til, flest streams ad gangen 6, hovedvisning Kort, billedformat Auto og lydstyrken for videoen](https://docs.uavmatrix.com/da/img/mavcraft/settings/video-display.webp)

- **HUD-overlay:** instrumenterne over videoen. Vælg **Fuld**, **Minimal** eller **Fra**.
- **Følg aktivt køretøj:** når du skifter til et andet køretøj, skifter videoen til dets kamera.
- **Flest streams ad gangen:** hvor mange videokort der kan afspille sammen. Sæt den lavere på en langsom computer.
- **Hovedvisning:** om kortet eller videoen fylder vinduet. Dobbeltklik på den lille for at bytte dem.
- **Billedformat:** lad det stå på **Auto**, medmindre billedet ser strakt ud.
- **Lydstyrke for video:** slå lyden for én video til med højttalerknappen på den video.

## Afkodning

![Afsnittet Afkodning: Videodekoder Automatisk, og Lav latenstilstand slået til](https://docs.uavmatrix.com/da/img/mavcraft/settings/video-decoding.webp)

- **Videodekoder:** **Automatisk** bruger grafikkortet, når det kan, og ellers software. Vælg en anden kun, hvis billedet er ødelagt eller fryser.
- **Lav latenstilstand:** springer forsinkede billeder over for den korteste forsinkelse. Slå den fra for et mere jævnt billede med lidt mere forsinkelse, fx når du kun ser med eller optager.

## Lokal videolagring

![Afsnittet Lokal videolagring: Filformat for optagelser MP4, Slet gemte optagelser automatisk fra og Maks. lagerforbrug 20 GB](https://docs.uavmatrix.com/da/img/mavcraft/settings/video-storage.webp)

- **Filformat for optagelser:** MP4 afspilles overalt og kan afspilles igen sammen med flyvelogs. MKV beholder det, der blev optaget, hvis appen eller computeren stopper midt i. H.265-streams gemmes altid som MKV.
- **Slet gemte optagelser automatisk:** når den er til, sletter en ny optagelse de ældste, når mappen er større end **Maks. lagerforbrug**.

Start en optagelse fra videoens højreklikmenu.

Video er fra, indtil du starter den. [Demoen](https://docs.uavmatrix.com/da/mavcraft/connections/#demo) viser et simuleret kamera.

Source: https://docs.uavmatrix.com/da/mavcraft/settings/video/
