# Sicurezza

> Imposta cosa fa il tuo veicolo ArduPilot o PX4 con batteria scarica, radio o stazione di terra persa, più quota di ritorno, velocità di atterraggio e geofence, in MavCraft GCS.

La scheda **Sicurezza** sul bordo destro imposta cosa fa il veicolo da solo quando qualcosa va storto. Queste impostazioni sono parametri del veicolo, quindi continuano a funzionare anche quando MavCraft è chiuso.

Un valore viene inviato al veicolo quando lo cambi. Vedi solo le sezioni e le impostazioni che il tuo veicolo ha. Le immagini qui mostrano un multirotore ArduPilot. **Mostra tutti i parametri** apre l'elenco completo in Params.

> **Prova prima di fidarti**
>
> Dopo una modifica, controllala a terra con le eliche tolte dal drone, oppure provala prima nel [simulatore](https://docs.uavmatrix.com/it/mavcraft/simulator/).

## Batteria

![La sezione Batteria: Tensione bassa 14 V con Azione a batteria bassa RTL, Tensione critica 13.2 V con Azione critica Atterra, Capacità bassa disattivata e Capacità 5200 mAh](https://docs.uavmatrix.com/it/img/mavcraft/settings/safety-battery.webp)

Ci sono due livelli. **Basso** deve lasciare abbastanza energia per tornare a casa. **Critico** è l'ultima occasione per atterrare.

- **Tensione bassa** e **Azione a batteria bassa:** di solito **RTL**.
- **Tensione critica** e **Azione critica:** di solito **Atterra**.
- **Capacità bassa:** conta anche come batteria bassa quando restano meno di questi mAh. 0 la disattiva.
- **Capacità:** la dimensione della batteria in mAh.

Un valore di partenza comune per le LiPo è 3.5 V per cella per il livello basso e 3.3 V per il critico. Con 4 celle sono 14.0 V e 13.2 V. Controlla la scheda tecnica della tua batteria.

Su PX4 i livelli sono in percentuale: **Basso**, **Critico** e **Soglia di emergenza**.

## Radio

![La sezione Radio: Azione radio RTL e PWM radio 975 µs](https://docs.uavmatrix.com/it/img/mavcraft/settings/safety-radio.webp)

Cosa fa il veicolo quando il segnale della radiocomando si perde.

- **Azione radio:** di solito **RTL**.
- **PWM radio:** il segnale conta come perso quando il gas è sotto questo valore. Impostalo almeno 10 µs sotto il gas più basso, e sopra ciò che invia il ricevitore quando ha perso la radiocomando.

Su PX4, **Timeout perdita radio** è da quanto tempo il segnale deve essere assente.

## Collegamento GCS

![La sezione Collegamento GCS: Azione GCS RTL e Timeout GCS 5 secondi](https://docs.uavmatrix.com/it/img/mavcraft/settings/safety-gcs.webp)

Cosa fa il veicolo quando non sente più MavCraft.

- **Azione GCS:** cosa fare. Impostala quando voli senza radiocomando, per esempio via 4G.
- **Timeout GCS:** quanti secondi attendere. Una rete mobile può avere brevi interruzioni, quindi 5 secondi o più evitano falsi allarmi.

> **note**
>
> Con questa impostazione attiva, chiudere MavCraft o il suo collegamento durante il volo attiva anche l'azione.

## EKF

![La sezione EKF: Azione EKF Atterra e Soglia EKF 0.8](https://docs.uavmatrix.com/it/img/mavcraft/settings/safety-ekf.webp)

L'EKF calcola dove si trova il veicolo. Quando non è più sicuro, per esempio con un GPS scadente o una bussola disturbata, parte questa azione. Lascia la soglia a 0.8, a meno che tu non sappia perché la stai cambiando.

## Ritorno

![La sezione Ritorno: Quota di ritorno 30 m, Velocità di ritorno 0, Orbita sulla base 5 secondi e Velocità di atterraggio 0.5 m/s](https://docs.uavmatrix.com/it/img/mavcraft/settings/safety-return.webp)

- **Quota di ritorno:** il veicolo sale a questa altezza prima di volare verso casa. Impostala più alta di ogni albero, palo e edificio intorno a te.
- **Velocità di ritorno:** 0 usa la velocità normale del veicolo.
- **Orbita sulla base:** quanto attende sopra la base prima di atterrare.
- **Velocità di atterraggio:** la velocità per l'ultima parte dell'atterraggio.

## Geofence

![La sezione Geofence: Geofence attivo, Quota massima 100 m, Raggio 300 m e Azione geofence RTL o Atterra](https://docs.uavmatrix.com/it/img/mavcraft/settings/safety-fence.webp)

Un limite oltre il quale il veicolo torna indietro.

- **Geofence:** attivo o spento.
- **Quota massima** e **Raggio:** misurati dalla base.
- **Azione geofence:** cosa succede quando ci arriva.

Per disegnare sulla mappa le aree di permanenza e di esclusione, usa la scheda **Geofence** in [Pianifica](https://docs.uavmatrix.com/it/mavcraft/plan/).

## Offboard (PX4)

![La sezione Offboard su un veicolo PX4: Azione per perdita offboard Modalità Posizione](https://docs.uavmatrix.com/it/img/mavcraft/settings/px4-offboard.webp)

Cosa fa un veicolo PX4 quando un computer di bordo che lo pilota in modalità Offboard smette di rispondere.

## Altri autopiloti

Alcuni controllori di volo si presentano come ArduPilot o PX4 ma usano nomi di parametri propri. MavCraft elenca allora i parametri che sembrano legati alla sicurezza. Leggi il manuale del controllore di volo prima di cambiarli.

Source: https://docs.uavmatrix.com/it/mavcraft/settings/safety/
