# Porty a protokoly

> Všetky porty, ktoré UAVcast-Pro a Fleet Manager používajú: MAVLink UDP 14550, video UDP 5600, kamera 2 a zvuk, web, náhľad, RTSP, NTRIP a MQTT 8883.

Použite túto stránku na nastavenie firewallov na pozemnej stanici, v sieti dronu a vo firemných sieťach. Uvedené sú predvolené hodnoty; tam, kde sa port dá zmeniť, je uvedené nastavenie, ktoré to umožňuje.

## Pozemná stanica: prichádzajúca prevádzka

UAVcast-Pro **posiela** telemetriu a video na každú pozemnú stanicu. Pozemná stanica potrebuje prijímať iba prichádzajúci UDP; na drone pre to nič nepočúva.

| Port (predvolený) | Protokol | Čo | Nastavenie |
| --- | --- | --- | --- |
| **14550** | UDP | Telemetria MAVLink, v oboch smeroch, keď pozemná stanica odpovie | **Pozemné stanice → Port telemetrie** |
| **5600** | UDP | Video: H.264 v RTP, typ payloadu 96 | **Port videa** |
| **Port videa + 1** (5601) | UDP | Video kamery 2, keď je zapnutý **Dvojitý stream** | **Port videa (kamera 2)** (prázdne = Port videa + 1) |
| **Port videa + 2** (5602) | UDP | Zvuk: Opus (typ payloadu 97) alebo AAC (98) v RTP, keď je zapnuté **Posielať zvuk pozemným staniciam** | Riadi sa podľa **Port videa** |

> **TCP 5760 je zatvorený**
>
> Od verzie v6.5.0 telemetrický smerovač nepočúva na TCP 5760. Pozemné stanice sa pripájajú cez UDP k cieľom, ktoré pridáte.

**Pri priradeniach streamov vo Fleet Manager** používa prvý dron priradený k pozemnej stanici porty 5600 a 14550 a každý ďalší dron dostane vlastný blok portov: video port s miestom pre kameru 2 a zvuk za ním a port telemetrie. Porty si prečítajte pri každom priradení.

## Dron: služby, na ktoré sa pripájate

| Port | Protokol | Čo | Poznámky |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Webové rozhranie | Zmeňte v **Aplikácia → Nastavenia → Port servera** (80 alebo vyšší). |
| **8889** | TCP (HTTP) | Živý náhľad v prehliadači (WebRTC) | Používa ho **Kamera → Živý náhľad** a okná videa na Letovej mape. |
| 8189 | UDP | Médiá WebRTC pre živý náhľad | Predvolená hodnota media servera. |
| **9996** | TCP (HTTP) | Prehrávanie nahrávok | Používa ho knižnica nahrávok a prehrávač rozboru letu. |
| **8554** | TCP (RTSP) | RTSP kópia streamu kamery (`/camera`, `/camera2`) | Dostupné, keď je zapnutý živý náhľad alebo nahrávanie. |
| 8888 | TCP (HTTP) | HLS kópia streamu kamery | Webové rozhranie ju nepoužíva. |
| HTTP injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Slúži na porte webového rozhrania. Pozrite [Injektory](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/injectors/). |
| UDP injektor | UDP | Podľa vášho výberu (14600 je bezpečná predvolená hodnota) | Nastavuje sa pre každý injektor v **Riadiaca jednotka letu → Injektory**. |

Cez VPN musia byť tieto porty dostupné na VPN adrese dronu. Na strane mobilnej siete nie je potrebné presmerovanie portov.

## Dron: odchádzajúca prevádzka

Dron si tieto spojenia otvára sám. Siete, ktoré povoľujú iba webovú prevádzku, niektoré z nich zablokujú.

| Cieľ | Port | Protokol | Čo |
| --- | --- | --- | --- |
| Pozemné stanice | 14550, 5600 (+1, +2) | UDP | Telemetria, video, zvuk |
| `uavmatrix.com` | 443 | HTTPS | Aktivácia licencie a pravidelné kontroly |
| `install.uavmatrix.com` | 443 | HTTPS | Inštalátor a aktualizácie |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Párovanie so službou Fleet Manager |
| Sprostredkovateľ služby Fleet Manager | **8883** | MQTT cez TLS (klientské certifikáty) | Stav, telemetria a príkazy služby Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Prihlasovací server VPN služby Fleet Manager |
| Váš caster NTRIP | 2101 (alebo podľa nastavenia) | TCP, voliteľne TLS | Korekcie RTCM |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (a záložne 443) | UDP | VPN tunely |
| Váš poskytovateľ DNS | 443 | HTTPS | Aktualizácie dynamického DNS |

## Vnútri dronu (iba lokálne)

Tieto porty používajú služby UAVcast-Pro medzi sebou a nepotrebujú pravidlá firewallu:

| Port | Čo |
| --- | --- |
| 6379 | Redis, interná zbernica správ |
| 12550, 12551 | Telemetrický smerovač do aplikácie UAVcast-Pro a do klienta NTRIP |
| 8090 | Prijímač HTTP injektora (dostupný cez `/api/inject/…` na porte 80) |
| 9997 | API media servera |
| 5000 | API služby UAVcast-Pro na pozadí, ktoré používa webové rozhranie |

## Pravidlá firewallu pre pozemnú stanicu

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

Pridajte ďalšie porty, ak používate iné porty telemetrie alebo videa, alebo viacero dronov cez priradenia streamov Fleet Manager.

Source: https://docs.uavmatrix.com/sk/reference/ports-and-protocols/
