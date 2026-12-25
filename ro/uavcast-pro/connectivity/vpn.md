# VPN

> Puneți drona și stația la sol în aceeași rețea privată, cu VPN-ul Fleet Manager sau cu propria rețea Tailscale ori ZeroTier, ca telemetria și video-ul să funcționeze prin 4G/LTE.

Prin 4G/LTE drona primește o adresă de la operatorul mobil, la care stația la sol nu poate ajunge. Un VPN rezolvă asta: drona și stația la sol intră în aceeași rețea privată și primesc adrese fixe în ea, oriunde se află și oricare ar fi rețeaua pe care o folosesc. Deschideți **Rețea privată virtuală** din bara laterală.

Cea mai rapidă cale este **VPN-ul Fleet Manager**, inclus în licența UAVcast-Pro. Dacă aveți deja propriul tailnet Tailscale sau propria rețea ZeroTier, UAVcast-Pro se poate alătura la acestea.

![Pagina Rețea privată virtuală cu VPN activat, Tailscale selectat, fila Fleet Manager și Informații VPN care arată Neconectat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Rețea privată virtuală cu Tailscale selectat, pe o dronă care nu este încă asociată și nici conectată.*

## Alegerea variantei

|  | VPN Fleet Manager | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Cont | Organizația dvs. din Fleet Manager (inclusă în licență) | Contul dvs. Tailscale | Propria rețea ZeroTier (administrată de dvs.) |
| Configurare pe dronă | Un singur clic în timpul asocierii sau după aceasta | Autentificare cu un link din browser sau cu o cheie de autentificare | Lipiți un ID de rețea |
| Stații la sol | Adăugate de pe pagina **Rețea** din Fleet Manager; fluxurile se setează cu asocieri de flux | Alăturați-le tailnet-ului dvs. | Alăturați-le rețelei dvs. |
| Cel mai potrivit pentru | Cei mai mulți operatori și orice flotă | Echipe care folosesc deja Tailscale | Echipe care folosesc deja ZeroTier |

Prin această pagină, drona poate fi conectată la un singur VPN la un moment dat.

> **UAVnet se închide**
>
> UAVnet, controlerul ZeroTier găzduit de UAVmatrix la uavnet.uavmatrix.com, este scos din uz în favoarea Fleet Manager. Dacă dronele dvs. folosesc o rețea UAVnet, treceți-le pe VPN-ul Fleet Manager. Butonul **Deschide controlerul UAVNet** de pe această pagină deschide UAVnet.

## VPN-ul Fleet Manager

VPN-ul Fleet Manager este rețeaua privată a organizației dvs., administrată de Fleet Manager pe clientul Tailscale. Nu aveți nevoie de un cont Tailscale.

1. În Fleet Manager, deschideți **Rețea** și selectați **Activează rețeaua VPN**, dacă nu este pornită încă. Vedeți [Rețea și VPN](https://docs.uavmatrix.com/ro/fleet-manager/network/).
2. [Asociați drona](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/) și lăsați bifat **Activează VPN pentru această dronă** în asistentul de asociere. O dronă deja asociată se conectează din fila **Fleet Manager** de pe această pagină (vezi mai jos) sau cu **Trimite pe dronă** de pe pagina **Rețea** din Fleet Manager.
3. Puneți fiecare stație la sol în rețea din pagina **Rețea** din Fleet Manager: [Conectați o stație la sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).
4. Trimiteți fluxurile către ea printr-o [asociere de flux](https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/). Fleet Manager adaugă singur destinația pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/) a dronei.

Configurarea pas cu pas a zborului pe 4G este descrisă în [Zborul dincolo de vizibilitatea vizuală prin 4G](https://docs.uavmatrix.com/ro/guides/bvlos-4g/).

## Tailscale

Folosiți-l pentru propriul tailnet sau pentru VPN-ul Fleet Manager pe o dronă deja asociată. UAVcast-Pro instalează Tailscale. Alegeți cum se autentifică drona dintr-una din cele trei file.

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

**Fleet Manager**

Dacă drona este [asociată cu Fleet Manager](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/) și organizația dvs. are VPN-ul activat, selectați **Conectează-te la VPN-ul Fleet Manager**. Conectarea poate dura până la 30 de secunde. Starea afișează apoi **Conectat la Fleet Manager**.

Nu este asociată încă? Fila afișează **Nu este asociat cu Fleet Manager** și are un link către **Mergi la asocierea cu Fleet Manager**.

Instalați Tailscale pe stația la sol, conectați-vă la același tailnet și folosiți adresa lui Tailscale (`100.x.y.z`) ca destinație pe pagina Stații la sol.

Când este conectat, **Oprește interfața** oprește interfața Tailscale fără a vă deconecta, **Pornește interfața** o readuce, iar **Deconectare** scoate dispozitivul din tailnet.

> **VPN-ul Fleet Manager înlocuiește propria autentificare Tailscale**
>
> VPN-ul Fleet Manager rulează pe Tailscale, cu propriul server de autentificare al Fleet Manager. Conectarea la el deconectează drona din propriul dvs. tailnet. Dacă sesiunea SSH trece prin acel tailnet, se întrerupe. Faceți acest lucru din rețeaua locală.

## ZeroTier

Folosiți-l dacă aveți propria rețea ZeroTier, de exemplu în ZeroTier Central sau pe propriul controler.

### Alăturarea dronei

1. În UAVcast-Pro, mergeți la **Rețea privată virtuală**.
2. Setați **Activează VPN** pe **Da**.
3. La **Servicii**, alegeți **ZeroTier**.
4. Lipiți ID-ul rețelei de 16 caractere în **ID rețea** și selectați **Alătură-te rețelei**.
5. Autorizați drona în controlerul ZeroTier dacă rețeaua este privată. Panoul **Rețea ZeroTier** afișează apoi **Conectat** și **IP-ul dispozitivului**.

**ACCESS_DENIED** înseamnă că membrul nu este autorizat încă.

### Alăturarea stației la sol

1. Instalați [ZeroTier One](https://www.zerotier.com/download/) pe calculatorul stației la sol.
2. Alăturați-vă aceluiași ID de rețea: pe Windows și macOS, din pictograma ZeroTier din tavă sau din bara de meniu (**Join New Network**); pe Linux, cu `sudo zerotier-cli join <network-id>`.
3. Autorizați-o în controler și notați adresa IP pe care o primește.

Pe pagina [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/), setați **IP sau gazdă de destinație** la IP-ul **ZeroTier** al stației la sol. Telemetria și video-ul trec acum prin VPN.

> **Trecerea între Wi-Fi și 4G**
>
> ZeroTier și Tailscale urmează cea mai bună rețea disponibilă. Puteți porni pe Wi-Fi la câmp, iar legătura trece pe modem când Wi-Fi-ul iese din rază, fără să schimbați nicio adresă.

## Referința setărilor

| Setare | Implicit | Valori | Note |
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
| Conectat, dar nicio telemetrie la stația la sol | Destinația încă folosește IP-ul din LAN. Folosiți IP-ul VPN al stației la sol și permiteți UDP 14550 și 5600 în firewall-ul ei. |
| *Nu există informații VPN disponibile* | VPN-ul este dezactivat sau serviciul nu rulează. Verificați **Activează VPN** și **Jurnalele de acțiuni**. |
| Autentificarea web cu Tailscale afișează *Lipsește URL-ul de autentificare* | Folosiți fila **Cheie de autentificare**. |

Interfețele apar pe pagina [Rețele](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/networks/) ca `zt…` (ZeroTier) sau `tailscale0`, marcate cu **VPN**.

Tot nu reușiți? Vedeți [VPN conectat, dar drona nu poate fi contactată](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/
