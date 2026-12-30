# Apri UAVcast-Pro da remoto

> Raggiungi le impostazioni UAVcast-Pro di un drone da ovunque tramite il proxy integrato di Fleet Manager, senza VPN e senza inoltro delle porte.

Puoi modificare le impostazioni UAVcast-Pro di un drone (telecamera, modem, stazioni di controllo a terra e così via) senza essere sulla stessa rete del drone. Nella [pagina UAV](https://docs.uavmatrix.com/it/fleet-manager/fleet/uav-details/), la scheda **UAVcast Application** ha il pulsante **Open via Proxy**, che raggiunge il drone tramite la connessione cifrata di Fleet Manager: funziona per qualsiasi drone online, senza VPN. Usalo per modifiche di configurazione e gestione di base.

Il proxy è riservato a Owner e Admin. Fleet Manager lo nega ai Viewer con **Access denied. Only administrators can access UAVcast remotely.**

## Apri tramite Proxy

1. Nella pagina UAV, seleziona **Open via Proxy**.
2. Leggi la finestra **Remote UAVcast Access via Proxy** e seleziona **Continue**.
3. UAVcast-Pro si apre in una nuova scheda, sulla sua pagina **Application**. Accedi con l'utente UAVcast-Pro del drone: il proxy non trasmette il tuo accesso a Fleet Manager. (Un drone che non ha ancora utenti UAVcast-Pro si apre senza accesso.)

![Finestra Remote UAVcast Access via Proxy con l'elenco delle funzionalità non disponibili](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Finestra Remote UAVcast Access via Proxy, che elenca le funzionalità WebSocket non disponibili: telemetria live, stato della connessione MAVLink e mappa di volo.*

Il proxy trasporta le normali richieste di pagina, non le connessioni live. **WebSocket features unavailable** indica che questi elementi non funzionano attraverso il proxy:

- telemetria live e aggiornamenti in tempo reale
- stato della connessione MAVLink
- la mappa di volo

Ogni richiesta ha 30 secondi per completarsi. Su un collegamento lento, le pagine pesanti possono andare in timeout con **Request timed out. UAVcast may be unreachable.** Se il drone è offline compare **Drone is offline. UAVcast interface is not available.**

> **Attenzione alle impostazioni di rete tramite il proxy**
>
> Il proxy passa per la connessione internet del drone. Se modifichi il modem, la priorità di rete o le impostazioni VPN e il drone perde la connessione internet, anche il proxy si interrompe, e per risolvere il problema serve l'accesso locale.

Source: https://docs.uavmatrix.com/it/fleet-manager/fleet/remote-uavcast/
