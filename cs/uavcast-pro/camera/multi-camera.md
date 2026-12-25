# Dvě kamery: přepínání RC a dvojitý stream

> Připojte k UAVcast-Pro dvě kamery a přepínejte mezi nimi vysílačkou RC, nebo streamujte obě najednou do QGroundControl nebo Mission Planneru na samostatných UDP portech.

UAVcast-Pro zvládne dvě kamery, například přední FPV kameru a kameru směřující dolů nebo gimbal. Používat je můžete dvěma způsoby:

- **Přepínání**: jeden stream a vy vybíráte, která kamera ho napájí, z webového rozhraní nebo z kanálu RC na vysílačce. Využívá šířku pásma a CPU jednoho streamu.
- **Dvojitý stream**: obě kamery streamují současně, každá na svůj UDP port, každá s vlastním rozlišením, FPS a datovým tokem. Využívá dvojnásobnou šířku pásma a CPU.

Podporované kombinace: CSI + USB, dvě USB kamery, nebo dvě CSI kamery na deskách se dvěma konektory pro kamery (Raspberry Pi 5, nosné desky Compute Module).

## Přidání druhé kamery

1. Přejděte na **Kamera → Nastavení kamery**. Zkontrolujte, že **KAM 1** má kameru.
2. Vyberte **Přidat kameru** vedle KAM 1 a vyberte druhou kameru. Objeví se ve slotu **KAM 2**.
3. Klikněte na slot, aby se z dané kamery stala aktivní (*Kliknutím přepnete na kameru 2*).

V režimu přepínání obě kamery sdílejí rozlišení a snímkovou frekvenci kamery 1 (*Použije se rozlišení a FPS z kamery 1*). Pokud kamera 2 danou velikost nepodporuje, použije své nativní rozlišení a bude přeškálována, pokud u kamery, která to podporuje, nezapnete **Použít rozlišení kamery 1**.

## Přepínání kamer vysílačkou RC

**Přepínání kamer kanálem RC** se zobrazí, když jsou nastaveny dvě kamery a dvojitý stream je vypnutý.

1. Na vysílačce přiřaďte dvoupolohový přepínač volnému kanálu, například kanálu 7. V Mission Planneru nebo na **Letová mapa → Rádio** zkontrolujte, že se kanál mění zhruba mezi 1000 a 2000 µs.
2. V části **Přepínání kamer kanálem RC** zapněte **Povolit přepínání kamer kanálem RC**.
3. Vyberte **Kanál RC**.
4. Přepněte přepínač a sledujte **Aktuální PWM**. Pod 1500 vybere kameru 1, nad 1500 kameru 2.

![Ovládací panel kamery s vyplněným slotem KAM 1 a prázdným slotem Přidat kameru](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Sloty kamer: KAM 1 je obsazený a Přidat kameru je pro druhou kameru. Přepínání kamer kanálem RC se zobrazí, když jsou oba sloty vyplněné a dvojitý stream je vypnutý.*

Dokud je přepínání kanálem RC zapnuté, kliknutí na slot kamery nic neudělá: řídí vysílačka. Pro ruční výběr kamer přepínání RC vypněte.

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Povolit přepínání kamer kanálem RC** | Vypnuto | Zapnuto, vypnuto |  |
| **Kanál RC** | Kanál 7 | Kanál 1–18 | Čte se ze vstupu RC na řídicí jednotce. |
| Bod přepnutí | 1500 µs | pevná hodnota | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |

## Streamování obou kamer najednou (dvojitý stream)

1. Když jsou nastaveny dvě kamery, zapněte na stránce Kamera **Dvojitý stream**. Štítek ukáže **Obě živě**.
2. V části **Nastavení pro jednotlivé kamery** nastavte rozlišení, FPS a datový tok pro každou kameru.
3. U [pozemních stanic](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) má teď každý cíl políčko **Port videa (kamera 2)**. Nechte ho prázdné, aby se použil **Port videa** + 1 (`5601`), nebo zadejte jiný port. Když je na jednom počítači více cílů, rozestupte jejich porty videa po 3 (`5600`, `5603` …), aby kamera 2 a zvuk nepřistály na portu jiného cíle.
4. Na pozemní stanici nastavte druhý přijímač videa pro tento port.

Kamera 1 jde na **Port videa** každé pozemní stanice (výchozí `5600`), kamera 2 na **Port videa (kamera 2)** (výchozí `5601`).

QGroundControl zobrazuje vždy jeden video stream. Pro sledování kamery 2 spusťte druhý přijímač, například druhou instanci QGroundControl na portu 5601, Mission Planner se zdrojem GStreameru na portu 5601, nebo přímo GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Sledujte CPU a spojení**
>
> Dva streamy zdvojnásobí zátěž enkodéru i šířku pásma. Sledujte **Zatížení systému** (*CPU je téměř na limitu. Snižte rozlišení nebo datový tok jednoho streamu, nebo vypněte druhý stream.*) a celkový datový tok udržujte výrazně pod kapacitou mobilního uplinku. Obvyklé rozdělení je 1280x720 při 1500 kbps pro hlavní kameru a 854x480 při 600 kbps pro druhou.

Letová mapa zobrazuje jedno okno videa pro každý aktivní stream. Nahrávky mohou obsahovat obě kamery: viz **Nahrávat kameru 2** v části [Nahrávky](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/).

## Řešení problémů

- **Druhá kamera chybí v seznamu**: dvě CSI kamery potřebují desku se dvěma porty pro kamery. Na Raspberry Pi restartujte po instalaci UAVcast-Pro. Instalátor zvětší paměťový prostor pro kamery (CMA), aby mohly běžet dvě kamery najednou.
- **Obraz kamery 2 je roztažený**: v režimu přepínání se kamera 2 přeškáluje na rozlišení kamery 1. Použijte kamery se stejným poměrem stran, nebo zapněte **Použít rozlišení kamery 1**.
- **Přepínač nic nedělá**: zkontrolujte **Aktuální PWM**. *Bez signálu* znamená, že řídicí jednotka na tomto kanálu nehlásí vstup RC.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/
