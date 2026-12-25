# Portovi i protokoli

> Svi portovi koje koriste UAVcast-Pro i Fleet Manager: MAVLink UDP 14550, video UDP 5600, kamera 2 i zvuk, veb, pregled, RTSP, NTRIP i MQTT 8883.

Koristite ovu stranicu za podešavanje zaštitnih zidova na zemaljskoj stanici, na mreži drona i u mrežama kompanije. Prikazani su podrazumevani portovi; gde se port može promeniti, navedeno je podešavanje.

## Zemaljska stanica: dolazni saobraćaj

UAVcast-Pro **šalje** telemetriju i video svakoj zemaljskoj stanici. Zemaljska stanica treba samo da prima dolazni UDP; na dronu ništa ne mora da osluškuje za ovo.

| Port (podrazumevano) | Protokol | Šta | Podešavanje |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink telemetrija, u oba smera kada zemaljska stanica odgovori | **Zemaljske stanice → Port telemetrije** |
| **5600** | UDP | Video: H.264 u RTP-u, tip payload-a 96 | **Video port** |
| **Video port + 1** (5601) | UDP | Video kamere 2 kada je **Dvostruki prenos** uključen | **Video port (kamera 2)** (prazno = Video port + 1) |
| **Video port + 2** (5602) | UDP | Zvuk: Opus (tip payload-a 97) ili AAC (98) u RTP-u, kada je **Pošalji zvuk zemaljskim stanicama** uključeno | Prati **Video port** |

> **TCP 5760 je zatvoren**
>
> Od v6.5.0 telemetrijski ruter ne osluškuje TCP 5760. Zemaljske stanice se povezuju preko UDP-a na odredišta koja dodate.

**Sa dodelama strimova u aplikaciji Fleet Manager**, prvi dron vezan za zemaljsku stanicu koristi 5600/14550, a svaki sledeći dron dobija sopstveni blok portova: video port sa prostorom za kameru 2 i zvuk iza njega, i port za telemetriju. Portove proverite na svakoj dodeli.

## Dron: servisi kojima se povezujete

| Port | Protokol | Šta | Napomene |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Veb-interfejs | Menja se u **Aplikacija → Podešavanja → Port servera** (80 ili više). |
| **8889** | TCP (HTTP) | Pregled uživo u pregledaču (WebRTC) | Koriste ga **Kamera → Pregled uživo** i prozori videa na mapi leta. |
| 8189 | UDP | WebRTC medija za pregled uživo | Podrazumevani medijski server. |
| **9996** | TCP (HTTP) | Reprodukcija snimaka | Koriste ga biblioteka snimaka i plejer za pregled leta. |
| **8554** | TCP (RTSP) | RTSP kopija strima kamere (`/camera`, `/camera2`) | Dostupno dok je pregled uživo ili snimanje uključeno. |
| 8888 | TCP (HTTP) | HLS kopija strima kamere | Veb-interfejs je ne koristi. |
| HTTP injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Radi na portu veb-interfejsa. Pogledajte [Injektori](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/injectors/). |
| UDP injektor | UDP | Po vašem izboru (14600 je siguran podrazumevani) | Podešava se za svaki injektor u **Kontroler leta → Injektori**. |

Preko VPN-a ovi portovi moraju da budu dostupni na VPN adresi drona. Sa strane mobilne mreže prosleđivanje portova nije potrebno.

## Dron: odlazni saobraćaj

Dron sam otvara ove veze. Mreže koje dozvoljavaju samo veb saobraćaj blokiraće neke od njih.

| Odredište | Port | Protokol | Šta |
| --- | --- | --- | --- |
| Zemaljske stanice | 14550, 5600 (+1, +2) | UDP | Telemetrija, video, zvuk |
| `uavmatrix.com` | 443 | HTTPS | Aktivacija licence i periodične provere |
| `install.uavmatrix.com` | 443 | HTTPS | Instalacioni program i ažuriranja |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Uparivanje sa aplikacijom Fleet Manager |
| Broker za Fleet Manager | **8883** | MQTT preko TLS-a (klijentski sertifikati) | Status, telemetrija i komande aplikacije Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Server za prijavu na Fleet Manager VPN |
| Vaš NTRIP kaster | 2101 (ili kako je podešeno) | TCP, opciono TLS | RTCM korekcije |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (i 443 kao rezerva) | UDP | VPN tuneli |
| Vaš DNS provajder | 443 | HTTPS | Ažuriranja dinamičkog DNS-a |

## Unutar drona (samo lokalno)

Ovi portovi se koriste između sopstvenih servisa programa UAVcast-Pro i ne traže pravila zaštitnog zida:

| Port | Šta |
| --- | --- |
| 6379 | Redis, interna magistrala poruka |
| 12550, 12551 | Telemetrijski ruter ka aplikaciji UAVcast-Pro i ka NTRIP klijentu |
| 8090 | HTTP osluškivač injektora (dostupan preko `/api/inject/…` na portu 80) |
| 9997 | API medijskog servera |
| 5000 | API pozadinskog servisa UAVcast-Pro, koristi ga veb-interfejs |

## Pravila zaštitnog zida za zemaljsku stanicu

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

Dodajte još portova ako koristite druge portove za telemetriju ili video, ili više dronova preko dodela strimova u aplikaciji Fleet Manager.

Source: https://docs.uavmatrix.com/sr/reference/ports-and-protocols/
