# Simulatore

> Avvia l'autopilota reale ArduPilot o PX4 con un copter, un aereo, un VTOL, un rover o un sottomarino simulato sul tuo computer da MavCraft GCS, e prova le missioni prima di volare.

Il cassetto **Simulatore** esegue sul tuo computer il codice reale di ArduPilot o PX4 con un veicolo simulato. Usalo per imparare, e per provare una missione o un'impostazione di sicurezza prima di volare.

Fai clic su **Simulatore** nella barra superiore mentre nessun veicolo è collegato, oppure fai clic destro sulla mappa di Vola e scegli **Simula qui**.

## Avvia un veicolo simulato

![Il cassetto Simulatore: la posizione di base, ArduPilot o PX4, i tipi di veicolo, il modello, il firmware, la prua, la velocità del simulatore, il numero di veicoli e il pulsante Avvia e collega](https://docs.uavmatrix.com/it/img/mavcraft/settings/sim-drawer.webp)

1. **Base:** trascina il segnaposto arancione sulla mappa nel punto da cui deve partire il veicolo.
2. Scegli **ArduPilot** o **PX4**, il tipo di veicolo e il **Modello**.
3. Scegli la versione del **Firmware**. **Stabile** è quella usuale.
4. Fai clic su **Avvia e collega**.

Il simulatore viene scaricato la prima volta, circa qualche MB. Dopo funziona anche offline. Il veicolo si comporta come uno reale: lo armi, cambi modalità, carichi una missione.

- **Velocità simulatore** fa scorrere il tempo più in fretta, per esempio per provare una missione lunga.
- **Veicoli** avvia uno sciame. Ogni veicolo ha il proprio ID, distanziato di 5 m.
- **Azzera parametri** parte dalle impostazioni predefinite invece di quelle dell'ultima volta.
- **In esecuzione** elenca i veicoli, con **Riavvia** e **Ferma**.

Per provare un piano, apri [Piano](https://docs.uavmatrix.com/it/mavcraft/plan/) e scegli **Vola nel simulatore**. Il piano viene caricato per te.

> **Windows e PX4**
>
> Su Windows, PX4 gira in WSL. Se non ce l'hai, esegui una volta questo comando in PowerShell come amministratore e riavvia Windows:
>
> ```powershell
> wsl --install
> ```

## Avanzate

![La sezione Avanzate: un campo per una riga di comando extra con --rate 400 come esempio, e Usa la mia build SITL](https://docs.uavmatrix.com/it/img/mavcraft/settings/sim-advanced.webp)

- **Riga di comando extra:** opzioni passate al simulatore. Per PX4, scrivi i parametri come `NAME=VALUE`.
- **Usa la mia build SITL:** esegue un programma che hai compilato tu. Ti serve su macOS, oppure per un firmware che hai modificato.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# poi scegli build/sitl/bin/arducopter
```

Per un'occhiata veloce senza alcuna configurazione, usa la [demo](https://docs.uavmatrix.com/it/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/it/mavcraft/simulator/
