# Gadget

> Aggiungi gadget alla vista Vola di MavCraft GCS, usa i Valori rapidi, cambia l'aspetto di un gadget e crea un pannello di controllo con i tuoi pulsanti d'azione.

I gadget sono strumenti che posizioni sulla vista Vola: un quadrante, un numero, una barra, un grafico, un insieme di Valori rapidi, oppure un pannello di controllo con i tuoi pulsanti. Puoi spostare, ridimensionare, bloccare ed espandere in una finestra qualsiasi gadget.

## Aggiungi un gadget

![Il menu Gadget: pannelli pronti come Pannello di controllo e Batteria, Pannelli salvati e Cabine, un elenco Suggeriti di valori con i loro tipi, e il modulo Personalizzato con i tipi Quadrante, Numero, Barra e Grafico](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Fai clic su **Gadget** in alto a destra nella vista Vola.

2. Scegli dal menu:

   - **Pannello di controllo**, **Comandi di volo**, **Controllo payload**, **Prossimità** e **Batteria** sono pannelli pronti.
   - **Pannelli salvati** e **Cabine** contengono pannelli e schede che hai salvato in precedenza.
   - **Suggeriti** elenca valori comuni, come Velocità aria, Velocità al suolo, Quota, Velocità di salita e Tensione della batteria. Scegline uno per aggiungerlo.
   - **Personalizzato** aggiunge qualsiasi valore. Cercalo, per esempio `servo3` oppure `ekf vel`, poi scegli il tipo: **Quadrante**, **Numero**, **Barra** o **Grafico**, e scegli **Aggiungi gadget**.

Fai clic destro su un gadget per aprire il suo menu:

- **Modifica…** cambia cosa mostra, il suo intervallo e i suoi livelli di avviso.
- **Stile** e **Aspetto…** cambiano come appare (vedi sotto).
- **Duplica**, **Blocca posizione**, **Apri in una finestra propria** e **Rimuovi**.

Trascina un gadget per spostarlo. Un gadget bloccato non può essere spostato finché non lo sblocchi.

## Valori rapidi

**Valori rapidi** è un piccolo elenco di valori, uno per riga, che scegli tu. Usalo per tenere d'occhio i pochi numeri che ti interessano di più.

- Aggiungi un valore con **Aggiungi valore…**, oppure contrassegnane uno con la stella nel cassetto **Stato**. Se contrassegni un valore con la stella in Stato, compare qui.
- Rimuovi un valore con **Rimuovi valore**, e rimuovi l'intero gadget con **Rimuovi gadget**.
- Un gadget vuoto dice *Aggiungi un valore, oppure contrassegna con la stella un valore nel cassetto Stato*.

## Aspetto

Fai clic destro su un gadget e scegli **Aspetto…** per cambiarne l'aspetto. Il pannello ha queste impostazioni:

![Il pannello Aspetto per un gadget quadrante, con le impostazioni Sfondo, Testo, Colore e Scala, e i pulsanti Ripristina e Applica a tutti i gadget in basso](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Sfondo:** opacità, sfocatura, bordo e ombra.
- **Testo:** mostra il nome, contorno del testo, luminosità del nome, luminosità del valore e dimensione del valore.
- **Colore:** il colore di accento, tra i dieci colori del pannello (l'arancione è il colore del tema).
- **Scala:** numeri della scala, luminosità e dimensione del testo degli assi, e la traccia.

Fai clic su **Ripristina** per tornare all'aspetto standard. Fai clic su **Applica a tutti i gadget** per dare a ogni gadget, e a quelli nuovi, questo aspetto.

## Pannello di controllo

![Il gadget pannello di controllo con i pulsanti predefiniti: Ritorno, Atterra, Mantieni, Avvia missione, Arma e Disarma](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Un pannello di controllo è un gruppo di pulsanti che inviano comandi al veicolo. Usalo per le azioni che ripeti: ritorno, atterraggio, mantenimento, avvio di una missione, armamento, cambio di modalità o impostazione di un'uscita.

### Aggiungi e modifica i pulsanti

Fai clic destro sul pannello e scegli **Aggiungi pulsante**. Fai clic destro su un pulsante per modificarlo, duplicarlo, spostarlo o rimuoverlo. Ogni pulsante ha:

- **Azione:** ritorno, atterraggio, mantieni, avvia missione, decollo, arma, disarma, modalità di volo, imposta servo, relè, funzione ausiliaria, scatta foto oppure cambia velocità.
- **Etichetta, icona e colore**, e un titolo per il pannello.
- **Conferma:** come il pulsante chiede prima di inviare. Scegli **Immediata**, **Doppio clic** (clic, poi di nuovo entro 3 secondi), **Tieni premuto** (tieni premuto finché il pulsante si riempie) o **Scorrimento** (scorri per inviare).

Alcune azioni richiedono sempre una conferma. Mentre il veicolo è armato, un pulsante può chiederne di più.

Ogni pulsante mostra perché è disattivato quando non può essere usato, per esempio *Nessun veicolo collegato*, *Il veicolo non è armato*, oppure *Questo veicolo non ha questo comando*.

### Pulsanti e cambi di veicolo

Un pulsante è configurato per il veicolo per cui è stato creato. Se scegli un altro tipo di veicolo, il pulsante mostra **Configurato per ..., non per questo ...** e aspetta. Fai clic per rimapparlo, controlla le impostazioni, poi premi **Fatto** per usarlo su questo veicolo.

I pannelli che crei sono conservati in **Pannelli salvati**, così puoi aggiungerli di nuovo dopo averli chiusi.

## Comandi di volo

**Comandi di volo** è un pannello pronto con i pulsanti di volo più comuni: Pausa, Quota, Velocità e i tuoi pulsanti. È un buon punto di partenza prima di creare il tuo pannello di controllo.

Source: https://docs.uavmatrix.com/it/mavcraft/gadgets/
