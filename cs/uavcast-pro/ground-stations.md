# Pozemní řídicí stanice

> Přidejte v UAVcast-Pro cíle pozemní stanice a streamujte telemetrii MAVLink (UDP 14550) a video H.264 (UDP 5600) do Mission Planner, QGroundControl nebo na více počítačů.

Cíl říká UAVcast-Pro, kam posílat telemetrii a video. Každý cíl je IP adresa, port telemetrie a port videa. UAVcast-Pro posílá všem zapnutým cílům zároveň po UDP, takže Mission Planner na jednom notebooku i QGroundControl na tabletu mohou přijímat data z dronu současně. V bočním panelu otevřete **Pozemní stanice**.

![Stránka Pozemní stanice se dvěma kartami cílů a tlačítkem Přidat cíl](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dvě karty cílů: jedna vypnutá a prázdná, druhá s zapnutou telemetrií a videem.*

## Přidání cíle

1. Zvolte **Přidat cíl**. Objeví se nová karta. (Čerstvá instalace už má jednu prázdnou kartu.)
2. Zadejte **Název**, například `Pilot laptop`.
3. Zadejte IPv4 adresu počítače pozemní stanice do pole **Cílová IP adresa nebo hostitel** a stiskněte Enter. Zelená fajfka znamená, že je uloženo.
4. Zkontrolujte **Port telemetrie** (výchozí `14550`) a **Port videa** (výchozí `5600`). Použijte porty, na kterých vaše pozemní stanice naslouchá.
5. Zapněte **Zapnout telemetrii** a, pokud chcete video, **Zapnout video**.

Každé pole se uloží, když stisknete Enter nebo z něj odejdete. Tlačítko Uložit není. Směrování telemetrie změnu převezme během několika sekund.

> **Použijte IPv4 adresu, ne název hostitele**
>
> Navzdory popisku **Cílová IP adresa nebo hostitel** UAVcast-Pro přijímá jen IPv4 adresu, například `192.168.1.20`, nebo adresu VPN, například `10.147.17.5`. Názvy hostitelů se odmítnou hlášením *Zadejte platnou IPv4 adresu, například 192.168.1.10.*

## Která IP adresa se použije

| Kde je pozemní stanice | Co použít |
| --- | --- |
| Stejná síť Wi-Fi nebo Ethernet jako dron | IP adresa pozemní stanice v místní síti, například `192.168.1.20`. |
| Kdekoli, přes 4G/LTE | **VPN** adresa pozemní stanice (vaše vlastní síť ZeroTier nebo Tailscale). Viz [VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/). |
| Více počítačů | Jeden cíl na počítač. |

## Nastavení cíle

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnout koncový bod** | Zapnuto | Zapnuto, Vypnuto | Hlavní vypínač. Když je vypnutý, zastaví telemetrii, video i zvuk do tohoto cíle, ale nastavení zachová. |
| **Název** | prázdné | až 49 znaků | Zobrazí se na kartě a na přehledu. |
| **Cílová IP adresa nebo hostitel** | prázdné | IPv4 adresa | Nutné, než zapnete telemetrii nebo video. |
| **Port telemetrie** | `14550` | 1–65535 | UDP port, na kterém pozemní stanice naslouchá MAVLinku. |
| **Port videa** | `5600` | 1–65535 | UDP port pro video H.264 RTP (kamera 1). |
| **Port videa (kamera 2)** | prázdné = Port videa + 1 | 1–65535 | Zobrazí se jen při zapnutém [dvojitém streamu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/). |
| **Zapnout video** | Vypnuto | Zapnuto, Vypnuto | Posílá stream z kamery do tohoto cíle. |
| **Zapnout telemetrii** | Vypnuto | Zapnuto, Vypnuto | Posílá MAVLink do tohoto cíle a přijímá z něj příkazy zpět. |
| **Jen ke čtení** | Vypnuto | Zapnuto, Vypnuto | Vyžaduje **Zapnout telemetrii**. Pozemní stanice dostává telemetrii, ale na vozidle nemůže nic měnit: příkazy, armování, změny režimu, zápisy parametrů, zápisy misí, přepsání RC a ruční řízení z ní jsou blokovány. Platí od UAVcast-Pro 6.5.3; ve starších verzích Jen ke čtení neblokuje zápisy parametrů. |

Zvuk, pokud na stránce Kamera zapnete **Posílat zvuk pozemním stanicím**, jde do každého cíle, který přijímá video, na **Port videa + 2** (například `5602`). Viz [Zvuk](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/).

Každý cíl tedy obsazuje tři porty na straně videa: **Port videa**, + 1 (kamera 2) a + 2 (zvuk). Pokud dva cíle míří na tentýž počítač, rozestupte jejich porty videa o 3, například `5600` a `5603`. Viz [Dvě stanice na jednom počítači](https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Nastavení přijímací strany

Vyberte program, který používáte na zemi. Každá stránka obsahuje přesná nastavení, krok s firewallem a opravy běžných chyb.

| Pozemní stanice | Telemetrie | Video | Stránka |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | zdroj GStreamer na 5600 | [Mission Planner](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, připojí se samo | UDP h.264 na 5600 | [QGroundControl](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/qgroundcontrol/) |
| Tablet nebo telefon s Androidem | QGroundControl, UDP 14550 | UDP h.264 na 5600 | [Android](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/android/) |
| GStreamer na Windows | – | `gst-launch-1.0` na 5600 | [GStreamer na Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer na Linuxu | – | `gst-launch-1.0` na 5600 | [GStreamer na Linuxu](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer na macOS | – | `gst-launch-1.0` na 5600 | [GStreamer na macOS](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, nebo stahování RTSP z dronu | – | soubor SDP, nebo RTSP na 8554 | [VLC a RTSP](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Co dron posílá

| Stream | Formát | Port na pozemní stanici |
| --- | --- | --- |
| Telemetrie | MAVLink přes UDP | **Port telemetrie** (výchozí `14550`) |
| Video kamery 1 | H.264 v RTP, typ payloadu 96, přes UDP | **Port videa** (výchozí `5600`) |
| Video kamery 2 (dvojitý stream) | H.264 v RTP, typ payloadu 96, přes UDP | **Port videa (kamera 2)** (výchozí Port videa + 1, `5601`) |
| Zvuk (volitelný) | Opus v RTP, typ payloadu 97, 48 kHz, přes UDP. S [AAC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac): typ payloadu 98 | Port videa + 2 (`5602`) |

Dron posílá každý stream do cíle. K dronu se nic nemusí připojovat, ale firewall pozemní stanice musí UDP pakety pustit dovnitř.

## Několik pozemních stanic

Přidejte jeden cíl na počítač. Pokud na **stejném** počítači běží dvě pozemní stanice (například QGroundControl a nástroj pro logování), dejte jim různé porty telemetrie, například `14550` a `14551`, a každou aplikaci nastavte na její port.

Pro pozorovatele, operátory nákladu nebo druhou obrazovku použijte **Jen ke čtení**: vidí všechno, ale vozidlo ovládat nemohou.

## Schválení přímého spojení z Fleet Manageru

Když je dron spárovaný s Fleet Manager, můžete pozemní stanici MavCraft připojit k dronu přes jeho přímé spojení. Čekající žádost se zobrazí na této stránce v části **Přímé spojení**: vyberte **Povolit** a potvrďte šestimístný kód. Viz [Připojení pozemní stanice k aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).

## Kontrola, že data tečou

- Řádek **Pozemní stanice** na [přehledu](https://docs.uavmatrix.com/cs/uavcast-pro/dashboard/) ukazuje *Odesílá · 16 paketů/s* nebo *Odesílá na 2 · … paketů/s*.
- **Řídicí jednotka → Připojení → Kontrola spojení** vypisuje každý cíl s jeho frekvencí paketů.
- *Nastaveno: 1 · čeká na řídicí jednotku* znamená, že cíl je v pořádku, ale od řídicí jednotky zatím nepřichází žádná telemetrie.

Uživatelé s právem jen pro čtení tuto stránku vidí, ale nemohou ji měnit.

## Řešení problémů

- [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/)
- [Žádné video v QGroundControl nebo Mission Planner](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/
