# Flotta

> Usa il pannello Flotta nella vista Vola di MavCraft GCS per selezionare, comandare e far volare più droni, guidare una formazione e inviare un solo piano a una flotta.

MavCraft GCS è in alpha. Aspettati dei bug, e prova con attenzione ogni nuovo flusso di lavoro prima di affidartici.

Il pannello **Flotta** elenca ogni veicolo che hai associato a MavCraft GCS. Scegline uno o più, poi inviagli comandi, falli volare in formazione o assegna loro lo stesso piano.

## Il pannello Flotta

![Il pannello Flotta nella vista Vola con quattro veicoli: Copter 1 è attivo e armato a 42 m con batteria al 76 percento; Copter 2 è anch'esso armato e selezionato; Copter 3 è disarmato in Loiter con un avviso batteria; Copter 4 è armato con un link non aggiornato. La barra dei comandi è in fondo al pannello](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Ogni riga mostra un veicolo:

- Il suo nome, con **ATTIVO** e una corona sul veicolo attivo.
- La sua modalità di volo, la quota sopra la base e la distanza dalla base, oppure un avviso come *Batteria al 31%*.
- **ARMATO** oppure **Disarmato**, il suo livello di batteria e un puntino per il link: verde quando i dati sono aggiornati, ambra quando sono vecchi, rosso quando il link è perso.

L'intestazione del pannello mostra quanti veicoli sono selezionati, su quelli totali.

## Seleziona e attiva un veicolo

- Fai clic su una riga per selezionare quel veicolo. Maiusc+clic oppure Ctrl+clic aggiunge un veicolo alla selezione.
- Fai **doppio clic** su una riga, oppure premi Invio su di essa, per rendere **attivo** quel veicolo. HUD, Configurazione e Parametri seguono il veicolo attivo, a meno che tu non blocchi l'HUD su un veicolo con **Mantieni l'HUD su questo veicolo**.
- **Seleziona tutti** sceglie ogni veicolo. **Svuota** svuota la selezione.
- Con due o più veicoli selezionati, **Salva come gruppo** dà un nome alla selezione. I gruppi salvati compaiono come chip sopra le righe: fai clic su un chip per selezionare i suoi membri, e usa il suo pulsante di eliminazione per rimuovere il gruppo.
- Fai clic destro su una riga per aprire il suo menu.

![Il menu del clic destro per Copter 2 nel pannello Flotta: Mostra sulla mappa, Attiva, Mantieni l'HUD su questo veicolo, Seguimi, Guida una formazione, Configurazione, Parametri, Video, Nome e colore, Icona del veicolo, Etichette veicoli, Gruppi, Modalità, Ritorno alla base, Atterra, Ferma e mantieni, Disconnetti e Dissocia](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Il menu contiene queste azioni per un solo veicolo:

- **Mostra sulla mappa** centra la mappa sul veicolo e lo segue.
- **Attiva**, **Mantieni l'HUD su questo veicolo**, **Configurazione**, **Parametri** e **Video**.
- **Seguimi…** e **Guida una formazione**.
- **Nome e colore**, **Icona del veicolo**, **Etichette veicoli** e **Gruppi**.
- **Modalità**, **Ritorno alla base**, **Atterra** e **Ferma e mantieni**, che agiscono solo su questo veicolo.
- **Disconnetti** smette di ascoltare il veicolo ma lo mantiene associato. **Dissocia** lo rimuove dalla flotta.

## Comanda la selezione

La barra dei comandi in fondo al pannello invia comandi ai veicoli selezionati. Senza nulla di selezionato, invia a tutta la flotta, e l'etichetta lo dice (*Comando, tutti e 4 i veicoli*).

![La barra comandi della Flotta per due veicoli selezionati: pulsanti Arma, Decollo, Missione, Modalità, RTL, Atterra e Disarma in fila; sotto, un pulsante Formazione e una barra rossa Tieni premuto per fermare tutti](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

I pulsanti sono **Arma**, **Decollo**, **Missione**, **Modalità**, **RTL**, **Atterra** e **Disarma**. **Modalità** elenca le modalità di volo che tutti i bersagli condividono, poi quelle che ne hanno solo alcuni.

Ogni comando apre un'anteprima prima che venga inviato qualcosa. L'anteprima dice cosa succede a ciascun veicolo, per esempio *Atterra qui da 40 m*, ed elenca ogni veicolo saltato e il motivo, come *Già disarmato*. Puoi sfalsare le quote, così ogni veicolo sale di un gradino più in alto del precedente, e impostare un intervallo di partenza in secondi, così i veicoli partono uno dopo l'altro. Scorri per inviare.

**Tieni premuto per fermare tutti** ferma ogni veicolo armato dove si trova. Premilo e tienilo premuto per un secondo.

## Volo in formazione

Una formazione ha un leader e dei gregari. Il leader vola come al solito, e i gregari mantengono il loro posto intorno a lui.

![La finestra Vola in formazione con Copter 1 come leader, la forma a V selezionata, spaziatura 15 m e livelli di quota 5 m. Copter 2 è spuntato come gregario al livello 1 e 5 m più in alto; Copter 3 è spuntato ma non in volo; Copter 4 non è spuntato. Un cursore in basso dice Scorri per avviare con 1 gregario](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Per avviare una formazione:

1. Seleziona i veicoli, due o più, e scegli **Formazione** nella barra dei comandi. Oppure fai clic destro su un veicolo e scegli **Guida una formazione**.
2. Scegli il **Leader**. Per primo viene scelto il veicolo attivo.
3. Scegli una forma: a V, in linea, in colonna, a scalare a destra, a scalare a sinistra, a rombo, a quadrato o a cerchio.
4. Imposta la **Spaziatura**, da 5 a 200 m tra i posti vicini, e i **Livelli di quota**, da 0 a 20 m, così nessun gregario vola alla stessa quota.
5. Spunta i gregari. Un gregario deve essere armato e in volo, con una posizione, per unirsi. Un veicolo non pronto dice il motivo, per esempio *Non in volo*.
6. Scorri per avviare.

Da quel momento, i gregari passano in Guided e seguono la posizione e la prua del leader. Vola a, Missione, Mantieni, quota e velocità inviati al gruppo vanno al leader, e i gregari lo seguono. Ritorno, Atterra e i cambi di modalità vanno a ogni veicolo. Un gregario lascia la formazione quando cambia la sua modalità o quando gli invii un comando proprio. Gli aerei volano in un punto davanti al loro posto e accelerano o rallentano per mantenerlo.

**Ferma** nella barra della formazione, nel pannello Flotta, termina la formazione, e i gregari restano dove sono finché non gli invii un comando. Se il leader viene perso o si disarma, ogni gregario si mette in attesa.

## Invia un piano a una flotta

Nella vista Piano, il pulsante **Alla flotta** nella barra degli strumenti invia un solo piano a più veicoli, ognuno su una propria rotta. Servono due o più veicoli nella flotta.

![La barra degli strumenti della vista Piano con le schede Missione, Geofence e Rally, i pulsanti Leggi e Scrivi, il pulsante Alla flotta con un'icona di gruppo, e il pulsante Vola parzialmente visibile](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Ogni veicolo riceve una propria copia del piano. Scegli come distribuire le rotte:

- **Affiancati** dà a ogni veicolo l'intero piano, spostato lateralmente rispetto al successivo, con uno spazio tra le rotte.
- **Dividi le linee** distribuisce i waypoint, così ogni veicolo vola la propria serie di linee di rilievo.

Puoi anche impostare il gradino di quota tra i veicoli, l'intervallo di partenza in secondi e la distanza minima da mantenere tra le rotte. Prima che venga inviato qualcosa, MavCraft controlla le rotte una contro l'altra nel tempo e avvisa se due veicoli si avvicinano più della distanza da mantenere.

## Aggiungi un drone

![L'intestazione del pannello Flotta: il titolo Flotta, un contatore 2 di 4 selezionati, i link Svuota e Seleziona tutti, un pulsante + Aggiungi, e le icone per ridurre a icona e per aprire in una finestra](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Fai clic su **+ Aggiungi** nell'intestazione del pannello Flotta per collegare un altro veicolo accanto a quelli già collegati. Inserisci il suo Connect ID, la porta UDP, l'indirizzo TCP o la porta USB. Lo stesso modulo si apre con **Aggiungi veicolo** nel cassetto Connessioni.

I veicoli che MavCraft sente su un link ma che non sono nella flotta compaiono in **Nuovo veicolo rilevato**. Ricevono comandi solo i veicoli che hai aggiunto. Un veicolo che condivide un ID di sistema con un altro veicolo ti chiede di dargli un nuovo ID.

## Riduci a icona ed espandi in una finestra

L'intestazione del pannello Flotta ha anche due pulsanti:

- **Riduci a icona** sposta la flotta nella navigazione.
- **Apri la flotta in una finestra propria** mostra il pannello in una finestra separata. Selezione e impostazioni di segui restano allineate tra la finestra principale e la finestra Flotta.

Per i comandi di volo in corso che agiscono sui veicoli selezionati, vedi [Comandi di volo](https://docs.uavmatrix.com/it/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/it/mavcraft/fleet/
