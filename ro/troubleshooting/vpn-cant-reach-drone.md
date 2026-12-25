# VPN conectat, dar nu se poate ajunge la dronă

> VPN-ul Fleet Manager, Tailscale sau ZeroTier spune conectat, dar nu puteți face ping la dronă? Verificați autorizarea, rețeaua sau tailnet-ul, internetul și IP-ul stației la sol.

Atât drona, cât și laptopul spun că sunt în VPN, dar `ping` către adresa VPN a dronei expiră, interfața web nu se deschide prin VPN, sau telemetria și video-ul nu sosesc.

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Rețeaua ZeroTier arată ACCESS_DENIED sau nu are adresă IP | Drona nu este autorizată în rețea | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Drona este în regulă, dar laptopul nu primește adresă sau primește una greșită | Laptopul s-a alăturat altei rețele sau altui tailnet | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale a funcționat săptămâni, apoi s-a oprit | Cheia dispozitivului a expirat | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN-ul de pe dronă nu se conectează niciodată în teren | Drona nu are internet prin modem | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping-ul merge, dar nu există telemetrie sau video | Destinația stației la sol folosește IP-ul greșit | [Verificarea 5](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Verificarea 1: autorizați drona în rețea

**ZeroTier:**

1. În UAVcast-Pro, deschideți **Rețea privată virtuală**. Verificați că **Activează VPN** este **Da**, că **Servicii** este **ZeroTier**, iar **ID rețea** este cel din controllerul dumneavoastră ZeroTier.
2. Uitați-vă la rețeaua dumneavoastră din **Rețele conectate**. Dacă insigna ei de stare spune **ACCESS_DENIED**, drona s-a alăturat, dar nu este autorizată.
3. În controllerul dumneavoastră ZeroTier, deschideți rețeaua și autorizați membrul cu ID-ul de nod al dronei.
4. Înapoi în UAVcast-Pro, așteptați până când rețeaua arată starea `OK` și o adresă IP. Aceasta este adresa pe care o folosiți de pe laptop.

Pe o rețea ZeroTier privată, fiecare dispozitiv care se alătură (dronă, laptop, tabletă) trebuie autorizat o dată în controller înainte de a primi o adresă. (Rețelele UAVnet sunt și ele private; UAVnet se retrage, deci treceți la VPN-ul Fleet Manager.)

**Tailscale:** drona arată **Conectat** cu o **Adresă IPv4** (100.x.y.z) când este înăuntru. Dacă spune **Neconectat**, folosiți **Autentificare web → Generează URL de conectare**, sau fila **Cheie de autentificare** cu o cheie din consola de administrare Tailscale.

## Verificarea 2: puneți laptopul în aceeași rețea

Ambele capete trebuie să fie în aceeași rețea ZeroTier sau în același tailnet.

- **ZeroTier**: pe laptop, alăturați-vă aceluiași ID de rețea și autorizați laptopul și în controller. Pe Windows, verificați iconița ZeroTier din bara de sistem; pe Linux, rulați `sudo zerotier-cli listnetworks`. Starea trebuie să fie `OK`.
- **Tailscale**: un client Tailscale este într-un singur tailnet la un moment dat. Pe laptop, rulați `tailscale status`. Drona trebuie să fie în listă. Dacă nu este, laptopul este conectat la alt cont sau alt tailnet.
- **VPN-ul Fleet Manager**: dacă drona a fost asociată cu Fleet Manager și VPN, ea se află în rețeaua organizației dumneavoastră, nu în Tailscale-ul personal. Conectați laptopul cu comanda pe care o oferă Fleet Manager sub **Rețea** (`tailscale up --login-server=… --authkey=…`) și rulați-o **pe laptop, niciodată pe dronă**. Vezi [Conectarea unei stații la sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/).

> **Asocierea poate înlocui VPN-ul dronei**
>
> Când asociați o dronă în Fleet Manager cu **Înlocuiește VPN-ul existent cu rețeaua Fleet Manager**, drona părăsește rețeaua Tailscale actuală și se alătură rețelei organizației. Laptopurile din tailnet-ul vechi nu o mai pot atinge.

## Verificarea 3: cheie Tailscale expirată

Cheile dispozitivelor Tailscale expiră. Când cheia dronei expiră, drona iese din tailnet până se conectează din nou. Câmpul **Expiră** de pe pagina **Rețea privată virtuală** arată data. În consola de administrare Tailscale puteți dezactiva expirarea cheii pentru dronă, ca s-o împiedicați să cadă în mijlocul unui proiect.

## Verificarea 4: drona are nevoie mai întâi de internet

VPN-ul rulează prin propria conexiune la internet a dronei. Dacă modemul nu are internet, VPN-ul apare ca deconectat sau nu primește niciodată o adresă. Reparați mai întâi conexiunea: [Modem conectat, dar fără internet](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/).

## Verificarea 5: accesibilă, dar fără date

Dacă `ping <drone-vpn-ip>` funcționează:

- **Interfața web**: deschideți `http://<drone-vpn-ip>/`. Previzualizarea în direct are nevoie și de portul 8889 accesibil prin VPN.
- **Telemetrie și video**: acestea sunt trimise *de la* dronă *către* adresa din **Stații la sol → IP sau gazdă de destinație**. Trebuie să fie adresa VPN a laptopului, nu a dronei și nu adresa Wi-Fi a laptopului. Apoi vedeți [Nicio telemetrie](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/) sau [Niciun video](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/).
- **Lentă, dar funcționează**: Tailscale arată **Releu** în uz. O conexiune prin releu funcționează, dar adaugă întârziere. Unele rețele mobile nu permit conexiuni directe, deci un releu poate fi cel mai bun lucru pe care îl obțineți la acel operator.

## Încă inaccesibilă?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Manager VPN** selectat și trimiteți-le la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, împreună cu rezultatul comenzii `zerotier-cli listnetworks` sau `tailscale status` de pe dronă și de pe laptop.

Vezi și: [Setările VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/) · [Rețeaua Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/network/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/
