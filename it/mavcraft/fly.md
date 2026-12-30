# Vista Vola

> Usa la vista Vola di MavCraft GCS: l'HUD e le sue opzioni, l'editor del layout dell'HUD, i menu del clic destro sulla mappa, l'HUD e i veicoli, e le linee di direzione, le etichette e lo spazio aereo della mappa.

La vista Vola è dove guardi e controlli un veicolo. La mappa riempie lo schermo. L'HUD sta in un pannello in alto a sinistra, e la striscia dei messaggi corre lungo il fondo. La barra superiore mostra il nome del veicolo, il firmware, lo stato di armamento, la modalità di volo, il fix GPS, la batteria e il link.

![La vista Vola con un copter collegato: HUD in alto a sinistra, mappa, striscia di telemetria in basso a sinistra e le schede dei cassetti a destra](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Barra sinistra:** passa tra Vola, Piano, Configurazione, Parametri e Strumenti. Registri, App e Aiuto stanno in fondo.
- **Barra destra:** apre i cassetti delle impostazioni del veicolo. Vedi [Cassetti delle impostazioni](https://docs.uavmatrix.com/it/mavcraft/settings/).
- **Striscia di telemetria:** quota, velocità al suolo, salita, prua, distanza dalla base, waypoint, gas e corrente. Disattivala da **Mappa › Striscia di telemetria** se vuoi una mappa più chiara.
- **Comandi di volo** e **Gadget** (in alto a destra) aggiungono i tuoi strumenti. Vedi [Gadget](https://docs.uavmatrix.com/it/mavcraft/gadgets/).
- **Mappa o video nella vista principale:** fai doppio clic sul pannello dell'HUD o del video per scambiarlo con la vista principale.

## HUD

L'HUD è il display della cabina: orizzonte artificiale, scala di beccheggio, nastro della prua, nastri di velocità e quota, e gli elementi di stato. Trascinalo per spostarlo, e trascina un angolo per ridimensionarlo. Fai clic destro su di esso per il suo menu.

Fissa l'HUD a un solo veicolo con **Mantieni l'HUD su questo veicolo** (nel menu del clic destro del veicolo), così che la scelta di un altro veicolo non lo sposti.

### Opzioni dell'HUD

Fai clic destro sull'HUD (o sul video) per aprire il suo menu:

| Opzione | Cosa fa |
| --- | --- |
| **Sovrapposizione HUD: Completa, Minima, Spenta** | Quanto dell'HUD viene disegnato sopra il video. |
| **Vista principale: Mappa o Video** | Quale vista riempie lo schermo. |
| **Modifica layout HUD…** | Sposta, ridimensiona, nascondi o cambia lo stile di ogni elemento. Vedi sotto. |
| **Elementi utente** | Aggiungi altri valori di telemetria all'HUD. |
| **Colore di cielo e terra** | Cambia i due colori dell'orizzonte, oppure ripristinali. |
| **Tensione per cella della batteria** | Mostra i volt per cella: spenta, automatica dalla tensione, oppure un numero di celle impostato. |
| **Visione sintetica** | Mostra il terreno dietro l'HUD, con la mappa sovrapposta. |
| **Mostra icone** | Mostra o nascondi le barre dei link e i segnalini di base e waypoint. |
| **Nastri di velocità e quota** | Velocità da terra o aria, e quota sopra la base o sul livello del mare. |
| **Elementi HUD** | Mostra o nascondi ogni elemento: prua, velocità, quota, collegamento, errore laterale (cross-track), rollio e beccheggio, GPS, batteria, batteria 2, EKF, vibrazioni, stato pre-armamento, angolo d'attacco, vento, orologio e messaggi dell'autopilota. |
| **Scambia mappa e video** | Scambia le viste (premi **V**). |
| **Schermo intero** | Riempie la finestra con l'HUD o il video. |

Il menu ha anche **Video** (scegli un flusso, registralo o aprilo in una finestra propria), **Statistiche del flusso** e **Tocca per puntare il gimbal**. Sono spiegati nella scheda Video in [Cassetti delle impostazioni](https://docs.uavmatrix.com/it/mavcraft/settings/#video).

### Editor del layout dell'HUD

Scegli **Modifica layout HUD…** per cambiare l'HUD. Ogni tipo di veicolo ha il proprio layout: multicottero, elicottero, aereo, aereo VTOL, rover, barca, sottomarino e altro. La tua prima modifica dà a quel tipo il proprio layout. Senza un veicolo collegato, l'editor mostra valori di esempio.

- **Sposta** un elemento trascinandolo. **Ridimensionalo** da un angolo. Tieni premuto **Alt** per posizionarlo senza agganciarlo alla griglia.
- **Nascondi** un elemento con **Canc** oppure con l'icona dell'occhio nell'elenco **Elementi**.
- **Annulla** e **Ripeti** con **Ctrl+Z** e **Ctrl+Maiusc+Z**.
- Per ogni elemento puoi impostare colore, opacità, sfondo, dimensione, spessore della linea, contorno, e dimensione e spessore del testo. La scala di beccheggio ha impostazioni di spaziatura, intervallo, arco di rollio e tacche.
- **Copia in…** dà agli altri tipi di veicolo questo layout. **Esporta** salva il layout in un file, e **Importa** ne carica uno.
- **Ripristina predefinito** rimette ogni elemento a posto per quel tipo di veicolo.
- **Aggiungi valore** mette un qualsiasi valore di telemetria sull'HUD.

Premi **Fatto** per uscire dall'editor.

![L&#39;editor del layout dell&#39;HUD per un multicottero, con l&#39;elenco Elementi a destra](https://docs.uavmatrix.com/it/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Il menu del clic destro sull&#39;HUD](https://docs.uavmatrix.com/it/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Clic destro sulla mappa

Fai clic destro in un punto qualsiasi della mappa. In cima al menu compaiono le coordinate, e l'altezza e la rotta dal veicolo. Le voci che richiedono un veicolo in volo sono grigie finché non ne è collegato uno.

| Opzione | Cosa fa |
| --- | --- |
| **Vola qui** | Invia il veicolo a questo punto, mantenendo la sua quota. Prima mostra l'anteprima. |
| **Vola qui alla quota…** | Lo stesso, ma alla quota che scegli. |
| **Vola alle coordinate…** | Scrivi una posizione a cui volare. |
| **Orbita qui…** | Gira intorno a questo punto: raggio, direzione, velocità e quota. Trascina la maniglia sulla mappa per cambiare il raggio. |
| **Decolla…** | Decolla e scegli la quota. Prima mostra l'anteprima. |
| **Punta la telecamera qui** | Orienta il veicolo e il gimbal verso questo punto. **Punta la telecamera alle coordinate…** fa lo stesso per una posizione scritta. |
| **Scatta foto ora** e **Gimbal** | Attiva la fotocamera, oppure guarda dritto in basso o in avanti. **Smetti di puntare** cancella il bersaglio. |
| **Area coperta dalla telecamera** | Disegna ciò che vede la fotocamera, e un'area per ogni foto per controllare la sovrapposizione. |
| **Imposta base** | Imposta la base qui, oppure imposta l'origine EKF per volare senza GPS. |
| **Salta all'elemento della missione** | Continua la missione da uno dei suoi elementi. |
| **Punti di interesse** | Aggiungi un punto qui, eliminane, oppure salvali e caricali come file. |
| **Misura la distanza da qui** | Fai clic per impostare il punto finale. Fai di nuovo clic oppure premi **Esc** per cancellare. |
| **Copia coordinate** | Copia la posizione in gradi decimali oppure in gradi, minuti e secondi. |
| **Distanza dal geofence** | Disegna un anello al raggio del geofence intorno alla base. |
| **Simula qui** | Avvia un simulatore ArduPilot con la base in questo punto. |

![Il menu del clic destro sulla mappa senza veicolo collegato](https://docs.uavmatrix.com/it/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Clic destro su un veicolo

Fai clic destro su un veicolo nell'elenco della flotta per aprire il suo menu. Le sue voci comprendono **Mostra sulla mappa**, **Attiva**, **Fissa HUD**, **Configurazione**, **Parametri**, **Video**, **Nome e colore**, lo stile e la dimensione dell'icona, **Etichette veicoli** e i gruppi.

## Sovrapposizioni della mappa

La scheda **Mappa** sul bordo destro controlla cosa viene disegnato sulla mappa. Vedi [Cassetti delle impostazioni › Mappa](https://docs.uavmatrix.com/it/mavcraft/settings/#map) per l'elenco completo. Le sovrapposizioni più usate sono:

- **Linee di direzione:** ogni linea ha il proprio colore e compare solo quando è utile.

  - **Prua** (rosso): dove punta il muso.
  - **Navigazione** (verde, con veicolo armato): la prua che vuole l'autopilota.
  - **Waypoint** (arancione, con veicolo armato): la rotta verso il waypoint attuale.
  - **Rotta** (nero, sopra 1 m/s): la direzione in cui il veicolo si sta muovendo davvero.
  - **Virata** (ciano): l'arco che il veicolo percorre alla sua velocità e inclinazione attuali.

- **Legenda:** una piccola chiave che indica il nome di ogni colore di linea. Puoi nasconderla senza nascondere le linee.

- **Freccia del vento:** direzione e velocità del vento accanto al veicolo, dalla sua stima del vento.

- **Altri veicoli:** disegna linee anche sugli altri veicoli della flotta: spente, solo selezionati o tutti.

- **Etichette veicoli:** mostra un'etichetta sopra ogni veicolo con nome, modalità, quota, velocità, batteria o link. Scegli **Spento**, **Flotta** o **Sempre**.

- **Spazio aereo e aeroporti:** mostra gli aeroporti e i loro anelli, e controlla le missioni rispetto a essi. I dati dello spazio aereo richiedono una chiave openAIP, e l'elenco degli aeroporti viene scaricato al primo uso.

- **Mappa di base:** scegli il fornitore, il tipo stradale o satellitare, e uno stile scuro dove il fornitore lo offre.

> **Tile della mappa**
>
> La mappa di base carica i tile dal fornitore che scegli. Se non hai una connessione internet, scarica un'area offline da **Mappa › Mappe offline** prima di uscire, oppure usa un server di tile di tua proprietà.

Source: https://docs.uavmatrix.com/it/mavcraft/fly/
