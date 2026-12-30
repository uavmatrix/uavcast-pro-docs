# Plugin

> Che cos'è un plugin di MavCraft GCS e come si usa: installazione dal registro, le etichette Ufficiale, Community, Verificato e Non verificato, cosa aggiunge un plugin (temi, layout HUD, livelli della mappa, checklist, script Lua, comandi, viste sostituite, driver di dispositivo), proposte di parametri e missioni, il badge Pilota il drone e Accesso al volo, plugin ad accesso completo, la barra di sicurezza, le firme e l'avvio sicuro.

I plugin aggiungono gadget, temi, dati della mappa, comandi, driver di dispositivo e altre funzioni a MavCraft GCS senza modificare l'app. Li installi dalla pagina **Plugin**. I plugin di UAVmatrix, come **Agent MCP** (vedi [Controllo agente (MCP)](https://docs.uavmatrix.com/it/mavcraft/plugins/agent-control/)), sono elencati sotto **Da UAVmatrix**.

## Tipi di plugin

La pagina del plugin indica di che tipo è.

| Tipo | Che cos'è | Cosa viene eseguito |
| --- | --- | --- |
| **Solo dati** (pacchetto) | Temi di colore, layout HUD, livelli della mappa, checklist di pre-volo e script Lua per il drone. | Niente. MavCraft usa direttamente i dati. |
| **Gadget e pagine** (plugin UI) | Una piccola pagina web: gadget, comandi, una pagina che lavora in background, o una pagina che sostituisce una vista integrata. | Il suo codice viene eseguito in una sandbox. Raggiunge MavCraft solo tramite l'SDK. Vedi [La sandbox](https://docs.uavmatrix.com/it/mavcraft/plugins/#the-sandbox). |
| **Driver di dispositivo** | Legge un dispositivo, come un sonar o un sensore di gas, su una porta che scegli, e ne mostra i valori. | In una sandbox dentro MavCraft, con CPU e memoria limitate. Riceve solo quella porta. Solo desktop. |
| **Programma ad accesso completo** | Un suo programma sul tuo computer, per le cose che una sandbox non può fare, come il software di una telecamera o di una radio di un produttore. | Un programma separato con tutti i diritti del tuo account utente. Vedi [Accesso completo a questo computer](https://docs.uavmatrix.com/it/mavcraft/plugins/#full-access-to-this-computer). Solo desktop. |

## Installa un plugin

1. Apri **Plugin** dalla barra sinistra. Usa i filtri per mostrare solo **Pacchetti**, i plugin **Verificati**, gli **Aggiornamenti**, oppure i plugin che **Funzionano con questo drone**.

2. Scegli un plugin. Il pannello elenca ciò che può fare, dal rischio più alto al più basso.

3. Fai clic su **Installa**. La finestra ti chiede di accettare ogni permesso che il plugin elenca.

   - I plugin Community ti chiedono di spuntare una casella di rischio.
   - Un plugin che può far volare il drone chiede una sua spunta. Vedi [Pilota il drone](https://docs.uavmatrix.com/it/mavcraft/plugins/#flies-the-drone).
   - Un plugin ad accesso completo ti chiede di spuntare **Ho capito che questo programma può fare tutto ciò che può il mio account utente**, a ogni installazione e a ogni aggiornamento.

4. Usa ciò che aggiunge dalla sua pagina. Vedi [Cosa aggiunge](https://docs.uavmatrix.com/it/mavcraft/plugins/#what-it-adds).

Per gestire i plugin installati, apri **App › Plugin**. Lì puoi attivare o disattivare un plugin, tornare alla versione precedente dopo un aggiornamento, rimuoverlo, oppure premere **Tutti i plugin spenti** per spegnerli tutti insieme.

Nulla si installa o si aggiorna da solo. Un aggiornamento che aggiunge un permesso ti chiede di nuovo. Gli aggiornamenti attendono che tutti i droni siano disarmati.

## Cosa aggiunge

La pagina di un plugin ha un elenco chiamato **Cosa aggiunge**. Ogni voce ha un pulsante che la usa, così non devi cercarla nell'app. I pulsanti funzionano mentre il plugin è attivo.

| Voce | Pulsante | Cosa succede |
| --- | --- | --- |
| Gadget | **Aggiungi a Fly** o **Mostra** | Aggiunge il gadget alla vista Fly, o mostra quello che c'è già. |
| Tema di colore | **Usa** | Cambia l'app sul tema. Puoi anche sceglierlo in **App › Aspetto › Tema del plugin**. |
| Layout HUD | **Usa su HUD** | Sostituisce il tuo layout HUD per quel tipo di veicolo. **Ripristina** nell'editor del layout HUD riporta quello predefinito. |
| Livello della mappa | **Mostra** o **Nascondi** | Mostra il livello su ogni mappa. Trovi anche i livelli dei plugin in **Mappa › Livelli del plugin**. |
| Checklist di pre-volo | **Aggiungi al pre-volo** | Aggiunge le voci alla tua checklist di pre-volo. Diventano tue, quindi restano anche se rimuovi il plugin. |
| Script Lua | **Installa sul drone** | Copia lo script sul controllore di volo (solo ArduPilot). Solo quando tutti i droni sono disarmati, dopo una conferma. |
| Comando | **Esegui** | Esegue un comando di Ctrl+K. Vedi [Comandi](https://docs.uavmatrix.com/it/mavcraft/plugins/#commands). |
| Sostituisce una vista | **Usa al posto di Fly** (o di un'altra vista) | Vedi [Viste mostrate da un plugin](https://docs.uavmatrix.com/it/mavcraft/plugins/#views-shown-by-a-plugin). |
| Valore | (nessuno) | Un valore di un driver di dispositivo. Vedi [Driver di dispositivo](https://docs.uavmatrix.com/it/mavcraft/plugins/#device-drivers). |

### Temi

Un tema di plugin cambia i colori, e può cambiare anche caratteri, dimensioni e forme in tutta l'app. Si applica solo mentre il suo plugin è attivo. In avvio sicuro, quando il plugin è spento e dopo **Tutti i plugin spenti**, l'app torna al suo aspetto semplice.

Mentre un tema di plugin è attivo, la [barra di sicurezza](https://docs.uavmatrix.com/it/mavcraft/plugins/#the-safety-strip) compare in fondo alla finestra.

### Comandi

I plugin possono aggiungere comandi in tre punti:

- **Ctrl+K**, la tavolozza dei comandi;
- il **menu del tasto destro di ogni mappa**, con il punto su cui hai cliccato;
- il **menu di un veicolo**, con quel veicolo.

Ogni comando mostra il nome del plugin. Un comando non può fare nulla che il plugin non possa già fare: ogni chiamata è controllata rispetto ai suoi permessi. Se un comando richiede il gadget del plugin e nessuno è mostrato, MavCraft ti dice di mostrare prima il gadget.

Alcuni plugin eseguono una pagina senza finestra mentre sono attivi, così i loro comandi funzionano anche senza un gadget. Questo è il permesso **Esegui in background**.

### Proposte

Un plugin può suggerire modifiche ai parametri o una missione. Non le scrive mai. Ottieni una scheda che dice cosa suggerisce il plugin:

1. Premi **Controlla**. Le modifiche finiscono in **Parametri**, o la missione in **Piano**, come modifiche non salvate contrassegnate con il nome del plugin.
2. Controllale. Cambiale o scartale come preferisci.
3. Solo il tuo **Scrivi** invia qualcosa al drone.

Premi **Ignora** per scartare il suggerimento.

### Viste mostrate da un plugin

Un plugin con il permesso **Sostituisci le viste integrate** può mostrare la propria pagina al posto di Fly, Piano, Configurazione, Params o Strumenti. Non cambia nulla finché non premi **Usa al posto di Fly** (o la vista che il plugin indica) nella sua pagina.

La vista mostra poi una barra in alto: **Mostrata da** il plugin, e **Usa la vista integrata**. Un clic ti riporta indietro, e MavCraft ricorda la tua scelta per quella vista. La [barra di sicurezza](https://docs.uavmatrix.com/it/mavcraft/plugins/#the-safety-strip) resta in fondo. Non viene sostituito nulla in avvio sicuro o quando il plugin è spento.

### Driver di dispositivo

Un driver legge un dispositivo su una porta seriale di questo computer, su un socket UDP o su una connessione TCP. Nella pagina del plugin, sotto **Porta del dispositivo**:

1. Scegli la porta (e la velocità, per una porta seriale), oppure digita l'indirizzo del dispositivo.
2. Premi **Avvia**.

La pagina mostra se il driver è in funzione, quanti valori al secondo legge, i suoi valori e il suo ultimo errore. I valori numerici compaiono anche in **Stato** sotto **Valori dei plugin**, nel selettore dei valori dei gadget (Valori rapidi, quadranti, barre) e nelle regole di avviso, con nomi come «Distanza (Sensore a linea)».

Un driver non può prendere una porta seriale usata da un collegamento con un drone. Se fallisce, ci riprova tre volte, poi resta fermo finché non premi **Avvia**. I driver funzionano solo sui computer desktop.

## Etichette

Ogni plugin porta una di queste etichette.

| Etichetta | Significato |
| --- | --- |
| **Ufficiale** | Creato da UAVmatrix. |
| **Community** | Creato da qualcun altro e inserito nel registro tramite una richiesta di modifica (pull request). UAVmatrix non lo ha testato a fondo. Il suo installatore ti chiede di spuntare una casella di rischio. Provalo prima nel simulatore. |
| **Verificato** | Un plugin Community la cui versione attuale è stata letta da un manutentore. Non è una garanzia che sia sicuro per volare. |
| **Non verificato** | Caricato da una cartella del tuo computer, non dal registro. Vedi [Plugin non verificati](https://docs.uavmatrix.com/it/mavcraft/plugins/#unverified-plugins). |

Due etichette rosse ti avvisano di cosa può fare un plugin:

- **Pilota il drone**: può inviare comandi di volo. Vedi [Pilota il drone](https://docs.uavmatrix.com/it/mavcraft/plugins/#flies-the-drone).
- **Accesso completo a questo computer**: esegue un suo programma. Vedi [Accesso completo a questo computer](https://docs.uavmatrix.com/it/mavcraft/plugins/#full-access-to-this-computer).

## Permessi

La finestra di installazione elenca ogni permesso prima che tu accetti. Un aggiornamento che ne aggiunge uno ti chiede di nuovo.

| Permesso | Nella finestra | Cosa consente al plugin di fare | Rischio |
| --- | --- | --- | --- |
| `telemetry.read` | Leggi telemetria | Leggere posizione, altezza, velocità, batteria e modalità dei tuoi droni, e i valori dei driver di dispositivo in funzione. | Basso |
| `gadget` | Aggiungi gadget | Aggiungere gadget alla vista Fly e conservare le loro impostazioni con il tuo layout. | Basso |
| `notify` | Mostra messaggi | Mostrare brevi popup con il proprio nome, fino a 6 al minuto. | Basso |
| `storage` | Conserva le sue impostazioni | Conservare un piccolo archivio su questo computer, fino a 256 KB. | Basso |
| `net` | Accedi a internet | Richiedere indirizzi https, solo sugli host che elenca. Un pacchetto lo usa per le tessere della mappa. | Medio |
| `service` | Esegui in background | Eseguire una pagina senza finestra mentre il plugin è attivo. | Medio |
| `params.propose` | Proponi modifiche ai parametri | Leggere i parametri del drone e suggerire nuovi valori. Non si scrive nulla finché non premi Scrivi. | Medio |
| `mission.propose` | Proponi missioni | Leggere il piano e suggerire una missione. Non si invia nulla finché non premi Scrivi. | Medio |
| `ui.replace` | Sostituisci le viste integrate | Mostrare una sua pagina al posto di una vista integrata, solo dopo che lo attivi. | Medio |
| `local.server` | Ascolta su questo computer | Ascoltare su 127.0.0.1, solo per i programmi di questo computer. Lo usa l'Agent MCP. | Medio |
| `device.port` | Usa una porta del dispositivo | Leggere e scrivere sull'unica porta che scegli nella sua pagina. Niente droni, file o internet. Solo driver. | Alto |
| `vehicle.scripts` | Metti script Lua sul drone | Offrire script Lua da installare sul controllore di volo, solo quando premi Installa con tutti i droni disarmati. | Alto |
| `flight.command` | Pilota il drone | Inviare comandi di volo tramite il filtro dei comandi, solo ai droni che consenti. Mostrato con il badge rosso **Pilota il drone**. | Alto |
| `system.full` | Accesso completo a questo computer | Eseguire un suo programma con i diritti del tuo account utente. MavCraft non può limitare ciò che fa. | Completo (sopra alto) |

Non esiste alcun permesso per i messaggi MAVLink grezzi, per armare fuori dal filtro dei comandi, per scrivere parametri senza di te, per collegamenti o file. La porta di un driver è quella che scegli tu, mai un collegamento con un drone.

## Pilota il drone

Un plugin con il permesso `flight.command` porta un badge rosso **Pilota il drone** nella sua scheda nell'elenco, nella finestra di installazione e nell'elenco dei plugin. La sua finestra di installazione chiede una spunta in più.

- **Solo tramite il filtro dei comandi.** Il plugin invia richieste tipizzate, come decollo, vai a, orbita, rientro o atterraggio. MavCraft controlla ciascuna in base al tipo di drone, al suo stato e ai tuoi limiti, e il suo supervisore segue il lavoro. Il plugin non invia mai comandi direttamente al drone.
- **Non vola nulla finché non lo consenti.** Installarlo non concede nulla. Nella pagina del plugin, sotto **Accesso al volo**, scegli per ogni drone: **No (solo vedere)**, **Chiedi a ogni lavoro** (ogni lavoro attende che tu lo approvi nella barra in alto) oppure **Senza chiedere**. Scegli **Questa sessione** o **Sempre**.
- **Fermalo in qualsiasi momento.** **Revoca** (per drone, oppure **Revoca tutto**) ferma subito i lavori del plugin; i droni restano in posizione. **Ferma** nella barra in alto o nella barra di sicurezza fa lo stesso. Spegnere il plugin, rimuoverlo, aggiornarlo e **Tutti i plugin spenti** fermano anche i suoi lavori.
- **Hai sempre l'ultima parola.** Se cambi modalità, muovi le leve di comando o premi Invio, il lavoro lascia subito quel drone.
- **Solo simulatori.** In questa versione ogni drone reale viene rifiutato, qualunque cosa tu consenta. Un plugin non verificato può far volare solo i simulatori.

I limiti che un plugin deve rispettare, come la quota massima e la distanza massima, sono quelli in **App › Plugin › Limiti per i plugin che volano**. Si applicano a ogni plugin che vola, anche all'Agent MCP. Ogni richiesta, rifiuto e comando viene scritto in `plugin-flight-audit.jsonl` nella cartella dei log.

Per l'Agent MCP, vedi [Controllo agente (MCP)](https://docs.uavmatrix.com/it/mavcraft/plugins/agent-control/).

## Accesso completo a questo computer

Un plugin ad accesso completo esegue un suo programma sul tuo computer, con i diritti del tuo account utente. Può leggere, cambiare e inviare i tuoi file, usare la rete e i dispositivi, e fare tutto ciò che puoi fare tu. MavCraft non può isolarlo in una sandbox. Per questo:

- porta l'etichetta rossa più grande, **Accesso completo a questo computer**, sulla sua scheda, nella sua pagina e in **App › Plugin**;
- la finestra di installazione ti chiede di spuntare **Ho capito che questo programma può fare tutto ciò che può il mio account utente**, a ogni installazione e a ogni aggiornamento;
- nel registro deve essere **open source**, il suo programma è **compilato dal registro a partire dal codice sorgente**, e **ogni versione è verificata** da un manutentore. MavCraft rifiuta di installarne uno non verificato;
- prima di ogni avvio MavCraft controlla che il programma sia quello firmato dal registro. Se è stato modificato, non parte.

I suoi comandi di volo passano comunque solo dal filtro dei comandi, verso i droni che consenti.

Nella pagina del plugin, sotto **Programma**, vedi se è in funzione, quante volte è ripartito dopo un arresto anomalo, e il suo log. **Ferma** lo blocca finché non premi **Avvia**. Se si blocca tre volte di seguito, resta fermo finché non premi **Avvia**.

Non gira mai in avvio sicuro. **Tutti i plugin spenti**, spegnerlo, rimuoverlo, aggiornarlo o tornare a una versione precedente, un blocco dal registro e la chiusura di MavCraft lo fermano insieme a tutto ciò che ha avviato. I plugin ad accesso completo funzionano solo sui computer desktop.

Installane uno solo se ti fidi del suo autore e ti serve ciò che fa.

## La barra di sicurezza

Mentre un tema di plugin è attivo, una vista è mostrata da un plugin, o un plugin vola, MavCraft mantiene una sottile barra in fondo alla finestra. Nessun plugin può coprirla o cambiarne l'aspetto. Mostra:

- quanti droni sono armati;
- l'allarme critico o il failsafe più recente;
- quale plugin sta volando, con **Ferma**;
- **Usa la vista integrata** quando un plugin mostra una vista;
- **Tutti i plugin spenti**, che ti chiede conferma nella barra stessa.

## Firme e controlli

I plugin del registro vengono controllati prima di essere installati.

- **Elenco firmato.** Il registro pubblica il proprio elenco di plugin (`index.json`) con una firma Ed25519. MavCraft include le chiavi pubbliche del registro. Un elenco che nessuna di quelle chiavi verifica viene rifiutato, anche una copia nella cache.
- **Controllo del pacchetto.** Un pacchetto scaricato deve corrispondere alle dimensioni e all'hash SHA-256 indicati dall'elenco firmato. Se non corrisponde, MavCraft non lo decomprime.
- **Controllo dei file.** L'elenco firmato contiene anche lo SHA-256 di ogni file del pacchetto. Dopo la decompressione non deve mancare, cambiare o esserci in più nessun file. Un plugin ad accesso completo non può essere installato senza questo elenco.
- **Controllo del manifest.** Il `plugin.toml` del pacchetto deve corrispondere esattamente alla voce firmata, inclusi i permessi, gli host che può raggiungere e i suoi gadget.
- **Decompressione sicura.** I file vengono decompressi in una nuova cartella. I percorsi che finirebbero fuori da quella cartella, e i link, vengono rifiutati.
- **Lista di blocco.** Il registro può bloccare un plugin. MavCraft lo spegne: un plugin che può volare viene fermato subito, gli altri alla prossima disarmatura. Un plugin bloccato non può più essere riattivato.

I plugin caricati da una cartella non sono firmati dal registro, quindi sono sempre **Non verificati**.

## Plugin non verificati

Un plugin caricato da una cartella del tuo computer funziona solo con un simulatore, con la demo o con il replay di un log. Per farlo funzionare con droni reali, attiva **Plugin non verificati su droni reali** in **App › Plugin**. Disattivalo quando non ti serve più.

Due cose non cambiano con questo interruttore:

- Un plugin non verificato può far volare solo i simulatori.
- Il programma di un plugin non verificato ad accesso completo parte solo quando attivi **Esegui plugin con accesso completo non verificati** in **App › Plugin**, e mai mentre è collegato un drone reale. Quell'interruttore serve agli sviluppatori di plugin.

## La sandbox

Il codice dei plugin non viene eseguito nella finestra principale di MavCraft.

- La pagina di un plugin UI è mostrata in un riquadro isolato (sandbox). Non ha cookie, memoria locale, accesso agli interni dell'app né accesso alla finestra di MavCraft.
- Può caricare solo i propri file. Non può aprire connessioni di rete né riquadri da solo.
- Ogni chiamata a MavCraft passa da un intermediario, che la controlla rispetto ai permessi che hai accettato. Un plugin spento non riceve nulla.
- L'accesso alla rete passa solo da MavCraft, solo verso gli host che il plugin elenca, via https.
- Un driver di dispositivo viene eseguito in un interprete dentro MavCraft, con limiti di CPU e memoria. Riceve solo la sua porta.

## Avvio sicuro

Per avviare MavCraft con tutti i plugin spenti, usa l'opzione `--no-plugins`. Puoi anche premere **App › Plugin › Tutti i plugin spenti** mentre MavCraft è in funzione. Non parte nulla finché non riattivi i plugin: niente gadget, temi, viste sostituite, driver, programmi o lavori di volo. La pagina Plugin mostra un avviso quando MavCraft è stato avviato in modalità sicura.

## Buone abitudini

- Installa solo ciò che ti serve, e leggi i permessi prima di accettare.
- Preferisci un pacchetto o un plugin verificato quando c'è una scelta.
- Prova un plugin Community o non verificato prima nel simulatore o nella demo.
- Tieni disattivati **Plugin non verificati su droni reali** ed **Esegui plugin con accesso completo non verificati**, a meno che tu non abbia un motivo per attivarli.
- Segnala un plugin dannoso al [registro dei plugin](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Plugin di esempio

Il [registro dei plugin](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) contiene un esempio per ogni tipo. Caricane uno con **Plugin › Carica da cartella…** per vedere cosa fa.

| Esempio | Mostra |
| --- | --- |
| Rain watch | Un gadget con una previsione di pioggia e un avviso. Vedi [Rain watch](https://docs.uavmatrix.com/it/mavcraft/plugins/rain-watch/). |
| Field pack | Un tema, un layout HUD, livelli della mappa, una checklist e uno script Lua. |
| Quick commands | Comandi in Ctrl+K e nei menu della mappa e del veicolo, con proposte di parametri e missioni. |
| Simple cockpit | Una cabina con numeri grandi che puoi usare al posto della vista Fly. |
| Orbit here | Un plugin che vola: fa orbitare un simulatore intorno al punto in cui si trova. |
| Line sensor | Un driver di dispositivo per un sensore di distanza seriale. |
| Hello (full access) | Un programma ad accesso completo che mostra un popup quando un drone supera i 10 m. |

## Pagine di questa sezione

- [Controllo agente (MCP)](https://docs.uavmatrix.com/it/mavcraft/plugins/agent-control/): il plugin Agent MCP, che permette agli agenti AI di far volare i simulatori.
- [Rain watch](https://docs.uavmatrix.com/it/mavcraft/plugins/rain-watch/): il plugin di esempio ufficiale.
- [Crea un plugin](https://docs.uavmatrix.com/it/mavcraft/plugins/developers/): come scrivere un plugin di ogni tipo, provarlo e inserirlo nel registro.

Source: https://docs.uavmatrix.com/it/mavcraft/plugins/
