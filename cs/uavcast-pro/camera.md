# Nastavení kamery

> Nastavte kameru Raspberry Pi nebo USB webkameru v UAVcast-Pro a posílejte nízkolatenční video H.264 přes UDP do QGroundControl nebo Mission Planneru. Rozlišení, FPS a datový tok.

UAVcast-Pro zachycuje video z CSI kamery Raspberry Pi nebo z USB webkamery, kóduje ho jako H.264 a posílá jako RTP přes UDP každé pozemní stanici, která má zapnuté **Zapnout video**. Mission Planner a QGroundControl ho přehrají přímo na portu 5600. Kopie streamu napájí živý náhled ve webovém rozhraní a rekordér na dronu. Otevřete **Kamera → Nastavení kamery**.

![Ovládací panel kamery s kamerou Raspberry Pi jako KAM 1, nastavením rozlišení, FPS, datového toku a obnovy streamu a panelem Živý náhled](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Nastavení kamery s kamerou Raspberry Pi jako KAM 1 v rozlišení 1536×864 a 30 FPS, datový tok Auto. Živý náhled je zde vypnutý.*

## Nastavení kamery

1. Připojte kameru a přejděte na **Kamera → Nastavení kamery**.
2. Nastavte **Zapnout kameru?** na **Ano**.
3. Klikněte na slot **KAM 1** a vyberte kameru. CSI kamery se zobrazí jako *Raspberry Pi Camera - imx708 (CSI)* nebo podobně, USB kamery podle svého názvu.
4. V části **Nastavení kamery** vyberte **Rozlišení**, které vaše kamera podporuje. Nepodporované velikosti jsou označené.
5. Ponechte **Vyberte FPS** na **Auto** a **Datový tok** na `0` (auto), abyste začali.
6. V části **Nastavení streamu** zaškrtněte **Zapnout živý náhled?** a vyberte **Start**.
7. U [pozemních stanic](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) zapněte **Zapnout video** pro každou pozemní stanici, která má dostávat video.

Pokud v seznamu žádná kamera není, podívejte se do **Logy akcí** ve spodní části stránky. Ukážou každé zařízení, které detektor kamer kontroloval, a důvod, proč ho přeskočil.

## Přehled nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnout kameru?** | **Ano** | **Ano**, **Ne** | **Ne** video úplně zastaví. |
| **KAM 1** | Kamera Raspberry Pi | Nalezené kamery, **Síťová kamera (RTSP)…**, **Zadejte vlastní pipeline** | Zvolte **Síťová kamera (RTSP)…** pro IP kameru nebo gimbal kameru. Viz [Síťové kamery (IP)](https://docs.uavmatrix.com/cs/uavcast-pro/camera/network-camera/). Zvolte **Zadejte vlastní pipeline**, pokud chcete napsat vlastní pipeline GStreameru. Viz [Vlastní pipeline](https://docs.uavmatrix.com/cs/uavcast-pro/camera/custom-pipeline/). |
| **Rozlišení** | `640x480` | Velikosti, které kamera hlásí | Pokud kamera danou velikost nezvládne, UAVcast-Pro přejde na největší podporovanou a zapíše do logu, kterou použil. |
| **Vyberte FPS** | **Auto** | **Auto**, nebo snímkové frekvence, které kamera podporuje při tomto rozlišení | **Auto** nechá volbu na kameře. |
| **Datový tok** | `0` (**Auto**) | 0–10000 kbps, po krocích 100 | Pro mobilní spojení nastavte pevnou hodnotu. |
| **Rychlost obnovy streamu** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 snímků | Interval klíčových snímků. Nižší hodnoty se po ztrátě paketů zotaví rychleji a odstraní šedé rozmazání přes VPN, za cenu šířky pásma. |
| **Nastavení převrácení** | Vypnuto | **Svislé převrácení**, **Vodorovné převrácení** | Kamery CSI. |
| **Otočení** | `0°` | 0°, 90°, 180°, 270° | USB a další kamery bez CSI. |
| **Zapnout živý náhled?** | Zapnuto | Zapnuto, vypnuto | Náhled na této stránce a na letové mapě. Nahrávání také používá tuto kopii streamu. |

Nastavení se ukládají hned po změně. Pokud běžící stream změnu nepřevezme, vyberte v části **Nastavení streamu** tlačítko **Restartovat**.

## Výběr nastavení pro vaše spojení

Neexistuje jedno správné nastavení: datový tok se musí vejít do nejpomalejší části spojení a nechat místo pro telemetrii. Výchozí hodnoty pro jednu kameru:

| Spojení | Rozlišení | FPS | Datový tok | Rychlost obnovy streamu |
| --- | --- | --- | --- | --- |
| Místní Wi-Fi nebo Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Dobré 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 snímků |
| Slabé 4G nebo velký dosah | 1280x720 nebo 854x480 | 15–20 | 800–1200 kbps | 15 snímků |

Pokud obraz po ztrátě paketů zamrzne nebo šedě rozmaže, nejprve snižte datový tok a potom **Rychlost obnovy streamu**, aby klíčové snímky přicházely častěji.

### Zatížení CPU

Ukazatel **Zatížení systému** ukazuje, jak moc enkodér pracuje. Na Raspberry Pi 5 se každý stream kóduje softwarově (Pi 5 nemá H.264 enkodér), takže vysoká rozlišení nebo dva streamy mohou CPU zcela vytížit. Když zobrazí varování *CPU je téměř na limitu. Snižte rozlišení nebo datový tok.*, udělejte to před letem.

## Živý náhled

**Živý náhled** přehrává stream v prohlížeči přes vestavěný mediální server (WebRTC na portu **8889**). Je o několik set milisekund za UDP streamem, který dostává vaše pozemní stanice, podle sítě. Pro celou obrazovku použijte tlačítko otevření v nové záložce. Prohlížeče spouštějí náhled ztlumený. Pokud používáte [zvuk](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/), zrušte ztlumení v přehrávači.

Náhled potřebuje, aby prohlížeč dosáhl přímo na port 8889 na dronu. Funguje v místní síti i přes VPN, ale ne přes **Otevřít přes proxy** v aplikaci Fleet Manager, který přenáší jen webové rozhraní. Při sledování z internetu se k náhledu dostanete přes VPN adresu dronu (Tailscale nebo ZeroTier).

## Jak se stream posílá

| Stream | Přenos | Port na pozemní stanici |
| --- | --- | --- |
| Video kamery 1 | H.264, RTP přes UDP | **Port videa** (výchozí `5600`) |
| Video kamery 2 (dvojitý stream) | H.264, RTP přes UDP | **Port videa (kamera 2)**, výchozí Port videa + 1 (`5601`) |
| Zvuk (volitelné) | Opus nebo [AAC](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/#aac), RTP přes UDP | Port videa + 2 (`5602`) |
| Náhled | WebRTC | Prohlížeč na dron, port 8889 |

Dron posílá stream pozemní stanici. Pozemní stanice ho nemusí vyžádat a na dronu nic nenaslouchá příchozímu připojení pro video.

## Související

- [Síťové kamery (IP)](https://docs.uavmatrix.com/cs/uavcast-pro/camera/network-camera/)
- [Dvě kamery: přepínání RC a dvojitý stream](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/)
- [Zvuk](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/)
- [Nahrávky a zpětná kontrola letu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/)
- [Vlastní pipeline GStreameru](https://docs.uavmatrix.com/cs/uavcast-pro/camera/custom-pipeline/)
- [Řešení problémů: kamera nenalezena](https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/)
- [Řešení problémů: trhané nebo opožděné video](https://docs.uavmatrix.com/cs/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/cs/uavcast-pro/camera/
