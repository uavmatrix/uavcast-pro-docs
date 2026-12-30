# Video

> Sett opp dronevideo i MavCraft GCS: finn et kamera, eller skriv inn en RTSP-, UDP- eller MJPEG-adresse, legg HUD-en over videoen, velg dekoder og ta opp til disk.

**Video**-fanen på høyre kant setter hvor videoen kommer fra, og hvordan den vises og tas opp. For å sende videoen videre til seere, se [Gå direkte](https://docs.uavmatrix.com/nb/mavcraft/settings/go-live/) og [HUD-utgang](https://docs.uavmatrix.com/nb/mavcraft/settings/hud-output/).

## Kilde

![Kilde-seksjonen: et adressefelt med udp://0.0.0.0:5600, en Vis-knapp og en Stopp-knapp, og Tilstand: Video av](https://docs.uavmatrix.com/nb/img/mavcraft/settings/video-source.webp)

Skriv inn eller lim inn adressen til strømmen og klikk på **Vis**. **Tilstand** forteller deg hva som skjer.

Vet du ikke adressen, bruk **Finn videokilder** i neste seksjon.

```text
udp://0.0.0.0:5600                        H.264 eller H.265 over RTP, sendt til port 5600 på denne datamaskinen
udp://239.255.0.1:5600                    det samme, fra en multicast-gruppe
rtsp://192.168.1.20:8554/main             et RTSP-kamera eller en RTSP-server
rtsp://user:password@192.168.1.20/stream  et RTSP-kamera med innlogging
http://192.168.1.20:8080/video            MJPEG på en nettside
```

En drone med UAVcast-Pro på en [direkte forbindelse](https://docs.uavmatrix.com/nb/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) trenger ingen adresse. Videoen starter av seg selv.

## Kilder

![Kilder-seksjonen: Ingen video funnet ennå, en knapp Finn videokilder, en knapp USB-opptaksenheter, og Start video automatisk på](https://docs.uavmatrix.com/nb/img/mavcraft/settings/video-sources.webp)

- **Finn videokilder** ser etter strømmer på nettverket og lister dem. Klikk på en for å vise den, eller legg den til som en annen strøm.
- **USB-opptaksenheter** lister webkameraer og HDMI-opptakspinner på denne datamaskinen, for eksempel en mottaker for analoge eller digitale briller.
- **Start video automatisk** viser den første strømmen den finner: på UDP 5600 til 5602, over RTSP på fartøyet, eller annonsert av fartøyets kamera.

## Visning

![Visning-seksjonen: HUD-overlegg Full, Følg aktivt fartøy på, Flest strømmer samtidig 6, Hovedvisning Kart, Høyde-bredde-forhold Auto, og videolydvolumet](https://docs.uavmatrix.com/nb/img/mavcraft/settings/video-display.webp)

- **HUD-overlegg:** instrumentene over videoen. Velg **Full**, **Minimal** eller **Av**.
- **Følg aktivt fartøy:** når du bytter til et annet fartøy, bytter videoen til kameraet dets.
- **Flest strømmer samtidig:** hvor mange videokort som kan spille samtidig. Senk den på en treg datamaskin.
- **Hovedvisning:** om kartet eller videoen fyller vinduet. Dobbeltklikk på den lille for å bytte dem.
- **Høyde-bredde-forhold:** la den stå på **Auto**, med mindre bildet ser strukket ut.
- **Videolydvolum:** slå på lyden til én video med høyttalerknappen på den videoen.

## Dekoding

![Dekoding-seksjonen: Videodekoder Automatisk, og Modus for lav forsinkelse på](https://docs.uavmatrix.com/nb/img/mavcraft/settings/video-decoding.webp)

- **Videodekoder:** **Automatisk** bruker grafikkortet når det kan, og ellers programvare. Velg en annen bare hvis bildet er ødelagt eller fryser.
- **Modus for lav forsinkelse:** hopper over sene bilder for kortest mulig forsinkelse. Slå det av for en jevnere film med litt mer forsinkelse, for eksempel når du bare ser på eller tar opp.

## Lokal videolagring

![Lokal videolagring-seksjonen: Filformat for opptak MP4, Slett lagrede opptak automatisk av, og Maks lagringsbruk 20 GB](https://docs.uavmatrix.com/nb/img/mavcraft/settings/video-storage.webp)

- **Filformat for opptak:** MP4 spilles overalt og kan spilles av sammen med flylogger. MKV beholder det som ble tatt opp hvis appen eller datamaskinen stopper midt i. H.265-strømmer lagres alltid som MKV.
- **Slett lagrede opptak automatisk:** når dette er på, sletter et nytt opptak de eldste når mappen er større enn **Maks lagringsbruk**.

Start et opptak fra videoens høyreklikkmeny.

Video er av til du starter den. [Demoen](https://docs.uavmatrix.com/nb/mavcraft/connections/#demo) viser et simulert kamera.

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/video/
