# Rețea și VPN

> Activați rețeaua VPN privată WireGuard a organizației în Fleet Manager, conectați drone și laptopuri ale stațiilor la sol și gestionați tabelul dispozitivelor.

Fiecare organizație își poate avea propriul VPN privat: o rețea mesh WireGuard între dronele și stațiile la sol, administrată de Fleet Manager. În ea, fiecare dispozitiv primește o adresă fixă `100.x.y.z` și poate ajunge direct la celelalte, indiferent dacă este pe 4G, Wi-Fi sau satelit, fără redirecționare de porturi și fără adrese IP publice.

Fleet Manager folosește această rețea ca să direcționeze [atribuirile de fluxuri](https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/): videoul și MAVLink de la o dronă către laptopurile pe care piloții rulează QGroundControl sau Mission Planner.

Toate acestea se află la **Rețea** (în bara laterală **Gestionarea flotei → Rețea**).

## Când am nevoie de VPN?

VPN-ul este **opțional**: Fleet Manager afișează, urmărește pe hartă și controlează dronele și fără el, prin conexiunea criptată proprie a dronei. Activați-l când vreți ca fluxurile să ajungă la stațiile la sol.

| VPN recomandat | VPN nu este necesar |
| --- | --- |
| Drona și stația la sol sunt pe rețele diferite (4G, amplasamente la distanță) | Drona și stația la sol sunt pe același Wi-Fi local |
| Doriți streaming direct de video și telemetrie | Folosiți o legătură directă de telemetrie prin USB sau serial |
| Aveți nevoie de legături criptate între locații | Faceți teste într-un mediu controlat |
| Operați în mai multe locații |  |

## Activarea VPN-ului

Doar proprietarii și administratorii.

1. Deschideți **Rețea**. Dacă VPN-ul este oprit, pagina afișează **Activează rețeaua VPN** și ce vă oferă: conexiuni sigure bazate pe WireGuard, streaming de video și telemetrie cu latență mică și funcționare pe orice rețea.
2. Selectați **Activează rețeaua VPN**.

![Pagina Rețea fără VPN activat, cu cardul Activează rețeaua VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Pagina Rețea înainte de activarea VPN-ului, cu cele trei avantaje și butonul Activează rețeaua VPN.*

Odată activat VPN-ul, pagina afișează patru contoare (**Total dispozitive**, **Online**, **Drone**, **Stații de sol**) și trei file: **Dispozitive**, **Atribuiri de fluxuri** și **Setări**.

![Pagina Rețea, fila Dispozitive, cu contoare de stare și un tabel cu dispozitive conectate](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Rețea → Dispozitive pentru un operator mare: Total dispozitive 51, Online 39, Drone 44, Stații de sol 7, și tabelul Dispozitive conectate.*

## Adăugarea dronelor în VPN

Dronele nu au nevoie niciodată de o comandă manuală. Există două moduri:

- **La asociere.** Dacă VPN-ul este activat înainte de asociere, pasul **Conexiune VPN** din asistent adaugă drona. Vezi [Adăugarea primei drone](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/).
- **Trimite pe dronă.** Pentru dronele asociate înainte de activarea VPN-ului, cardul **Trimite pe dronă** din fila **Dispozitive** listează fiecare dronă care nu se află în rețeaua dumneavoastră. Selectați **Conectează** lângă o dronă ca să-i trimiteți setările VPN. Drona trebuie să fie online.

Dacă o dronă se află deja într-o altă rețea Tailscale, are insigna **VPN existent**. **Conectează** cere apoi confirmare (**S-a detectat o conexiune VPN existentă**), iar **Înlocuiește și conectează** o mută în rețeaua organizației dumneavoastră.

Drona apare în **Dispozitive conectate** cu tipul **Dronă** și adresa sa VPN, iar pagina dronei primește butonul **Deschide prin VPN**.

## Adăugarea stațiilor la sol în VPN

Stațiile la sol se alătură cu o singură comandă Tailscale din **Conectează un dispozitiv**. Urmați [Conectarea unei stații la sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).

## Dispozitive conectate

Tabelul listează fiecare dispozitiv din rețea:

| Coloană | Afișează |
| --- | --- |
| **Stare** | Online sau offline în VPN |
| **Dispozitiv** | Numele și numele de gazdă |
| **Tip** | **Dronă**, **GCS** sau **Necunoscut**. Dispozitivele necunoscute au butonul **Configurează**. |
| **Adresă IP** | Adresa VPN a dispozitivului (`100.x.y.z`) |
| **Ultimul contact** | Când a fost văzut ultima dată dispozitivul în rețea |

Selectați **Sincronizează** ca să reîncărcați lista de pe serverul VPN. Meniul de acțiuni al fiecărui rând conține:

- **Redenumește**: un nume lizibil, de exemplu „Laptop de teren – Echipa Nord”.
- **Schimbă tipul**: comutați între **Dronă**, **GCS** și **Necunoscut**. Pentru o dronă, alegeți drona asociată corespunzătoare.
- **Elimină dispozitivul**: scoate dispozitivul din rețea. Pentru o dronă, Fleet Manager îi cere să părăsească VPN-ul, iar atribuirile ei de fluxuri sunt eliminate.

### Configurarea unui dispozitiv necunoscut

Stațiile noi la sol apar ca **Necunoscut**, iar un banner numără dispozitivele care necesită configurare. Selectați **Configurează** și răspundeți la **Ce tip de dispozitiv este acesta?**

- **Stație de control la sol (GCS):** un calculator cu QGroundControl, Mission Planner sau similar. Va **primi** video și telemetrie și devine disponibil pentru atribuirile de fluxuri.
- **Dronă / UAV:** o dronă cu UAVcast-Pro. Alegeți drona asociată corespunzătoare, ca să-i puteți gestiona streamingul.

Selectați **Continuă**, apoi **Finalizează configurarea**.

## Fila Setări

**Zonă periculoasă → Șterge rețeaua** șterge definitiv rețeaua VPN, toate dispozitivele conectate, toate cheile de autentificare și toate atribuirile de fluxuri. Dispozitivele ies din rețea, iar fiecare stație la sol și fiecare dronă ar trebui conectate din nou.

Ștergerea rețelei oprește și VPN-ul pentru organizație, iar dronele online primesc instrucțiunea să părăsească VPN-ul. Pagina Rețea afișează apoi din nou **Activează rețeaua VPN**, care creează o rețea nouă, goală. Nu există un comutator separat pentru oprirea VPN-ului: **Șterge rețeaua** este modalitatea de a face asta.

## Cerințele de rețea

| Dispozitiv | Are nevoie de trafic de ieșire |
| --- | --- |
| Drona (conexiunea cu Fleet Manager) | HTTPS (TCP 443) către `fleet-manager.uavmatrix.com`, TCP 8883 pentru MQTT peste TLS |
| Drona și stația la sol (VPN) | HTTPS (TCP 443) către `vpn-connect.uavmatrix.com`, plus UDP pentru WireGuard. Tailscale folosește implicit UDP 41641. |

Majoritatea rețelelor mobile și de birou permit acest lucru. Dacă dispozitivele se alătură VPN-ului, dar nu pot ajunge una la alta, vezi [VPN conectat, dar drona nu poate fi accesată](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/).

Când două dispozitive nu pot ajunge una la alta direct prin UDP, traficul lor este retransmis prin serverele publice de relee DERP ale Tailscale, prin HTTPS (TCP 443). Rămâne criptat cap-coadă, dar releele adaugă întârziere, așa că permiteți UDP de ieșire acolo unde puteți.

Source: https://docs.uavmatrix.com/ro/fleet-manager/network/
