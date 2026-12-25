# Connessioni

> Collega MavCraft GCS via USB, UDP o TCP, oppure a un drone UAVcast via 4G o 5G con il suo Connect ID. Aggiungi veicoli, salva le flotte e prova la demo.

Apri il cassetto **Connessioni** facendo clic sul chip del collegamento nella barra superiore. Mostra a cosa sei collegato: da qui ti colleghi, aggiungi veicoli e provi la demo.

![Il cassetto Connessioni, collegato a un link UDP](https://docs.uavmatrix.com/it/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Due modi per collegarsi

La sezione **Collega** ha due schede:

- **Locale:** un veicolo vicino, tramite USB, una radio di telemetria, Wi-Fi o una porta di rete su questo computer.
- **UAVcast 4G/5G:** un drone con UAVcast-Pro ovunque su internet, tramite 4G o 5G, senza port forwarding e senza VPN.

## Collega un link locale

![Il pannello Collega sulla scheda Locale: un pulsante Trova veicolo, la casella Collega all'avvio e le scelte di Connessione manuale Seriale, UDP e TCP con una porta di ascolto e un pulsante Collega](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Apri **Connessioni** e resta sulla scheda **Locale**.

2. Fai clic su **Trova veicolo**. MavCraft cerca un veicolo sulla UDP 14550, sulla TCP 5760 e sugli autopiloti USB o sulle radio di telemetria. Attiva **Collega all'avvio** se vuoi che succeda ogni volta che si apre l'app.

3. Oppure scegli un link in **Recenti**, oppure apri **Connessione manuale** e scegli il tipo:

   - **Seriale:** scegli la porta e il baud rate (da 9600 a 921600).
   - **UDP:** la porta di ascolto (14550 è quella usuale).
   - **TCP:** l'host e la porta. Il simulatore ascolta sulla TCP 5760.

## Collega un drone UAVcast (4G/5G)

Prima, sul drone:

![La pagina Stazioni di Controllo a Terra di UAVcast-Pro: l'interruttore Direct link è attivo e la casella Connect ID ha un pulsante Copia](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. In UAVcast-Pro, apri **Stazioni di Controllo a Terra**.
2. Attiva **Direct link** e copia il **Connect ID** del drone. È lungo 64 caratteri e usa le cifre da 0 a 9 e le lettere da a a f.

Poi, in MavCraft:

![Il pannello Collega link con la scheda UAVcast 4G/5G selezionata: una casella Connect ID, un campo Nome, un pulsante Aggiungi veicolo disattivato e il link Mostra il Connect ID di questo computer](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Apri **Connessioni** e scegli la scheda **UAVcast 4G/5G**.
2. Incolla il Connect ID. Se vuoi, dai un nome al drone, poi scegli **Collega**.
3. MavCraft mostra **In attesa di approvazione** e un codice di approvazione. In UAVcast-Pro, sotto **Stazioni di Controllo a Terra › Direct link**, digita questo codice nella richiesta e consentila.

![La richiesta di approvazione di UAVcast-Pro: una richiesta di MavCraft chiede di collegarsi, con sei caselle per il codice a 6 cifre e i pulsanti Rifiuta, Consenti solo visualizzazione e Consenti](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Dopo che l'hai consentita, telemetria e video partono da soli. Il chip mostra se il percorso è **Diretto** o **Relay**. Il relay si usa solo quando il percorso diretto è bloccato, e il link resta cifrato in entrambi i casi.

Se ti serve un codice, puoi anche copiare il Connect ID di questo computer con **Mostra il Connect ID di questo computer**. Consenti solo una richiesta che mostra il codice che ti aspetti, perché i nomi si possono falsificare.

> **note**
>
> Per attivare Direct link sul drone serve un account amministratore in UAVcast-Pro. Il link resta disattivato su un drone che non ne ha uno.

## Aggiungi un veicolo

Fai clic su **Aggiungi veicolo** per volare con più veicoli insieme. I veicoli già collegati restano collegati. Il nuovo si unisce alla flotta da solo, sul proprio link: un Connect ID nella scheda UAVcast, oppure una porta UDP, un indirizzo TCP o una porta USB nella scheda Locale.

Ogni veicolo ha bisogno del proprio link. Se due veicoli hanno lo stesso ID di sistema, MavCraft ti propone di assegnarne uno nuovo a uno dei due, e così facendo l'autopilota di quel drone si riavvia. Il drone deve prima essere disarmato.

## La scheda di stato

![La scheda di stato mentre si è collegati: un'etichetta Connesso con un pulsante Disconnetti, un pulsante di salvataggio e Aggiungi veicolo, e una riga di link UDP con il suo menu ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

La scheda di stato in alto mostra quanti link sono aperti e quanti veicoli sono OK, in attesa o persi. Ogni link occupa una riga:

- **Filtra veicoli** trova un veicolo per nome o per link.
- Il menu **⋯** su una riga contiene le azioni di quel link, per esempio copiare il Connect ID o chiudere il link.
- Fai **doppio clic** su un nome per rinominarlo.
- **Disconnetti tutto** chiude ogni link.

## Flotte salvate

![La sezione Flotte salvate con una flotta chiamata Survey team, tre link e i pulsanti per salvarla in un file, eliminarla e aprirla, oltre a Apri file della flotta](https://docs.uavmatrix.com/it/img/mavcraft/settings/link-fleets.webp)

**Flotte salvate** conserva un insieme di link con un solo nome, così puoi aprire più veicoli insieme. Collega i tuoi droni, poi premi il pulsante di salvataggio accanto a **Aggiungi veicolo**. Fai clic su **Apri** per collegarti di nuovo a tutti, oppure salva la flotta in un file e aprila su un altro computer.

## La tua posizione

![La sezione La tua posizione: sorgente GPS su seriale/USB, porta seriale, baud 9600, Nessun fix ancora e Posizione persa dopo 3 secondi](https://docs.uavmatrix.com/it/img/mavcraft/settings/link-position.webp)

Dice a MavCraft dove **ti trovi tu**. Seguimi e i tracker d'antenna ne hanno bisogno. Scegli una **Sorgente**:

- **GPS su seriale/USB:** un ricevitore GPS collegato a questo computer.
- **NMEA via TCP** oppure **UDP:** un'app del telefono che condivide il suo GPS via Wi-Fi.
- **Posizione di questo computer:** è comodo, ma spesso accurato solo a decine di metri.

**Posizione persa dopo** indica per quanto tempo Seguimi aspetta una nuova posizione prima che il veicolo si fermi e mantenga la posizione.

## Demo

![La sezione Demo del cassetto Connessioni: un pulsante Avvia modalità demo e un pulsante che apre altri simulatori, con una breve descrizione](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** avvia quattro droni simulati che volano da soli una missione, con video, avvisi e traffico aereo simulato. Qui non si tocca nessun hardware reale. Puoi prendere il controllo in qualsiasi momento: cambiare modalità, armare o caricare una missione. Collegare un veicolo reale termina la demo.

- **Avvia modalità demo** avvia la demo a quattro droni.
- Sotto **Altri simulatori** puoi avviare un singolo simulatore ArduCopter o PX4, uno sciame da 2 a 20 copter, oppure un volo di palloncino o di razzo.
- Per uno sciame, scegli il numero di copter, la disposizione a terra (linea, griglia o cerchio) e la distanza tra loro, da 3 a 50 m.

La demo si dichiara da sola ovunque sia in funzione. Fermala dallo stesso punto.

## Avanzate

**Avanzate** contiene le impostazioni che la maggior parte delle persone non cambia mai.

### Stazione di terra

![Le impostazioni della stazione di terra: ID di sistema MAVLink 255, Invia heartbeat attivo, Solo visualizzazione su questo dispositivo disattivo](https://docs.uavmatrix.com/it/img/mavcraft/settings/link-ground-station.webp)

- **ID di sistema MAVLink:** l'ID con cui invia questa app, da 1 a 255. 255 è l'ID usuale per una stazione di terra. Usane un altro quando due stazioni di terra controllano lo stesso veicolo.
- **Invia heartbeat:** fa sapere al veicolo che c'è una stazione di terra. La [failsafe GCS](https://docs.uavmatrix.com/it/mavcraft/settings/safety/#gcs-link) ne ha bisogno.
- **Solo visualizzazione su questo dispositivo:** impedisce a questa app di inviare qualsiasi cosa che modifichi il veicolo. Su un link UDP o TCP semplice, a farlo rispettare è solo MavCraft, non il veicolo.

### Inoltro MAVLink

![Le impostazioni di inoltro MAVLink: Abilita disattivo e nome host localhost:14445](https://docs.uavmatrix.com/it/img/mavcraft/settings/link-forwarding.webp)

Invia tutto ciò che il veicolo manda a un altro programma, per esempio QGroundControl o un tuo script. Scrivi l'indirizzo e la porta del programma in **Nome host**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Le impostazioni Cursor-on-Target: Invia veicoli disattivo, indirizzo 239.2.3.1:6969, nominativo UAV e Mostra come Amico](https://docs.uavmatrix.com/it/img/mavcraft/settings/link-cot.webp)

Mostra i tuoi veicoli sulla mappa in ATAK, WinTAK e iTAK.

1. Attiva **Invia veicoli**.
2. Lascia l'indirizzo `239.2.3.1:6969` se i dispositivi TAK sono sulla stessa rete. Altrimenti scrivi l'indirizzo di un dispositivo TAK, oppure l'ingresso UDP di un server TAK.
3. Scegli il **Nominativo**. L'ID del veicolo viene aggiunto, per esempio UAV-1.

### Frequenze di telemetria

![Le impostazioni delle frequenze di telemetria: Frequenze Auto, circa 3,7 kB/s dal veicolo](https://docs.uavmatrix.com/it/img/mavcraft/settings/link-rates.webp)

Con quale frequenza il veicolo invia i suoi dati. **Auto** va bene per la maggior parte dei link. Scegli **Personalizzato** per una radio lenta, e abbassa le frequenze finché la stima rientra. Una radio a 57600 baud trasporta circa 5 kB/s. **Veicolo** lascia le frequenze come le ha il veicolo.

### Firma dei messaggi

![Le impostazioni di firma dei messaggi: un campo passphrase con Crea chiave e Chiave casuale, la chiave, Invia la chiave al veicolo, Rimuovi chiave dal veicolo, Firma i miei collegamenti e Accetta messaggi non firmati](https://docs.uavmatrix.com/it/img/mavcraft/settings/link-signing.webp)

Con la firma attiva, solo una stazione di terra con la stessa chiave può dare comandi al veicolo.

1. Collegati tramite un link di cui ti fidi, per esempio USB.
2. Scrivi una passphrase e fai clic su **Crea chiave**, oppure fai clic su **Chiave casuale**.
3. Fai clic su **Invia la chiave al veicolo**.
4. Attiva **Firma i miei collegamenti** e ricollegati.

La stessa passphrase genera la stessa chiave in Mission Planner. Conservane una copia. Se perdi la chiave, collegati a un veicolo ArduPilot via USB, che funziona anche senza, e rimuovila da lì.

Source: https://docs.uavmatrix.com/it/mavcraft/connections/
