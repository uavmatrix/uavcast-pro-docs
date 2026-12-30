# Vai in diretta

> Dove trovare la chiave di streaming di YouTube, dove incollarla in MavCraft GCS e come andare in diretta con l'HUD sopra il video. Anche Twitch, Facebook, qualsiasi server RTMP e SRT.

**Vai in diretta** invia il video del drone, con l'HUD disegnato sopra, direttamente da MavCraft a YouTube, Twitch, Facebook, al tuo server o a un ricevitore broadcast. Non ti servono OBS né altri programmi.

Apri la scheda **Video** sul bordo destro e apri la sezione **Vai in diretta**.

## Trasmetti su YouTube

Ti serve una sola cosa da YouTube: la tua **chiave di streaming**. Dice a YouTube a quale canale appartiene il video.

### 1. Copia la chiave di streaming

*Illustrazione di YouTube Studio: 1 il pulsante Create in alto a destra con Go live nel suo menu, 2 Stream nel menu a sinistra, 3 il campo Stream key con accanto il pulsante Copy.*

*Illustrazione Dove si trova la chiave di streaming in YouTube Studio.*

1. In MavCraft, clicca **Apri YouTube Studio** nella sezione Vai in diretta, e accedi al tuo canale.
2. Clicca **Crea** in alto a destra, poi **Vai in diretta**.
3. Clicca **Stream** nel menu a sinistra. La prima volta, clicca **Crea stream** e dagli un titolo.
4. Accanto a **Chiave di streaming**, clicca **Copia**.

Non ti serve l'URL dello stream in quella pagina. MavCraft conosce già l'indirizzo di YouTube e invia il video cifrato.

> **Prima volta su questo canale?**
>
> YouTube può impiegare **fino a 24 ore** per attivare la trasmissione in diretta, e il canale deve essere verificato. Fallo il giorno prima di quando ti serve. Vedi [Come iniziare con la trasmissione in diretta](https://support.google.com/youtube/answer/2474026) nella Guida di YouTube.

### 2. Incollala in MavCraft e vai in diretta

![La sezione Vai in diretta con cinque segni numerati: Trasmetti su impostato su YouTube, il campo Chiave di streaming riempito di puntini, Invia impostato su Video + HUD, il bitrate e il pulsante arancione Vai in diretta](https://docs.uavmatrix.com/it/img/mavcraft/settings/golive-youtube.webp)

1. Imposta **Trasmetti su** su **YouTube**.
2. Incolla la chiave in **Chiave di streaming** e premi **Invio**. Viene salvata nel portachiavi di questo computer, quindi lo fai una sola volta.
3. Scegli cosa inviare, in **Invia**. **Video + HUD** è la scelta più comune.
4. Per la prima prova lascia dimensione e bitrate come sono. Vedi [Qualità video](https://docs.uavmatrix.com/it/mavcraft/settings/go-live/#quality).
5. Clicca **Vai in diretta**.

### 3. Verifica che sei in diretta

![La parte bassa della sezione Vai in diretta durante la trasmissione: un pulsante Interrompi streaming e una riga con un puntino rosso, In diretta, 1280×720, 30 fps, 4.1 Mbit/s, codificatore GPU, audio attivo](https://docs.uavmatrix.com/it/img/mavcraft/settings/golive-live.webp)

La riga sotto il pulsante mostra **In diretta** quando YouTube ha accettato il video. Ci vogliono alcuni secondi.

Un'etichetta rossa **LIVE** con il tempo in onda resta nella barra in alto su ogni pagina, così non dimentichi che sei in onda. Cliccala per tornare a queste impostazioni.

![L&#39;etichetta LIVE con il tempo in onda nella barra in alto](data:image/webp;base64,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)

YouTube Studio mostra l'immagine qualche secondo dopo. Se **Avvio automatico** è disattivato per il tuo stream, premi anche **Vai in diretta** in YouTube Studio.

Quando hai finito, clicca **Interrompi streaming** in MavCraft.

> **Prova prima in privato**
>
> Prima di una prova, imposta lo stream su **Privato** o **Non in elenco** in YouTube Studio. Gli spettatori vedono tutto ciò che mostra l'HUD.

> **Tieni segreta la chiave di streaming**
>
> Chiunque abbia la tua chiave può trasmettere sul tuo canale. MavCraft non mostra mai una chiave salvata, e non viene mai scritta nei file di impostazioni o nei log. Se una chiave è trapelata, per esempio in uno screenshot, clicca **Reimposta** accanto a essa in YouTube Studio e incolla la nuova in MavCraft.

## Twitch, Facebook e altri server RTMP

![La sezione Vai in diretta con Trasmetti su impostato su RTMP, un indirizzo del server che inizia con rtmps://live.example.com/app e una chiave di streaming mostrata come puntini](https://docs.uavmatrix.com/it/img/mavcraft/settings/golive-rtmp.webp)

1. Imposta **Trasmetti su** su **RTMP**.
2. Scrivi l'indirizzo del **Server** dalla tabella qui sotto.
3. Incolla la **Chiave di streaming** e premi **Invio**.
4. Clicca **Vai in diretta**.

Se ti è stato dato un unico indirizzo lungo con la chiave alla fine, incollalo tutto in **Server**. MavCraft sposta la chiave nel suo campo.

| Servizio | Server | Dove trovare la chiave |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Impostazioni › Stream, **Chiave di streaming primaria** |
| Facebook | L'**URL del server** mostrato accanto alla chiave | Live Producer › Software di streaming |
| Vimeo, Wowza e altri | L'indirizzo RTMP o RTMPS nelle impostazioni dell'evento | La stessa pagina |
| Il tuo server MediaMTX o nginx-rtmp | `rtmp://192.168.1.10/live` | Un nome a piacere, per esempio `drone` |

Scegli un indirizzo che inizia con `rtmps://` quando il servizio lo offre. Il video viene così cifrato durante il percorso.

## SRT, per una sala di comando o un broadcaster

SRT reinvia il video perso, quindi regge meglio di RTMP una rete scarsa. Usalo quando il ricevitore lo richiede.

![La sezione Vai in diretta con Trasmetti su impostato su SRT: server 203.0.113.5:9000, ID stream e passphrase mostrati come puntini, e una latenza di 200 ms](https://docs.uavmatrix.com/it/img/mavcraft/settings/golive-srt.webp)

1. Imposta **Trasmetti su** su **SRT**.
2. In **Server**, scrivi l'host e la porta del ricevitore, per esempio `203.0.113.5:9000`.
3. Compila **Stream ID** e **Passphrase** se ti sono stati dati. Una passphrase ha da 10 a 79 caratteri e cifra lo stream.
4. Imposta la **Latenza**. Usa circa quattro volte il tempo di andata e ritorno verso il ricevitore, e di più su una rete scarsa. 200 ms è un buon punto di partenza.
5. Clicca **Vai in diretta**.

Puoi anche incollare un intero indirizzo SRT in **Server**. MavCraft compila gli altri campi a partire da esso:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Per fare una prova con [MediaMTX](https://mediamtx.org/) sulla tua rete, usa il server `192.168.1.10:8890` e lo stream ID `publish:drone`. Poi apri `http://192.168.1.10:8888/drone` in un browser per guardare.

## Qualità video

| La tua connessione internet | Dimensione | Frequenza fotogrammi | Bitrate |
| --- | --- | --- | --- |
| 4G debole, circa 3 Mbit/s in upload | 480p | 25 | 1500 kbit/s |
| 4G o 5G normale, 6 Mbit/s in upload o più | 720p | 30 | 4000 kbit/s (predefinito) |
| Veloce, 12 Mbit/s in upload o più | 1080p | 30 | 8000 kbit/s |

Sono buoni punti di partenza. La velocità di upload dovrebbe essere circa una volta e mezza il bitrate, perché una connessione non è mai costante. YouTube ha una propria lista di [bitrate consigliati](https://support.google.com/youtube/answer/2853702).

- **Invia:** **Video + HUD** disegna gli strumenti sul video. **Solo HUD** invia gli strumenti senza l'immagine della fotocamera. **Solo video** inoltra il flusso della fotocamera così com'è, e usa quasi nessuna CPU.
- **HUD:** strumenti **Completo** o **Minimo** nello stream. Non cambia il tuo schermo.
- **Audio:** invia l'audio del video principale, anche quando le tue casse sono spente. Puoi cambiarlo mentre sei in diretta.

Le altre impostazioni sono bloccate mentre sei in diretta. Interrompi lo stream per modificarle.

## Se non funziona

| Messaggio | Cosa fare |
| --- | --- |
| **In attesa del video** | Il video principale non è ancora in riproduzione. Avvialo da [Video › Sorgente](https://docs.uavmatrix.com/it/mavcraft/settings/video/#source). |
| **Il server ha rifiutato la trasmissione. Controlla la chiave di streaming** | Copia di nuovo la chiave. Assicurati che sia la chiave di questo canale e che non sia stata reimpostata. |
| **Il server continua a chiudere la connessione** | La chiave è sbagliata, oppure la trasmissione in diretta non è ancora attiva per il canale. |
| **Il nome del server non è stato trovato** o **Impossibile raggiungere il server** | Controlla l'indirizzo del server e la connessione internet di questo computer. Alcune reti aziendali bloccano la porta 1935 (RTMP). Prova un indirizzo `rtmps://`. |
| **La connessione internet non regge** | Abbassa il **Bitrate**, poi la **Dimensione**. |
| **Questo computer non riesce a elaborare lo stream abbastanza in fretta** | Abbassa la **Dimensione** o la **Frequenza fotogrammi**, oppure usa **Solo video**. |
| **Il ricevitore non risponde** (SRT) | Controlla l'indirizzo, e che il ricevitore sia avviato e in ascolto su quella porta UDP. |
| **Passphrase errata, oppure solo un lato ne usa una** (SRT) | Scrivi la stessa passphrase su entrambi i lati, oppure lasciala vuota su entrambi. |
| **Riconnessione** | La connessione è caduta. MavCraft continua a riprovare da solo. |

Quando trasmetti la [demo](https://docs.uavmatrix.com/it/mavcraft/connections/#demo), l'HUD riporta la scritta **DEMO**, così nessuno la scambia per un volo reale.

Per inviare l'immagine a un programma della tua rete, vedi [Uscita HUD](https://docs.uavmatrix.com/it/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/it/mavcraft/settings/go-live/
