# Sovrapposizioni mappa

> Mostra spazio aereo, aeroporti, radar della pioggia, vento e traffico aereo sulla mappa di MavCraft GCS, ottieni la tua chiave openAIP gratuita e scegli etichette, linee di direzione e valori di pianificazione.

Queste sezioni della scheda **Mappa** scelgono cosa viene disegnato sopra la mappa. Per la mappa in sé, vedi [Mappa](https://docs.uavmatrix.com/it/mavcraft/settings/map/).

## Spazio aereo e aeroporti

![La sezione Spazio aereo e aeroporti: Spazio aereo attivo, i tipi Proibito, Ristretto, Pericolo, Controllato e Altro, Nascondi sopra 1500 m, riempimento, Controllo missione e un campo per la Chiave openAIP](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-airspace.webp)

Lo spazio aereo richiede una chiave gratuita di openAIP:

1. Crea un account su [openaip.net](https://www.openaip.net/) e accedi.
2. Apri il tuo profilo e vai su **API clients**.
3. Crea un client e copia la sua **API key**.
4. Incollala in **Chiave openAIP** e clicca **Salva**.

Poi scegli quali tipi mostrare, e nascondi lo spazio aereo che inizia molto sopra di te con **Nascondi sopra**. **Controllo missione** avvisa in Pianifica quando la rotta attraversa lo spazio aereo o passa vicino a un aeroporto.

- **Scarica man mano che la mappa si muove** carica lo spazio aereo dei paesi visibili, e lo conserva per volare offline.
- **File OpenAir** importa un file dalla tua autorità o dal tuo club. Non richiede chiavi.
- **Aeroporti**, **Eliporti** e **Anello intorno agli aeroporti** non richiedono chiavi. Clicca **Aggiorna** una volta per scaricare l'elenco degli aeroporti.

> **avviso**
>
> Serve solo per la pianificazione. Controlla sempre le mappe ufficiali e i NOTAM prima di volare.

## Meteo

![La prima parte della sezione Meteo: radar della pioggia con sorgente, opacità e animazione, e vento con quota, stile, densità, barra meteo e previsione](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-weather-radar.webp)

- **Mostra radar pioggia:** le ultime due ore di pioggia, in movimento. **Fonte radar** può anche essere NEXRAD per gli Stati Uniti, oppure il tuo indirizzo.
- **Mostra vento:** il vento come linee o frecce in movimento. **Quota: Auto** segue il tuo veicolo.
- **Barra meteo sulla mappa:** cursori per ora e quota, direttamente sulla mappa.
- **Previsione:** vento fino a 12 ore in avanti.

![La seconda parte della sezione Meteo: il sito per il briefing del punto di lancio, Apri briefing, Aggiungi gadget meteo, e I miei limiti per vento, raffica, pioggia, temporale, temperatura e indice Kp](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-weather-limits.webp)

**Apri briefing** mostra il meteo nel tuo punto di lancio ora per ora e indica **Via libera**, **Attenzione** o **Stop** confrontandolo con **I miei limiti**. Imposta i limiti dal manuale del tuo drone.

Le mappe del vento sono gratuite per uso non commerciale. Gli utenti commerciali aggiungono una propria chiave di [Open-Meteo](https://open-meteo.com/en/pricing) in fondo alla sezione.

## Livelli del plugin

I plugin possono aggiungere livelli propri alla mappa, come i NOTAM o il traffico navale. Una volta installato un plugin, i suoi livelli sono elencati qui, ognuno con un interruttore. Vedi [Plugin](https://docs.uavmatrix.com/it/mavcraft/plugins/).

## Striscia di telemetria

![La sezione Striscia di telemetria: Mostra nella vista Vola attivo, dimensione testo Normale, e una casella per ogni valore](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-tele-strip.webp)

Una piccola scheda nella vista Vola con i numeri più importanti. Scegli la dimensione del testo e spunta i valori che vuoi.

## Linee di direzione

![La sezione Linee di direzione: interruttori per le linee di Prua, Navigazione, Waypoint, Rotta e Virata con i loro colori, lunghezza della linea, Freccia del vento, dettagli al passaggio del mouse, icona del veicolo e dimensione dell'icona](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-lines.webp)

Le linee colorate mostrano dove punta il veicolo e dove sta andando. **Legenda sulla mappa** scrive i nomi delle linee sulla mappa.

Questa sezione contiene anche la **Freccia del vento**, gli ostacoli dai sensori di **Prossimità**, i dettagli che vedi passando sopra un veicolo, e la dimensione e l'aspetto dell'icona del veicolo.

| Linea | Colore | Mostra |
| --- | --- | --- |
| Prua | Rosso | Dove punta il muso |
| Navigazione | Verde | La prua che vuole l'autopilota |
| Waypoint | Arancione | La direzione verso il waypoint attuale |
| Rotta | Nero | Dove si muove davvero il veicolo |
| Virata | Ciano | La curva che sta percorrendo ora |

## Etichette veicoli

![La sezione Etichette veicoli: Mostra impostato su Flotta, con Nome, Modalità, Quota e Batteria % selezionati](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-vehicle-label.webp)

Un'etichetta sopra ogni veicolo. **Flotta** mostra le etichette quando c'è più di un veicolo. Clicca i valori che vuoi nell'etichetta. Anche i valori dei tuoi script Lua compaiono qui:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Traffico ADS-B

![La sezione Traffico ADS-B: Mostra traffico attivo, Mostra traffico demo, Nominativo e quota, e Sorgente traffico Solo veicolo](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-adsb.webp)

Mostra gli aerei con equipaggio vicini a te. **Sorgente traffico** indica da dove arrivano:

- **Solo veicolo:** un ricevitore ADS-B sul drone.
- **Ricevitore locale (SBS):** dump1090, readsb o PiAware sulla tua rete. Scrivi il suo indirizzo e la sua porta, di solito `30003`.
- **Internet:** gratuito, ma con qualche secondo di ritardo e con dei buchi. Non usarlo mai per evitare una collisione.

**Mostra traffico demo** mostra aerei inventati, così puoi vedere come appare.

### Alianti e avvisi di prossimità

![Alianti (OGN) con Mostra alianti e parapendii spento, e le distanze dell'Avviso di prossimità: avviso entro 1000 m e 150 m in verticale, segnalazione entro 3000 m e 300 m in verticale](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-ogn.webp)

- **Mostra alianti e parapendii:** aggiunge i tracker FLARM, FANET e OGN dell'Open Glider Network, via internet.
- **Avviso entro** e **Segnalazione entro:** quanto deve essere vicino un aereo, in orizzontale e in altezza, prima che ti venga segnalato. Ricevi un avviso anche quando la sua rotta lo porterà così vicino entro 30 secondi.

## Pianificazione

![La sezione Pianificazione: quota predefinita 30 m, quota di decollo 10 m, riferimento di quota Relativo, Verifica l'altezza disattivata, tipo di waypoint Rettilinea, Mantieni, raggio di accettazione e velocità di crociera](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-planning.webp)

I valori iniziali dei nuovi waypoint in [Pianifica](https://docs.uavmatrix.com/it/mavcraft/plan/). I waypoint che hai già non cambiano.

- **Riferimento quota:** da cosa si misura la quota: base, livello del mare o il terreno sotto.
- **Verifica l'altezza:** mantiene i nuovi waypoint alla stessa altezza dal terreno, anche in collina.
- **Tipo di waypoint:** **Rettilinea** va da punto a punto. **Spline** percorre una curva morbida (ArduCopter e Rover).
- **Raggio di accettazione:** 0 usa l'impostazione del veicolo.
- **Velocità di crociera (per i tempi):** serve solo per calcolare il tempo di volo.

## Info cursore

![La sezione Info cursore: riquadro info cursore attivo, posizione Cursore e coordinate Decimali](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-cursor-info.webp)

Un piccolo riquadro sulla mappa di Pianifica con la posizione e l'altezza del terreno sotto il mouse, e la distanza dall'ultimo waypoint e dalla base. Può seguire il mouse oppure restare in un angolo. Le **Coordinate** possono essere decimali, in gradi, minuti e secondi, oppure MGRS.

Source: https://docs.uavmatrix.com/it/mavcraft/settings/map-overlays/
