# Conectarea unei stații de sol

> Alăturați un laptop cu QGroundControl sau Mission Planner la VPN-ul organizației printr-o singură comandă Tailscale și începeți să primiți video și telemetria dronei.

Stația de sol (GCS) este laptopul sau PC-ul pe care pilotul rulează QGroundControl, Mission Planner sau un program similar. Pentru a primi video și telemetria unei drone prin Fleet Manager, stația de sol se alătură VPN-ului privat al organizației. După aceea decideți ce drone transmit spre ea, prin [atribuiri de fluxuri](https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/).

Procesul durează aproximativ cinci minute pentru fiecare stație de sol.

## Înainte de a începe

- **Rolul de Proprietar sau Administrator.** Observatorii pot vedea pagina **Rețea**, dar nu și cheia de autentificare sau comanda de conectare, și nu pot activa VPN-ul sau configura dispozitivele. Ei văd *Cereți unui Proprietar sau Administrator al acestei organizații să conecteze un dispozitiv nou la VPN.*
- **VPN activat** pentru organizație. Dacă pagina **Rețea** afișează **Activează rețeaua VPN**, selectați-o mai întâi. Consultați [Rețea și VPN](https://docs.uavmatrix.com/ro/fleet-manager/network/).
- **Drepturi de administrator pe calculatorul stației de sol**, pentru a instala Tailscale și a rula o comandă.
- Cel puțin o dronă [asociată](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/) și alăturată la VPN.

> **Fleet Manager are propriul server VPN**
>
> Rețeaua organizației folosește clientul Tailscale, dar serverul de control al Fleet Manager, nu un cont tailscale.com. Nu trebuie să vă înregistrați la Tailscale. Dacă calculatorul este deja într-o altă rețea Tailscale, comanda de mai jos îl mută în rețeaua organizației.

## Alăturarea stației de sol la VPN

1. **Instalați Tailscale** pe stația de sol de la [tailscale.com/download](https://tailscale.com/download) (Windows, macOS sau Linux).

2. **Copiați comanda de conectare.** În Fleet Manager, deschideți **Rețea**, rămâneți pe fila **Dispozitive** și găsiți **Conectează un dispozitiv**. Sub **Comandă de conectare GCS**, copiați comanda. Arată așa:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Cardul Conectează un dispozitiv cu avertismentul Doar calculator GCS și comanda tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Rețea → Dispozitive → Conectează un dispozitiv, cu avertismentul Doar calculator GCS și butonul de copiere de lângă comandă (cheia de autentificare este estompată).*

   > **Doar pentru stația de sol**
   >
   > Nu lipiți această comandă în UAVcast-Pro și nu o rulați pe dronă. Dronele se alătură VPN-ului la asociere sau cu **Trimite pe dronă** din aceeași pagină.

3. **Rulați comanda ca administrator.**

   - Windows: deschideți **Terminal** sau **PowerShell** cu **Executare ca administrator** și lipiți comanda.
   - macOS și Linux: lipiți comanda într-un terminal, în fața căreia adăugați `sudo`.

   Când comanda se încheie fără eroare, calculatorul este în rețea. `tailscale status` listează dronele și celelalte dispozitive pe care le vede.

4. **Găsiți calculatorul la Dispozitive conectate.** Înapoi în Fleet Manager, calculatorul apare la **Dispozitive conectate**, cu numele gazdei și o adresă `100.x.y.z`. Selectați **Sincronizează** dacă nu apare în câteva secunde. Un dispozitiv nou are tipul **Necunoscut**, iar un banner arată câte dispozitive trebuie configurate.

5. **Marcați-l ca stație de sol.** În coloana **Tip**, selectați **Configurează**. Alegeți **Stație de control la sol (GCS)**, selectați **Continuă**, apoi **Finalizează configurarea**.

   ![Asistentul de configurare a dispozitivului care întreabă ce tip de dispozitiv este, cu Stație de control la sol selectată](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialogul Configurează: Ce tip de dispozitiv este acesta? cu Stație de control la sol (GCS) selectat pentru un laptop numit ops-laptop-03.*

Calculatorul are acum insigna **GCS** și apare în lista **Stație de sol** atunci când adăugați o atribuire de flux.

> **Denumiți stațiile de sol după persoană sau după poziție**
>
> Folosiți **Redenumește** din meniul de acțiuni al dispozitivului (butonul **⋯**) ca să-i dați un nume precum „Laptop teren - Echipa Nord”. Listele de atribuiri sunt mult mai ușor de citit într-o flotă mare.

## Primirea unei drone

1. Accesați **Rețea → Atribuiri de fluxuri** și selectați **Adaugă atribuire**.

2. Alegeți **Dronă** și **Stație de sol**, apoi selectați **Creează atribuirea**. Drona trebuie să fie online.

3. Citiți porturile din coloana **Porturi**, de exemplu `5600 / 14550`.

4. În software-ul stației de control la sol, ascultați pe aceste porturi:

   - **QGroundControl:** telemetria pe UDP 14550 se conectează automat. Pentru video, deschideți **Application Settings → Video** (sub **General** în versiunile mai vechi), setați **Source** la **UDP h.264 Video Stream** și portul UDP la portul video al atribuirii (**UDP URL** `0.0.0.0:<port>` în versiunile actuale). Pentru alte drone, adăugați o legătură UDP pe portul de telemetrie al fiecărei atribuiri, la **Application Settings → Comm Links**.
   - **Mission Planner:** alegeți **UDP** din lista de conexiune, selectați **Connect** și introduceți portul de telemetrie.

Mai multe detalii, inclusiv mai multe drone pe o stație de sol: [Atribuiri de fluxuri](https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/) și [Transmiterea către mai multe stații de sol](https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/).

## Cheia de autentificare

Comanda conține o cheie reutilizabilă pentru rețeaua organizației. Este valabilă 90 de zile și poate fi folosită pe oricâte stații de sol. Proprietarii și administratorii pot selecta butonul de reîmprospătare din **Conectează un dispozitiv** pentru a crea o cheie nouă. Stațiile de sol care s-au alăturat deja rămân conectate. Dacă cardul afișează **Nu există o cheie de autentificare validă. Generați o cheie nouă pentru a conecta dispozitive.**, cheia a expirat. Creați una nouă.

## Eliminarea unei stații de sol

La **Rețea → Dispozitive**, deschideți meniul de acțiuni al dispozitivului și selectați **Elimină dispozitivul**. Astfel stația este scoasă din VPN, iar atribuirile ei de fluxuri sunt șterse. Pentru a o conecta din nou mai târziu, rulați din nou comanda de conectare.

## Depanare

- **Comanda eșuează sau expiră:** verificați că din calculator se poate ajunge la `https://vpn-connect.uavmatrix.com` și că cheia nu a expirat.
- **Stația de sol este conectată, dar nu există telemetrie sau video:** verificați că există o atribuire, că **Video** și **Telemetrie** sunt pornite și că programul stației de sol ascultă pe porturile atribuirii. Firewall-ul Windows blochează adesea UDP-ul de intrare pentru o aplicație nouă. Consultați [Telemetria nu ajunge în stația de sol](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/) și [Nu există video în stația de sol](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/).
- **Nu ajungeți la drona prin VPN:** consultați [VPN-ul este conectat, dar nu ajungeți la drone](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/
