# Registro delle modifiche

> Cosa è cambiato in ogni rilascio di UAVcast-Pro v6, dalla riscrittura in Rust della v6.0.0 alla registrazione, alla revisione dei voli, all'audio, all'RTK tramite NTRIP e a Fleet Manager.

Tutti i rilasci di UAVcast-Pro v6, dal più recente. Aggiorna da **Applicazione → Aggiorna Applicazione**, oppure esegui di nuovo l'installer.

## v6.6.7 (30 dic 2026)

**Novità**

- **Telecamere di rete (IP)**: una telecamera IP o un gimbal che invia RTSP, sulla porta Ethernet del drone o dietro uno switch, si può ora aggiungere come qualsiasi altra telecamera. In **Telecamera → Impostazioni telecamera**, entrambi gli slot offrono **Fotocamera di rete (RTSP)…**. La finestra compila l'indirizzo per le telecamere SIYI, ViewPro, Hikvision, Dahua, Axis e altre, e **Prova connessione** mostra cosa invia la telecamera, oppure cosa non va e cosa controllare. Una telecamera di rete usa la lista delle stazioni di terra, il collegamento diretto, l'anteprima live, la registrazione, il doppio flusso e la commutazione RC, cioè il passaggio tra due telecamere con un interruttore sul radiocomando, e funziona insieme a una telecamera USB o CSI. Il video H.264 e H.265 passa così com'è, senza ricodifica sul drone. Le impostazioni dell'immagine che in quel caso non servono sono nascoste, e **Ricodifica sul drone** le fa tornare. Il drone attende la telecamera all'avvio e si riconnette da solo. La pagina Telecamera mostra lo stato di ogni telecamera di rete e il motivo per cui non invia. La password della telecamera resta sul drone e non viene più mostrata. L'audio di una telecamera di rete non viene ancora trasmesso. Vedi [Telecamere di rete (IP)](https://docs.uavmatrix.com/it/uavcast-pro/camera/network-camera/).

**Miglioramenti**

- **Pagina Gestione flotta**: la pagina è stata ricostruita attorno a un solo compito: collegare il drone a Fleet Manager. Il codice resta dopo il ricaricamento della pagina, indica quando è scaduto e apre Fleet Manager con il codice già inserito. **Connesso** ora significa che Fleet Manager riceve davvero il segnale del drone, non solo che il drone è accoppiato. Vedi [Accoppiamento Fleet Management](https://docs.uavmatrix.com/it/uavcast-pro/fleet-pairing/).

**Correzioni**

- Dopo un'interruzione di internet il drone poteva smettere di inviare dati a Fleet Manager fino al riavvio. Ora riprende da solo quando internet torna disponibile.

## v6.6.6 (25 dic 2026)

**Novità**

- **36 lingue**: UAVcast-Pro è ora disponibile in 36 lingue invece di 10. Le nuove sono arabo, bulgaro, ceco, coreano, croato, danese, ebraico, filippino, finlandese, francese, giapponese, greco, hindi, indonesiano, lituano, malese, norvegese, rumeno, serbo, slovacco, svedese, tedesco, thailandese, ucraino, ungherese e vietnamita. Sono stati tradotti anche i testi che nelle altre lingue erano ancora in inglese, come quelli della pagina Gestione flotta. Date e numeri seguono la lingua scelta, e arabo ed ebraico sono disposti da destra a sinistra. Alcuni messaggi inviati dal drone stesso, per esempio il motivo per cui il collegamento al controllore di volo non è riuscito, sono ancora in inglese.
- **Nuovo menu delle lingue**: la pagina di accesso, il menu utente e la pagina Applicazione usano ora lo stesso menu, con una bandiera accanto a ogni lingua e un campo di ricerca. La lingua che avevi già scelto viene mantenuta.

**Miglioramenti**

- I testi lunghi non spingono più pulsanti e campi fuori dalla vista nelle pagine di telecamera, controllore di volo, NTRIP, gestione flotta, stazioni di terra e mappa di volo. Sul telefono ora si possono raggiungere gli strumenti della mappa di volo che restavano fuori dallo schermo.
- La pagina Applicazione propone un aggiornamento solo quando è più recente della versione installata. A un drone con una beta non viene più proposta come aggiornamento una versione stabile più vecchia.

**Correzioni**

- **Un microfono perso toglie l'audio solo alla propria telecamera**: nel doppio flusso, scollegare una telecamera toglieva l'audio a entrambe e interrompeva l'immagine dell'altra, e l'audio restava spento fino al riavvio successivo. Ora l'altra telecamera mantiene immagine e audio, e il microfono perso torna da solo quando viene ricollegato. La pagina Telecamera mostra l'errore audio solo per la telecamera che ha perso il microfono.
- Quando il drone non riusciva a raggiungere il server degli aggiornamenti, la pagina Applicazione diceva che avevi l'ultima versione. Ora dice **Impossibile verificare gli aggiornamenti**, con un pulsante **Riprova**.

## v6.6.5 (22 dic 2026)

**Novità**

- **Audio AAC**: la sezione Audio della pagina Camera ha una nuova impostazione **Formato**, **Opus** (predefinito) o **AAC**, per la telecamera 1 e la telecamera 2. Scegli AAC quando un server di streaming o un lettore non supporta Opus. Un server RTMP può così ricevere l'immagine e l'audio RTSP del drone senza ricodificarli. AAC viene usato anche nelle registrazioni e nell'audio inviato alle stazioni di terra, e aggiunge un ritardo leggermente maggiore rispetto a Opus. L'anteprima dal vivo ha l'audio con entrambi i formati. MavCraft deve essere aggiornato per riprodurre AAC. Vedi [Scegliere Opus o AAC](https://docs.uavmatrix.com/it/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 dic 2026)

**Novità**

- **Audio della telecamera tramite il collegamento diretto**: quando l'audio di una telecamera è attivo e anche **Direct link** è attivo, MavCraft ora riceve anche l'audio, persino con **Send audio to ground stations** disattivato. MavCraft lo riproduce quando attivi l'audio di quel video. Solo le stazioni di terra approvate per il video ricevono l'audio.
- **Audio per la telecamera 2**: nel doppio flusso, la sezione Audio ora ha **Audio with camera 1** e **Audio with camera 2**. La telecamera 2 può usare il proprio microfono, un altro dispositivo di acquisizione, il tono di prova o **Same audio as camera 1**. Il suo audio si sente nell'anteprima della telecamera 2 e va a ogni stazione di terra sulla porta video della telecamera 2 + 2 (5603 di default). Ogni anteprima mostra il proprio livello audio.
- **Capovolgimento e rotazione per entrambe le telecamere** in modalità commutatore (due telecamere, ne viene inviata una alla volta): la pagina Camera elenca le impostazioni di entrambe, con un'etichetta **LIVE** su quella inviata, così la telecamera 2 si può capovolgere senza passare prima a lei.
- **Ogni pagina nella tua lingua**: circa 530 testi per lingua erano ancora in inglese (telecamera, dashboard, controllore di volo, stazioni di terra, VPN, pagina Application e accesso). Ora sono tradotti in tutte e dieci le lingue, come i nomi, le descrizioni e le finestre di conferma delle modalità di volo sulla mappa di volo. Dopo un aggiornamento il browser carica subito le nuove traduzioni.

**Miglioramenti**

- **Gli aggiornamenti non bloccano più la pagina**: la schermata di aggiornamento restava ferma su "Stopping UAVcast services..." (14%) fino alla fine dell'installazione, e un'installazione fallita lasciava giù la pagina web e il collegamento al controllore di volo. Ora tutto continua a funzionare durante l'installazione, e ogni servizio si riavvia una volta sulla nuova versione alla fine, quindi telemetria e video si fermano solo per qualche secondo. L'avanzamento si riallinea se la pagina ne ha perso una parte.
- **Nessuna telecamera collegata**: il servizio telecamera ora attende una telecamera invece di riavviarsi ogni 10 secondi, così la pagina Camera e la dashboard non alternano più tra **LIVE** e fermo. La pagina Camera indica **Waiting for a camera**, la dashboard mostra **No camera found** e lo streaming parte da solo quando si collega una telecamera.
- **Dashboard**: niente più falso **Link stopped** con **1 problem** nei primi secondi dopo l'apertura con il controllore di volo collegato. Il tempo di attività è mostrato nella tua lingua, come "1 h 44 min" invece di "0 days 1 hours 44 minutes". Il nome della CPU non ripete più il produttore ("Intel Intel(R) …").
- **Modalità di volo**: ArduPlane ora elenca **Manual** e **Training**, ArduSub elenca **Manual**, e i decacotteri hanno un elenco di modalità.
- **Reti**: quando **Interfaces for streaming** è vuoto, la pagina spiega perché: NetworkManager non controlla nessuna interfaccia su questa scheda, quindi video e telemetria usano la rotta predefinita del sistema.
- Gli **Action Logs** della pagina Flight Controller non si riempiono più di messaggi sul file della missione ogni volta che si apre la mappa di volo.
- L'installer non si ferma più al primo passo sui sistemi senza il comando `ping`.

**Correzioni**

- ArduPilot mostrava "No ap_message for mavlink id (252)" a ogni connessione, e il messaggio arrivava a tutte le stazioni di terra. UAVcast-Pro non richiede più flussi che ArduPilot non ha.
- **RTL** su un sottomarino veniva sempre rifiutato; ora passa alla modalità Surface. **Loiter Unl** su un rover veniva sempre rifiutato; ora passa alla modalità Loiter.
- HDOP e VDOP erano mostrati 100 volte più grandi (per esempio 121.00 invece di 1.21), e la scheda della mappa indicava l'HDOP in metri.
- Altitudine e velocità di salita a terra potevano mostrare "-0.0".
- Sugli aerei, il riquadro della velocità nell'HUD non era sulla linea centrale e "GS" veniva disegnato sopra la scala.
- Il controllo della connessione al controllore di volo mostrava il nome della porta due volte, per esempio "Hardware UART (ttyS0) (ttyS0)".
- Il link ai **dispositivi supportati** nella pagina Modem non faceva nulla, e i campi PPP erano troppo stretti.

## v6.6.3 (17 dic 2026)

**Miglioramenti**

- **Il doppio flusso continua se una telecamera si scollega**: con due telecamere USB, scollegarne una (o un connettore allentato in volo) fermava entrambe, e la prima tornava solo dopo aver rimosso a mano la seconda. Ora si ferma solo la telecamera persa. L'altra continua a trasmettere a tutte le stazioni di terra e alla sua anteprima, e l'audio non si interrompe. La telecamera persa torna da sola quando viene ricollegata, anche se ricompare come un altro dispositivo `/dev/video`. Una telecamera assente o che non si apre all'avvio non impedisce più all'altra di partire.
- **Elenco telecamere sempre aggiornato**: l'elenco delle telecamere nella pagina Camera si aggiorna quando apri un menu telecamera e ogni 15 secondi, così una telecamera collegata dopo compare in **Add camera**.
- **Capovolgimento per telecamere USB**: **Horizontal Flip** e **Vertical Flip** sono ora nella pagina Camera (e nelle impostazioni del doppio flusso) anche per le telecamere USB, non solo per quelle Raspberry Pi. Se l'immagine è speculare e il testo si legge al contrario, attiva **Horizontal Flip**.
- **Rotazione più chiara**: i pulsanti **Rotation** ora dicono come è montata la telecamera, vista da dietro: **Upright**, **Turned right**, **Upside down** o **Turned left**, con un piccolo disegno. Il video viene raddrizzato.

**Correzioni**

- Con l'elaborazione video hardware (GPU), la rotazione andava persa se era attivo anche un capovolgimento, quindi 180° più **Horizontal Flip** dava solo il capovolgimento. Ora si applicano entrambi, come con l'elaborazione software.

## v6.6.2 (14 dic 2026)

**Correzioni**

- **Anteprima su Raspberry Pi**: l'anteprima della pagina Camera su Raspberry Pi e altre schede arm64 mostrava "could not load reader.js" e non riproduceva nulla. Ora funziona di nuovo, e l'anteprima riprova da sola se il player non si carica subito, anche in una finestra che aveva in cache il vecchio errore.
- **Video fluido dalle telecamere USB con Frame rate su Auto**: Auto poteva scegliere una modalità non compressa che la telecamera offre solo a 5 fps (comune a 1080p su USB 2.0), quindi il video scattava e si bloccava per alcuni secondi dopo ogni pacchetto perso. Ora Auto usa MJPEG alla stessa risoluzione, alla frequenza migliore fino a 30 fps, e invia un fotogramma chiave ogni secondo così l'immagine si riprende in fretta.
- **Diagnostica live** nella pagina Camera mostra il bitrate reale e lo stato di invio di ogni stazione di terra. Prima le stazioni potevano mostrare circa 1 kbit/s e **Not sending** mentre il video veniva inviato.

## v6.6.1 (13 dic 2026)

**Novità**

- **Aggiornamenti firmati**: ogni aggiornamento di UAVcast-Pro è ora firmato da UAVmatrix, e il drone verifica la firma prima di rimuovere o estrarre qualsiasi cosa. Un aggiornamento che non supera la verifica, o creato per un altro canale, tipo di scheda o versione, viene rifiutato e il drone continua con la versione che ha. Anche il comando di installazione verifica la firma.

**Miglioramenti**

- Quando un aggiornamento non riesce, la pagina Application ora dice perché: il download non è riuscito, il pacchetto non ha superato la verifica della firma oppure l'installazione si è fermata a metà.

## v6.6.0 (11 dic 2026)

**Novità**

- **Direct link**: vola con MavCraft via 4G/5G da qualsiasi luogo, senza VPN da configurare. Attivalo in **Stazioni di Controllo a Terra → Direct link**, incolla il **Connect ID** del drone in MavCraft, poi approva la stazione di terra digitando il codice a sei cifre che mostra. Il collegamento è cifrato end-to-end (con scambio di chiavi post-quantistico) e passa direttamente da punto a punto; il server UAVmatrix si limita a mettere in contatto i due estremi e inoltra il traffico quando un percorso diretto è bloccato. Attivarlo richiede un account amministratore, e il collegamento resta disattivato su un drone che non ne ha uno.
- **Stazioni di Controllo a Terra** riprogettate: destinazioni IP in un'unica tabella con un interruttore on/off per riga, e un pannello laterale per aggiungerne o modificarne una con preset per Mission Planner, QGroundControl e MavCraft. **Quale mi serve?** apre un diagramma animato che spiega le destinazioni IP e Direct link.
- **Dashboard** riprogettata come percorso di collegamento in tempo reale: controllore di volo e telecamera, questo dispositivo, ogni rete (cellulare, Ethernet, Wi-Fi, VPN), poi stazioni di terra e RTK, con lo stato di ciascuno e il flusso tra loro. Sotto compaiono il traffico di rete per interfaccia, la memoria e lo spazio di archiviazione.
- **Interfacce per lo streaming** nella pagina Reti: scegli l'ordine di Ethernet, Wi-Fi e cellulare, disattiva un'interfaccia e usa **Failover automatico** per saltare un'interfaccia senza internet. Senza un ordine salvato, Ethernet e il modem ora hanno la precedenza sul Wi-Fi, così lo stream non resta più sul Wi-Fi di casa quando si collega un modem.
- **VPN** ha una pagina dedicata in **Reti → VPN**, con una configurazione in 3 passaggi per ZeroTier o Tailscale e l'indirizzo VPN del drone con un pulsante di copia.
- Pagina **Telecamera** riprogettata: tutte le impostazioni in un unico elenco, con l'anteprima dal vivo, lo stato dello stream e la destinazione del video fissati a destra.
- **Codifica video hardware**: la telecamera codifica in H.264 sulla GPU o sul codificatore video della scheda, quando disponibile (VA-API Intel/AMD, NVIDIA, Jetson, Rockchip, telecamere USB su Raspberry Pi 4 e altri codificatori V4L2), con un notevole risparmio di CPU. UAVcast-Pro verifica che il codificatore tenga il passo con il frame rate e altrimenti ripiega sul software. Si sceglie con la nuova impostazione **Encoder**; la pagina Telecamera indica quale è in uso e perché.
- **Diagnostica dal vivo** nella pagina Telecamera: CPU della telecamera, frame rate e bitrate rispetto alle impostazioni, cosa invia la telecamera, frame scartati, il codificatore in uso e lo stato di invio di ciascuna stazione di terra.
- Player di **Anteprima dal vivo** con ritardo ridotto: mostra il ritardo attuale e si riallinea da solo quando resta indietro.
- **Nome scheda**: assegna un nome a ogni drone in **Applicazione → Nome scheda**. Il nome compare nella barra superiore e nella scheda del browser, e viene inviato a Fleet Manager e MavCraft.
- Pagina **Applicazione** riprogettata, con messaggi di licenza chiari: ogni problema (chiave sconosciuta, tutti i droni in uso, scaduta, senza internet) spiega cosa è successo e offre il pulsante che lo risolve. **Cambia chiave** parte dalla chiave completa attuale (solo amministratori).
- Nuova **pagina di accesso**: Tab passa direttamente dal nome utente alla password, **Alt+F8** mostra o nasconde la password, e una nuova installazione chiede di creare l'account amministratore.
- **Mappa di Volo**: ogni veicolo ha un'icona per il proprio telaio (quad, esa, octo, elicottero, aereo, VTOL, rover, barca, sub e altri), e un veicolo che perde il collegamento viene oscurato nella sua ultima posizione e contrassegnato come **Nessun collegamento**.

**Miglioramenti**

- La **telecamera si avvia da sola** dopo un riavvio o un aggiornamento. **Stop** resta memorizzato finché non premi **Start**, e le modifiche alle impostazioni della telecamera si applicano senza riavvio manuale.
- Una stazione di terra lenta non può più bloccare il video delle altre né l'anteprima dal vivo.
- **Telecamere USB**: le modalità che la telecamera offre solo come MJPEG ora funzionano, e si possono scegliere 5, 10 e 15 fps.
- **Controllori di volo su cavi USB-seriale** (FTDI, CP210x, CH340, PL2303) funzionano in modo più affidabile: l'installer impedisce al gestore modem e ai driver braille di occuparli e imposta una latenza FTDI più bassa. Sui computer x86, **Serial Auto** prova prima i cavi USB-seriale, e le porte seriali vuote non vengono più proposte.
- UAVcast-Pro ora gira **interamente in Rust** sul drone (senza Node.js, Redis o Python), e il download è circa 25 MB più leggero.
- Nuovo aspetto dell'installer nel terminale: un elenco di passaggi con avanzamento, un riepilogo con l'indirizzo web alla fine e una chiara scheda di errore se qualcosa non riesce.
- Tornare a una versione precedente, dalla pagina Applicazione o con l'installer, funziona di nuovo.
- I pulsanti **Copia** funzionano quando UAVcast-Pro è aperto via `http://` semplice. Se il browser blocca ancora la copia, il testo viene selezionato per te.
- L'impostazione **Lingua** non risulta più vuota su una nuova installazione quando la lingua del browser non è tra le dieci supportate.
- Il file di diagnostica nei download dei log include più dettagli su sistema, USB, dispositivi video e SSH per il supporto.
- Le pagine riprogettate mostrano un'etichetta **Nuovo** nella barra laterale finché non le apri.
- Il tour guidato è stato rimosso.

## v6.5.3 (4 dic 2026)

**Novità**

- Interruttore **Stream RTSP** nella pagina Telecamera, con nome utente e password facoltativi. Gli altri dispositivi possono prelevare il video via RTSP (porta 8554) solo mentre l'interruttore è attivo e, se è impostato un nome utente, devono effettuare l'accesso. L'anteprima live nel browser non è interessata. **Dopo l'aggiornamento RTSP è disattivato**: se un PC di registrazione, un lettore video o una stazione di terra preleva il video via RTSP, attiva **Stream RTSP**.
- **Allarme failsafe in Fleet Manager**: quando il controllore di volo attiva un failsafe, il drone lo segnala e Fleet Manager mostra **Failsafe active** con il motivo, ad esempio *Radio Failsafe*. L'allarme scompare quando il controllore di volo disattiva il failsafe.
- **Velocità all'aria per aerei e VTOL**: la vista cockpit e il lettore di revisione del volo mostrano prima la velocità all'aria, con la velocità al suolo sotto. Senza un fix GPS 3D la velocità al suolo è segnalata come non affidabile.

**Miglioramenti**

- Le stazioni di terra **Read Only** non possono più modificare nulla sul velivolo: scritture di parametri, caricamenti di missioni, comandi e RC override da esse sono bloccati. Prima, Read Only non bloccava le scritture di parametri.
- L'installer ora funziona su **qualsiasi scheda arm64** (Jetson, Orange Pi, Banana Pi e altre), non solo su un Raspberry Pi. I pacchetti della telecamera Raspberry Pi e la configurazione della porta seriale vengono applicati solo su un Pi.
- Una **Porta Server** personalizzata nella pagina Applicazione viene mantenuta quando aggiorni (le versioni precedenti la reimpostavano a 80). Sono accettati solo numeri di porta interi da 80 a 65535.
- **La disinstallazione** funziona di nuovo. Chiede conferma e mantiene le registrazioni dei voli a meno che tu non aggiunga `--delete-recordings`.
- **RTK**: i messaggi di correzione di grandi dimensioni (come MSM7 con molti satelliti) ora vengono passati al GPS invece di essere scartati.
- Quando la sessione è scaduta, UAVcast-Pro ora indica che **sei stato disconnesso**, apre la pagina di accesso e poi ti riporta alla pagina in cui eri. Prima venivano mostrati errori non pertinenti come *Insufficient permissions*.
- Una porta video della telecamera 2 impostata a mano viene mantenuta quando Fleet Manager aggiorna le destinazioni delle stazioni di terra.
- Corretti i link alla documentazione.

## v6.5.2 (21 nov 2026)

- Corretto: attivando la telecamera poteva comparire **"Insufficient permissions"**.
- Corretto: la telecamera si fermava quando l'**anteprima dal vivo** veniva disattivata mentre la registrazione era attiva. Il video verso la stazione di terra ora continua a funzionare, e anteprima e registrazione riprendono da sole quando il server video torna disponibile.
- Corretto: il servizio della telecamera poteva bloccarsi dopo un riavvio automatico del video, finché il servizio non veniva riavviato.

## v6.5.1 (16 nov 2026)

**Novità**

- **Registrazione della telecamera**: registra la telecamera 1 e la telecamera 2 con un clic dalla mappa di volo, oppure automaticamente mentre il drone è armato. La registrazione usa il flusso già codificato, quindi non consuma CPU extra e non interrompe mai il video dal vivo verso la stazione di terra.
- **Gestione dello spazio di archiviazione**: registra sul disco interno, su un'unità USB o su un SSD, mantieni una riserva di spazio libero e rimuovi automaticamente le registrazioni più vecchie prima che il disco si riempia (oppure interrompi la registrazione).
- **Pagina Telecamera → Registrazioni**: ogni volo con il suo video e la sua telemetria, miniature, un badge live durante la registrazione, download MP4 ed eliminazione (solo video, oppure video e telemetria).
- **Lettore di revisione del volo**: il video di un volo insieme alla traccia sulla mappa, alla vista di cabina e ai dati di volo su un'unica timeline, con marcatori di armamento/disarmo e di modalità di volo, velocità da 0,5× a 4× e disposizioni a due telecamere.
- **Impostazione Registra telemetria**: mentre armato (predefinito), sempre quando connesso, oppure disattivato.
- Pulsante **ARM / DISARM** sulla mappa di volo, sempre con una conferma. Restano decisivi i controlli di sicurezza del controllore di volo.
- Elenco **Messaggi** sulla mappa di volo: ogni messaggio del controllore di volo, con i problemi di pre-armamento attuali mostrati separatamente. I messaggi che arrivano a raffica non vengono più persi.
- **APN automatico**: lascia vuoto l'APN e UAVcast-Pro trova quello giusto per la tua SIM e lo ricorda.

**Miglioramenti**

- **Cancella missione** ora elimina la missione dal controllore di volo e attende la sua conferma; prima la nascondeva solo sulla mappa.
- L'altitudine **AGL** ora mostra l'altezza rispetto al punto di decollo (prima mostrava l'altezza sul livello del mare).
- Vista di cabina riprogettata in modo che nessun testo si sovrapponga a nessuna dimensione del pannello; il pannello laterale ha una maniglia visibile per ridimensionarlo.
- Finestra della telecamera riprogettata: mantiene la forma propria della telecamera (senza bande nere), con controlli che compaiono al passaggio del mouse.
- **Latenza video più bassa sul Raspberry Pi 5**: circa metà della CPU, nessun buffering dei fotogrammi e frame rate pieno sulle telecamere CSI.
- L'anteprima dal vivo si ripristina da sola se il server video si riavvia.
- Gli utenti **Read Only** possono vedere tutto ma non possono più controllare il drone o le registrazioni.
- Corretta la connessione automatica del modem su Ubuntu e altri sistemi netplan; un modem collegato ora si connette automaticamente per impostazione predefinita.
- Connessioni del modem più robuste, anche per i modem che si connettevano senza ottenere un indirizzo internet.
- La pagina del modem mostra le sue informazioni non appena si apre.
- La versione installata è mostrata nella barra laterale.

## v6.5.0 (9 nov 2026)

- Nuovo **audio della telecamera**: suono da un microfono USB o dal microfono integrato di una telecamera USB, codificato in Opus. Il microfono della telecamera viene scelto automaticamente quando ne ha uno.
- L'audio viene trasportato nell'**anteprima dal vivo** (riattiva il suono del player per sentirlo) e può essere inviato a ogni stazione di terra come flusso RTP/Opus separato sulla **Porta Video + 2**, per i ricevitori GStreamer o VLC.
- Nuovo **indicatore audio** nella pagina Telecamera: misuratore di livello in tempo reale, dispositivo attivo e un motivo spiegato in linguaggio semplice se l'audio non è potuto partire. Un microfono difettoso non interrompe mai il video.
- Selezionando una telecamera che non può fornire la risoluzione configurata, il video non si ferma più: il flusso ripiega sulla dimensione supportata più grande e il log indica quale risoluzione scegliere.
- Un errore video fatale ora riavvia automaticamente la pipeline.
- **Ripristino NTRIP/RTK più rapido**: dopo una breve interruzione di internet, le correzioni riprendono in pochi secondi invece che fino a circa 18 minuti. Una connessione al caster silenziosa viene rilevata entro 15 s e riconnessa.
- **L'interruttore della telemetria ora controlla completamente l'accesso**: il router della telemetria non accetta più connessioni TCP sulla porta 5760, quindi una stazione di terra con la telemetria disattivata non riceve dati. Se ti sei connesso via TCP 5760, aggiungi il tuo PC come stazione di terra e connettiti via UDP.
- Disattivare **Attiva Endpoint** su una stazione di terra ora interrompe anche il suo video e il suo audio, non solo la telemetria.
- I layer Light e Dark della mappa di volo non mostrano più "API key required".
- Le etichette dell'altitudine sono state rinominate con termini aeronautici: **REL → AGL** e **MSL → AMSL**.
- Corrette le azioni sui servizi (interruttore dell'anteprima dal vivo, avvio e arresto della telecamera) che fallivano nelle installazioni di sviluppo.

## v6.4.3 (2 ott 2026)

- **Connessione al controllore di volo ricostruita per affidabilità**: il collegamento si riconnette da solo dopo un riavvio del controllore di volo, un problema sulla USB o un'accensione tardiva.
- Nuovi **porta e baud rate automatici** (predefiniti, anche dopo un aggiornamento): UAVcast-Pro trova il controllore di volo, ricorda cosa ha funzionato e lo segue se il nome del dispositivo cambia.
- Nuovo pulsante **Rileva automaticamente** e **Controllo connessione** in tempo reale nella pagina Controllore di Volo, che mostra passo dopo passo se il dispositivo viene trovato, se arrivano i dati e se la telemetria raggiunge ogni stazione di terra, con una soluzione in linguaggio semplice per il primo problema trovato.
- Telemetria e video **partono all'accensione senza attendere internet** e iniziano a trasmettere appena la connessione è attiva, qualunque sia il tempo impiegato dal modem.
- Scheda di stato della dashboard riprogettata con un riepilogo generale dello stato, il tipo di fix GPS, la batteria, il segnale cellulare, il traffico verso le stazioni di terra e un avviso di alimentazione (sottotensione).
- I **download dei log** ora includono uno snapshot `diagnostics.txt` (impostazioni, porte seriali, eventi di alimentazione e USB).
- Rimossa la selezione del tipo di controllore (solo ArduPilot); le impostazioni di connessione si applicano subito, senza riavvio.

## v6.4.2 (26 lug 2026)

- Installazioni più affidabili su schede a bassa potenza (Pi Zero 2 W), con una stima realistica del tempo.
- Registrazione completa e persistente in tutti i servizi, inclusa nell'archivio dei log scaricabile, e registrazione più chiara della connessione del controllore di volo.
- Corretto: un indirizzo IP di destinazione mancante o non valido poteva interrompere la connessione al controllore di volo. Ora tali indirizzi vengono rifiutati nell'interfaccia e ignorati dal router della telemetria.

## v6.4.1 (9 lug 2026)

- Nuovo **streaming a doppia telecamera**: trasmette due telecamere contemporaneamente, ciascuna con la propria risoluzione, FPS e bitrate.
- Nuovo **indicatore del carico CPU** nella pagina Telecamera, che avvisa quando la codifica H.264 via software si avvicina al limite.
- La **mappa di volo** mostra una finestra video per ogni flusso attivo, che puoi nascondere come schede in fondo alla mappa.
- L'installer risolve i pacchetti delle telecamere rinominati (`rpicam-apps` → `rpicam-apps-core`) e i plugin GStreamer, correggendo le installazioni su Raspberry Pi OS e Debian più recenti.
- Lo streaming CSI ripiega su una pipeline GStreamer x264 quando rpicam-apps non supporta H.264 (Raspberry Pi OS Lite / Debian trixie su Pi 5).
- Lo streaming multi-telecamera e a doppio flusso parte in modo affidabile su ogni sistema operativo supportato, con ripristino automatico se il flusso si blocca.
- Le risoluzioni non supportate non impediscono più l'avvio della telecamera (incluso **Uguale Risoluzione Telecamera 1**): la cattura ripiega e l'uscita viene scalata.

## v6.4.0 (20 mag 2026)

- Nuova pagina **Flussi di Dati**: dashboard di telemetria personalizzate con grafici, indicatori, sparkline e riquadri numerici collegati a qualsiasi valore MAVLink o segnale `NAMED_VALUE_FLOAT`. Più schede, layout trascinabile e ridimensionabile, storico mantenuto tra un ricaricamento e l'altro della pagina.
- Nuovi **iniettori di telemetria** (Controllore di Volo → Iniettori): inseriscono dati di sensori esterni nel flusso MAVLink via HTTP, UDP o seriale come `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. I listener partono all'avvio senza che l'interfaccia web sia aperta.
- Nuova scheda **NTRIP / RTK**: connettiti a un caster NTRIP, sfoglia i suoi mountpoint e trasmetti le correzioni RTCM al controllore di volo, inclusi i caster TLS.
- Grazie a Bobby Russell per la richiesta di funzionalità e il feedback dai suoi voli con palloni ad alta quota, che hanno ispirato Flussi di Dati e gli iniettori.

## v6.3.2 (13 apr 2026)

- Aggiornamenti delle dipendenze per sicurezza e prestazioni (Vite, Axios, librerie backend e frontend, crate Rust).

## v6.3.1 (20 mar 2026)

- Corretto l'installer su Raspberry Pi Compute Module.
- Più opzioni di baud rate per la telemetria seriale.
- Migliore gestione degli errori e feedback.
- Aggiornamenti delle dipendenze.

## v6.3.0 (19 feb 2026)

- Nuovo **Fleet Management**: collega i dispositivi UAVcast-Pro a Fleet Manager per monitorare e gestire l'intera flotta da un unico punto.
- Aspetto uniforme tra UAVcast-Pro, Fleet Manager e lo store.
- Anteprima dal vivo per le pipeline personalizzate con flussi RTSP nella pagina Telecamera.

## v6.2.3 (12 gen 2026)

- Più telecamere CSI compaiono ciascuna come dispositivo separato (ad esempio "Raspberry Pi Camera 0 - imx219" e "Raspberry Pi Camera 1 - imx708").
- Le risoluzioni e gli FPS massimi delle telecamere CSI vengono rilevati dal sensore collegato.

## v6.2.2 (5 gen 2026)

- Categorie della barra laterale.
- Corretto il ripristino dell'applicazione da un backup del database.
- Migliorate le icone della mappa di volo.
- Link al registro modifiche nella scheda di aggiornamento.
- Corretto il salvataggio delle registrazioni nella cartella sbagliata.
- L'installer aggiunge `rpicam-apps` su Ubuntu e Debian su Raspberry Pi per le telecamere CSI, e aumenta la memoria CMA (da 128 MB a 512 MB) in `config.txt` per le configurazioni multi-telecamera.
- Corretto il cambio manuale della telecamera dopo aver disattivato il cambio canale RC.
- Corretto il mancato caricamento dei dati MAVLink nelle schede Radio e Ispettore senza ricaricare la pagina.

## v6.2.1 (29 dic 2025)

- Lingua cinese (tradizionale).
- Migliorata la validazione della licenza; alcuni utenti non riuscivano a disattivare vecchi dispositivi.

## v6.2.0 (20 dic 2025)

- **Supporto arm64 e amd64**: UAVcast-Pro non è più limitato a Raspberry Pi ed è eseguibile su NVIDIA Jetson, computer x86/x64 e altri dispositivi arm64/amd64.

## v6.1.0 (7 dic 2025)

- **Supporto a doppia telecamera** con cambio istantaneo dall'interfaccia o da un canale RC (canali da 1 a 18).

## v6.0.5

- Corretto il mancato salvataggio della porta di telemetria quando diversa da 14550.
- Corretti i conflitti di nome degli endpoint con più destinazioni sullo stesso IP e porte diverse.

## v6.0.4

- Supporto per tutti i tipi di veicolo ArduPilot, incluso VTOL.
- Gestione della connessione MAVLink più stabile.

## v6.0.3

- Nuova pagina **Analitica di Volo** con dati MAVLink in grafici.
- Registrazione MAVLink su file per l'analisi.
- Permessi più restrittivi per gli utenti Read Only.

## v6.0.2

- ID di sistema MAVLink e versione MAVLink vengono rilevati dal controllore di volo.

## v6.0.1

- Installer più affidabile su dispositivi con risorse limitate, come Raspberry Pi Zero 2 W.
- Migliorata la configurazione UART su Pi Zero 2 W.

## v6.0.0

- Rilascio principale: il backend è stato riscritto in Rust per prestazioni e minore uso di risorse, e il pacchetto è circa il 70% più piccolo.
- Nuove pagine **Mappa di Volo**, **Pianificatore Missione**, **Ispettore MAVLink** e **Radio**.
- Nuova impostazione di **priorità di rete** per scegliere tra Wi-Fi e modem.
- Nuova **User Management** con ruoli.
- Nuova gestione della telecamera e anteprima dal vivo basate su MediaMTX.
- La v6 usa un nuovo database: le impostazioni delle v4 e v5 non possono essere importate.

Source: https://docs.uavmatrix.com/it/reference/changelog/
