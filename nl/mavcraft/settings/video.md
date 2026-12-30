# Video

> Stel drone-video in MavCraft GCS in: zoek een camera of typ een RTSP-, UDP- of MJPEG-adres, zet de HUD over de video, kies de decoder en neem op naar schijf.

Het tabblad **Video** aan de rechterrand bepaalt waar de video vandaan komt en hoe die wordt getoond en opgenomen. Wilt u de video doorsturen naar kijkers, zie dan [Live gaan](https://docs.uavmatrix.com/nl/mavcraft/settings/go-live/) en [HUD-uitvoer](https://docs.uavmatrix.com/nl/mavcraft/settings/hud-output/).

## Bron

![De sectie Bron: een adresveld met udp://0.0.0.0:5600, een knop Tonen en een knop Stoppen, en Status: Video uit](https://docs.uavmatrix.com/nl/img/mavcraft/settings/video-source.webp)

Typ of plak het adres van uw stream en klik op **Tonen**. **Status** laat zien wat er gebeurt.

Weet u het adres niet, gebruik dan **Videobronnen zoeken** in de volgende sectie.

```text
udp://0.0.0.0:5600                        H.264 of H.265 via RTP, verstuurd naar poort 5600 op deze computer
udp://239.255.0.1:5600                    hetzelfde, van een multicastgroep
rtsp://192.168.1.20:8554/main             een RTSP-camera of -server
rtsp://user:password@192.168.1.20/stream  een RTSP-camera met inloggegevens
http://192.168.1.20:8080/video            MJPEG op een webpagina
```

Een drone met UAVcast-Pro op een [directe verbinding](https://docs.uavmatrix.com/nl/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) heeft geen adres nodig. De video start vanzelf.

## Bronnen

![De sectie Bronnen: Nog geen video gevonden, een knop Videobronnen zoeken, een knop USB-opnameapparaten, en Video automatisch starten aan](https://docs.uavmatrix.com/nl/img/mavcraft/settings/video-sources.webp)

- **Videobronnen zoeken** zoekt streams op het netwerk en toont ze in een lijst. Klik op een stream om hem te tonen, of voeg hem toe als extra stream.
- **USB-opnameapparaten** toont webcams en HDMI-capture-sticks op deze computer, bijvoorbeeld een ontvanger van een analoge of digitale FPV-bril.
- **Video automatisch starten** toont de eerste stream die het vindt: op UDP 5600 tot 5602, via RTSP op het voertuig, of aangekondigd door de camera van het voertuig.

## Weergave

![De sectie Weergave: HUD-overlay Volledig, Volg actief voertuig aan, Meeste streams tegelijk 6, Hoofdweergave Kaart, Beeldverhouding Auto en het volume van het videogeluid](https://docs.uavmatrix.com/nl/img/mavcraft/settings/video-display.webp)

- **HUD-overlay:** de instrumenten over de video. Kies **Volledig**, **Minimaal** of **Uit**.
- **Volg actief voertuig:** als u naar een ander voertuig overschakelt, schakelt de video naar de camera van dat voertuig.
- **Meeste streams tegelijk:** hoeveel videovensters tegelijk kunnen afspelen. Verlaag dit op een trage computer.
- **Hoofdweergave:** of de kaart of de video het venster vult. Dubbelklik op de kleine weergave om ze te wisselen.
- **Beeldverhouding:** laat dit op **Auto** staan, tenzij het beeld uitgerekt lijkt.
- **Volume van videogeluid:** zet het geluid van één video aan met de luidsprekerknop op die video.

## Decodering

![De sectie Decodering: Videodecoder Automatisch, en Modus lage latentie aan](https://docs.uavmatrix.com/nl/img/mavcraft/settings/video-decoding.webp)

- **Videodecoder:** **Automatisch** gebruikt de videokaart als dat kan, en anders software. Kies een andere alleen als het beeld kapot is of blijft hangen.
- **Modus lage latentie:** slaat late beelden over voor de kortst mogelijke vertraging. Zet hem uit voor een vloeiender beeld met iets meer vertraging, bijvoorbeeld als u alleen kijkt of opneemt.

## Lokale videoopslag

![De sectie Lokale videoopslag: Opnamebestandsformaat MP4, Opgeslagen opnamen automatisch verwijderen uit, en Max. opslaggebruik 20 GB](https://docs.uavmatrix.com/nl/img/mavcraft/settings/video-storage.webp)

- **Opnamebestandsformaat:** MP4 speelt overal af en kan met vluchtlogs worden teruggekeken. MKV bewaart wat er is opgenomen als de app of computer midden in een opname stopt. H.265-streams worden altijd als MKV opgeslagen.
- **Opgeslagen opnamen automatisch verwijderen:** als dit aan staat, verwijdert een nieuwe opname de oudste opnamen zodra de map groter is dan **Max. opslaggebruik**.

Start een opname via het rechtermuisknopmenu van de video.

Video staat uit tot u het start. De [demo](https://docs.uavmatrix.com/nl/mavcraft/connections/#demo) toont een gesimuleerde camera.

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/video/
