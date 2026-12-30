# Assistente AI

> Come funziona l'assistente AI facoltativo di MavCraft GCS: risposte pratiche con i link alla pagina giusta, diagnosi di armamento e schianti dai log di volo, parametri, modalità di volo e bozze di missione, la tua chiave API e perché non invia mai nulla al controllore di volo.

L'assistente AI risponde in linguaggio semplice alle domande su MavCraft GCS e sul tuo veicolo. Chiedi « come faccio a far cambiare modalità di volo a un pulsante del joystick? », « imposta il baud rate di serial0 a 57600 », « perché non si arma? », « perché si è schiantato nell'ultimo volo? » oppure « fai il rilievo del campo sulla mappa a 60 m ». L'assistente cerca la risposta, legge lo stato di salute del veicolo e i log di volo, ti indirizza alla pagina giusta con un pulsante, suggerisce la modifica o prepara la bozza della missione.

L'assistente è **disattivato** per impostazione predefinita. Lo attivi tu, scegli il fornitore di AI e inserisci la tua chiave API. Finché è disattivato, non viene inviato nulla a nessun fornitore.

> **Non invia mai comandi al controllore di volo**
>
> L'assistente può solo leggere e suggerire. Una modifica suggerita a un parametro finisce nella pagina Params come modifica non salvata, e arriva al veicolo solo quando **tu** premi **Scrivi** lì, come una modifica che hai digitato tu. Una bozza di missione finisce nella vista Piano come modifiche non salvate, e arriva al veicolo solo quando **tu** premi **Scrivi** lì. L'assistente non può armare, cambiare modalità, scrivere parametri, caricare missioni né inviare qualsiasi altro comando.

![Il pannello Assistente che suggerisce un nuovo valore di SERIAL0_BAUD nella vista Fly](https://docs.uavmatrix.com/it/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Attivalo

1. Apri il pannello **Assistente**: la scheda con la stellina sul bordo destro della vista Fly, in basso. Finché non salvi una chiave, si apre sulla scheda **Impostazioni**. (**App** › **Assistente AI** ha anche un pulsante che ti porta lì.)

2. Scegli un **Fornitore**:

   - **Anthropic** per i modelli Claude. Crea una chiave su [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** per i modelli GPT. Crea una chiave su [platform.openai.com](https://platform.openai.com/api-keys).
   - **Server proprio** per qualsiasi server compatibile con OpenAI, come Ollama, LM Studio o vLLM, sul tuo computer o sulla tua rete.

3. Controlla il **Modello**. MavCraft imposta un valore predefinito per ogni fornitore. **Prova connessione** carica i modelli che la tua chiave può usare, così puoi sceglierne un altro dalla lista.

4. Incolla la tua **Chiave API** e premi **Salva chiave**. Salvare una chiave attiva **Assistente**. Un server locale spesso non richiede una chiave: imposta tu **Assistente** su **Acceso**.

5. Per **Server proprio**, inserisci l'**URL del server**, per esempio `http://localhost:11434/v1` per Ollama.

6. Premi **Prova connessione** per verificare che la chiave e l'URL funzionino.

Una volta salvata la chiave, il pannello passa alla scheda **Chat** e puoi iniziare a fare domande. Passa da **Chat** a **Impostazioni** in cima al pannello quando vuoi. Premi **Ctrl+K** (**Cmd+K** su macOS) e digita « assistente » o « chiave API » per aprirlo da qualsiasi punto.

![La scheda Impostazioni del pannello Assistente, con l&#39;avviso di sicurezza in cima](https://docs.uavmatrix.com/it/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### La tua chiave API

La chiave è tua e il fornitore ti addebita ciò che chiedi. MavCraft la conserva nel portachiavi di sistema: Gestione credenziali di Windows, il Portachiavi di macOS o il Secret Service di Linux. Se non è disponibile alcun portachiavi, la chiave viene conservata solo fino alla chiusura di MavCraft, e le impostazioni lo dicono. Premi **Rimuovi chiave** (la **×** accanto) per eliminarla.

La chiave viene inviata solo al fornitore che hai scelto, e solo quando fai una domanda.

## Fai una domanda

Scrivi nella casella in fondo al pannello e premi **Invio**. **Maiusc+Invio** aggiunge una nuova riga. Gli esempi sotto una conversazione vuota sono un buon punto di partenza.

Mentre lavora, l'assistente cerca le informazioni in MavCraft: ogni pagina, pannello, gadget e strumento della vista Piano e come si usa ciascuno, le modalità di volo del tuo veicolo, i nomi dei parametri e la loro documentazione, le porte seriali, i messaggi recenti del veicolo e dove si trova ogni impostazione. Sotto ogni risposta, **Ho guardato** elenca ciò che ha controllato. Premi **Ferma** per annullare e **Nuova conversazione** per ricominciare.

L'assistente risponde nella lingua in cui scrivi. Conosce i nomi dei parametri di ArduPilot e PX4, inclusi quelli che ArduPilot 4.7 ha rinominato, e i parametri che MavCraft conosce sui controllori di volo ACFLY.

### Come faccio...?

Chiedi dove si trova qualcosa o come farlo, e la risposta indica il percorso e i passi, per esempio **Configurazione › Radiocomando › Joystick** con come assegnare a un pulsante l'azione **Modalità**. Un pulsante sotto la risposta, come **Apri Configurazione › Radiocomando › Joystick**, ti porta lì.

### Modalità di volo

Le modalità cambiano tra un autopilota e l'altro: ArduPilot ha **Loiter** e, sugli aerei, **Cruise**, mentre PX4 e ACFLY hanno **Position**. L'assistente legge l'elenco di modalità del tuo veicolo. Se chiedi una modalità che il tuo veicolo non ha, come Cruise su un multirotore, te lo dice e indica la più vicina tra le sue.

## Modifiche suggerite

Quando la risposta è una modifica, l'assistente la mostra come una scheda contrassegnata **Modifica suggerita · non inviata**:

- il parametro, il suo valore attuale e quello suggerito, con il significato di ciascun valore
- l'unità, e **Riavvio richiesto** quando il veicolo usa il nuovo valore solo dopo un riavvio
- il motivo del suggerimento
- avvisi quando contano: il veicolo è armato, il valore è il risultato di una calibrazione, la porta è quella USB, oppure la modifica spegnerebbe MAVLink sulla porta a cui sei collegato

MavCraft controlla ogni suggerimento prima di mostrare la scheda. Il parametro deve esistere sul tuo veicolo, non deve essere di sola lettura, e il valore deve essere nell'intervallo consentito e tra le opzioni possibili. Per esempio, ArduPilot non ha la velocità di 57000 baud, quindi l'assistente suggerisce 57600 (memorizzato come `57`) e spiega il motivo.

### Controlla e scrivi

Premi **Controlla in Params** sulla scheda. MavCraft apre la pagina Params filtrata sul parametro, con il valore suggerito come modifica non salvata contrassegnata **dall'assistente**.

![La pagina Params con il valore suggerito come modifica non salvata, contrassegnata come dall&#39;assistente, e il pulsante Scrivi](https://docs.uavmatrix.com/it/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Controlla il valore, poi premi **Scrivi** per inviarlo al veicolo. Premi la **×** nel valore per scartarlo. Non si scrive nulla finché non premi **Scrivi**. **Ignora** sulla scheda scarta il suggerimento.

### Impostazioni di MavCraft

Alcune richieste riguardano MavCraft stesso, non il veicolo: « sposta gli allarmi in alto nella finestra », « mostra la quota in piedi », « mappa satellitare », « ingrandisci il testo ». L'assistente conosce le impostazioni di MavCraft, i loro valori attuali e ogni scelta con il nome che l'app mostra, e le cambia per te su questo computer:

- Le impostazioni di uso quotidiano (posizione e dimensione del testo dei popup, unità, tema, lingua, dimensione dell'interfaccia, mappa, video, valori predefiniti di pianificazione e così via) cambiano subito. La scheda mostra **Modificato**, con **Annulla** per ripristinarle e **Mostra** per aprire il pannello su quell'impostazione.
- Le impostazioni che decidono se vedi o senti un avviso (avvisi vocali, toni di avviso, quali popup compaiono, livelli di avviso per batteria e collegamento) attendono te: la scheda mostra **Applica**, e non cambia nulla finché non lo premi. **Annulla** funziona anche lì.

Le impostazioni che non può cambiare, come le chiavi delle mappe o gli indirizzi di connessione, hanno un pulsante che apre il pannello dove si trova l'impostazione e la indica. Nessuna di queste impostazioni raggiunge il veicolo.

## Diagnosticare i problemi

Chiedi all'assistente cosa è andato storto, per esempio:

- « Perché non si arma? »
- « Perché si è schiantato nell'ultimo volo? »
- « Perché è entrato in RTL? »
- « La vibrazione nel mio ultimo volo è troppo alta? »
- « In Loiter gira come in un vortice, cosa devo controllare? »

Risponde basandosi sulle prove, non su supposizioni. Indica tempi, valori e messaggi che ha trovato, ne spiega il significato, e suggerisce il passo successivo con un pulsante verso la pagina giusta. Quando le prove non bastano, lo dice e ti indica cosa controllare.

### Cosa controlla

- **Stato di salute del veicolo:** gli stessi controlli di armamento e dei sensori della checklist di pre-volo e della barra in alto, più gli ultimi messaggi PreArm, per ogni veicolo collegato.
- **Log di volo:** i file `.bin` e `.ulg` della pagina **Log**, e il log aperto in **Analisi log**. Prima legge un riepilogo del volo (modalità, errori, failsafe, eventi, vibrazioni, batteria, GPS, EKF, uscite dei motori, come è finito il volo), poi guarda più da vicino il momento che conta, per esempio i secondi prima di uno schianto. Un log di telemetria `.tlog` contiene solo ciò che è stato inviato sul collegamento, quindi può dire meno.
- **Il log dell'app:** il log recente di MavCraft, per problemi di collegamento, video e connessione.
- **Parametri modificati:** i parametri diversi dai valori predefiniti, con i valori di calibrazione tenuti a parte.
- **Una guida alla risoluzione dei problemi** per i problemi più comuni (armamento, bussola, GPS, EKF, vibrazioni, schianti, failsafe, batteria, alimentazione, motori, taratura, radiocomando, collegamento, video, missioni), con i parametri e le pagine che li risolvono.

Per fargli leggere il log di un volo che è ancora sul veicolo, scaricalo prima: apri **Log**, poi **Sul veicolo**, e scarica il volo. L'assistente legge i log solo su questo computer.

Le posizioni (latitudine e longitudine) non vengono mai inviate al fornitore. Riceve eventi, errori e letture come altezza, velocità, assetto, vibrazioni e batteria.

## Prepara una bozza di missione

Chiedi waypoint o un rilievo, per esempio:

- « Fai il rilievo del campo sulla mappa a 60 m »
- « Aggiungi 6 waypoint in un cerchio di 40 m attorno alla base »
- « Fai un corridoio lungo questa strada, largo 50 m »

L'assistente non vede la mappa. Colloca la missione dove è centrata la mappa del Piano (oppure attorno alla base, o alle coordinate che gli dai), e costruisce i rilievi con lo stesso strumento della vista Piano. La scheda contrassegnata **Missione bozza · non inviata** mostra il numero di righe, la distanza, il tempo di volo, l'altezza e le foto, e avvisa dello spazio aereo che il percorso attraversa o degli aeroporti vicini, con lo stesso controllo della barra degli strumenti del Piano.

Premi **Metti nel Piano**. Le righe compaiono nella vista Piano come modifiche non salvate. Un rilievo resta modificabile: trascina i suoi angoli sul campo vero e premi **Aggiorna** nel pannello del rilievo. Controlla la missione, poi premi **Scrivi** per inviarla al veicolo.

## Cosa può leggere

Sotto **Cosa può leggere** nella scheda **Impostazioni** dell'assistente scegli cosa MavCraft può condividere con il fornitore:

| Voce | Predefinito | Cosa viene condiviso |
| --- | --- | --- |
| Tipo di veicolo, firmware e parametri | Acceso | Nomi dei parametri, valori e loro documentazione, porte seriali |
| Impostazioni di MavCraft GCS | Acceso | Mappa, video, unità, popup, avvisi e altre impostazioni dell'app con i valori attuali, e il pannello in cui si trova ciascuna. Spento impedisce anche di cambiarle |
| Messaggi del veicolo, motivi PreArm e stato | Acceso | Messaggi di stato recenti e i controlli di armamento e dei sensori, così può spiegare un errore PreArm |
| Log di volo e log dell'app | Acceso | Eventi, errori e letture dai log di volo su questo computer (mai le posizioni), e il log recente dell'app MavCraft |
| La missione in modifica e l'area della mappa | Acceso | Waypoint, base e centro della mappa, così può preparare le missioni |
| Telemetria in tempo reale e posizione | Spento | Modalità, assetto, velocità, quota, posizione, GPS, batteria e qualità del collegamento |

L'assistente vede solo ciò che è spuntato. Riceve una copia dei valori quando chiedi, non una connessione in tempo reale al veicolo. Le tue domande e i valori condivisi vanno al fornitore che hai scelto, secondo le condizioni sulla privacy di quel fornitore. Con **Server proprio**, nulla lascia la tua rete.

## Come MavCraft impedisce che faccia volare il drone

La regola per cui l'assistente non invia nulla al controllore di volo è integrata in MavCraft, non è affidata al modello di AI:

- L'assistente ha due tipi di strumenti: strumenti che **leggono** una copia dello stato di MavCraft, e strumenti che **propongono** una modifica sotto forma di scheda. L'unica cosa che può cambiare da sé sono le impostazioni di MavCraft su questo computer, elencate una per una, ciascuna con Annulla. Non esiste alcuno strumento che scriva un parametro, carichi una missione o invii un comando.
- La parte di MavCraft che parla con il fornitore di AI non ha accesso al collegamento con il veicolo.
- Un parametro suggerito diventa una modifica non salvata nella pagina Params solo quando premi **Controlla in Params**. Scriverlo richiede comunque la tua pressione su **Scrivi**, con gli stessi controlli di ogni altra modifica di parametro. Una bozza di missione funziona allo stesso modo nella vista Piano.
- Test automatici verificano a ogni rilascio che nessun codice dell'assistente possa raggiungere le parti di MavCraft che inviano dati a un veicolo.

Le risposte dell'AI possono comunque sbagliare. Leggi ogni suggerimento prima di scriverlo, soprattutto per i failsafe, le porte seriali e i valori di calibrazione, e prova le modifiche a terra.

## Risoluzione dei problemi

- **Nessuna chiave salvata:** incolla la tua chiave nella scheda **Impostazioni** dell'assistente e premi **Salva chiave**.
- **La chiave è stata rifiutata:** controlla di aver copiato tutta la chiave e che appartenga al fornitore che hai scelto.
- **Modello non trovato:** premi **Prova connessione** e scegli un modello dalla lista.
- **Limite di richieste superato o credito esaurito:** attendi un momento, oppure controlla la pagina di fatturazione del tuo fornitore.
- **Non trova il mio log:** scarica il volo dal veicolo in **Log** › **Sul veicolo**, oppure aprilo in **Analisi log**, poi chiedi di nuovo.
- **Il server proprio non risponde:** controlla l'URL del server, incluso il `/v1` alla fine, e che il server sia attivo e raggiungibile da questo computer.

Source: https://docs.uavmatrix.com/it/mavcraft/ai-assistant/
