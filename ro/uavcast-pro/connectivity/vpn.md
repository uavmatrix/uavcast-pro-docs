# VPN

> Puneți drona și stația la sol în aceeași rețea privată, cu propriul tailnet Tailscale sau propria rețea ZeroTier, ca telemetria și video-ul să funcționeze prin 4G/LTE.

Prin 4G/LTE drona primește o adresă de la operatorul mobil, la care stația la sol nu poate ajunge. Un VPN rezolvă asta: drona și stația la sol intră în aceeași rețea privată și primesc adrese fixe în ea, oriunde se află și oricare ar fi rețeaua pe care o folosesc. Deschideți **Rețea privată virtuală** din bara laterală.

UAVcast-Pro alătură drona la propriul tailnet **Tailscale** sau la propria rețea **ZeroTier**. Alegeți-o pe cea pe care o folosiți deja sau pe cea mai ușor de configurat pentru echipa dvs.

![Pagina Rețea privată virtuală cu VPN activat, Tailscale selectat și Informații VPN care arată Neconectat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Rețea privată virtuală cu Tailscale selectat, pe o dronă care nu este încă autentificată.*

> **Fleet Manager nu mai rulează propriul VPN**
>
> Fleet Manager afișează dronele pe harta în timp real și le controlează prin propria conexiune criptată a fiecăreia, fără niciun VPN de configurat. Un VPN de pe această pagină servește doar la trimiterea telemetriei și a video-ului direct către o stație de sol, precum QGroundControl sau Mission Planner. Pentru a zbura o dronă asociată dintr-o stație de sol, vedeți [Conectarea unei stații de sol la Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).

## Care să o alegeți?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Cont | Contul dvs. Tailscale | Propria rețea ZeroTier (administrată de dvs.) |
| Configurare pe dronă | Autentificare cu un link din browser sau cu o cheie de autentificare | Lipiți un ID de rețea |
| Stații la sol | Alăturați-le tailnet-ului dvs. | Alăturați-le rețelei dvs. |
| Cel mai potrivit pentru | Echipe care folosesc deja Tailscale | Echipe care folosesc deja ZeroTier |

Prin această pagină, drona poate fi conectată la un singur VPN la un moment dat.

> **UAVnet se închide**
>
> UAVnet, controlerul ZeroTier găzduit de UAVmatrix la uavnet.uavmatrix.com, este în curs de retragere. Dacă dronele dvs. folosesc o rețea UAVnet, treceți-le pe propria rețea Tailscale sau ZeroTier. Butonul **Deschide controlerul UAVNet** de pe această pagină deschide UAVnet.

## Tailscale

UAVcast-Pro instalează Tailscale. Alegeți cum se autentifică drona dintr-una din cele două file.

**Autentificare web**

1. Setați **Activează VPN** pe **Da** și alegeți **Tailscale** la **Servicii**.
2. La **Autentificare web**, selectați **Generează URL de conectare**, apoi **Autentifică acest dispozitiv**.
3. Conectați-vă la Tailscale în fila nouă și aprobați dispozitivul.
4. Înapoi în UAVcast-Pro, starea se schimbă în **Conectat** și afișează **Adresă IPv4**, **Nume gazdă** și **Tailnet**.

**Cheie de autentificare**

1. În [consola de administrare Tailscale](https://login.tailscale.com/admin/settings/keys), generați o cheie de autentificare. Faceți-o pre-aprobată și reutilizabilă, dacă configurați mai multe drone.
2. În UAVcast-Pro, alegeți **Tailscale**, deschideți **Cheie de autentificare**, lipiți cheia (`tskey-auth-…`) și, opțional, setați **Nume gazdă (opțional)**.
3. Selectați **Conectează cu cheia de autentificare**.

Folosiți-o pentru drone fără un browser la îndemână sau pentru configurarea mai multor drone în același fel.

Instalați Tailscale pe stația la sol, conectați-vă la același tailnet și folosiți adresa lui Tailscale (`100.x.y.z`) ca destinație pe pagina Ground Control Stations.

Când este conectat, **Oprește interfața** oprește interfața Tailscale fără a vă deconecta, **Pornește interfața** o readuce, iar **Deconectare** scoate dispozitivul din tailnet.

## ZeroTier

Folosiți-l dacă rulați propria rețea ZeroTier, de exemplu în ZeroTier Central sau pe propriul controler.

### Alăturarea dronei

1. În UAVcast-Pro, mergeți la **Rețea privată virtuală**.
2. Setați **Activează VPN** pe **Da**.
3. La **Servicii**, alegeți **ZeroTier**.
4. Lipiți ID-ul rețelei de 16 caractere în **ID rețea** și selectați **Alătură-te rețelei**.
5. Autorizați drona în controlerul ZeroTier dacă rețeaua este privată. Panoul **Rețea ZeroTier** afișează apoi **Conectat** și **IP-ul dispozitivului**.

**ACCESS_DENIED** înseamnă că membrul nu este autorizat încă.

### Alăturarea stației de sol

1. Instalați [ZeroTier One](https://www.zerotier.com/download/) pe calculatorul stației de sol.
2. Alăturați-vă aceluiași ID de rețea: pe Windows și macOS, din pictograma ZeroTier din tavă sau din bara de meniu (**Join New Network**); pe Linux, cu `sudo zerotier-cli join <network-id>`.
3. Autorizați-o în controler și notați adresa IP pe care o primește.

Pe pagina [Ground Control Stations](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/), setați **IP sau gazdă de destinație** la adresa IP **ZeroTier** a stației de sol. Telemetria și video-ul trec acum prin VPN.

> **Trecerea între Wi-Fi și 4G**
>
> ZeroTier și Tailscale urmează cea mai bună rețea disponibilă. Puteți porni pe Wi-Fi la câmp, iar legătura trece pe modem când Wi-Fi-ul iese din rază, fără să schimbați nicio adresă.

## Referința setărilor

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Activează VPN** | **Nu** | **Da**, **Nu** |  |
| **Servicii** | **ZeroTier** | **ZeroTier**, **Tailscale** | Dezactivat până când VPN-ul este activat. |
| **ID rețea** (ZeroTier) | gol | ID-ul de rețea ZeroTier de 16 caractere | Din propriul controler ZeroTier. |
| **Cheie de autentificare** (Tailscale) | gol | `tskey-auth-…` |  |
| **Nume gazdă (opțional)** (Tailscale) | numele de sistem al gazdei | text | Numele afișat în consola de administrare Tailscale. |

## Depanare

| Simptom | Verificare |
| --- | --- |
| ZeroTier afișează **ACCESS_DENIED** | Autorizați membrul în controlerul ZeroTier. |
| Conectat, dar nicio telemetrie la stația de sol | Destinația încă folosește IP-ul din LAN. Folosiți IP-ul VPN al stației de sol și permiteți UDP 14550 și 5600 în firewall-ul ei. |
| *Nu există informații VPN disponibile* | VPN-ul este dezactivat sau serviciul nu rulează. Verificați **Activează VPN** și **Jurnalele de acțiuni**. |
| Autentificarea web cu Tailscale afișează *Lipsește URL-ul de autentificare* | Folosiți fila **Cheie de autentificare**. |

Interfețele apar pe pagina [Rețele](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/networks/) ca `zt…` (ZeroTier) sau `tailscale0`, marcate cu **VPN**.

Tot nu reușiți? Vedeți [VPN conectat, dar drona nu poate fi contactată](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/
