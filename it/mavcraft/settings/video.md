# Video

> Configura il video del drone in MavCraft GCS: trova una telecamera o scrivi un indirizzo RTSP, UDP o MJPEG, metti l'HUD sopra il video, scegli il decodificatore e registra su disco.

La scheda **Video** sul bordo destro imposta da dove arriva il video e come viene mostrato e registrato. Per inviare il video agli spettatori, vedi [Vai in diretta](https://docs.uavmatrix.com/it/mavcraft/settings/go-live/) e [Uscita HUD](https://docs.uavmatrix.com/it/mavcraft/settings/hud-output/).

## Sorgente

![La sezione Sorgente: un campo indirizzo con udp://0.0.0.0:5600, un pulsante Mostra e un pulsante Ferma, e Stato: Video spento](https://docs.uavmatrix.com/it/img/mavcraft/settings/video-source.webp)

Scrivi o incolla l'indirizzo del tuo stream e clicca **Mostra**. **Stato** ti dice cosa sta succedendo.

Se non conosci l'indirizzo, usa **Trova sorgenti video** nella sezione successiva.

```text
udp://0.0.0.0:5600                        H.264 o H.265 su RTP, inviato alla porta 5600 di questo computer
udp://239.255.0.1:5600                    lo stesso, da un gruppo multicast
rtsp://192.168.1.20:8554/main             una telecamera o un server RTSP
rtsp://user:password@192.168.1.20/stream  una telecamera RTSP con accesso
http://192.168.1.20:8080/video            MJPEG in una pagina web
```

Un drone con UAVcast-Pro su un [collegamento diretto](https://docs.uavmatrix.com/it/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) non ha bisogno di un indirizzo. Il suo video parte da solo.

## Sorgenti

![La sezione Sorgenti: Nessun video ancora trovato, un pulsante Trova sorgenti video, un pulsante Dispositivi di acquisizione USB, e Avvia il video automaticamente attivo](https://docs.uavmatrix.com/it/img/mavcraft/settings/video-sources.webp)

- **Trova sorgenti video** cerca gli stream sulla rete e li elenca. Clicca uno per mostrarlo, oppure aggiungilo come altro stream.
- **Dispositivi di acquisizione USB** elenca le webcam e le chiavette di acquisizione HDMI di questo computer, per esempio un ricevitore per visori analogici o digitali.
- **Avvia il video automaticamente** mostra il primo stream che trova: su UDP da 5600 a 5602, via RTSP sul veicolo, oppure annunciato dalla telecamera del veicolo.

## Visualizzazione

![La sezione Visualizzazione: Sovrapposizione HUD Completo, Segui il veicolo attivo attivo, Massimo di stream insieme 6, Vista principale Mappa, Rapporto d'aspetto Auto e il volume dell'audio video](https://docs.uavmatrix.com/it/img/mavcraft/settings/video-display.webp)

- **Sovrapposizione HUD:** gli strumenti sopra il video. Scegli **Completo**, **Minimo** o **Spento**.
- **Segui il veicolo attivo:** quando passi a un altro veicolo, il video passa alla sua telecamera.
- **Massimo di stream insieme:** quanti riquadri video possono riprodursi insieme. Abbassalo su un computer lento.
- **Vista principale:** se a riempire la finestra è la mappa o il video. Fai doppio clic su quella piccola per scambiarle.
- **Rapporto d'aspetto:** lascialo su **Auto**, a meno che l'immagine non appaia distorta.
- **Volume dell'audio video:** attiva l'audio di un video con il pulsante dell'altoparlante su quel video.

## Decodifica

![La sezione Decodifica: Decodificatore video Automatico, e Modalità a bassa latenza attiva](https://docs.uavmatrix.com/it/img/mavcraft/settings/video-decoding.webp)

- **Decodificatore video:** **Automatico** usa la scheda grafica quando può, altrimenti il software. Scegline un altro solo se l'immagine è rotta o si blocca.
- **Modalità a bassa latenza:** salta i fotogrammi in ritardo per avere il ritardo più breve. Spegnila per un'immagine più fluida con un po' più di ritardo, per esempio quando ti limiti a guardare o registrare.

## Archiviazione video locale

![La sezione Archiviazione video locale: Formato file di registrazione MP4, Elimina automaticamente le registrazioni salvate disattivato, e Spazio massimo utilizzato 20 GB](https://docs.uavmatrix.com/it/img/mavcraft/settings/video-storage.webp)

- **Formato file di registrazione:** MP4 si riproduce ovunque e si può riprodurre insieme ai log di volo. MKV conserva ciò che è stato registrato se l'app o il computer si ferma a metà. Gli stream H.265 vengono sempre salvati come MKV.
- **Elimina automaticamente le registrazioni salvate:** quando è attivo, una nuova registrazione elimina le più vecchie quando la cartella supera lo **Spazio massimo utilizzato**.

Avvia una registrazione dal menu del tasto destro sul video.

Il video è spento finché non lo avvii. La [demo](https://docs.uavmatrix.com/it/mavcraft/connections/#demo) mostra una telecamera simulata.

Source: https://docs.uavmatrix.com/it/mavcraft/settings/video/
