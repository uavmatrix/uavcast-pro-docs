# Collega una stazione di controllo a terra

> Dopo l'accoppiamento, Fleet Manager mostra il tuo drone senza VPN e senza nulla da configurare. Fallo volare da MavCraft tramite il collegamento diretto del drone, oppure da QGroundControl o Mission Planner tramite la VPN propria del drone.

Una volta che un drone è [accoppiato](https://docs.uavmatrix.com/it/fleet-manager/pair-uav/), Fleet Manager lo mostra già sulla mappa live, ne trasmette la telemetria e ti permette di controllarlo, senza VPN e senza nulla da configurare. Questa connessione passa per il collegamento cifrato del drone, quindi per la maggior parte dei team **non c'è altro da fare**: Fleet Manager è la tua stazione di controllo a terra, nel browser.

Ti serve il resto di questa pagina solo se vuoi anche far volare il drone da un software di controllo a terra separato sul tuo computer.

> **La VPN di Fleet Manager è stata dismessa**
>
> Fleet Manager non gestisce più una VPN privata per la tua organizzazione. I droni raggiungono Fleet Manager tramite la propria connessione cifrata, e una stazione di controllo a terra si collega o tramite il collegamento diretto del drone o tramite la VPN propria del drone, come descritto qui sotto. La rete Tailscale o ZeroTier del drone, configurata in UAVcast-Pro, continua a funzionare.

## Vola da MavCraft

[MavCraft](https://docs.uavmatrix.com/it/mavcraft/) è l'app di controllo a terra di UAVmatrix per Windows, macOS e Linux. Si collega direttamente a un drone tramite il **collegamento diretto** del drone: nessuna VPN, nessun port forwarding e nulla da aprire sul router.

1. **Copia il Connect ID del drone.** In Fleet Manager apri **Connect GCS** nella barra laterale. Ognuno dei tuoi droni mostra un **Connect ID**, il codice che identifica il suo collegamento diretto. Copia il Connect ID del drone che vuoi far volare.
2. **Aggiungi la connessione in MavCraft.** In MavCraft aggiungi una connessione e incolla il Connect ID. (Se apri la scheda **Open in MavCraft** di un drone in Fleet Manager, il Connect ID viene inserito automaticamente.)
3. **Approva la stazione di controllo a terra sul drone.** Apri UAVcast-Pro, vai su **Stazioni di Controllo a Terra** e, sotto **Direct link**, seleziona **Allow** per la stazione in attesa. Conferma il codice a 6 cifre che mostra MavCraft.

MavCraft riceve ora video e telemetria del drone tramite il collegamento diretto. Ogni stazione di controllo a terra viene approvata per singolo drone, quindi nessuno raggiunge il drone di un altro operatore.

## Vola da QGroundControl o Mission Planner

QGroundControl e Mission Planner raggiungono un drone tramite una rete privata, non tramite il collegamento diretto. Fleet Manager non fornisce più questa rete, quindi usa la **VPN propria** del drone:

1. **Attiva una VPN in UAVcast-Pro.** Sul drone, apri UAVcast-Pro e attiva **Tailscale** o **ZeroTier** nelle impostazioni VPN. Vedi [Raggiungi il drone su 4G con una VPN](https://docs.uavmatrix.com/it/uavcast-pro/connectivity/vpn/).

2. **Collega la stazione di controllo a terra alla stessa rete.** Unisci il laptop con QGroundControl o Mission Planner allo stesso tailnet Tailscale o alla stessa rete ZeroTier, così condivide un indirizzo privato con il drone.

3. **Invia i flussi alla stazione.** In UAVcast-Pro apri **Stazioni di Controllo a Terra** e aggiungi l'indirizzo VPN del laptop come destinazione, con le sue porte di telemetria e video. Vedi [Invia telemetria e video alla tua stazione di controllo a terra](https://docs.uavmatrix.com/it/uavcast-pro/ground-stations/).

4. **Collega il software di controllo a terra.**

   - **QGroundControl:** la telemetria su UDP 14550 si connette automaticamente. Per il video, apri **Application Settings → Video**, imposta **Source** su **UDP h.264 Video Stream** e la porta UDP su quella che hai impostato in UAVcast-Pro.
   - **Mission Planner:** scegli **UDP** nel menu a tendina della connessione, seleziona **Connect** e inserisci la porta di telemetria.

Per più droni su un solo laptop e per la disposizione delle porte, vedi [Trasmissione verso più stazioni di controllo a terra](https://docs.uavmatrix.com/it/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/it/fleet-manager/connect-gcs/
