# Audio

> Aggiungi suono da un microfono USB o dal microfono integrato di una webcam all'anteprima dal vivo di UAVcast-Pro e invialo alle stazioni di controllo a terra come flusso RTP/Opus sulla Porta Video + 2.

UAVcast-Pro può aggiungere suono da un microfono USB o dal microfono integrato di una telecamera USB. L'audio viene codificato in Opus, che richiede poca CPU e poca banda. Viene sempre riprodotto nell'anteprima dal vivo e puoi anche inviarlo alle stazioni di controllo a terra come flusso RTP separato. Lo trovi nella scheda **Audio** in **Telecamera → Impostazioni telecamera**.

## Attivare l'audio

1. Collega un microfono USB oppure usa una webcam con microfono integrato.
2. In **Telecamera → Impostazioni telecamera**, attiva **Audio**.
3. Lascia **Dispositivo audio** su **Automatico (microfono della telecamera, se presente)**, oppure scegline uno. Usa **Tono di prova (non serve microfono)** per verificare il percorso senza microfono.
4. Osserva l'indicatore. **Audio attivo** con un misuratore di livello in movimento significa che il suono viene acquisito.
5. In **Anteprima dal Vivo**, attiva il suono nel player. I browser avviano l'anteprima senza audio.

![Scheda Audio nella pagina Telecamera con l'interruttore Audio disattivato e lo stato Audio disattivato](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Telecamera → Audio, disattivato. Attivalo per scegliere il microfono e il bitrate.*

Un microfono che non funziona non interrompe mai il video. L'indicatore mostra invece **Errore audio** con il motivo.

## Inviare l'audio alle stazioni di controllo a terra

Attiva **Invia audio alle stazioni di terra**. UAVcast-Pro invia poi un flusso RTP/Opus separato a ogni stazione di controllo a terra che riceve il video, sulla **Porta Video + 2** di quella destinazione. Con la porta video predefinita è `5602`. Due destinazioni sullo stesso computer devono quindi avere porte video distanti almeno 3, ad esempio `5600` e `5603`.

QGroundControl e Mission Planner ignorano l'audio. Riproducilo con GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Il flusso è Opus a 48 kHz, con tipo di payload RTP 97. VLC può riprodurlo con un file SDP che descrive questi valori.

## Scegliere Opus o AAC

> **note**
>
> L'impostazione **Formato** richiede UAVcast-Pro v6.6.5 o successiva.

**Formato** stabilisce come viene codificato l'audio. Lascia **Opus**, a meno che chi lo riceve non lo supporti. Molti server di streaming non supportano Opus: in quel caso scegli **AAC**. Aggiunge un leggero ritardo in più.

I server di streaming ricevono immagine e audio in un unico stream via RTSP. Questo comando inoltra il video H.264 e l'audio AAC a un server RTMP senza ricodificarli:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Con l'invio dell'audio alle stazioni di controllo a terra attivo, AAC usa la stessa porta di Opus, con payload type 98. Riproducilo con GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

- MavCraft riproduce entrambi i formati. Aggiornalo prima: le versioni precedenti non riconoscono AAC via UDP o tramite il collegamento diretto.
- L'anteprima nella pagina Camera ha l'audio con entrambi i formati. La pagina del server multimediale sulla porta 8889 è muta con AAC.

## Riferimento impostazioni

| Impostazione | Predefinito | Valori | Note |
| --- | --- | --- | --- |
| **Audio** | Disattivato | Attivo, disattivato | Modificare una qualsiasi impostazione audio riavvia il servizio della telecamera. |
| **Dispositivo audio** | **Automatico (microfono della telecamera, se presente)** | Automatico, dispositivi di acquisizione rilevati, **Tono di prova (non serve microfono)** | Un dispositivo salvato che viene scollegato appare come *(non connesso)*. |
| **Formato** | **Opus** | Opus, AAC | AAC è per server di streaming e lettori senza supporto Opus. Richiede la v6.6.5 o successiva. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps bastano per il parlato e il rumore del motore. |
| **Invia audio alle stazioni di terra** | Disattivato | Attivo, disattivato | RTP/Opus su Porta Video + 2 per ogni destinazione con video attivo. |

## Risoluzione dei problemi

- *No audio capture device found*: collega un microfono USB o una telecamera con microfono integrato. Sul drone, `arecord -l` elenca i dispositivi di acquisizione.
- **No signal**: il dispositivo è aperto ma silenzioso. Controlla l'interruttore di muto del microfono oppure prova **Tono di prova**.
- Audio presente nell'anteprima ma non sulla stazione di controllo a terra: verifica che **Invia audio alle stazioni di terra** sia attivo, che la destinazione abbia **Attiva Video** attivo e che il tuo ricevitore ascolti sulla Porta Video + 2.

Source: https://docs.uavmatrix.com/it/uavcast-pro/camera/audio/
