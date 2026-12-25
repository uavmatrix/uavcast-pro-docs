# Mission Planner

> Připojte Mission Planner k dronu UAVcast-Pro: MAVLink přes UDP 14550, živé video H.264 v HUD s přesným zdrojem GStreamer, firewall Windows, druhá kamera a časté chyby.

Mission Planner přijímá telemetrii UAVcast-Pro na UDP portu 14550 a živé video ukazuje v HUD přes zdroj GStreamer na portu 5600. Telemetrie potřebuje jedno kliknutí; video vyžaduje pipeline, kterou vložíte jednou a Mission Planner si ji zapamatuje.

## Než začnete

- Na dronu cíl na stránce [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) s IP adresou tohoto PC (adresa VPN přes 4G), zapnutou **Zapnout telemetrii** a pro video zapnutou **Zapnout video**.
- Kamera streamuje v **Kamera → Nastavení kamery**.
- Aktuální Mission Planner na Windows. IP adresu tohoto PC zjistíte příkazem `ipconfig` v příkazovém řádku.

## Připojení telemetrie

1. V pravém horním rohu Mission Planner zvolte v rozbalovacím seznamu připojení **UDP**. Přenosová rychlost se ignoruje.
2. Zvolte **Connect**.
3. Když se zeptá na poslouchací port, ponechte `14550` (nebo **Port telemetrie**, který jste nastavili na dronu) a zvolte **OK**.
4. Mission Planner stáhne parametry a dron se objeví na mapě.

![Mission Planner, zobrazení Flight Data připojené přes UDP: v pravém horním boxu je UDP, spojení UDP14550-1-QUADRO a tlačítko DISCONNECT; HUD ukazuje DISARMED, Unhealthy AHRS a GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Připojeno. V pravém horním boxu je UDP a spojení UDP14550-1-QUADRO a tlačítko nyní ukazuje DISCONNECT. Jde o zkušební sestavu bez GPS, proto HUD ukazuje DISARMED, Unhealthy AHRS a GPS: No Fix.*

## Zobrazení videa v HUD

1. Klikněte pravým tlačítkem na HUD (umělý horizont) a zvolte **Video → Set GStreamer Source**.

2. Vložte tuto pipeline a zvolte **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video během několika sekund nahradí pozadí HUD. Letová data zůstávají nad ním.

*Ilustrace Mission Planner: kontextová nabídka na HUD se zvýrazněným Video a položkou podnabídky Nastavit zdroj GStreameru.*

*Ilustrace Mission Planner, zjednodušeně. (1) Klikněte pravým tlačítkem na HUD, (2) Video, (3) Set GStreamer Source, pak vložte pipeline.*

Mission Planner pro HUD používá vlastní kopii GStreameru, takže pro to nepotřebujete samostatnou instalaci z [GStreameru na Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/). Pokud Mission Planner nabídne stažení GStreameru, nechte ho.

Konec pipeline nechte přesně tak, jak je: Mission Planner potřebuje `video/x-raw,format=BGRA ! appsink name=outsink`, aby vykreslil obraz. Měňte jen port.

### Nižší latence

`rtpjitterbuffer` vyhlazuje pakety, které dorazí pozdě, za cenu zpoždění asi 200 ms. Na dobrém spojení ho můžete zkrátit:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Na slabém spojení 4G nechte výchozí jitter buffer; obraz se tak rozpadá méně.

## Povolení Mission Planner ve firewallu Windows

Windows se zeptá poprvé, když Mission Planner začne naslouchat na síti. Povolte to pro sítě **Private** a **Public**. Adaptér ZeroTier nebo Tailscale bývá zařazen jako **Public**, takže pokud zaškrtnete jen Private, VPN zablokujete.

Pokud jste dialog zavřeli, otevřete porty v PowerShellu spuštěném jako správce:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Druhá kamera (dvojitý stream)

Při zapnutém [dvojitém streamu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/) jde kamera 2 na **Port videa (kamera 2)**, výchozí `5601`. HUD v Mission Planner ukazuje jeden zdroj. Buď přepněte zdroj HUD na port 5601, když potřebujete kameru 2, nebo sledujte kameru 2 v samostatném okně GStreameru: viz [GStreamer na Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/).

Zvuk (Port videa + 2) Mission Planner ignoruje. Přehrajte ho pomocí GStreameru.

## Časté problémy

| Příznak | Příčina a řešení |
| --- | --- |
| Připojí se přes Wi-Fi, přes 4G nic | Cíl používá IP adresu LAN. Použijte IP adresu VPN tohoto PC. |
| *No heartbeat packets received* | Dron neposílá na tento PC: špatná IP adresa, vypnutá **Zapnout telemetrii**, nebo firewall blokuje UDP 14550. |
| Telemetrie funguje, HUD zůstává černé | **Zapnout video** je pro tento cíl vypnuté, kamera neběží, nebo je blokovaný UDP 5600. Otestujte pomocí [GStreameru na Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video zamrzá nebo se rozmazává do šeda | Ztráta paketů. Snižte bitrate na dronu a nastavte **Rychlost obnovy streamu** na 15 až 30 snímků. |
| Video se zastaví, když se spustí jiný program | Na jednom UDP portu může naslouchat jen jeden program. Zavřete GStreamer nebo QGroundControl, které také používají port 5600. |

Další kontroly: [Žádné video v QGroundControl nebo Mission Planner](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/) a [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/
