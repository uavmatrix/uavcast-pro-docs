# Video

> Ställ in drönarvideo i MavCraft GCS: hitta en kamera eller skriv en RTSP-, UDP- eller MJPEG-adress, lägg HUD över videon, välj avkodare och spela in till disk.

Fliken **Video** på högerkanten ställer in var videon kommer ifrån och hur den visas och spelas in. Om du vill skicka videon vidare till tittare, se [Gå live](https://docs.uavmatrix.com/sv/mavcraft/settings/go-live/) och [HUD-utgång](https://docs.uavmatrix.com/sv/mavcraft/settings/hud-output/).

## Källa

![Avsnittet Källa: ett adressfält med udp://0.0.0.0:5600, knapparna Visa och Stoppa, samt Status: Video av](https://docs.uavmatrix.com/sv/img/mavcraft/settings/video-source.webp)

Skriv eller klistra in adressen till din ström och klicka på **Visa**. **Status** visar vad som händer.

Om du inte vet adressen, använd **Hitta videokällor** i nästa avsnitt.

```text
udp://0.0.0.0:5600                        H.264 eller H.265 över RTP, skickas till port 5600 på den här datorn
udp://239.255.0.1:5600                    samma, från en multicastgrupp
rtsp://192.168.1.20:8554/main             en RTSP-kamera eller server
rtsp://user:password@192.168.1.20/stream  en RTSP-kamera med inloggning
http://192.168.1.20:8080/video            MJPEG på en webbsida
```

En drönare med UAVcast-Pro över en [direktlänk](https://docs.uavmatrix.com/sv/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) behöver ingen adress. Dess video startar av sig själv.

## Källor

![Avsnittet Källor: Inga videokällor hittade ännu, en knapp Hitta videokällor, en knapp USB-insamlingsenheter och Starta video automatiskt påslaget](https://docs.uavmatrix.com/sv/img/mavcraft/settings/video-sources.webp)

- **Hitta videokällor** letar efter strömmar på nätverket och listar dem. Klicka på en för att visa den, eller lägg till den som ytterligare en ström.
- **USB-insamlingsenheter** listar webbkameror och HDMI-insamlingsstickor på den här datorn, till exempel en mottagare för analoga eller digitala glasögon.
- **Starta video automatiskt** visar den första strömmen den hittar: på UDP 5600 till 5602, över RTSP på farkosten, eller annonserad av farkostens kamera.

## Visning

![Avsnittet Visning: HUD-överlagring Full, Följ aktiv farkost på, Flest strömmar samtidigt 6, Huvudvy Karta, Bildformat Auto och volymen för videoljud](https://docs.uavmatrix.com/sv/img/mavcraft/settings/video-display.webp)

- **HUD-överlagring:** instrumenten över videon. Välj **Full**, **Minimal** eller **Av**.
- **Följ aktiv farkost:** när du byter till en annan farkost byter videon till dess kamera.
- **Flest strömmar samtidigt:** hur många videokort som kan spela samtidigt. Sänk det på en långsam dator.
- **Huvudvy:** om kartan eller videon fyller fönstret. Dubbelklicka på den lilla för att byta plats.
- **Bildformat:** låt det vara på **Auto** om inte bilden ser utdragen ut.
- **Volym för videoljud:** slå på ljudet för en video med högtalarknappen på just den videon.

## Avkodning

![Avsnittet Avkodning: Videoavkodare Automatisk, och Läge för låg latens på](https://docs.uavmatrix.com/sv/img/mavcraft/settings/video-decoding.webp)

- **Videoavkodare:** **Automatisk** använder grafikkortet när det kan, och annars programvara. Välj en annan bara om bilden är trasig eller fryser.
- **Läge för låg latens:** hoppar över sena bildrutor för kortaste fördröjning. Stäng av det för en jämnare bild med lite mer fördröjning, till exempel när du bara tittar eller spelar in.

## Lokal videolagring

![Avsnittet Lokal videolagring: Filformat för inspelning MP4, Radera sparade inspelningar automatiskt av och Högsta lagringsanvändning 20 GB](https://docs.uavmatrix.com/sv/img/mavcraft/settings/video-storage.webp)

- **Filformat för inspelning:** MP4 spelas upp överallt och kan spelas upp igen tillsammans med flyggloggar. MKV behåller det som spelats in om appen eller datorn stannar mitt i. H.265-strömmar sparas alltid som MKV.
- **Radera sparade inspelningar automatiskt:** när det här är på raderar en ny inspelning de äldsta när mappen är större än **Högsta lagringsanvändning**.

Starta en inspelning från videons högerklicksmeny.

Video är av tills du startar den. [Demon](https://docs.uavmatrix.com/sv/mavcraft/connections/#demo) visar en simulerad kamera.

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/video/
