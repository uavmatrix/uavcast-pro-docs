# Mappa

> Scegli un fornitore di mappe in MavCraft GCS, attiva il terreno 3D e la visione sintetica, scarica le mappe per volare offline e aggiungi le chiavi di Mapbox, Esri, MapTiler o Google.

La scheda **Mappa** sul bordo destro decide quale mappa vedi. Per ciò che viene disegnato sopra, vedi [Sovrapposizioni mappa](https://docs.uavmatrix.com/it/mavcraft/settings/map-overlays/). Tutte le impostazioni valgono per ogni mappa: Vola, Pianifica, 3D e le mappe nella propria finestra.

## Fornitore di mappe

![La sezione Mappa: fornitore OpenStreetMap, tipo Strada, mappa scura disattivata, elevazione Terrain Tiles e terreno per il veicolo attivo](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-base.webp)

- **Fornitore:** OpenStreetMap funziona subito. Alcuni altri richiedono una chiave. Vedi [Chiavi API](https://docs.uavmatrix.com/it/mavcraft/settings/map/#api-keys).
- **Tipo:** strada, satellite, ibrida o terreno, a seconda del fornitore.
- **Mappa scura:** più comoda per gli occhi di notte.
- **Elevazione:** da dove arrivano le quote del terreno. Vengono usate per la quota sotto il cursore, il profilo del terreno in Pianifica e la vista 3D.
- **Terreno per il veicolo:** invia le quote del terreno al veicolo quando le richiede, così il volo che segue il terreno funziona senza file del terreno sulla sua scheda SD.

| Fornitore | Copre | Richiede una chiave | Scarica per uso offline |
| --- | --- | --- | --- |
| OpenStreetMap, OpenTopoMap | Mondo | No | No |
| Kartverket | Norvegia | No | Sì |
| USGS National Map | Stati Uniti | No | Sì |
| Esri, Mapbox, MapTiler | Mondo | Sì | No, ma i tile già visti restano in cache |
| VWorld | Corea del Sud | Sì | No |
| Server di tile personalizzato | A tua scelta | Dipende dal server | Se il tuo server lo consente |

## Vista 3D

![La sezione Vista 3D: terreno da AWS Terrain Tiles, esagerazione, edifici Nessuno, edifici OSM o Google Photorealistic 3D, e campi per un token di Cesium ion e una chiave di Google Maps Platform](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-3d.webp)

Passa tra 2D e 3D con il pulsante nella barra in alto. La vista 3D è gratuita. La tua mappa viene stesa sopra il terreno.

- **Terreno:** AWS Terrain Tiles non richiede chiavi e funziona offline per le aree che hai scaricato.
- **Esagerazione:** disegna le colline più alte, così il terreno è più facile da leggere. I valori restano veri.
- **Edifici e superficie 3D:** gli edifici semplici richiedono un token Cesium ion gratuito. Google Photorealistic 3D richiede una tua chiave di Google Maps Platform, e Google ti addebita l'uso.
- **Il mio budget mensile di sessioni Google:** MavCraft ti avvisa quando ne hai usato l'80 %.

Le chiavi sono conservate nel portachiavi di questo computer.

Per ottenere un token Cesium ion, crea un account su [ion.cesium.com](https://ion.cesium.com/), apri **Access Tokens** e copia il token predefinito.

## Visione sintetica

![La sezione Visione sintetica: Terreno dietro l'HUD attivo, Mostra vista del terreno, campo visivo Come HUD, inclinazione camera Fissa, percorso della missione e altri veicoli attivi](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-synth.webp)

Mostra il terreno davanti, come lo vede il veicolo.

- **Terreno dietro l'HUD:** usato quando non c'è video sotto l'HUD.
- **Mostra vista del terreno:** apre il terreno come se fosse una fotocamera.
- **Campo visivo** e **Inclinazione camera:** impostali come la tua fotocamera reale, così le due immagini coincidono.
- **Percorso della missione** e **Altri veicoli e traffico:** disegnali nell'immagine del terreno.

La visione sintetica è un aiuto, non un sensore. Non mostra alberi, gru o linee elettriche.

## Mappe offline

![La sezione Mappe offline: cache di navigazione, Ombreggia le aree non in cache Offline, e i pulsanti Aggiungi area, Importa ed Esporta](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-offline.webp)

Scarica un'area a casa, poi vola senza internet.

1. Scegli un fornitore che permette il download, come Kartverket, USGS o il tuo server di tile.
2. Clicca **Aggiungi area** e disegna l'area sulla mappa.
3. Imposta i **Livelli di zoom**. Un numero più alto dà più dettaglio e un download più grande. Clicca **Scarica**.

**Ombreggia le aree non in cache** disegna un motivo sulle parti della mappa che resteranno vuote senza internet. **Importa** apre un file MBTiles o un pacchetto di tile da un altro computer. **Esporta** ne salva uno.

## Chiavi API

![La sezione Chiavi API con campi vuoti per Mapbox, Esri, MapTiler e VWorld](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-tokens.webp)

Incolla la chiave del fornitore che vuoi usare, poi scegli quel fornitore in **Fornitore**. Le chiavi restano su questo computer.

- **Mapbox:** [account.mapbox.com](https://account.mapbox.com/) › **Tokens**. Usa il token pubblico che inizia con `pk.`
- **Esri:** una chiave API di [ArcGIS Location Platform](https://location.arcgis.com/).
- **MapTiler:** [cloud.maptiler.com](https://cloud.maptiler.com/) › **API keys**.
- **VWorld:** [vworld.kr](https://www.vworld.kr/).

## Stile Mapbox

![La sezione Stile Mapbox con i campi Account e Stile](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-mapbox.webp)

Usa una mappa creata in Mapbox Studio. In Studio, apri il menu **Condividi** dello stile e guarda l'URL dello stile. Contiene entrambi i valori:

```text
mapbox://styles/<account>/<style>
```

Poi scegli Mapbox come fornitore e **Personalizzato** come tipo.

## Server di tile personalizzato

![La sezione Server di tile personalizzato con un campo URL, un campo attribuzione e un pulsante Usa tile personalizzati](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-custom.webp)

Scrivi l'indirizzo del tuo server di tile e clicca **Usa tile personalizzati**.

- `{z}`, `{x}` e `{y}` sono il livello di zoom, la colonna e la riga.
- `{-y}` serve per i server che contano le righe dal basso (TMS).
- `{s}` serve per i server con i sottodomini a, b e c.

```text
https://tiles.example.com/{z}/{x}/{y}.png
http://192.168.1.10:8080/styles/basic/{z}/{x}/{y}.png
https://{s}.tiles.example.com/{z}/{x}/{-y}.png
```

## Cache dei tile

![La sezione Cache dei tile: Cache disco massima 1024 MB e Cache memoria massima 128 MB](https://docs.uavmatrix.com/it/img/mavcraft/settings/map-cache.webp)

Quanto spazio possono occupare i tile della mappa mentre navighi. Le aree offline che hai scaricato non contano e non vengono mai rimosse da questo limite.

Source: https://docs.uavmatrix.com/it/mavcraft/settings/map/
