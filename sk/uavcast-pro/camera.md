# Nastavenia kamery

> Nastavte kameru Raspberry Pi alebo USB webkameru v UAVcast-Pro a streamujte nízkolatenčné video H.264 cez UDP do QGroundControl alebo Mission Planner. Rozlíšenie, FPS a bitová rýchlosť.

UAVcast-Pro zachytáva video z CSI kamery Raspberry Pi alebo z USB webkamery, kóduje ho ako H.264 a posiela ako RTP cez UDP každej pozemnej stanici, ktorá má zapnuté **Zapnúť video**. Mission Planner a QGroundControl ho prehrajú priamo na porte 5600. Kópia streamu napája živý náhľad vo webovom rozhraní a nahrávanie na dronu. Otvorte **Kamera → Nastavenia kamery**.

![Ovládací panel kamery s CAM 1 nastaveným na kameru Raspberry Pi, nastaveniami rozlíšenia, FPS, bitovej rýchlosti a obnovy streamu a panelom Živý náhľad](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Nastavenia kamery s kamerou Raspberry Pi ako CAM 1, rozlíšenie 1536×864 a 30 FPS, bitová rýchlosť Auto. Živý náhľad je tu vypnutý.*

## Nastavenie kamery

1. Pripojte kameru a otvorte **Kamera → Nastavenia kamery**.
2. Nastavte **Zapnúť kameru?** na **Áno**.
3. Kliknite na políčko **CAM 1** a vyberte kameru. CSI kamery sa zobrazia ako *Raspberry Pi Camera - imx708 (CSI)* alebo podobne, USB kamery podľa svojho názvu.
4. V časti **Nastavenia kamery** vyberte **Rozlíšenie**, ktoré kamera podporuje. Nepodporované veľkosti sú označené.
5. Na začiatok nechajte **Vyberte FPS** na **Auto** a **Bitovú rýchlosť** na `0` (automaticky).
6. V časti **Nastavenia streamu** zaškrtnite **Zapnúť živý náhľad?** a vyberte **Spustiť**.
7. Na [pozemných riadiacich staniciach](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) zapnite **Zapnúť video** pre každú pozemnú stanicu, ktorá má dostávať video.

Ak sa v zozname nezobrazí žiadna kamera, pozrite si **Záznamy akcií** v dolnej časti stránky: ukazujú každé zariadenie, ktoré detektor kamier skontroloval, a dôvod, prečo ho preskočil.

## Prehľad nastavení

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnúť kameru?** | **Áno** | **Áno**, **Nie** | **Nie** úplne zastaví video. |
| **CAM 1** | Kamera Raspberry Pi | Zistené kamery, **Sieťová kamera (RTSP)…**, **Zadajte vlastný pipeline** | Vyberte **Sieťová kamera (RTSP)…** pre IP kameru alebo gimbal. Pozrite si [Sieťové kamery (IP)](https://docs.uavmatrix.com/sk/uavcast-pro/camera/network-camera/). Vyberte **Zadajte vlastný pipeline**, ak chcete napísať vlastný pipeline GStreamer. Pozrite si [Vlastný pipeline](https://docs.uavmatrix.com/sk/uavcast-pro/camera/custom-pipeline/). |
| **Rozlíšenie** | `640x480` | Veľkosti, ktoré kamera hlási | Ak kamera nedokáže poskytnúť túto veľkosť, UAVcast-Pro použije najväčšiu podporovanú veľkosť a do záznamu zapíše, ktorú použil. |
| **Vyberte FPS** | **Auto** | **Auto** alebo snímkové frekvencie, ktoré kamera podporuje pri tomto rozlíšení | **Auto** nechá voľbu na kamere. |
| **Bitová rýchlosť** | `0` (**Auto**) | 0–10000 kbps, po 100 | Pre mobilné spojenia nastavte pevnú hodnotu. |
| **Rýchlosť obnovy streamu** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 snímok | Interval kľúčových snímkov. Nižšie hodnoty sa po strate paketov zotavia rýchlejšie a opravia sivé rozmazanie cez VPN, na úkor prenosového pásma. |
| **Nastavenia prevrátenia** | Vypnuté | **Vertikálne prevrátenie**, **Horizontálne prevrátenie** | CSI kamery. |
| **Otočenie** | `0°` | 0°, 90°, 180°, 270° | USB a ďalšie kamery bez CSI. |
| **Zapnúť živý náhľad?** | Zapnuté | Zapnuté, vypnuté | Náhľad na tejto stránke a na Letovej mape. Nahrávanie tiež používa túto kópiu streamu. |

Nastavenia sa ukladajú hneď, ako ich meníte. Ak bežiaci stream zmenu neprevezme, vyberte **Reštartovať** v časti **Nastavenia streamu**.

## Výber nastavení pre vaše spojenie

Neexistuje jediné správne nastavenie: bitová rýchlosť musí vojsť do najpomalšej časti spojenia a zároveň nechať miesto pre telemetriu. Východiskové hodnoty pre jednu kameru:

| Spojenie | Rozlíšenie | FPS | Bitová rýchlosť | Rýchlosť obnovy streamu |
| --- | --- | --- | --- | --- |
| Lokálny Wi-Fi alebo Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Dobré 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 snímok |
| Slabé 4G alebo veľký dosah | 1280x720 alebo 854x480 | 15–20 | 800–1200 kbps | 15 snímok |

Ak obraz po strate paketov zamrzne alebo sa zmení na sivé rozmazanie, najprv znížte bitovú rýchlosť a potom znížte **Rýchlosť obnovy streamu**, aby kľúčové snímky prichádzali častejšie.

### Zaťaženie procesora

Ukazovateľ **Zaťaženie systému** ukazuje, ako veľmi kodér pracuje. Na Raspberry Pi 5 sa každý stream kóduje softvérovo (Pi 5 nemá H.264 kodér), takže vysoké rozlíšenia alebo dva streamy môžu úplne vyťažiť procesor. Keď sa zobrazí upozornenie *CPU je blízko limitu. Znížte rozlíšenie alebo bitovú rýchlosť.*, urobte to pred letom.

## Živý náhľad

**Živý náhľad** prehráva stream v prehliadači cez vstavaný mediálny server (WebRTC na porte **8889**). Oneskorenie oproti streamu UDP, ktorý dostáva vaša pozemná stanica, je niekoľko stoviek milisekúnd, podľa siete. Na sledovanie na celú obrazovku použite tlačidlo na otvorenie v novej karte. Prehliadače spúšťajú náhľad stlmený; ak používate [zvuk](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/), zrušte stlmenie v prehrávači.

Náhľad vyžaduje, aby prehliadač dosiahol port 8889 na dronu priamo. Funguje v lokálnej sieti aj cez VPN, ale nie cez **Otvoriť cez proxy** v Fleet Manager, ktorá prenáša len webové rozhranie. Cez internet sa k náhľadu dostanete na VPN adrese dronu (Tailscale alebo ZeroTier).

## Ako sa stream posiela

| Stream | Prenos | Port na pozemnej stanici |
| --- | --- | --- |
| Video kamery 1 | H.264, RTP cez UDP | **Port videa** (predvolene `5600`) |
| Video kamery 2 (dvojitý stream) | H.264, RTP cez UDP | **Port videa (kamera 2)**, predvolene port videa + 1 (`5601`) |
| Zvuk (voliteľné) | Opus alebo [AAC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac), RTP cez UDP | Port videa + 2 (`5602`) |
| Náhľad | WebRTC | Prehliadač k dronu, port 8889 |

Dron posiela stream pozemnej stanici. Pozemná stanica si ho nemusí vyžiadať a dron nepočúva na prichádzajúce video spojenia.

## Súvisiace témy

- [Sieťové kamery (IP)](https://docs.uavmatrix.com/sk/uavcast-pro/camera/network-camera/)
- [Dve kamery: prepínanie cez RC a dvojitý stream](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/)
- [Zvuk](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/)
- [Nahrávky a rozbor letu](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/)
- [Vlastný pipeline GStreamer](https://docs.uavmatrix.com/sk/uavcast-pro/camera/custom-pipeline/)
- [Riešenie problémov: kamera sa nezistila](https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/)
- [Riešenie problémov: trhavé alebo oneskorené video](https://docs.uavmatrix.com/sk/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/sk/uavcast-pro/camera/
