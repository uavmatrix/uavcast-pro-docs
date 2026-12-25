# Žádné video v QGroundControl nebo Mission Planner

> Telemetrie funguje, ale video v QGroundControl nebo Mission Planner zůstává černé? Zkontrolujte kameru, Zapnout video, IP cíle, UDP 5600 a pozemní stanici.

Telemetrie přichází a dron se ukazuje na mapě, ale oblast videa zůstává černá, nebo okno videa v QGroundControl hlásí **WAITING FOR VIDEO**. Projděte kontroly v pořadí. Většinu případů vyřeší kontrola 2 nebo 3.

![QGroundControl, letový pohled připojený k vozidlu ArduPilot: panel nástrojů s Not Ready a Stabilize, pětibodová mise na mapě s No GPS Lock for Vehicle a okno videa v levém dolním rohu s WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Příznak v QGroundControl: telemetrie přichází (v panelu nástrojů Not Ready a Stabilize; No GPS Lock, protože tato laboratorní sestava nemá GPS), ale okno videa v levém dolním rohu hlásí WAITING FOR VIDEO.*

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Video je černé v pozemní stanici i v živém náhledu UAVcast-Pro | Kamera na dronu neběží | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-1) |
| Živý náhled funguje, pozemní stanice zůstává černá | U této pozemní stanice je vypnuté Zapnout video, nebo je špatná IP adresa | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-2) |
| Doma přes Wi-Fi fungovalo, přes 4G černé | Cíl používá místní IP místo IP adresy VPN | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-2) |
| Všechno vypadá správně, na Windows je pořád černé | Firewall blokuje příchozí UDP na portu 5600 | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl ukazuje video, Mission Planner ne | V Mission Planner není nastaven zdroj GStreamer | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-4) |

## Kontrola 1: Ověřte, že kamera na dronu streamuje

Pokud dron video nevytváří, žádné nastavení pozemní stanice nepomůže.

1. Otevřete webové rozhraní UAVcast-Pro a přejděte na **Kamera → Nastavení kamery**.
2. Zkontrolujte, že **Zapnout kameru?** je **Ano** a v **Vyberte kameru** je zvolená kamera.
3. Zkontrolujte, že kamera běží: řádek **Video** na přehledu má ukazovat **Běží**. Pokud je zastavená, stiskněte na stránce Kamera **Start** (tlačítko ukazuje **Restartovat**, když kamera běží).
4. Zapněte **Zapnout živý náhled?** a podívejte se na **Živý náhled**. Pokud vidíte obraz, kamera funguje a můžete přejít ke kontrole 2.
5. Pokud **Vyberte kameru** hlásí **Žádné kamery nejsou k dispozici**, přejděte na [Kamera není rozpoznána](https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/).

![Stránka Nastavení kamery v UAVcast-Pro se zapnutou CAM 1 a panelem Živý náhled, který ukazuje Žádné video není k dispozici](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Nastavení kamery se zapnutou CAM 1. Živý náhled ukazuje Žádné video není k dispozici, dokud není zaškrtnuto Zapnout živý náhled?.*

> **Náhled není stream pro pozemní stanici**
>
> Náhled v prohlížeči jde přes vestavěný mediální server (WebRTC na portu 8889). Pozemní stanice dostává samostatný stream H.264 přes UDP. Funkční náhled dokazuje, že kamera funguje, ne že stream UDP dorazí k vašemu notebooku.

Pokud **Logy akcí** na stránce Kamera zapíšou zprávu *Camera … does not support …x…*, vyberte v **Rozlišení** jinou hodnotu. UAVcast-Pro přejde na největší podporovanou velikost a zapíše do logu, kterou použil.

## Kontrola 2: Zkontrolujte cíl v pozemní stanici

UAVcast-Pro posílá video jen na cíle, kde je video zapnuté. Telemetrie a video mají oddělené přepínače a **u nového cíle jsou oba vypnuté**.

1. Přejděte na **Pozemní stanice** a najděte kartu pro počítač, na kterém běží vaše pozemní stanice.
2. Ujistěte se, že **Zapnout koncový bod** a **Zapnout video** jsou obě zapnuté.
3. Zkontrolujte **Cílová IP adresa nebo hostitel**. Musí to být IPv4 adresa počítače pozemní stanice, jak ji vidí dron. Názvy hostitelů se nepřijímají.
4. Zkontrolujte, že **Port videa** je `5600`, nebo port, na kterém vaše pozemní stanice naslouchá.
5. Pole se uloží, když z nich odejdete nebo stisknete Enter. Zelená fajfka potvrzuje uložení.

![Port videa 5600 a přepínač Zapnout video zapnutý](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Pozemní stanice: cíl se zapnutým Zapnout video a Port videa 5600.*

> **Létáte přes 4G? Použijte IP adresu VPN**
>
> Přes mobilní spojení dron nedosáhne na místní adresu vašeho notebooku (například `192.168.1.20`). Použijte adresu, kterou má váš notebook ve VPN (síť VPN aplikace Fleet Manager, Tailscale nebo ZeroTier). Ve Windows spusťte `ipconfig` a najděte adaptér Tailscale nebo ZeroTier.

Používáte aplikaci Fleet Manager? Cíle se vytvářejí automaticky, když přidáte vazbu streamu, a každý další dron na stejné pozemní stanici dostane vlastní porty. Zkontrolujte port videa uvedený u vazby, ne 5600. Viz [Vazby streamů](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/).

## Kontrola 3: Povolte UDP 5600 ve firewallu

Video přichází jako příchozí provoz UDP. Ve Windows je to ve výchozím stavu blokováno, i když telemetrie projde, protože pozemní stanice si výjimku vyžádala.

**Windows**

Otevřete **PowerShell jako správce** a spusťte:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Adaptéry ZeroTier a Tailscale bývají zařazeny jako síť *Veřejná*. Pravidlo vytvořené tímto způsobem platí pro všechny profily.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Firewall macOS povoluje příchozí UDP pro aplikace, které schválíte. Pokud jste při prvním spuštění QGroundControl zvolili *Deny*, povolte ji znovu v **System Settings → Network → Firewall → Options**.

## Kontrola 4: Nastavte video v pozemní stanici

**QGroundControl**

1. Klikněte na ikonu **Q** a potom na **Application Settings**.
2. Otevřete nastavení videa (**Video**, nebo **General → Video** ve starších verzích).
3. Nastavte **Source** na **UDP h.264 Video Stream** a zkontrolujte, že adresa UDP používá port `5600` (**UDP URL** `0.0.0.0:5600` v aktuálních verzích, **UDP Port** `5600` ve starších).
4. Vraťte se do letového pohledu (Fly view). Okno videa by mělo do několika sekund ukázat obraz.

**Mission Planner**

Mission Planner ukazuje video v HUD. Pokud zůstane černé, nastavte zdroj ručně:

1. Klikněte pravým tlačítkem na HUD a zvolte **Video → Set GStreamer Source**.
2. Vložte tuto pipeline a potvrďte:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Kontrola 5: Otestujte stream bez pozemní stanice

Tím vyloučíte software pozemní stanice z hry. Pokud se otevře okno s videem, dron, síť a firewall jsou v pořádku a problém je v nastavení pozemní stanice.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: vyberte úplnou instalaci**
>
> Při instalaci GStreameru (MSVC 64-bit runtime) zvolte **Complete**. Typická instalace vynechá dekodér H.264 a příkaz selže hláškou `no element "avdec_h264"`.

Před dalším otevřením pozemní stanice test ukončete, protože na portu 5600 může naslouchat vždy jen jeden program. Postup nastavení přijímače krok za krokem: [Mission Planner](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/qgroundcontrol/) a GStreamer na [Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxu](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-linux/) nebo [macOS](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video funguje, ale přes 4G se trhá?**
>
> Viz [Trhavé, zpožděné nebo šedé video přes 4G](https://docs.uavmatrix.com/cs/troubleshooting/choppy-or-delayed-video/).

## Pořád žádné video?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybranou položkou **Server kamery** v seznamu logů a pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s verzí UAVcast-Pro, modelem kamery a pozemní stanicí, kterou používáte.

Související: [Nastavení kamery](https://docs.uavmatrix.com/cs/uavcast-pro/camera/) · [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/
