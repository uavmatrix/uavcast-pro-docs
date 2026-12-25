# Vista Piano

> Costruisci una missione nella vista Piano di MavCraft GCS, scrivila sul veicolo, avviala o riprendila, controlla le sue statistiche, aggiungi pattern di rilievo e geofence, e metti in cache la mappa per volare offline.

La vista Piano è dove costruisci una missione: i waypoint, gli elementi di decollo, atterraggio e ritorno che volerà un veicolo. Aprila dal pulsante **Piano** nella barra sinistra.

> **Software alpha**
>
> MavCraft GCS è in alpha. Controlla ogni missione sulla mappa e nell'elenco prima di scriverla, e provala prima nel simulatore.

## Panoramica

![La vista Piano: la mappa in alto con una missione di sei elementi disegnata sopra un'immagine satellitare di Mestia, Georgia, e l'elenco della missione in un pannello sotto, con il pulsante Scrivi e le schede Missione, Geofence e Rally nella barra degli strumenti](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

La mappa riempie la parte alta dello schermo. L'**elenco della missione** corre lungo il fondo: una riga per elemento, con il comando, i suoi parametri, la posizione, la quota e il riferimento, e la distanza, la pendenza, la rotta e il tempo stimato dall'elemento precedente. La prima riga, **Base**, c'è sempre.

Puoi pianificare senza un veicolo. Aggiungi, sposta e salva i waypoint anche senza nulla collegato. **Leggi** e **Scrivi** richiedono un veicolo che MavCraft riesce a vedere, quindi restano grigi finché non ne collega uno. Un piano che hai cambiato mostra un indicatore **Non salvato**.

## Crea una missione

- **Aggiungi un waypoint:** fai clic sulla mappa. Il waypoint va alla fine della missione, alla quota e al riferimento predefiniti impostati nella barra degli strumenti.
- **Aggiungi altri elementi:** usa **+Decollo**, **+Waypoint**, **+Atterra** o **+RTL** nella barra degli strumenti, oppure usa il pulsante **+** su una riga per aggiungere un elemento dopo di essa.
- **Modifica una riga:** cambia il suo comando dall'elenco, oppure scrivi i suoi valori nella riga.
- **Riordina:** trascina una riga dalla sua maniglia in una nuova posizione nell'elenco. Puoi anche selezionare una riga e usare le frecce **Sposta su** e **Sposta giù**.
- **Elimina:** seleziona una riga e premi **Canc**, oppure usa il pulsante di eliminazione sulla riga.

**Base** resta sempre per prima. Un waypoint a 0° 0° non ha una posizione: MavCraft lo segnala così, perché ArduPilot lo eseguirebbe come «dove si trova il veicolo in questo momento». Fai clic sul segnaposto di quella riga, poi trascinalo nel punto che vuoi.

## Scrivi la missione sul veicolo

![Dettaglio delle righe dell'elenco della missione, con il chip Scritta sul veicolo 1, i pulsanti Leggi e Scrivi sopra di esse, e le colonne Comando, P1 fino a P4, Lat, Lon e Quota](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Premi **Scrivi** nella barra degli strumenti per inviare la missione al veicolo collegato. **Leggi** fa l'opposto: carica la missione del veicolo sulla mappa.

![La barra degli strumenti di Piano con le schede Missione, Geofence e Rally, un chip verde con scritto Scritta sul veicolo 1, 6 elementi, 19:16, e i pulsanti Leggi e Scrivi](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Il chip accanto ai pulsanti dice cosa ha il veicolo:

- **Scrittura sul veicolo, con barra di avanzamento:** gli elementi stanno passando. Il chip li conta mentre vengono inviati.
- **Scritta sul veicolo, con il numero di elementi e l'ora:** il veicolo ha questo piano.
- **Non ancora sul veicolo:** il piano sullo schermo è cambiato da quando è stato scritto o letto. Premi **Scrivi** per inviarlo.
- **Ha un altro piano:** il piano del veicolo è stato sostituito da un'altra stazione di terra o da uno script. Leggilo, oppure scrivi questo.
- **Non scritta, con il motivo:** il veicolo ha rifiutato un elemento. Il motivo indica cosa non va, per esempio «elemento non valido» o «il suo riferimento di quota non è supportato». Fai clic sul messaggio per selezionare l'elemento a cui si riferisce, modificalo e scrivi di nuovo.

## Avvia una missione

Avvia la missione scritta dalla sezione **Azioni** del cassetto **Veicolo** nella vista Vola. **Avvia missione** chiede una conferma prima di partire. **Arma e avvia missione** arma prima il veicolo, se non è armato.

- **Riprendi missione:** se il veicolo si è fermato a metà, per esempio dopo un RTL o un atterraggio, la scheda **Riprendi missione** nella vista Vola propone di continuare da un waypoint che scegli. Sposta il waypoint con le frecce, poi continua. Se non è stato ancora raggiunto nessun waypoint, la scheda dice che la missione ripartirà dall'inizio.
- **Annulla atterraggio:** mentre il veicolo è armato, in AUTO e in volo su un elemento di atterraggio, compare **Annulla atterraggio**. Fa salire il veicolo fino alla quota di annullamento dell'atterraggio e gli fa rifare l'atterraggio. Vale solo per ArduPlane e QuadPlane.
- **Cambia velocità:** la vista Vola può cambiare la velocità di crociera in volo. ArduPlane la accetta in AUTO, GUIDED o AVOID_ADSB. Copter la accetta in AUTO, GUIDED, RTL, FOLLOW o AVOID_ADSB. Un aumento di 5 m/s o più chiede una conferma.
- **Orbita qui:** fai clic destro su un punto della mappa e scegli **Orbita qui…** per impostarne raggio, direzione, velocità e quota. Serve un veicolo in volo che sappia orbitare.

## Statistiche della missione

Il conteggio degli elementi alla fine della barra degli strumenti apre il pannello delle statistiche della missione (il suggerimento dice «Mostra statistiche della missione»). Calcola quanto richiede la missione prima che la voli.

![Il gruppo Tempo di volo del pannello delle statistiche della missione: totale 12:23, crociera 11:18, salita 0:12, discesa 0:53, attese e ritardi 0:00 e ritorno alla base 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Tempo di volo:** il totale, e quanto di esso è crociera, salita, discesa, attese e ritardi, e il ritorno alla base.
- **Percorso:** la distanza, quanta parte è percorsa per tornare alla base, il punto più lontano dalla base, e l'altezza sopra la base e sopra il terreno.
- **Batteria:** la carica usata e quella residua all'atterraggio. Serve la capacità della batteria impostata in **Configurazione › Batteria**. La corrente media deriva dai voli di questo veicolo di un minuto o più, oppure puoi digitare un valore tuo.
- **Altro:** il numero di elementi foto, come termina la missione, e le velocità di salita e discesa.

Le altezze sopra il terreno richiedono l'elevazione del terreno, impostata in **Impostazioni mappa**. Senza di essa, MavCraft conta le altezze del terreno come altezze sopra la base.

## Survey, geofence e rally

- **+Survey:** aggiunge un pattern di rilievo. **Griglia** fa volare linee avanti e indietro su un'area. **Corridoio** fa volare linee lungo una strada, un fiume o una linea elettrica. **Struttura** fa volare anelli intorno a un edificio o a un traliccio, strato per strato. Un tipo di veicolo che non può volare missioni di rilievo mostra queste opzioni come non disponibili.
- **Geofence:** la scheda **Geofence** disegna aree e cerchi di inclusione ed esclusione. Le aree di inclusione sono dove il veicolo deve restare. Le aree di esclusione sono dove non deve andare. Imposta cosa fa il veicolo al geofence nel cassetto **Sicurezza**. Vedi [Cassetti delle impostazioni](https://docs.uavmatrix.com/it/mavcraft/settings/).
- **Rally:** la scheda **Rally** aggiunge punti di raccolta. Fai clic sulla mappa per collocarne ognuno.

![La scheda Geofence della barra degli strumenti di Piano, con i pulsanti Leggi e Scrivi, i quattro pulsanti Area di inclusione, Cerchio di inclusione, Area di esclusione e Cerchio di esclusione, e il messaggio che non ci sono ancora zone](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Le schede Geofence e Rally hanno i propri pulsanti **Leggi**, **Scrivi**, **Carica** e **Salva**.

## Metti in cache questa missione per l'uso offline

**Metti in cache questa missione** (l'icona a nuvola nella barra degli strumenti) scarica i tile della mappa e il terreno intorno alla missione, così puoi volarla senza internet. Un puntino sul pulsante indica se l'area è in cache (verde) o in parte in cache (ambra). La voce di pre-volo offline, in **Piano › Metti in cache questa missione**, elenca ciò che manca.

Source: https://docs.uavmatrix.com/it/mavcraft/plan/
