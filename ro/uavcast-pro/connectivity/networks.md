# Rețele

> Vedeți toate interfețele de rețea ale dronei și alegeți dacă Wi-Fi sau modemul 4G/LTE transportă traficul, ca legătura să rămână pe rețeaua mobilă când zburați în afara razei Wi-Fi.

Pagina Rețele arată fiecare interfață de rețea a dronei (Ethernet, Wi-Fi, modem, VPN) și care dintre ele este ruta implicită. Tot aici alegeți dacă Wi-Fi sau modemul mobil este preferat când sunt conectate ambele. Deschideți **Rețele** din bara laterală.

![Pagina Rețele cu carduri de rezumat, Prioritate rețea pe Auto și tabelul interfețelor cu eth0 și wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Rețele cu Auto (implicit de sistem) activ și Wi-Fi ca rută implicită.*

## Alegerea priorității rețelei

Când Wi-Fi și modemul sunt conectate amândouă, Linux trimite traficul prin cel cu metrica de rută cea mai mică. **Prioritate rețea** setează aceste metrici în locul dumneavoastră:

| Opțiune | Folosiți-o când | Efect |
| --- | --- | --- |
| **Prioritate WiFi (mod interior)** | La banc sau acasă, ca să economisiți date mobile. | Metrica Wi-Fi 100, metrica modemului 600. |
| **Prioritate modem (mod exterior)** | Înainte de fiecare zbor pe rețeaua mobilă. | Metrica modemului 100, metrica Wi-Fi 600. |
| **Auto (implicit de sistem)** | Nu vreți ca UAVcast-Pro să schimbe nimic. | Metricile proprii ale NetworkManager. |

> **Treceți la prioritatea modemului înainte de decolare**
>
> Dacă drona decolează cu prioritate Wi-Fi, legătura rămâne pe Wi-Fi până când Wi-Fi-ul se pierde, apoi trebuie să treacă în aer pe modem. Asta provoacă o întrerupere a telemetriei și a video-ului. Selectați **Prioritate modem (mod exterior)** la sol.

Modificarea se aplică conexiunilor active fără să le repornească (*Se aplică modificările...*).

> **Ce conexiuni se modifică**
>
> Metrica Wi-Fi se setează pe conexiunea NetworkManager numită `preconfigured`, adică numele pe care Raspberry Pi Imager îl dă Wi-Fi-ului introdus la scriere. Wi-Fi configurat altfel își păstrează propria metrică, iar Ethernet nu se modifică niciodată.

## Informații despre interfețe

Cardurile de rezumat arată **Interfețe active**, **Gateway implicit** (și interfața prin care trece) și **Total interfețe**. **Interfețe de rețea** listează fiecare interfață cu **Nume**, **Adresă IP**, **Gateway**, **Stare** (**Activă**, **Inactivă**, **VPN**), **Viteză**, **Tip** și care dintre ele este **Implicit**.

Nume obișnuite ale interfețelor:

| Nume | Ce este |
| --- | --- |
| `eth0`, `end0` | Ethernet cu fir |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Modem tradițional |
| `usb0`, `eth1` | Modem HiLink |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/networks/
