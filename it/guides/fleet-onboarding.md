# Integra una flotta di droni con Fleet Manager

> Pianifica le licenze, poi assegna i nomi, accoppia e collega oltre 20 droni UAVcast-Pro a UAVmatrix Fleet Manager, con ruoli del team e stazioni di terra.

Questa guida illustra come portare una flotta di, diciamo, 20 droni in [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/it/fleet-manager/) in un colpo solo: licenze, denominazione, accoppiamento e collegamento delle stazioni di terra ai droni. Presuppone che ogni drone esegua già UAVcast-Pro con il controllore di volo collegato e accesso a internet.

## 1. Pianifica le licenze

Due regole decidono se un drone può essere accoppiato:

- **Ogni drone deve avere una licenza UAVcast-Pro attiva** sul dispositivo. Una sola licenza può coprire più droni: il contatore **Dispositivi Consentiti** indica il numero di slot. Per 20 droni servono 20 slot in totale, distribuiti su una o più licenze.
- **La licenza deve appartenere a un membro dell'organizzazione** in cui accoppi. Fleet Manager confronta l'indirizzo e-mail dell'account dello store che ha acquistato la licenza con gli indirizzi e-mail dei membri. Se l'acquisto è stato fatto con un altro account, invita quell'account nell'organizzazione, oppure chiedi al supporto di aggiungere l'e-mail dell'acquisto al tuo utente.

Controlla questo prima del giorno dell'accoppiamento: un drone la cui licenza appartiene a una persona esterna viene rifiutato con **License is not owned by any member of this organization**.

## 2. Configura l'organizzazione e il team

1. Accedi a [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) con il tuo account uavmatrix.com e crea l'organizzazione. Vedi [Configura un'organizzazione](https://docs.uavmatrix.com/it/fleet-manager/set-up-organization/).
2. In **Team**, invita le persone. Owner e Admin possono accoppiare, controllare e rimuovere i droni; i Viewer possono solo osservare. Vedi [Ruoli e permessi](https://docs.uavmatrix.com/it/fleet-manager/team/roles-and-permissions/).
3. Se hai molti droni, dividi il lavoro di accoppiamento tra due o tre Admin. Ogni utente può completare 5 accoppiamenti al minuto: il limite impedisce di indovinare per tentativi, e rallenta anche una sola persona che accoppia 20 droni di seguito.

## 3. Assegna un nome a ogni drone prima dell'accoppiamento

Il nome che un drone ha in UAVcast-Pro diventa il suo nome in Fleet Manager. Concordate uno schema, per esempio `SURVEY-01` … `SURVEY-20`, ed etichetta i telai di conseguenza.

Su ogni drone, apri UAVcast-Pro → **Fleet Management** e compila **Nome Dispositivo**. Senza un nome, il drone compare con il suo hostname. Puoi rinominarlo in seguito in Fleet Manager.

## 4. Accoppia ogni drone

Ripeti per ogni drone. Con due finestre del browser affiancate (quella di UAVcast-Pro del drone e Fleet Manager), ciascuna richiede circa un minuto.

1. In UAVcast-Pro, apri **Fleet Management** e premi **Connect to Fleet Manager**. Compare un **Pairing Code** a 8 cifre. Scade dopo 5 minuti.
2. In Fleet Manager, vai su **Fleet → Connect a drone**.
3. **Select Organization**, poi **Enter Pairing Code**.
4. **Confirm Device**: controlla nome, hostname, architettura e versione di UAVcast, così accoppi il drone che credi di accoppiare.
5. **Complete Pairing**. In UAVcast-Pro, **Fleet Connection** passa a **Connected**.

![Procedura di accoppiamento in Fleet Manager nel passaggio Confirm Device, con nome UAV, hostname, architettura e versione di UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Fleet → Connect a drone, passaggio Confirm Device.*

Errori e relativo significato: [Codice di accoppiamento non valido o scaduto](https://docs.uavmatrix.com/it/troubleshooting/pairing-code-invalid/). La procedura completa è descritta in [Accoppia il tuo primo UAV](https://docs.uavmatrix.com/it/fleet-manager/pair-uav/).

## 5. Controlla la flotta

Apri **Fleet**. Ogni drone dovrebbe comparire come online. Su **Fleet Map**, ogni drone appare nella sua posizione GPS non appena il controllore di volo ha un fix. Un drone che mostra **Offline** non ha inviato dati da 20 secondi: vedi [Drone offline in Fleet Manager](https://docs.uavmatrix.com/it/troubleshooting/drone-offline-fleet-manager/).

## 6. Collega le stazioni di terra

Fleet Manager stesso mostra ogni drone sulla mappa live con telemetria e controllo, senza VPN e senza nulla da configurare. Per volare un drone dal software di controllo a terra sul computer di un operatore:

- **MavCraft:** copia il **Connect ID** del drone dalla pagina **Connect GCS** di Fleet Manager e incollalo in MavCraft. L'operatore approva la connessione sul drone, in UAVcast-Pro sotto **Ground Control Stations → Direct link**. Nessuna VPN, nessun port forwarding.
- **QGroundControl o Mission Planner:** configura la VPN Tailscale o ZeroTier del drone in UAVcast-Pro, collega il laptop alla stessa rete e aggiungilo come destinazione nella pagina **Ground Control Stations** del drone, con le proprie porte.

Dettagli: [Collega una stazione di controllo a terra](https://docs.uavmatrix.com/it/fleet-manager/connect-gcs/).

## 7. Gestione quotidiana

- **Re-pair required**: quando Fleet Manager mostra questo badge, accoppia di nuovo il drone una volta da UAVcast-Pro. Mantiene il suo nome e la sua cronologia. Vedi [Rimuovi o trasferisci un UAV](https://docs.uavmatrix.com/it/fleet-manager/fleet/remove-or-transfer/).
- **Sostituire la scheda SD o la scheda elettronica di un drone non libera nulla da sola**: annulla la registrazione del vecchio dispositivo in **Applicazione → Gestore Licenze → Dispositivi Attivati** su qualsiasi drone che usa la stessa licenza, poi accoppia quello nuovo.
- **Lavoro remoto su un drone**: la pagina dei dettagli UAV in Fleet Manager ha un terminale, i log e azioni come il riavvio. Vedi [Dettagli UAV](https://docs.uavmatrix.com/it/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/it/guides/fleet-onboarding/
