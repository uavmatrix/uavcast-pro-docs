# Telecamere di rete (IP)

> Aggiungi a UAVcast-Pro una telecamera IP RTSP o un gimbal come SIYI, ViewPro, Hikvision, Dahua o Axis e invia il suo video H.264 o H.265 alle stazioni di controllo a terra senza ricodifica.

Una telecamera di rete è una telecamera IP o un gimbal che invia il suo video tramite Ethernet con RTSP: gimbal SIYI e ViewPro, telecamere termiche e telecamere di sorveglianza di Hikvision, Dahua, Axis e altre. UAVcast-Pro prende quel video e lo invia come qualsiasi altra telecamera: alla tua lista di stazioni di controllo a terra, sul collegamento diretto, all'anteprima dal vivo e al registratore. Può funzionare da sola, con [commutazione RC e doppio flusso](https://docs.uavmatrix.com/it/uavcast-pro/camera/multi-camera/), e accanto a una telecamera USB o CSI.

Il video H.264 e H.265 viene inoltrato così com'è. Il drone non lo decodifica né lo ricodifica, quindi aggiunge quasi nessun ritardo e quasi nessun carico della CPU.

Le telecamere di rete richiedono una versione di UAVcast-Pro v6.6.7 o più recente.

## Collegare la telecamera

Collega la telecamera alla porta Ethernet del drone, o a uno switch a cui è collegato anche il drone. Il drone e la telecamera devono avere indirizzi IP nella stessa sottorete. Una telecamera che ha un indirizzo IP fisso, come un gimbal SIYI su `192.168.144.25`, richiede che la porta Ethernet del drone abbia un indirizzo di quella sottorete, ad esempio `192.168.144.20`.

Su una scheda con NetworkManager (Raspberry Pi OS e la maggior parte degli altri sistemi), impostalo una sola volta via SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Il primo comando elenca i nomi delle connessioni. Negli altri due usa il nome che corrisponde a `eth0` o `end0`.

> **Solo per una porta Ethernet usata dalla telecamera**
>
> Questi comandi assegnano alla porta Ethernet un indirizzo fisso senza gateway. Se oggi raggiungi il drone o internet attraverso quella porta, perdi quella connessione. Con un modem 4G o il Wi-Fi per internet, non cambia nient'altro.

Verifica che il drone raggiunga la telecamera con `ping 192.168.144.25`.

## Aggiungere la telecamera

1. Vai su **Telecamera → Impostazioni telecamera**.
2. Clicca lo slot **CAM 1**, oppure **Aggiungi Telecamera** per una seconda telecamera, e scegli **Fotocamera di rete (RTSP)…**.
3. Scegli la telecamera in **Modello fotocamera**. Così si compila **Indirizzo fotocamera**. Per una telecamera IP, sostituisci `CAMERA-IP` con l'indirizzo IP della telecamera. Se la telecamera non è nell'elenco, scrivi l'indirizzo RTSP del manuale.
4. Se la telecamera chiede un accesso, inserisci **Nome utente** e **Password**.
5. Seleziona **Prova connessione**. Dopo qualche secondo vedi **La fotocamera risponde** con formato, dimensione e FPS, oppure cosa non va e cosa controllare.
6. Seleziona **Aggiungi fotocamera**.

![Finestra della fotocamera di rete con indirizzo della telecamera, nome utente, una password salvata e un test di connessione superato che mostra H.264, 1280×720 e 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Un test superato mostra cosa invia la telecamera. Il video H.264 di questa telecamera viene inoltrato così com'è.*

Lo stream parte da solo. Ogni telecamera di rete ha una sua riga sotto gli slot delle telecamere, con indirizzo, stato e cosa invia. **Modifica** riapre le impostazioni.

![Due telecamere di rete, Gimbal e Thermal, entrambe Live, con indirizzo, formato, dimensione e FPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Due telecamere di rete in doppio flusso. Il punto verde e Live indicano che la telecamera sta inviando.*

### Indirizzi delle telecamere

**Modello fotocamera** conosce questi indirizzi. Molte telecamere hanno uno stream principale a dimensione piena e un sottoflusso più piccolo. Via 4G il sottoflusso è spesso la scelta migliore.

| Telecamera | Indirizzo |
| --- | --- |
| SIYI A8 mini, ZR10 e altre | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termica), `/video2` (diurna) |
| ViewPro (serie T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (sottoflusso: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (sottoflusso: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (sottoflusso: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Sono gli indirizzi predefiniti dei produttori. Una telecamera con impostazioni cambiate o con altro firmware può usarne un altro: lo indica il manuale della telecamera o la sua pagina di impostazioni.

## Inoltrare o ricodificare

In **Video** scegli cosa fa il drone con il video della telecamera:

| Scelta | Cosa succede | Usala quando |
| --- | --- | --- |
| **Passa così com'è** (predefinito) | Il video va alle stazioni di controllo a terra esattamente come lo invia la telecamera. Ritardo minimo e carico CPU quasi nullo. | Quasi sempre. Imposta dimensione, FPS e bitrate nella telecamera stessa. |
| **Ricodifica sul drone** | Il drone decodifica il video e lo ricodifica in H.264 con la **Risoluzione**, il valore di **Seleziona FPS** e il **Bitrate** che scegli nella pagina Telecamera. Puoi anche capovolgere o ruotare l'immagine. Usa CPU e aggiunge un po' di ritardo. | Il bitrate della telecamera è troppo alto per il tuo collegamento e non puoi abbassarlo nella telecamera, oppure la stazione di controllo a terra non sa riprodurre H.265. |

Mentre una telecamera passa così com'è, nella pagina Telecamera sono nascoste le impostazioni **Risoluzione**, **Seleziona FPS** e **Bitrate**, insieme al capovolgimento e alla rotazione, perché il drone non cambia l'immagine. Tornano quando scegli **Ricodifica sul drone**.

Il video viene sempre ricodificato in due casi:

- La telecamera invia MJPEG. Il drone lo ricodifica allora in H.264. Se la telecamera può inviare H.264 o H.265, sceglilo nella telecamera per risparmiare CPU.
- Due telecamere con [commutazione RC](https://docs.uavmatrix.com/it/uavcast-pro/camera/multi-camera/). La commutazione richiede un'immagine comune. In doppio flusso ogni telecamera è inoltrata così com'è.

### Telecamere H.265

L'H.265 viene inoltrato come H.265, quindi il ricevitore deve aspettarselo:

- **MavCraft GCS** riproduce H.264 e H.265 sulla stessa porta. Non c'è nulla da cambiare.
- **QGroundControl**: imposta **Source** su **UDP h.265 Video Stream** invece di **UDP h.264 Video Stream**. Vedi [QGroundControl](https://docs.uavmatrix.com/it/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: fai clic destro sull'HUD, scegli **Video → Set GStreamer Source** e incolla questa pipeline. Vedi [Mission Planner](https://docs.uavmatrix.com/it/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Alcuni browser non riescono a riprodurre H.265. L'anteprima dal vivo resta nera e la pagina Telecamera lo segnala. Le stazioni di controllo a terra ricevono comunque il video. Le registrazioni di una telecamera H.265 sono file H.265: riproducile con VLC se il browser non ci riesce.

## Altre impostazioni

| Impostazione | Predefinito | Valori | Note |
| --- | --- | --- | --- |
| **Nome** | Vuoto | Testo libero | Mostrato sullo slot della telecamera e nell'anteprima, ad esempio *Gimbal*. |
| **Connessione** | **Automatica (UDP, poi TCP)** | Automatica, **UDP (ritardo minimo)**, **TCP (nessun pacchetto perso)** | Come il drone riceve il video dalla telecamera. Scegli TCP quando l'immagine si spezza tra telecamera e drone. |
| **Buffer** | **Nessuno (ritardo minimo)** | Nessuno, 100 ms, 300 ms, 1000 ms | Leviga una telecamera che balbetta. Aggiunge altrettanto ritardo. |

## Quando la telecamera non risponde

Il drone attende una telecamera di rete invece di fermarsi. All'avvio avvia lo stream appena la telecamera risponde, e se una telecamera si disconnette in volo si ricollega da sola. In doppio flusso e con commutazione RC l'altra telecamera continua a trasmettere nel frattempo. La riga della telecamera mostra il motivo:

| Messaggio | Cosa controllare |
| --- | --- |
| **Nessuna risposta da** l'indirizzo della telecamera | Il cavo, l'alimentazione della telecamera e che il drone abbia un indirizzo nella stessa sottorete della telecamera. Vedi [Collegare la telecamera](https://docs.uavmatrix.com/it/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **La fotocamera ha rifiutato l'accesso** | Il nome utente e la password. |
| **La fotocamera risponde, ma non ha video a questo indirizzo** | La parte dell'indirizzo dopo l'indirizzo IP. Cambia da modello a modello. |
| **La fotocamera ha risposto, ma il video non è arrivato in tempo** | Riprova. Se succede ancora, imposta **Connessione** su TCP. |
| **La fotocamera invia un formato video non utilizzabile** | Imposta la telecamera su H.264 o H.265 nelle sue impostazioni. |
| **La fotocamera ha smesso di inviare** | Il cavo e l'alimentazione della telecamera. |

## La password

La password della telecamera è salvata solo sul drone. Non viene mai rinviata al browser né scritta nei log, quindi non si può leggere in seguito dall'interfaccia web. Per cambiarla apri **Modifica** e scrivi quella nuova. Un campo vuoto mantiene la password salvata, e **Rimuovi** la cancella.

## Limiti

- L'audio di una telecamera di rete non viene inoltrato. Per l'audio aggiungi un microfono sul drone: vedi [Audio](https://docs.uavmatrix.com/it/uavcast-pro/camera/audio/).
- Le telecamere non vengono trovate automaticamente. Inserisci l'indirizzo o scegli il modello di telecamera.
- Solo telecamere RTSP. Per una telecamera che invia altro, usa una [pipeline personalizzata](https://docs.uavmatrix.com/it/uavcast-pro/camera/custom-pipeline/).

## Correlati

- [Impostazioni telecamera](https://docs.uavmatrix.com/it/uavcast-pro/camera/)
- [Due telecamere: commutazione RC e doppio flusso](https://docs.uavmatrix.com/it/uavcast-pro/camera/multi-camera/)
- [Registrazioni e revisione del volo](https://docs.uavmatrix.com/it/uavcast-pro/camera/recordings/)
- [Nessun video in QGroundControl o Mission Planner](https://docs.uavmatrix.com/it/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/it/uavcast-pro/camera/network-camera/
