# Hibaelhárítás

> Videóhiba, hiányzó MAVLink-heartbeat, modem- és VPN-problémák, licenchibák és Fleet Manager-párosítási hibák javítása. Induljon a tünetből, és kövesse az ellenőrzéseket.

Induljon a tünetből. Az alábbi oldalak felsorolják a valószínű okokat abban a sorrendben, ahogy a gyakorlatban előfordulnak. A számozott ellenőrzések az UAVcast-Pro és a Fleet Manager felületén látható pontos neveket használják.

> **Először ellenőrizze a műszerfalat**
>
> Nyissa meg az UAVcast-Pro **Műszerfal** oldalát. Az állapotkártya egy sorban összegzi a drón állapotát (**Minden rendszer rendben**, vagy a problémák és figyelmeztetések száma). Külön sora van a **Repülésvezérlő**, a **Földi állomás**, a **Mobilhálózat**, a **VPN**, az **RTK-korrekciók**, a **Videó** és a **Tápellátás** részére. Az első piros sor általában a kiindulópont.

![UAVcast-Pro műszerfal, az állapotkártyán 2 problémával: GPS: nincs jel és VPN: nincs kapcsolat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Műszerfal → állapotkártya. A problémás sorok pirosak, és beleszámítanak a problémajelvénybe. Itt a GPS (nincs jel) és a VPN (nincs kapcsolat).*

## Tünet alapján

| Mit lát | Valószínű ok | Hová menjen |
| --- | --- | --- |
| A telemetria működik, de a videóterület a QGroundControl vagy a Mission Planner ablakában fekete | A **Videó engedélyezése** ki van kapcsolva ennél a földi állomásnál, rossz az IP-cím, vagy tűzfal blokkolja | [Nincs videó a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/) |
| A videó megáll, szürke vagy zöld foltok jelennek meg rajta, vagy másodpercekkel lemarad | A bitráta túl magas a kapcsolathoz, vagy a kulcskockák túl ritkák | [Akadozó vagy késleltetett videó](https://docs.uavmatrix.com/hu/troubleshooting/choppy-or-delayed-video/) |
| A Repülésvezérlő oldalon **Nincs heartbeat**, **Eszközre várakozás** vagy **Baud-ráta észlelése** látszik | Kábel, bekötés, port vagy baud-ráta | [Nincs MAVLink-heartbeat a repülésvezérlőtől](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/) |
| Az UAVcast-Pro a repülésvezérlőt **Csatlakozva** állapotúnak mutatja, a GCS pedig kapcsolatra vár | A telemetria nem jut el a GCS-hez, vagy a GCS nem figyel | [Nincs telemetria a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/) |
| A **Kamera kiválasztása** listában **Nincs elérhető kamera** látszik | Hiányzik a CSI-kamera szoftvercsomagja, a szalagkábel hibás, vagy az USB-kamerát nem látja a rendszer | [A kamera nem érzékelhető](https://docs.uavmatrix.com/hu/troubleshooting/camera-not-detected/) |
| **Érvénytelen licenckulcs**, **Elérte a maximális aktiválások számát** vagy **A licenc aktiválása nem sikerült** | Hibás kulcs, nincs szabad eszközhely, vagy nincs internet | [A licenc nem aktiválódik](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/) |
| A modem mutat jelet és szolgáltatót, de semmi nem tölt be | APN, hálózati prioritás vagy a SIM-kártya adatforgalma | [Van modem, de nincs internet](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/) |
| A böngésző telepítés után nem éri el a `http://<device-ip>/` címet | Hibás cím, nem fut a szolgáltatás, vagy megváltozott a port | [A webes felület nem nyílik meg](https://docs.uavmatrix.com/hu/troubleshooting/web-interface-wont-open/) |
| A telepítő hibával leáll | 32 bites operációs rendszer, nincs internet, vagy kevés a szabad tárhely | [A telepítés nem sikerül](https://docs.uavmatrix.com/hu/troubleshooting/installation-fails/) |
| A ZeroTier vagy a Tailscale csatlakozva jelzi, de a drón nem válaszol pingre, és nem nyitható meg | A tag nincs jóváhagyva, rossz hálózat, vagy a GCS nincs a VPN-en | [A VPN csatlakozik, de nem éri el a drónt](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/) |
| Az NTRIP állapota nem **Korrekciók továbbítása**, vagy az RTK-megoldás sosem lesz **RTK rögzített** | A szerver beállításai, a GGA, vagy olyan vevő, amely nem tud RTK-t | [Nem érkeznek RTK-korrekciók](https://docs.uavmatrix.com/hu/troubleshooting/rtk-corrections-not-arriving/) |
| **A feszültség túl alacsony – használjon erősebb tápegységet** vagy **Lassítva (hő vagy tápellátás miatt)** | Gyenge tápegység vagy kábel, túlmelegedés | [Alulfeszültség és CPU-lassítás](https://docs.uavmatrix.com/hu/troubleshooting/undervoltage-and-throttling/) |
| A drón **Offline** állapotú a Fleet Managerben | A drónnak nincs internete, az MQTT-port le van tiltva, vagy újrapárosítás szükséges | [A drón offline a Fleet Managerben](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/) |
| **Érvénytelen párosítási kód**, **Ez a párosítási kód lejárt** vagy **A licenc a szervezet egyik tagjának sem a tulajdona** | A kódot rosszul gépelték be vagy túl régi, vagy a licencet a szervezeten kívüli valaki birtokolja | [Érvénytelen vagy lejárt párosítási kód](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/) |

## Még mindig nem működik?

1. [Gyűjtse össze a naplófájlokat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/). A letöltés tartalmaz egy `diagnostics.txt` fájlt a beállításairól és a hardveréről, így a támogatásnak nem kell ezeket külön kérdeznie.
2. Küldje el őket a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre, és írja meg az UAVcast-Pro verzióját, a használt hardvert és azt, amit már kipróbált. Kérdezni az [UAVmatrix Discord-szerveren](https://discord.gg/xwqMTXh) is lehet.

A gyakori kérdésekre adott rövid válaszok a [GYIK](https://docs.uavmatrix.com/hu/troubleshooting/faq/) oldalon találhatók.

Source: https://docs.uavmatrix.com/hu/troubleshooting/
