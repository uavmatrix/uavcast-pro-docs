# HUD-utgang

> Bruk HUD-utgang i MavCraft GCS til å dele videoen med HUD-en over RTSP eller RTP/UDP, eller ta den opp. Kopier-og-lim-eksempler for OBS, VLC, ffplay og QGroundControl.

**HUD-utgang** sender videoen med HUD-en til andre programmer på denne datamaskinen eller på nettverket ditt, og kan ta den opp. For å strømme til YouTube eller en annen tjeneste på internett, bruk [Gå direkte](https://docs.uavmatrix.com/nb/mavcraft/settings/go-live/) i stedet.

Åpne **Video**-fanen på høyre kant og åpne seksjonen **HUD-utgang**.

## Start den

![Seksjonen HUD-utgang: Send Video + HUD, RTSP-server på, port 8554, Hvem kan se Denne datamaskinen, lenken rtsp://127.0.0.1:8554/hud med en kopieringsknapp, RTP/UDP av, Ta opp av, størrelse, bildefrekvens, bitrate, HUD-stil og knappen Start HUD-utgang](https://docs.uavmatrix.com/nb/img/mavcraft/settings/video-hud-out.webp)

1. Velg hva du vil **Send**: **Video + HUD**, **Bare HUD** eller **Bare video**.

2. Slå på én eller flere utganger:

   - **RTSP-server:** andre programmer åpner en lenke. Dette er den enkleste.
   - **RTP/UDP:** MavCraft sender videoen til én adresse og port.
   - **Ta opp:** lagrer en fil i Videos-mappen din.

3. Klikk på **Start HUD-utgang**.

4. Kopier lenken med knappen ved siden av, og lim den inn i det andre programmet.

> **Hvem kan se**
>
> **Denne datamaskinen** holder lenken privat for programmer på denne datamaskinen. **Andre datamaskiner** viser også lenker med denne datamaskinens nettverksadresser. Strømmen har ikke passord, så alle som kan nå denne datamaskinen, kan da se på.

## Åpne den i et annet program

**OBS Studio**

1. I **Sources** klikker du på **+** og velger **Media Source**.
2. Fjern avkrysningen for **Local File**.
3. Lim lenken inn i **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Velg **Media › Open Network Stream** og lim inn lenken, eller start VLC fra en terminal med en kort forsinkelse:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Slå på **RTP/UDP** i MavCraft og sett **Send til** til den andre datamaskinens adresse og port 5600, for eksempel `192.168.1.30:5600`. I QGroundControl åpner du **Application Settings › Video**, setter **Source** til **UDP h.264 Video Stream** og bruker port 5600.

På en annen datamaskin erstatter du `127.0.0.1` med adressen MavCraft viser etter at du har startet utgangen med **Andre datamaskiner** valgt.

## RTP/UDP-detaljer

Strømmen er H.264 over RTP med nyttelasttype 96. VLC kan ikke åpne den bare fra adressen. Klikk på **Kopier SDP for VLC** mens MavCraft sender, lagre teksten som `hud.sdp` og åpne den filen i VLC.

GStreamer-eksempel for mottakersiden:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Greit å vite

- **Bare video** sender kameraets strøm videre uten å kode den på nytt. Den trenger en RTSP- eller RTP/UDP-strøm i hovedvisningen.
- HUD-utgang og [Gå direkte](https://docs.uavmatrix.com/nb/mavcraft/settings/go-live/) kan kjøre samtidig.
- Et **OUT**-merke på hovedvideoen viser at utgangen er på.
- Opptak bruker formatet og størrelsesgrensen under [Video › Lokal videolagring](https://docs.uavmatrix.com/nb/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/hud-output/
