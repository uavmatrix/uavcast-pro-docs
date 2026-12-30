# VPN

> Collega drone e stazione di controllo a terra alla stessa rete privata con la tua rete Tailscale o ZeroTier, così telemetria e video funzionano via 4G/LTE.

Via 4G/LTE il drone riceve un indirizzo dall'operatore mobile, che la stazione di controllo a terra non può raggiungere. Una VPN risolve il problema: il drone e la stazione di controllo a terra entrano nella stessa rete privata e ricevono su di essa indirizzi fissi, ovunque si trovino e qualunque rete utilizzino. Apri **Rete Privata Virtuale** nella barra laterale.

UAVcast-Pro collega il drone alla tua **tailnet Tailscale** o alla tua rete **ZeroTier**. Scegli quella che usi già, oppure quella più semplice da configurare per il tuo team.

![Pagina Rete Privata Virtuale con VPN attiva, Tailscale selezionato e Informazioni VPN che mostra Non Connesso](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Rete Privata Virtuale con Tailscale selezionato su un drone non ancora connesso.*

> **Fleet Manager non gestisce più una propria VPN**
>
> Fleet Manager mostra i tuoi droni sulla mappa live e li controlla tramite la connessione cifrata di ciascun drone, senza alcuna VPN da configurare. Una VPN su questa pagina serve solo per inviare telemetria e video direttamente a una stazione di controllo a terra come QGroundControl o Mission Planner. Per far volare un drone accoppiato da una stazione di controllo a terra, vedi [Collega una stazione di controllo a terra a Fleet Manager](https://docs.uavmatrix.com/it/fleet-manager/connect-gcs/).

## Quale usare?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Account | Il tuo account Tailscale | La tua rete ZeroTier (gestita da te) |
| Configurazione sul drone | Accedi con un link nel browser o con una chiave di autenticazione | Incolla un ID di rete |
| Stazioni di controllo a terra | Unisciti alla tua tailnet | Unisciti alla tua rete |
| Ideale per | Team che usano già Tailscale | Team che usano già ZeroTier |

Da questa pagina puoi collegare il drone a una sola VPN alla volta.

> **UAVnet è in dismissione**
>
> UAVnet, il controller ZeroTier ospitato da UAVmatrix su uavnet.uavmatrix.com, viene dismesso. Se i tuoi droni usano una rete UAVnet, spostali sulla tua rete Tailscale o ZeroTier. Il pulsante **Apri Controller UAVNet** di questa pagina apre UAVnet.

## Tailscale

UAVcast-Pro installa Tailscale. Scegli come il drone effettua l'accesso in una delle due schede.

**Login Web**

1. Imposta **Attiva VPN** su **Sì** e scegli **Tailscale** in **Servizi**.
2. In **Login Web**, seleziona **Genera URL di login**, poi **Autentica questo dispositivo**.
3. Accedi a Tailscale nella nuova scheda e approva il dispositivo.
4. Torna in UAVcast-Pro: lo stato passa a **Connesso** e mostra **Indirizzo IPv4**, **Nome Host** e **Tailnet**.

**Chiave di Autenticazione**

1. Nella [console di amministrazione di Tailscale](https://login.tailscale.com/admin/settings/keys), genera una chiave di autenticazione. Impostala come pre-approvata; rendila riutilizzabile se configuri più droni.
2. In UAVcast-Pro, scegli **Tailscale**, apri **Chiave di Autenticazione**, incolla la chiave (`tskey-auth-…`) e, se vuoi, imposta **Nome Host (Opzionale)**.
3. Seleziona **Connetti con Chiave di Autenticazione**.

Usa questa opzione per i droni su cui non hai un browser a portata di mano, oppure per configurare molti droni allo stesso modo.

Installa Tailscale sulla stazione di controllo a terra, accedi alla stessa tailnet e usa il suo IP Tailscale (`100.x.y.z`) come destinazione nelle Stazioni di Controllo a Terra.

Quando è connesso, **Interfaccia Disattivata** disattiva l'interfaccia Tailscale senza uscire dall'account, **Interfaccia Attivata** la riattiva e **Disconnetti** rimuove il dispositivo dalla tailnet.

## ZeroTier

Usa questa opzione se gestisci una tua rete ZeroTier, ad esempio in ZeroTier Central o su un controller proprio.

### Collega il drone

1. In UAVcast-Pro, vai su **Rete Privata Virtuale**.
2. Imposta **Attiva VPN** su **Sì**.
3. In **Servizi**, scegli **ZeroTier**.
4. Incolla l'ID di rete a 16 caratteri in **ID Rete** e seleziona **Unisciti alla Rete**.
5. Autorizza il drone nel tuo controller ZeroTier se la rete è privata. Il pannello **Rete ZeroTier** mostra poi **Connesso** e l'**IP Dispositivo**.

**ACCESS_DENIED** significa che il membro non è ancora autorizzato.

### Collega la stazione di controllo a terra

1. Installa [ZeroTier One](https://www.zerotier.com/download/) sul computer della stazione di controllo a terra.
2. Unisciti allo stesso ID di rete: su Windows e macOS dall'icona ZeroTier nella barra delle applicazioni o nella barra dei menu (**Join New Network**); su Linux con `sudo zerotier-cli join <network-id>`.
3. Autorizzala nel controller e annota l'indirizzo IP che riceve.

Nelle [Stazioni di Controllo a Terra](https://docs.uavmatrix.com/it/uavcast-pro/ground-stations/) imposta **IP o Host di Destinazione** sull'IP **ZeroTier** della stazione di controllo a terra. Telemetria e video ora passano dalla VPN.

> **Passare da Wi-Fi a 4G**
>
> ZeroTier e Tailscale seguono la rete migliore disponibile. Puoi partire dal Wi-Fi sul campo: quando il Wi-Fi esce dalla portata, il collegamento passa al modem senza che cambi alcun indirizzo.

## Riferimento impostazioni

| Impostazione | Predefinito | Valori | Note |
| --- | --- | --- | --- |
| **Attiva VPN** | **No** | **Sì**, **No** |  |
| **Servizi** | **ZeroTier** | **ZeroTier**, **Tailscale** | Disattivato finché la VPN non è attiva. |
| **ID Rete** (ZeroTier) | vuoto | ID di rete ZeroTier a 16 caratteri | Dal tuo controller ZeroTier. |
| **Chiave di Autenticazione** (Tailscale) | vuoto | `tskey-auth-…` |  |
| **Nome Host (Opzionale)** (Tailscale) | nome host del sistema | testo | Nome mostrato nella console di amministrazione Tailscale. |

## Risoluzione dei problemi

| Sintomo | Verifica |
| --- | --- |
| ZeroTier mostra **ACCESS_DENIED** | Autorizza il membro nel tuo controller ZeroTier. |
| Connesso, ma nessuna telemetria alla stazione di controllo a terra | La destinazione usa ancora l'IP LAN. Usa l'IP VPN della stazione di controllo a terra e consenti UDP 14550 e 5600 nel suo firewall. |
| *No VPN Information Available* | La VPN è disattivata o il servizio non è in esecuzione. Controlla **Attiva VPN** e i **Registri azioni**. |
| Il login web di Tailscale mostra *No Authentication URL* | Usa invece la scheda **Chiave di Autenticazione**. |

Le interfacce compaiono nella pagina [Reti](https://docs.uavmatrix.com/it/uavcast-pro/connectivity/networks/) come `zt…` (ZeroTier) oppure `tailscale0`, contrassegnate **VPN**.

Ancora bloccato? Consulta [VPN collegata ma il drone non è raggiungibile](https://docs.uavmatrix.com/it/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/it/uavcast-pro/connectivity/vpn/
