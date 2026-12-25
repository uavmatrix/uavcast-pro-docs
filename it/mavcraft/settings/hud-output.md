# Uscita HUD

> Usa l'uscita HUD di MavCraft GCS per condividere il video con l'HUD via RTSP o RTP/UDP, oppure registrarlo. Esempi da copiare e incollare per OBS, VLC, ffplay e QGroundControl.

**Uscita HUD** invia il video con l'HUD ad altri programmi su questo computer o sulla tua rete, e può registrarlo. Per trasmettere su YouTube o un altro servizio in internet, usa invece [Vai in diretta](https://docs.uavmatrix.com/it/mavcraft/settings/go-live/).

Apri la scheda **Video** sul bordo destro e apri la sezione **Uscita HUD**.

## Avvia l'uscita

![La sezione Uscita HUD: Invia Video + HUD, server RTSP attivo, porta 8554, Chi può guardare Questo computer, il link rtsp://127.0.0.1:8554/hud con un pulsante copia, RTP/UDP disattivato, Registra disattivato, dimensione, frequenza fotogrammi, bitrate, stile HUD e il pulsante Avvia uscita HUD](https://docs.uavmatrix.com/it/img/mavcraft/settings/video-hud-out.webp)

1. Scegli cosa **Invia**: **Video + HUD**, **Solo HUD** o **Solo video**.

2. Attiva una o più uscite:

   - **Server RTSP:** altri programmi aprono un link. È la più semplice.
   - **RTP/UDP:** MavCraft invia il video a un indirizzo e a una porta.
   - **Registra:** salva un file nella cartella Video.

3. Clicca **Avvia uscita HUD**.

4. Copia il link con il pulsante accanto e incollalo nell'altro programma.

> **Chi può guardare**
>
> **Questo computer** tiene il link privato per i programmi su questo computer. **Altri computer** mostra anche i link con gli indirizzi di rete di questo computer. Lo stream non ha password, quindi chiunque possa raggiungere questo computer può guardarlo.

## Aprilo in un altro programma

**OBS Studio**

1. In **Sorgenti**, clicca **+** e scegli **Sorgente multimediale**.
2. Deseleziona **File locale**.
3. Incolla il link in **Ingresso**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Scegli **Media › Apri flusso di rete** e incolla il link, oppure avvia VLC da un terminale con un breve buffer di rete:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Attiva **RTP/UDP** in MavCraft e imposta **Invia a** sull'indirizzo e sulla porta 5600 dell'altro computer, per esempio `192.168.1.30:5600`. In QGroundControl, apri **Impostazioni applicazione › Video**, imposta **Sorgente** su **UDP h.264 Video Stream** e usa la porta 5600.

Su un altro computer, sostituisci `127.0.0.1` con l'indirizzo che MavCraft mostra dopo aver avviato l'uscita con **Altri computer** selezionato.

## Dettagli RTP/UDP

Lo stream è H.264 su RTP con payload type 96. VLC non può aprirlo solo dall'indirizzo. Clicca **Copia SDP per VLC** mentre MavCraft sta inviando, salva il testo come `hud.sdp` e apri quel file in VLC.

Esempio con GStreamer per il lato ricevente:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Da sapere

- **Solo video** inoltra il flusso della fotocamera senza codificarlo di nuovo. Richiede un flusso RTSP o RTP/UDP nella vista principale.
- Uscita HUD e [Vai in diretta](https://docs.uavmatrix.com/it/mavcraft/settings/go-live/) possono funzionare insieme.
- Un'etichetta **OUT** sul video principale indica che l'uscita è attiva.
- Le registrazioni usano il formato e il limite di dimensione di [Video › Archiviazione video locale](https://docs.uavmatrix.com/it/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/it/mavcraft/settings/hud-output/
