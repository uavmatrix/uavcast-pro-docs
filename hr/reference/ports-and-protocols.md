# Portovi i protokoli

> Svaki port koji UAVcast-Pro i Fleet Manager koriste: MAVLink UDP 14550, video UDP 5600, kamera 2 i zvuk, web, pregled uživo, RTSP, NTRIP i MQTT 8883.

Ovu stranicu koristite za postavljanje vatrozida na zemaljskoj stanici, u mreži drona i u mrežama tvrtki. Prikazane su zadane vrijednosti; gdje se port može promijeniti, navedena je postavka.

## Zemaljska stanica: dolazni promet

UAVcast-Pro **šalje** telemetriju i video svakoj zemaljskoj stanici. Zemaljska stanica treba samo prihvaćati dolazni UDP; za to na dronu ništa ne mora slušati.

| Port (zadano) | Protokol | Što | Postavka |
| --- | --- | --- | --- |
| **14550** | UDP | MAVLink telemetrija, u oba smjera kad zemaljska stanica odgovori | **Zemaljske stanice → Port za telemetriju** |
| **5600** | UDP | Video: H.264 u RTP-u, payload type 96 | **Video port** |
| **Video port + 1** (5601) | UDP | Video kamere 2 kad je uključen **Dvostruki tok** | **Video port (kamera 2)** (prazno = Video port + 1) |
| **Video port + 2** (5602) | UDP | Zvuk: Opus (vrsta payloada 97) ili AAC (98) u RTP-u, kad je uključeno **Šalji zvuk zemaljskim stanicama** | Slijedi **Video port** |

> **TCP 5760 je zatvoren**
>
> Od verzije 6.5.0 telemetrijski router ne sluša na TCP 5760. Zemaljske stanice spajaju se preko UDP-a na odredišta koja dodate.

**Uz dodjele streamova u Fleet Manageru** prvi dron vezan uz zemaljsku stanicu koristi 5600/14550, a svaki sljedeći dron dobiva vlastiti blok portova: video port s prostorom za kameru 2 i zvuk iza njega te port za telemetriju. Portove pročitajte na svakoj dodjeli.

## Dron: usluge s kojima se spajate

| Port | Protokol | Što | Napomene |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Web sučelje | Promijenite u **Aplikacija → Postavke → Port poslužitelja** (80 ili više). |
| **8889** | TCP (HTTP) | Pregled uživo u pregledniku (WebRTC) | Koriste ga **Kamera → Pregled uživo** i prozori videa na karti leta. |
| 8189 | UDP | WebRTC medija za pregled uživo | Zadana vrijednost medijskog poslužitelja. |
| **9996** | TCP (HTTP) | Reprodukcija snimki | Koriste knjižnica snimki i preglednik za pregled leta. |
| **8554** | TCP (RTSP) | RTSP kopija kamere (`/camera`, `/camera2`) | Dostupna dok je uključen pregled uživo ili snimanje. |
| 8888 | TCP (HTTP) | HLS kopija toka kamere | Web sučelje je ne koristi. |
| HTTP injektor | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Poslužuje se na portu web sučelja. Vidi [Injektori](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/injectors/). |
| UDP injektor | UDP | Po vašem izboru (14600 je siguran zadani izbor) | Postavlja se za svaki injektor u **Kontroler leta → Injektori**. |

Preko VPN-a ovi portovi moraju biti dostupni na VPN adresi drona. Na mobilnoj strani nije potrebno prosljeđivanje portova.

## Dron: odlazni promet

Dron sam otvara ove veze. Mreže koje dopuštaju samo web promet blokirat će neke od njih.

| Odredište | Port | Protokol | Što |
| --- | --- | --- | --- |
| Zemaljske stanice | 14550, 5600 (+1, +2) | UDP | Telemetrija, video, zvuk |
| `uavmatrix.com` | 443 | HTTPS | Aktivacija licence i povremene provjere |
| `install.uavmatrix.com` | 443 | HTTPS | Instalater i ažuriranja |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Uparivanje s Fleet Managerom |
| Posrednik Fleet Managera (broker) | **8883** | MQTT preko TLS-a (certifikati klijenta) | Status, telemetrija i naredbe Fleet Managera |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Prijavni poslužitelj VPN-a Fleet Managera |
| Vaš NTRIP poslužitelj | 2101 (ili kako je postavljeno) | TCP, neobavezno TLS | RTCM korekcije |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (i 443 kao rezerva) | UDP | VPN tuneli |
| Vaš pružatelj DNS-a | 443 | HTTPS | Ažuriranja dinamičkog DNS-a |

## Unutar drona (samo lokalno)

Ove portove koriste usluge UAVcast-Pro među sobom i ne trebaju pravila vatrozida:

| Port | Što |
| --- | --- |
| 6379 | Redis, interna sabirnica poruka |
| 12550, 12551 | Telemetrijski router prema aplikaciji UAVcast-Pro i NTRIP klijentu |
| 8090 | HTTP prihvatnik injektora (do njega se dolazi preko `/api/inject/…` na portu 80) |
| 9997 | API medijskog poslužitelja |
| 5000 | API pozadinske usluge UAVcast-Pro, koji koristi web sučelje |

## Pravila vatrozida za zemaljsku stanicu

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

Dodajte još portova ako koristite druge portove za telemetriju ili video, ili više dronova preko dodjela streamova u Fleet Manageru.

Source: https://docs.uavmatrix.com/hr/reference/ports-and-protocols/
