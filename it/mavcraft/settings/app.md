# App, Log e Aiuto

> Cambia il tema, la lingua e le unità di MavCraft GCS, gestisci plugin e aggiornamenti, trova e riproduci i log di volo e invia la diagnostica all'assistenza.

Questi pannelli si trovano nella **barra sinistra**. Riguardano MavCraft stesso, non un singolo veicolo.

## Aspetto

![La sezione Aspetto: tema Scuro o Chiaro, dimensione interfaccia da 80 a 150, lingua e Schermata iniziale attiva](https://docs.uavmatrix.com/it/img/mavcraft/settings/app-appearance.webp)

- **Tema:** scuro, oppure chiaro per la luce intensa del giorno.
- **Dimensione interfaccia:** ingrandisce o rimpicciolisce tutto. **Ctrl +**, **Ctrl −** e **Ctrl 0** fanno lo stesso.
- **Lingua:** MavCraft parla 36 lingue. Il cambio è immediato.
- **Schermata iniziale:** mostrata nella vista Vola quando non è collegato alcun drone, con i tuoi droni e l'ultimo lavoro svolto.

## Unità

![La sezione Unità: i sistemi Metrico, Imperiale e Aviazione, e una scelta per distanza, quota, velocità, velocità di salita e temperatura](https://docs.uavmatrix.com/it/img/mavcraft/settings/app-units.webp)

Scegli un **Sistema**, oppure imposta ogni unità da solo. **Aviazione** usa i piedi per la quota, i nodi e i piedi al minuto, e i metri per la distanza.

Le unità cambiano solo ciò che vedi. I parametri sul veicolo mantengono le loro unità.

## Plugin

![La sezione Plugin: Tutti i plugin spenti, impostato su Spento, e un pulsante Apri Plugin](https://docs.uavmatrix.com/it/img/mavcraft/settings/app-plugins.webp)

**Tutti i plugin spenti** ferma tutti i plugin in una volta. Usalo per capire se un plugin causa un problema. **Apri Plugin** mostra l'elenco dei plugin che puoi installare. Vedi [Plugin](https://docs.uavmatrix.com/it/mavcraft/plugins/).

### Limiti per i plugin che volano

![La sezione Limiti per i plugin che volano: quota massima 120 m, distanza dalla base massima 500 m, velocità massima 15 m/s, batteria minima 25 %, inclinazione massima 60° e lavoro più lungo 30 minuti](https://docs.uavmatrix.com/it/img/mavcraft/settings/app-limits.webp)

Nessun plugin che pilota un drone può superare questi limiti, e vale anche per gli agenti AI. Inoltre scegli, per ogni drone e per ogni plugin, se può volare. Vedi [Controllo degli agenti](https://docs.uavmatrix.com/it/mavcraft/plugins/agent-control/).

## Aggiornamenti

- **Controlla aggiornamenti** cerca una nuova versione all'avvio dell'app e ogni poche ore. Non viene scaricato né installato nulla finché non lo scegli tu.
- **Canale:** **Stabile** è per tutti. **Beta** riceve le novità prima.
- **Controlla ora** cerca subito.

Un aggiornamento non viene mai installato mentre un veicolo è armato.

## Apri file

MavCraft apre i log di telemetria (`.tlog`), i log di volo (`.bin`, `.ulg`) e le missioni (`.plan`, `.waypoints`) con un doppio clic. Per renderlo l'app predefinita:

**Windows**

Clic destro su un log e scegli **Apri con › Scegli un'altra app**. Seleziona MavCraft GCS e spunta **Sempre**.

**macOS**

Seleziona un log nel Finder e premi **⌘I**. In **Apri con**, scegli MavCraft GCS, poi clicca **Cambia tutti**.

**Linux**

Clic destro su un log e scegli **Apri con**. Scegli MavCraft GCS e impostalo come predefinito. Questo richiede il pacchetto `.deb` o `.rpm`.

## Log

Il pannello **Log** registra ogni volo e lo riproduce.

### Registrazione

![La sezione Registrazione: registro telemetria Sempre, la cartella, salva il registro dopo ogni volo attivo, elimina i log vecchi Mai e salva log CSV disattivato](https://docs.uavmatrix.com/it/img/mavcraft/settings/logs-recording.webp)

- **Registro telemetria:** **Sempre** registra tutto dal momento in cui ti colleghi. **Solo se armato** conserva solo le sessioni in cui il veicolo era armato.
- **Cartella:** dove vengono salvati i log. L'icona della cartella la apre.
- **Salva il registro dopo ogni volo:** crea un file per ogni volo.
- **Elimina i log vecchi:** rimuove i log di telemetria più vecchi di questo. I log scaricati dal veicolo vengono conservati.
- **Salva log CSV:** scrive anche un file che puoi aprire in un foglio di calcolo.
- **Aggiungi segnalibro:** segna questo momento nel log. Premi **B** durante il volo.

### Log dell'operatore

![La sezione Log dell'operatore, ancora vuota: comandi, cambi di modalità, scritture di parametri e segnalibri compaiono qui](https://docs.uavmatrix.com/it/img/mavcraft/settings/logs-operator.webp)

Un elenco di ciò che hai fatto: comandi, cambi di modalità, parametri modificati e segnalibri, con l'ora e la risposta del veicolo.

### File di log

![La sezione Log con il pulsante Apri un log da riprodurre](https://docs.uavmatrix.com/it/img/mavcraft/settings/logs-files.webp)

I tuoi log, dal più recente. **Riproduci** rivede il volo sulla mappa e sull'HUD. **Esporta** lo salva come CSV, KML per Google Earth o GPX.

## Aiuto

Il pannello **Aiuto** contiene il numero di versione, i link e le scorciatoie da tastiera, e ti aiuta quando qualcosa non funziona.

### Diagnostica

![La sezione Diagnostica: Scarica diagnostica, Copia diagnostica, Apri la pagina dei problemi, log dettagliato spento e il log dell'app con un pulsante Mostra](https://docs.uavmatrix.com/it/img/mavcraft/settings/help-diagnostics.webp)

Se qualcosa non funziona:

1. Attiva **Log dettagliato**.
2. Fai accadere di nuovo il problema.
3. Clicca **Scarica diagnostica** e invia il file all'assistenza, oppure allegalo a una segnalazione su GitHub.

Chiavi, token e password vengono rimossi dal file. Non viene inviato nulla da solo. Spunta **Includi il log di volo più recente** solo se vuoi condividere dove hai volato.

Source: https://docs.uavmatrix.com/it/mavcraft/settings/app/
