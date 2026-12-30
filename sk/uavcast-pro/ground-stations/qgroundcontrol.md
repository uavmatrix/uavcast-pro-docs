# QGroundControl

> Dostaňte telemetriu UAVcast-Pro a živé video H.264 do QGroundControl vo Windows, macOS alebo Linuxe: automatické pripojenie UDP 14550, zdroj Video UDP h.264 na porte 5600, režim nízkej latencie a riešenia.

QGroundControl predvolene počúva MAVLink na porte UDP 14550, takže dron UAVcast-Pro sa objaví hneď, ako príde jeho telemetria. Pre video nastavte zdroj videa na **UDP h.264 Video Stream** na porte 5600 raz. QGroundControl má GStreamer zabudovaný, takže nič ďalšie inštalovať nemusíte. Na Windows, macOS a Linuxe to funguje rovnako. Pre tablety pozri [Android a tablety](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/android/).

## Pred začiatkom

- Na drone pridajte cieľ na stránke [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) s IP adresou tohto počítača (pri 4G VPN adresu), zapnite **Zapnúť telemetriu** a pre video aj **Zapnúť video**.
- Kamera musí streamovať v **Kamera → Nastavenia kamery**.
- QGroundControl z [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetria

Spustite QGroundControl. Do pár sekúnd od prvého paketu sa vozidlo objaví a panel nástrojov ukáže jeho režim letu a batériu.

![Zobrazenie Fly v QGroundControl pripojené k vozidlu ArduPilot: panel nástrojov s Not Ready a Stabilize, päťbodová misia na mape s No GPS Lock for Vehicle a okno videa v ľavom dolnom rohu s WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetria funguje: panel nástrojov ukazuje stav vozidla a režim letu (Not Ready, Stabilize). Ide o zostavu na lavici bez GPS, preto je tu No GPS Lock for Vehicle. Okno videa (vľavo dole) hovorí WAITING FOR VIDEO, kým video nenastavíte nižšie.*

Nič sa nezobrazuje? Skontrolujte, či je zapnuté automatické pripojenie UDP: ikona **Q** → **Application Settings**, potom **AutoConnect to the following devices** → **UDP** označené (predvolene). Podľa verzie QGroundControl je zoznam AutoConnect na stránke **Comm Links** alebo **General**. Ak ste na drone nastavili **Port telemetrie** iný ako 14550, pridajte spojenie: **Application Settings** → **Comm Links** → **Add**, zadajte **UDP**, zvolený port a potom **Connect**.

## Video

1. Kliknite na ikonu **Q** (vľavo hore) → **Application Settings**.
2. Otvorte stránku **Video**. V starších verziách je video sekcia **Video** na stránke **General**.
3. Nastavte **Source** na **UDP h.264 Video Stream**.
4. Skontrolujte UDP adresu. Predvolená `0.0.0.0:5600` počúva na porte 5600, čo zodpovedá predvolenému **Portu videa** na drone. Ak ste na drone zmenili **Port videa**, použite tu tento port. Aktuálne verzie nazývajú pole **UDP URL**; staršie zobrazujú číslo **UDP Port**.
5. Vráťte sa do zobrazenia **Fly**. Video sa objaví v malom okne v rohu. Kliknutím na neho prepnete video a mapu.

*Ilustrácia nastavení aplikácie QGroundControl: stránka Video so Zdroj nastaveným na UDP h.264 Video Stream, UDP adresou 0.0.0.0:5600 a režimom Low Latency Mode.*

*Ilustrácia QGroundControl, zjednodušene. (1) Ikona Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL s portom 5600.*

### Režim nízkej latencie

V tých istých nastaveniach videa zapnite **Režim nízkej latencie**. QGroundControl potom zahadzuje neskoré snímky namiesto ich ukladania do vyrovnávacej pamäte, čo pri dobrom spojení výrazne skráti oneskorenie. Pri slabom 4G spojení môže obraz škubať; ak áno, znova ho vypnite.

## Firewall

- **Windows**: keď sa Windows spýta, povoľte QGroundControl pre siete **Private** aj **Public**. VPN adaptéry (ZeroTier, Tailscale) bývajú často zaradené ako Public. Porty otvoríte ručne podľa [Mission Planner: firewall Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); platia tie isté pravidlá.
- **macOS**: keď sa macOS spýta, povoľte prichádzajúce spojenia pre QGroundControl.
- **Linux**: ak je aktívny `ufw`, spustite `sudo ufw allow 14550/udp` a `sudo ufw allow 5600:5602/udp`.

## Druhá kamera a zvuk

QGroundControl prehráva jeden video stream. Pri zapnutom [dvojitom streame](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/) ide kamera 2 na port 5601. Ak ju chcete sledovať, zmeňte UDP port na `5601`, alebo otvorte kameru 2 v okne GStreamer ([Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-macos/)) vedľa QGroundControl.

QGroundControl zvuk ignoruje. Prehrajte ho cez GStreamer na Porte videa + 2 (`5602`).

## Bežné problémy

| Príznak | Príčina a riešenie |
| --- | --- |
| *Waiting For Vehicle Connection* | Telemetria sa k tomuto počítaču nedostane. Skontrolujte cieľovú IP adresu (VPN IP cez 4G), **Zapnúť telemetriu** a firewall. |
| Telemetria funguje, okno videa hovorí, že nie je video | **Zapnúť video** je vypnuté, kamera nebeží, zdroj nie je **UDP h.264 Video Stream**, alebo je blokovaný UDP 5600. |
| Video sa objaví, potom cez 4G zamrzne | Strata paketov. Znížte bitovú rýchlosť na drone, nastavte **Rýchlosť obnovy streamu** na 15 až 30 snímok a vypnite **Režim nízkej latencie**. |
| Vozidlo sa objaví dvakrát | Dva ciele smerujú na tento počítač alebo druhé spojenie duplikuje automatické pripojenie. Jeden odstráňte. |
| Video sa zastaví, keď spustíte test GStreamer | Na porte UDP môže počúvať iba jeden program. Zatvorte jeden z nich. |

Ďalšie kontroly: [Žiadne video v QGroundControl alebo Mission Planner](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/qgroundcontrol/
