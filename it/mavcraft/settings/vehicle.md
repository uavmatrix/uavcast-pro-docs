# Veicolo, Uscite e Pre-volo

> Arma, decolla, cambia modalità di volo e controlla lo stato del veicolo in MavCraft GCS. Muovi servo e relè, esegui le funzioni aux RC e imposta la checklist di pre-volo.

Queste tre schede sul bordo destro riguardano il veicolo che hai davanti.

## Azioni

![La sezione Azioni del pannello Veicolo: Scorri per armare, Arma e decolla 10 m, Arma e avvia missione, RTL, Atterra, Quota di decollo 10 m, e Velocità al suolo con un pulsante Imposta](https://docs.uavmatrix.com/it/img/mavcraft/settings/vehicle-actions.webp)

- **Scorri per armare:** trascina il cursore fino in fondo. Scorri di nuovo per disarmare.
- **Arma e decolla:** arma il veicolo e sale alla **Quota di decollo** che imposti sotto i pulsanti.
- **Arma e avvia missione:** esegue la missione presente sul veicolo.
- **RTL** torna alla base. **Atterra** atterra dove si trova il veicolo.
- **Velocità al suolo:** cambia la velocità in volo.

> **pericolo**
>
> I motori possono avviarsi appena il veicolo è armato. Tieni le persone lontane dalle eliche, e togli le eliche quando fai una prova a banco.

## Modalità di volo

![La sezione Modalità di volo con un pulsante per ogni modalità, come Stabilize, Guided, Loiter e RTL](https://docs.uavmatrix.com/it/img/mavcraft/settings/vehicle-modes.webp)

Clicca una modalità per passarci. L'elenco mostra le modalità di questo veicolo. Mentre il veicolo è armato, MavCraft chiede conferma prima di passare a una modalità che richiede i comandi del pilota.

## Condizioni

![La sezione Condizioni: RC OK, Varianza EKF 0.10, vibrazioni, carico CPU e qualità del collegamento, con i valori buoni in verde](https://docs.uavmatrix.com/it/img/mavcraft/settings/vehicle-health.webp)

- **Varianza EKF:** quanto è sicuro l'autopilota della sua posizione. Il verde è buono. ArduPilot avvisa a 0.8.
- **Vibrazioni:** sui tre assi, in m/s². Resta sotto 30.
- **Carico CPU** del controllore di volo.
- **Collegamento:** messaggi al secondo, e quanti ne sono stati persi.

## Configurazione e calibrazione

![La sezione Configurazione e calibrazione con i pulsanti per ogni pagina di configurazione, e Riavvia veicolo](https://docs.uavmatrix.com/it/img/mavcraft/settings/vehicle-setup.webp)

Ogni pulsante apre una pagina in **Configurazione**, come telaio, bussola, radio e test dei motori. **Riavvia veicolo** riavvia il controllore di volo. Funziona solo mentre il veicolo è disarmato.

## Uscite

La scheda **Uscite** muove i servo e commuta i relè a mano, per una pinza, una luce o lo scatto della fotocamera.

> **avviso**
>
> Le uscite che pilotano motori o superfici di controllo possono muovere il veicolo. MavCraft le nasconde finché non clicchi **+4 uscite motore**, e chiede conferma prima di inviare loro qualsiasi comando o mentre il veicolo è armato. Togli le eliche prima di fare una prova.

### Uscite servo

![La sezione Uscite servo: una riga per uscita con i pulsanti Basso, Medio, Alto e Commuta. L'uscita 9 si chiama Pinza e l'uscita 10 Luci](https://docs.uavmatrix.com/it/img/mavcraft/settings/outputs-servos.webp)

- **Basso**, **Medio** e **Alto** inviano quel valore PWM. **Commuta** passa a Basso o Alto, quello più lontano.
- Clicca la matita per **dare un nome all'uscita** e impostare i suoi valori Basso e Alto. Partono da 1100 e 1900 µs, e vengono salvati per questo veicolo.
- ArduPilot ti permette di muovere solo le uscite non assegnate, di passthrough RC, pinza o irroratore. Le altre sono contrassegnate come **in uso**.

### Relè

![La sezione Relè con un relè chiamato Faro e i pulsanti Spento, Acceso e Commuta](https://docs.uavmatrix.com/it/img/mavcraft/settings/outputs-relays.webp)

Una riga per ogni relè configurato sul veicolo. Clicca la matita per dare loro un nome.

Nessun relè nell'elenco? Imposta la funzione e il pin del relè in Params, per esempio:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Funzioni aux

![La sezione Funzioni aux con righe per Camera Trigger, Gripper, Fence Enable e Relay2 On/Off, ciascuna con Basso, Medio e Alto](https://docs.uavmatrix.com/it/img/mavcraft/settings/outputs-aux.webp)

Esegue una delle funzioni aux RC di ArduPilot senza usare un interruttore sulla radiocomando. Scegli una funzione nell'elenco, poi clicca **Basso**, **Medio** o **Alto** come se avessi spostato l'interruttore. Clicca **+** per aggiungere una riga. Le righe vengono salvate per questo veicolo.

### Uscite PX4

![La sezione Attuatori offboard su un veicolo PX4: Attuatore 1 su MAIN 5 e Attuatore 2 su MAIN 6, con Basso, Medio e Alto](https://docs.uavmatrix.com/it/img/mavcraft/settings/px4-actuators.webp)

Su PX4 puoi muovere le uscite impostate su **Offboard Actuator Set 1** fino a **6**. Imposta prima quella funzione in **Configurazione › Attuatori**. **Uscite in tempo reale** mostra il valore di ogni uscita in questo momento.

## Pre-volo

La scheda **Pre-volo** mostra la tua checklist, con un elenco separato per multirotori, aeroplani, VTOL e rover. MavCraft sceglie l'elenco adatto al veicolo collegato. Il contatore in alto mostra quanti punti sono stati superati.

### Controlli dell'autopilota

![La sezione Controlli dell'autopilota: Impossibile armare, con Bussola non calibrata in rosso e un link Correggi](https://docs.uavmatrix.com/it/img/mavcraft/settings/preflight-autopilot.webp)

Ciò che l'autopilota stesso dice sull'armamento. Se non può armarsi, ogni motivo è elencato qui, e **Correggi** apre la pagina dove puoi risolverlo.

### Controlli automatici

![La sezione Automatici: fix GPS, satelliti, batteria, EKF e altri controlli con un puntino verde, giallo o rosso, il valore attuale e il limite](https://docs.uavmatrix.com/it/img/mavcraft/settings/preflight-automatic.webp)

MavCraft li legge dal veicolo. Il verde significa superato, il rosso non superato, e il giallo significa che non ci sono ancora informazioni. Il numero grigio a destra è il limite. Clicca la matita in cima al pannello per cambiare i limiti, oppure per aggiungere e rimuovere controlli.

### Controlli manuali

![La sezione Manuale: un elenco di caselle, come Eliche fissate e integre, e Batteria fissata con cinghie](https://docs.uavmatrix.com/it/img/mavcraft/settings/preflight-manual.webp)

Cose che solo tu puoi vedere. Spuntale mentre giri intorno al veicolo. Le spunte vengono cancellate dopo ogni volo. Usa la matita per scrivere le tue voci.

### Opzioni

![La sezione Opzioni con Avvisa all'armamento attivo](https://docs.uavmatrix.com/it/img/mavcraft/settings/preflight-options.webp)

**Avvisa all'armamento** chiede prima se scorri per armare con voci ancora aperte. Non blocca mai l'armamento.

Source: https://docs.uavmatrix.com/it/mavcraft/settings/vehicle/
