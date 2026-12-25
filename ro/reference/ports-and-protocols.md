# Porturi și protocoale

> Fiecare port folosit de UAVcast-Pro și Fleet Manager: MAVLink UDP 14550, video UDP 5600, cameră 2 și audio, web, previzualizare, RTSP, NTRIP și MQTT 8883.

Folosiți această pagină ca să configurați firewall-urile de pe stația la sol, din rețeaua dronei și din rețelele companiei. Sunt afișate valorile implicite; acolo unde un port poate fi schimbat, este numită setarea.

## Stație la sol: trafic de intrare

UAVcast-Pro **trimite** telemetria și video-ul către fiecare stație la sol. Stația la sol trebuie doar să accepte UDP de intrare; nimic nu trebuie să asculte pe dronă pentru asta.

| Port (implicit) | Protocol | Ce este | Setare |
| --- | --- | --- | --- |
| **14550** | UDP | Telemetrie MAVLink, în ambele direcții, după ce stația la sol răspunde | **Stații la sol → Port de telemetrie** |
| **5600** | UDP | Video: H.264 în RTP, tipul de payload 96 | **Port video** |
| **Port video + 1** (5601) | UDP | Video de la camera 2, când **Flux dublu** este activ | **Port video (Camera 2)** (gol = Port video + 1) |
| **Port video + 2** (5602) | UDP | Audio: Opus (tipul de payload 97) sau AAC (98) în RTP, când **Trimite sunetul către stațiile de sol** este activ | Urmează **Port video** |

> **Portul TCP 5760 este închis**
>
> Din versiunea v6.5.0, routerul de telemetrie nu mai ascultă pe TCP 5760. Stațiile la sol se conectează prin UDP la destinațiile pe care le adăugați.

**Cu atribuiri de flux Fleet Manager**, prima dronă legată de o stație la sol folosește 5600/14550, iar fiecare dronă în plus primește propriul bloc de porturi: un port video, cu loc pentru camera 2 și audio după el, și un port de telemetrie. Citiți porturile de pe fiecare atribuire.

## Dronă: servicii la care vă conectați

| Port | Protocol | Ce este | Observații |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Interfața web | Schimbați din **Aplicație → Setări → Port server** (80 sau mai mare). |
| **8889** | TCP (HTTP) | Previzualizare în direct în browser (WebRTC) | Folosit de **Cameră → Previzualizare în direct** și de ferestrele video de pe Harta zborului. |
| 8189 | UDP | Media WebRTC pentru previzualizarea în direct | Portul implicit al serverului media. |
| **9996** | TCP (HTTP) | Redarea înregistrărilor | Folosit de biblioteca de înregistrări și de playerul de analiză a zborului. |
| **8554** | TCP (RTSP) | Copie RTSP a fluxului camerei (`/camera`, `/camera2`) | Disponibilă cât timp previzualizarea în direct sau înregistrarea este pornită. |
| 8888 | TCP (HTTP) | Copie HLS a fluxului camerei | Nu este folosită de interfața web. |
| Injector HTTP | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Servit pe portul interfeței web. Vezi [Injectori](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/injectors/). |
| Injector UDP | UDP | Alegerea dvs. (14600 este un port implicit sigur) | Setat pentru fiecare injector din **Controler de zbor → Injectori**. |

Printr-un VPN, aceste porturi trebuie să fie accesibile pe adresa VPN a dronei. Pe partea mobilă nu este nevoie de redirecționare de porturi.

## Dronă: trafic de ieșire

Drona deschide singură aceste conexiuni. Rețelele care permit doar trafic web vor bloca unele dintre ele.

| Destinație | Port | Protocol | Ce este |
| --- | --- | --- | --- |
| Stații la sol | 14550, 5600 (+1, +2) | UDP | Telemetrie, video, audio |
| `uavmatrix.com` | 443 | HTTPS | Activarea licenței și verificările periodice |
| `install.uavmatrix.com` | 443 | HTTPS | Programul de instalare și actualizările |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Asocierea cu Fleet Manager |
| Broker-ul Fleet Manager | **8883** | MQTT peste TLS (certificate de client) | Starea, telemetria și comenzile din Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Serverul de autentificare al VPN-ului Fleet Manager |
| Casterul dvs. NTRIP | 2101 (sau cât este setat) | TCP, TLS opțional | Corecțiile RTCM |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (și 443 ca rezervă) | UDP | Tunelurile VPN |
| Furnizorul dvs. DNS | 443 | HTTPS | Actualizările DNS dinamic |

## În interiorul dronei (doar local)

Aceste porturi sunt folosite între serviciile proprii UAVcast-Pro și nu au nevoie de reguli de firewall:

| Port | Ce este |
| --- | --- |
| 6379 | Redis, magistrala internă de mesaje |
| 12550, 12551 | Routerul de telemetrie către aplicația UAVcast-Pro și către clientul NTRIP |
| 8090 | Ascultătorul HTTP al injectorului (se ajunge prin `/api/inject/…` pe portul 80) |
| 9997 | API-ul serverului media |
| 5000 | API-ul serviciului de fundal UAVcast-Pro, folosit de interfața web |

## Reguli de firewall pentru stația la sol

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

Adăugați mai multe porturi dacă folosiți alte porturi de telemetrie sau video ori mai multe drone prin atribuiri de flux Fleet Manager.

Source: https://docs.uavmatrix.com/ro/reference/ports-and-protocols/
