# Messaggi e avvisi

> Scegli quali messaggi compaiono in MavCraft GCS, per quanto restano visibili e cosa viene letto ad alta voce. Imposta i livelli di avviso per batteria e collegamento e crea le tue regole di avviso.

La scheda **Messaggi e avvisi** sul bordo destro imposta come vieni a sapere dei problemi. Queste impostazioni valgono per questo computer. Non cambiano ciò che fa il veicolo. Per quello, vedi [Sicurezza](https://docs.uavmatrix.com/it/mavcraft/settings/safety/).

## Messaggi popup

![La sezione Messaggi popup: una scelta di posizione, dimensione testo, il livello più basso da cui compaiono popup per i messaggi dell'app e per i testi dell'autopilota, quanto resta ogni livello, e un pulsante Mostra un messaggio di prova](https://docs.uavmatrix.com/it/img/mavcraft/settings/alerts-popups.webp)

- **Posizione** e **Dimensione testo:** dove compaiono i popup e quanto sono grandi.
- **I messaggi dell'app compaiono come popup da:** il livello più basso che compare come popup per i messaggi di MavCraft.
- **I testi dell'autopilota compaiono come popup da:** lo stesso per i testi inviati dal veicolo.
- **Resta per:** quanto resta sullo schermo ogni livello. **Fino alla chiusura** lo tiene finché non lo chiudi.
- **Mostra un messaggio di prova** ti mostra il risultato.

Tutto è sempre elencato nel pannello Messaggi, anche quando non compare come popup. Gli allarmi di sicurezza di un veicolo armato compaiono sempre come popup.

## Pannello dei messaggi

![La sezione Pannello dei messaggi: Raggruppa ripetizioni attivo, Unisci una ripetizione che arriva entro 2 minuti, e la colonna Attivi ora attiva](https://docs.uavmatrix.com/it/img/mavcraft/settings/alerts-panel.webp)

- **Raggruppa ripetizioni:** lo stesso testo di nuovo aggiunge un contatore invece di una nuova riga.
- **Unisci una ripetizione che arriva entro:** quanto attendere prima che una ripetizione ottenga una nuova riga.
- **Colonna Attivi ora:** mostra gli avvisi e gli errori ancora in corso.

## Silenziati per ora

![La sezione Silenziati per ora con un messaggio, GPS 1: disturbo rilevato, 15 minuti rimanenti, e un pulsante Riattiva](https://docs.uavmatrix.com/it/img/mavcraft/settings/alerts-silenced.webp)

Fai clic destro su un popup o su una riga in Messaggi per silenziarlo da 1 minuto fino a 1 ora, oppure per **questo volo**. Resta elencato in Messaggi, ma non compare come popup né viene letto. I messaggi silenziati sono elencati qui, con un pulsante per riportarli indietro.

Mentre il veicolo è armato, un allarme di sicurezza può essere silenziato per 5 minuti al massimo.

## Testi disattivati

![La sezione Testi disattivati con un testo, EKF3 IMU0 is using GPS, un pulsante Riattiva e Ripristina impostazioni messaggi](https://docs.uavmatrix.com/it/img/mavcraft/settings/alerts-muted.webp)

Un testo disattivato resta silenzioso finché non lo riattivi. Disattiva un testo dalla sua riga nel pannello Messaggi. **Ripristina impostazioni messaggi** ripristina i valori predefiniti.

## Voce

![La sezione Voce: Leggi gli avvisi ad alta voce attivo, Voce Ava inglese, volume, velocità di lettura, toni di avviso e un pulsante Prova](https://docs.uavmatrix.com/it/img/mavcraft/settings/alerts-voice.webp)

- **Leggi gli avvisi ad alta voce:** attiva o disattiva la voce.
- **Voce:** **Ava** è una voce inglese registrata. Arriva come plugin gratuito. **Predefinita di sistema** usa la voce del tuo computer.
- **Registra nomi e testi nuovi:** la prima volta che Ava ha bisogno di un nuovo nome o testo, quelle parole vengono inviate una volta a UAVmatrix per essere registrate, e la registrazione viene conservata su questo computer. Il testo non viene memorizzato. Disattivala per non inviare nulla.
- **Toni di avviso:** un tono per un avviso, due per uno critico.
- **Prova** riproduce un esempio.

## Annunci

![La sezione Annunci: un interruttore acceso o spento per cambi di modalità, armamento, waypoint, batteria, collegamento, GPS, messaggi dell'autopilota e traffico, e annunci di quota](https://docs.uavmatrix.com/it/img/mavcraft/settings/alerts-announce.webp)

Scegli cosa viene letto ad alta voce.

- **Leggi i messaggi da:** quanto deve essere grave un messaggio dell'autopilota per essere letto ad alta voce.
- **Annunci di quota:** dice la quota ogni tot metri. 0 lo disattiva.
- **Lettura di stato:** dice quota, velocità e batteria ogni tot secondi. 0 la disattiva.

Una batteria critica viene sempre annunciata.

## Soglie di avviso

![La sezione Soglie di avviso: batteria bassa 30 %, batteria critica 15 %, tensioni, avviso dispersione celle, segnale radio, perdita di pacchetti, quota e distanza dalla base](https://docs.uavmatrix.com/it/img/mavcraft/settings/alerts-thresholds.webp)

I livelli a cui MavCraft ti avvisa sull'HUD, nella barra in alto e a voce. 0 disattiva un controllo.

- Usa i due livelli di **tensione** quando la percentuale della batteria non è calibrata. Valgono per l'intero pacco.
- L'**Avviso dispersione celle** richiede una batteria che riporti ogni cella.
- **Quota sopra la base** e **Distanza dalla base** ti avvisano soltanto. Non fermano il veicolo. Per questo, usa il [geofence](https://docs.uavmatrix.com/it/mavcraft/settings/safety/#geofence).

## Regole di avviso

Crea i tuoi avvisi su qualsiasi valore inviato dal veicolo.

![Una regola di avviso aperta: valore Corrente, quando sopra 45 A, per almeno 3 s, dire Corrente alta, gravità Avviso, poi Parla, Tono e Messaggio, per il veicolo attivo, ripeti ogni 30 s](https://docs.uavmatrix.com/it/img/mavcraft/settings/alerts-rule-open.webp)

1. Clicca **Aggiungi regola**.
2. Scegli il **Valore**, per esempio **Corrente**.
3. In **Quando**, scegli sopra o sotto e scrivi il limite. **Ora** mostra il valore in questo momento.
4. **Per almeno** indica quanto deve durare. Qualche secondo evita falsi allarmi.
5. In **Di'**, scrivi ciò che vuoi sentire e vedere.
6. Scegli la **Gravità** e cosa deve succedere: **Parla**, **Tono** o **Messaggio**.
7. Clicca **Prova** per provarla.

Alcune regole utili:

| Regola | Valore | Quando | Per almeno |
| --- | --- | --- | --- |
| Corrente alta | Corrente | sopra 45 A | 3 s |
| Vicino al limite di quota | Quota | sopra 110 m | 1 s |
| Pochi satelliti | Satelliti | sotto 8 | 5 s |

Source: https://docs.uavmatrix.com/it/mavcraft/settings/messages-and-alerts/
