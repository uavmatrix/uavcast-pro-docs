# Comandi di volo

> Usa il gadget Comandi di volo nella vista Vola di MavCraft GCS per mettere in pausa o riprendere un veicolo, cambiarne quota o velocità, annullare un atterraggio e riprendere una missione ferma.

MavCraft GCS è in alpha. Aspettati dei bug, e prova con attenzione i comandi in volo prima di affidartici.

Il gadget **Comandi di volo** è una piccola riga di pulsanti per il volo nella vista Vola. Agisce sui veicoli che hai selezionato nel pannello [Flotta](https://docs.uavmatrix.com/it/mavcraft/fleet/), oppure sul veicolo attivo quando non ne è selezionato nessuno.

## Il gadget Comandi di volo

![La riga Comandi di volo: un pulsante Pausa arancione, un pulsante di quota che mostra 42 m con una freccia su e giù, e un pulsante di velocità che mostra 6,5 m/s con un indicatore. La riga ha uno sfondo scuro arrotondato](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

La riga è un gadget nella vista Vola. Si trova in alto a destra, appena a sinistra di **+ Gadget**, e la vista Vola inizia con essa una sola volta. I suoi pulsanti mostrano valori in tempo reale: la quota e la velocità del veicolo che stai controllando.

- Rimuovila come un qualsiasi gadget. Per aggiungerla di nuovo, scegli **Gadget**, poi **Comandi di volo**. C'è una sola riga per ogni vista Vola.
- Spostala, cambiane lo stile o bloccala come ogni altro gadget. La riga prende la larghezza dai suoi pulsanti e non può essere ridimensionata.
- Fai clic destro sulla riga e scegli **Modifica comandi di volo** per aggiungere, rimuovere o trascinare pulsanti. Puoi anche aggiungere i tuoi pulsanti d'azione, che si premono con la stessa conferma di un pannello di controllo.
- Ogni tipo di veicolo ha la propria lista: copter, aerei, aerei VTOL, rover e barche, sommergibili e altri veicoli. **Ripristina per ...** riporta una lista ai valori predefiniti.

La riga mostra i comandi integrati qui sotto. Un comando compare solo quando i veicoli selezionati possono usarlo.

| Comando | Compare quando | Funziona quando |
| --- | --- | --- |
| Pausa, poi Continua | Il veicolo ha una modalità Hold | Pausa: è armato e non in pausa. Continua: è in pausa |
| Quota | Il veicolo può cambiare quota | È armato e in volo |
| Velocità | Il veicolo può cambiare velocità | È armato |
| Raggio | Il veicolo è un aereo | Sempre |
| Annulla atterraggio | Il veicolo attivo sta eseguendo un atterraggio in una missione | Sempre |

## Pausa e Continua

![La riga Comandi di volo mentre un veicolo è in pausa: il pulsante Pausa è diventato un pulsante arancione Continua con un'icona play, seguito dal pulsante di quota che mostra 42 m e dal pulsante di velocità che mostra 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pausa** ferma i veicoli selezionati dove si trovano. In una missione, **Continua** riprende la missione. Mentre un veicolo è in pausa, il suo pulsante Pausa diventa **Continua**, e il pulsante resta evidenziato.

Dove la modalità di volo del veicolo può fermarsi sul posto, Pausa la mantiene in quella modalità. In altre modalità, Pausa fa passare il veicolo alla sua modalità Hold. **Continua** chiede un'anteprima e uno scorrimento, come gli altri comandi che inviano qualcosa al veicolo.

Pausa chiede un secondo clic per impostazione predefinita. Puoi cambiarlo in **Modifica comandi di volo**.

## Cambia quota

![Il pannello Cambia quota: una lettura Ora 42 m, un pulsante meno, un campo con 42 e l'unità m, un pulsante più, la riga Sopra la base, e un pulsante arancione con scritto Vai a 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Fai clic sul pulsante di quota per aprire **Cambia quota**. Il pannello mostra la quota attuale come **Ora**, e la quota di destinazione sopra la base nell'unità che usi. Impostala con i pulsanti **−** e **+**, oppure digitala, poi premi **Vai a** la nuova altezza. Quando la destinazione è la quota attuale, il pannello lo dice e il pulsante è disattivato.

Con più veicoli selezionati, il pannello parte dal più alto. Il comando passa per la stessa anteprima degli altri comandi della flotta, così puoi controllare ogni veicolo prima di scorrere per inviare.

La quota può anche cambiare di un passo fisso a ogni clic, invece di aprire il pannello. Scegli **Passi** per questa opzione in **Modifica comandi di volo**.

## Cambia velocità

![Il pannello Velocità al suolo: una lettura Ora 6,5 m/s, un pulsante meno, un campo con 7 e l'unità m/s, un pulsante più, e un pulsante arancione con scritto Imposta 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Fai clic sul pulsante di velocità per aprire il pannello della velocità. Si intitola **Velocità al suolo** per la maggior parte dei veicoli, oppure **Velocità aria** per gli aerei, e mostra il valore attuale come **Ora**. Imposta il bersaglio con **−** e **+**, oppure digitalo, poi premi **Imposta** con la nuova velocità.

Un cambio di velocità viene accettato solo in Auto o Guided. In qualsiasi altra modalità, l'anteprima avvisa che *Non accettata in ...*, quindi cambia prima la modalità.

## Raggio (aerei)

Il pulsante **Raggio** compare solo per gli aerei. Imposta il raggio del cerchio che gli aerei percorrono quando fanno orbite, in Loiter, Guided, Ritorno e nelle orbite di missione. Impostalo anche prima del decollo.

## Orbita qui

**Orbita qui** non è sulla riga. Fai clic destro su un punto della mappa e scegli **Orbita qui…**. Una scheda chiede il raggio, la direzione, la velocità e la quota, e un cerchio sulla mappa mostra l'orbita, che puoi trascinare per ridimensionarla.

Solo i veicoli che sanno girare intorno a un punto offrono questa funzione. Per un copter, lo stick del gas continua a salire e scendere in modalità cerchio, quindi tienilo al centro mentre il veicolo orbita. L'anteprima dice quando un veicolo vola prima verso il centro in Guided, e poi fuori verso il cerchio.

## Annulla atterraggio

**Annulla atterraggio** compare solo mentre il veicolo attivo sta volando la parte di atterraggio di una missione. È un riattacco: il veicolo sale fino alla quota di annullamento dell'atterraggio e rifà l'atterraggio. Chiede un secondo clic per impostazione predefinita.

Il pulsante compare solo per i veicoli che sanno fare un giro di prova, come ArduPlane e QuadPlane.

## Riprendi missione

**Riprendi missione** è una scheda nella vista Vola. Compare dopo che una missione si è fermata, per esempio dopo Ritorno, Atterra o un disarmo, e segue il punto in cui il veicolo si è fermato:

- Mentre il veicolo è ancora armato, la scheda offre **Continua missione da WP** e un numero di waypoint.
- Una volta disarmato il veicolo, scegli **Riprendi da** un waypoint con un contatore. La scheda può poi **Carica missione da WP** e dire *Arma il veicolo, poi avvia la missione*.
- Quando il veicolo è atterrato dopo l'ultimo waypoint, la scheda dice *Atterrato dopo l'ultimo waypoint* e chiede se rimuovere la missione dal veicolo. **Mantieni** la lascia lì.

Riprendere salta i waypoint già percorsi e mantiene le impostazioni di decollo, velocità e fotocamera del piano.

Source: https://docs.uavmatrix.com/it/mavcraft/flight-controls/
