# Link di condivisione e privacy

> Come funziona un link di condivisione di MavCraft GCS: cifratura end-to-end sul tuo computer, il relay UAVmatrix su view.uavmatrix.com che non può leggere i tuoi dati, spettatori in sola visualizzazione, scadenza del link, e cosa viene memorizzato e cosa no (GDPR).

Il cassetto **Condividi** crea un link web privato verso la tua mappa e i veicoli che scegli. Chiunque tu mandi il link può guardare in diretta da un browser, da un telefono o da un computer, senza installare nulla. Chi guarda non può controllare nulla.

Questa pagina spiega come funziona il link, chi gestisce il server che attraversa e cosa viene memorizzato e cosa no.

## Crea un link

Apri la scheda **Condividi** sul bordo destro della vista Vola e scegli:

- **Titolo:** mostrato in cima alla pagina.
- **Veicoli:** tutti i veicoli, compresi quelli che si collegano più tardi, oppure solo quelli che scegli.
- **Cosa condividere:** posizione e traccia, quota e velocità, stato, missione e geofence, video e posizione della base. La base è disattivata per impostazione predefinita. Ciò che lasci disattivato non viene mai inviato.
- **Qualità video:** Auto, Bassa, Media o Alta.
- **Il link termina dopo:** 1, 4, 8 o 24 ore. Puoi aggiungere un'ora durante la condivisione, fino a 24 ore in totale.
- **Persone che guardano insieme:** 25 per impostazione predefinita, al massimo 100.
- **Continua la condivisione dopo il riavvio di MavCraft:** il link viene conservato nel portachiavi del tuo computer e torna quando MavCraft si riavvia. Senza questa opzione, il link termina circa 10 minuti dopo la chiusura di MavCraft. Con essa, circa 1 ora.

Premi **Avvia la condivisione**, poi copia il link o mostra il suo codice QR. **Interrompi la condivisione** termina subito il link per tutti.

## Come funziona

![MavCraft cifra la vista sul tuo computer e invia i dati bloccati al relay UAVmatrix su view.uavmatrix.com. Il relay li passa ai browser che aprono il link. La chiave viaggia solo dentro il link che invii tu.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft crea un segreto** sul tuo computer: 22 caratteri casuali. Da esso MavCraft ricava due cose: un **ID del canale**, che dice al relay a quale link appartiene, e una **chiave AES-256-GCM**, che cifra i dati.
2. **MavCraft cifra tutto sul tuo computer**, i veicoli, la missione, i geofence e il video, prima che qualcosa esca dal computer.
3. **I dati cifrati vanno al relay UAVmatrix** su `view.uavmatrix.com`, che li inoltra a tutti quelli che guardano quel link. Il relay ha solo l'ID del canale. Non ha mai la chiave, quindi non può leggere posizioni, nomi, video o altro di ciò che condividi.
4. **Invii tu il link**, in chat, via e-mail o con il codice QR. Ha questo aspetto: `https://view.uavmatrix.com/#…`. La chiave si trova nella parte dopo `#`. I browser non inviano mai quella parte a un server, quindi la chiave non arriva mai al relay, a Cloudflare o a nessun altro intermediario.
5. **Il browser sblocca i dati** con la chiave del link e mostra la mappa, i veicoli e il video.

### Sola visualizzazione

Il browser di chi guarda può rispedire una sola cosa: un ping keep-alive. Non c'è modo di inviare comandi, cambiare impostazioni o raggiungere il veicolo tramite un link di condivisione. MavCraft stesso sente solo quante persone stanno guardando e quando il link termina.

### Quando un link termina

Un link termina quando premi **Interrompi la condivisione**, quando scade il tempo (24 ore al massimo), oppure quando MavCraft è stato assente per 10 minuti (1 ora con **Continua la condivisione dopo il riavvio di MavCraft**). Dopo, la pagina indica che il link è terminato. Un link terminato non può essere riaperto né ripristinato da nessuno, quindi crea un nuovo link se vuoi condividere di nuovo.

### Chi gestisce il relay

Il relay è gestito da **UAVmatrix**, che è gestito da **Kodea Solutions Egeland ENK** (Norvegia, org. nr. 911 782 162). Gira su un server affittato da **Hetzner Online GmbH**, con **Cloudflare** davanti per la protezione dagli attacchi. Cloudflare e Hetzner vedono solo dati di condivisione cifrati, come il relay.

Il relay fa parte del servizio UAVmatrix. MavCraft stesso è gratuito e open source, e il codice di cifratura si trova nel [repository pubblico di MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Privacy e GDPR

Abbiamo costruito il link di condivisione in modo che **non possiamo vedere cosa condividi**. Non conserviamo alcun dato personale su chi condivide o su chi guarda. Per far funzionare il servizio e proteggerlo dagli abusi, il relay tratta una piccola quantità di dati tecnici, elencati qui per intero.

### Cosa il relay non può vedere

- Posizioni dei veicoli, tracce, quote, nomi, missioni, geofence, posizione della base o video. Sono cifrati con una chiave che noi non abbiamo mai.
- La chiave del link o il link completo.
- Il titolo della condivisione.

### Cosa il relay conserva mentre un link è aperto

- **L'ID del canale** di ogni link aperto, un hash del token segreto che MavCraft usa per gestirlo, la data di creazione, la data di fine e il limite di spettatori. Viene salvato sul disco del server (`shares.json`) solo perché i link aperti continuino a funzionare se il relay si riavvia. Non contiene alcuna chiave né nulla su di te. Viene rimosso quando il link termina.
- **L'ID di un link terminato** per fino a 25 ore dopo la fine, così nessuno può aprire un nuovo link con lo stesso ID. Poi viene eliminato.
- **L'ultimo fotogramma cifrato** di ogni tipo (veicoli, missione, tracce), solo in memoria, così chi apre il link vede subito la mappa. È ancora cifrato e scompare quando il link termina.
- **Indirizzi IP**, solo in memoria, per limitare quanti link può creare un indirizzo all'ora e quante visualizzazioni può avere aperte. Non vengono mai scritti su disco o nei log, e vengono dimenticati quando la visualizzazione si chiude o dopo un'ora.

### Conteggi anonimi di utilizzo

Il relay conserva **contatori per giorno**, senza nulla che identifichi una persona, un link o un indirizzo IP. Ci aiutano a capire se la funzione viene usata e funziona bene:

- Link creati, link guardati, volte in cui un link è stato aperto, il massimo di persone che guardano insieme e quanto sono durati i link.
- Come sono terminati i link (interrotti, scaduti o MavCraft non più attivo).
- La versione di MavCraft e il sistema operativo di chi condivide (per esempio `0.2.30`, `windows`).
- **Paese** di chi condivide e di ogni spettatore, con due lettere (per esempio `NO`). Deriva dall'intestazione del paese di Cloudflare. L'indirizzo IP in sé non viene memorizzato.
- Il **tipo di dispositivo** di chi guarda (telefono, tablet o desktop) e il **browser** (Chrome, Edge, Safari, Firefox o altro), letti dallo User-Agent del browser. Lo User-Agent in sé non viene memorizzato.
- Se il video è stato condiviso e guardato, e quanti dati cifrati sono stati inoltrati.

Questi contatori vengono conservati per **400 giorni**, poi eliminati. Essendo solo totali giornalieri, non possono essere ricondotti a te né a un link.

### Cosa non viene conservato

- **Nessun log di accesso.** La registrazione degli accessi del server web è disattivata per `view.uavmatrix.com`.
- **Nessun cookie e nessuno script di tracciamento** nella pagina di visualizzazione. Ricorda solo la tua scelta di mappa chiara o scura nel tuo browser (archiviazione locale).
- **Nessun account.** Non devi accedere per condividere o per guardare.

### Altri servizi coinvolti

- **Cloudflare** gestisce la connessione a `view.uavmatrix.com` e vede l'indirizzo IP del visitatore, come per qualsiasi sito dietro Cloudflare. Vede solo dati di condivisione cifrati. Vedi [l'informativa sulla privacy di Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **I tile della mappa** nella pagina di visualizzazione vengono caricati da [OpenFreeMap](https://openfreemap.org/) direttamente dal browser di chi guarda. Come ogni servizio di mappe, vede l'indirizzo IP di chi guarda e quale area della mappa viene mostrata.

### I tuoi diritti

La base giuridica per i dati tecnici sopra è il nostro legittimo interesse a gestire un servizio funzionante e sicuro (articolo 6(1)(f) del GDPR). Poiché non conserviamo dati personali su chi condivide o su chi guarda, di norma non c'è nulla che potremmo cercare, correggere o eliminare che ti riguardi. Per domande, scrivici a [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) oppure leggi l'[informativa sulla privacy di UAVmatrix](https://uavmatrix.com/privacy-policy).

### Tieni privato il tuo link

Chiunque abbia il link può guardare fino alla sua fine, quindi condividilo solo con persone di cui ti fidi. Se un link arriva alla persona sbagliata, premi **Interrompi la condivisione** e creane uno nuovo.

Source: https://docs.uavmatrix.com/it/mavcraft/share/
