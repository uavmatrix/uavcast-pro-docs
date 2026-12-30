# QGroundControl

> Dostaňte telemetrii UAVcast-Pro a živé video H.264 do QGroundControl na Windows, macOS nebo Linuxu: automatické připojení UDP 14550, zdroj videa UDP h.264 na portu 5600, režim nízké latence a opravy.

QGroundControl ve výchozím nastavení naslouchá MAVLinku na UDP portu 14550, takže se dron UAVcast-Pro objeví, jakmile přijde jeho telemetrie. Pro video nastavte jednou zdroj na **UDP h.264 Video Stream** na portu 5600. QGroundControl má GStreamer vestavěný, takže není potřeba nic dalšího instalovat. Stejně to funguje na Windows, macOS i Linuxu; pro tablety viz [Android](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/android/).

## Než začnete

- Na dronu cíl na stránce [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) s IP adresou tohoto počítače (adresa VPN přes 4G), zapnutou **Zapnout telemetrii** a pro video zapnutou **Zapnout video**.
- Kamera streamuje v **Kamera → Nastavení kamery**.
- QGroundControl z [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetrie

Spusťte QGroundControl. Několik sekund po prvním paketu se objeví vozidlo a panel nástrojů ukáže jeho letový režim a baterii.

![Pohled Fly v QGroundControl připojený k vozidlu ArduPilot: panel nástrojů s Not Ready a Stabilize, mise o pěti bodech na mapě s No GPS Lock for Vehicle a okno videa v levém dolním rohu s WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetrie funguje: panel nástrojů ukazuje stav vozidla a letový režim (Not Ready, Stabilize). Jde o zkušební sestavu bez GPS, proto je tam No GPS Lock for Vehicle. Okno videa vlevo dole říká WAITING FOR VIDEO, dokud nenastavíte video níže.*

Nic se neobjeví? Zkontrolujte, že je zapnuté automatické připojení přes UDP: **Q** ikona → **Application Settings**, pak **AutoConnect to the following devices** → **UDP** zaškrtnuté (výchozí). Podle verze QGroundControl je seznam AutoConnect na stránce **Comm Links**, nebo na stránce **General**. Pokud jste na dronu nastavili **Port telemetrie** jiný než 14550, přidejte místo toho spojení: **Application Settings** → **Comm Links** → **Add**, zvolte **UDP**, port, který jste zvolili, a pak **Connect**.

## Video

1. Klikněte na ikonu **Q** (vlevo nahoře) → **Application Settings**.
2. Otevřete stránku **Video**. Ve starších verzích je video sekce **Video** na stránce **General**.
3. Nastavte **Source** na **UDP h.264 Video Stream**.
4. Zkontrolujte UDP adresu. Výchozí `0.0.0.0:5600` naslouchá na portu 5600, což odpovídá výchozímu **Port videa** na dronu. Pokud jste na dronu změnili **Port videa**, použijte zde ten port. Aktuální verze tomu políčku říkají **UDP URL**; starší ukazují číslo **UDP Port**.
5. Vraťte se do pohledu **Fly**. Video se objeví v malém okně v rohu. Klepnutím na něj prohodíte video a mapu.

*Ilustrace Nastavení aplikace QGroundControl: stránka Video se zdrojem nastaveným na UDP h.264 Video Stream, adresou UDP 0.0.0.0:5600 a režimem nízkého zpoždění.*

*Ilustrace QGroundControl, zjednodušeně. (1) ikona Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL s portem 5600.*

### Režim nízké latence

V témže nastavení videa zapněte **Low Latency Mode**. QGroundControl pak zahazuje opožděné snímky místo jejich ukládání do vyrovnávací paměti, což na dobrém spojení výrazně zkrátí zpoždění. Na slabém spojení 4G může obraz trhat; pokud ano, vypněte ho zase.

## Firewall

- **Windows**: povolte QGroundControl pro sítě **Private** a **Public**, když se Windows zeptá. Adaptéry VPN (ZeroTier, Tailscale) bývají zařazeny jako Public. Porty ručně otevřete podle [Mission Planner: firewall Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); platí stejná pravidla.
- **macOS**: když se macOS zeptá, povolte příchozí spojení pro QGroundControl.
- **Linux**: pokud je aktivní `ufw`, spusťte `sudo ufw allow 14550/udp` a `sudo ufw allow 5600:5602/udp`.

## Druhá kamera a zvuk

QGroundControl přehrává jeden videostream. Při zapnutém [dvojitém streamu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/) jde kamera 2 na port 5601: pro sledování změňte UDP port na `5601`, nebo otevřete kameru 2 v okně GStreameru ([Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-macos/)) vedle QGroundControl.

QGroundControl zvuk ignoruje. Přehrajte ho pomocí GStreameru na Port videa + 2 (`5602`).

## Časté problémy

| Příznak | Příčina a řešení |
| --- | --- |
| *Waiting For Vehicle Connection* | Do tohoto počítače nedorazí žádná telemetrie. Zkontrolujte IP adresu cíle (IP VPN přes 4G), **Zapnout telemetrii** a firewall. |
| Telemetrie funguje, okno videa hlásí, že není video | **Zapnout video** je vypnuté, kamera neběží, zdroj není **UDP h.264 Video Stream**, nebo je blokovaný UDP 5600. |
| Video se objeví, pak přes 4G zamrzá | Ztráta paketů. Snižte bitrate na dronu, nastavte **Rychlost obnovy streamu** na 15 až 30 snímků a vypněte **Low Latency Mode**. |
| Vozidlo se objeví dvakrát | Dva cíle míří na tento počítač, nebo druhé spojení duplikuje automatické připojení. Jeden odeberte. |
| Video se zastaví, když spustíte test GStreameru | Na jednom UDP portu může naslouchat jen jeden program. Zavřete jeden z nich. |

Další kontroly: [Žádné video v QGroundControl nebo Mission Planner](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/qgroundcontrol/
