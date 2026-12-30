# Mission Planner

> Pripojte Mission Planner k dronu UAVcast-Pro: MAVLink cez UDP 14550, živé video H.264 v HUD s presným zdrojom GStreamer, firewall Windows, druhá kamera a bežné chyby.

Mission Planner prijíma telemetriu UAVcast-Pro na porte UDP 14550 a živé video zobrazuje v HUD cez zdroj GStreamer na porte 5600. Telemetria potrebuje jedno kliknutie. Video potrebuje jednu pipeline, ktorú vložíte raz a Mission Planner si ju zapamätá.

## Pred začiatkom

- Na drone pridajte cieľ na stránke [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) s IP adresou tohto PC (pri 4G VPN adresu), zapnite **Zapnúť telemetriu** a pre video aj **Zapnúť video**.
- Kamera musí streamovať v **Kamera → Nastavenia kamery**.
- Aktuálny Mission Planner vo Windows. IP adresu tohto PC zistíte príkazom `ipconfig` v príkazovom riadku.

## Pripojenie telemetrie

1. V pravom hornom rohu Mission Planner vyberte **UDP** v rozbaľovacom zozname pripojenia. Prenosová rýchlosť sa ignoruje.
2. Vyberte **Connect**.
3. Keď sa spýta na počúvací port, nechajte `14550` (alebo **Port telemetrie**, ktorý ste nastavili na drone) a vyberte **OK**.
4. Mission Planner stiahne parametre a dron sa objaví na mape.

![Zobrazenie Flight Data v Mission Planner pripojené cez UDP: pole vpravo hore ukazuje UDP, spojenie UDP14550-1-QUADRO a tlačidlo DISCONNECT; HUD ukazuje DISARMED, Unhealthy AHRS and GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Pripojené. Pole vpravo hore ukazuje UDP a spojenie UDP14550-1-QUADRO a tlačidlo teraz hovorí DISCONNECT. Ide o zostavu na lavici bez GPS, takže HUD ukazuje DISARMED, Unhealthy AHRS and GPS: No Fix.*

## Zobrazenie videa v HUD

1. Kliknite pravým tlačidlom na HUD (umelý horizont) a vyberte **Video → Set GStreamer Source**.

2. Vložte túto pipeline a vyberte **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video nahradí pozadie HUD do niekoľkých sekúnd. Letové údaje zostanú navrchu.

*Ilustrácia Mission Planner: kontextová ponuka na HUD so zvýrazneným Video a jej položkou podponuky Set GStreamer Source.*

*Ilustrácia Mission Planner, zjednodušene. (1) Kliknite pravým tlačidlom na HUD, (2) Video, (3) Set GStreamer Source, potom vložte pipeline.*

Mission Planner pre HUD používa vlastnú kópiu GStreamer, takže na to nepotrebujete samostatnú inštaláciu z [GStreamer na Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/). Ak Mission Planner ponúkne stiahnutie GStreamer, povoľte ho.

Koniec pipeline nechajte presne taký, aký je: Mission Planner potrebuje `video/x-raw,format=BGRA ! appsink name=outsink`, aby vykreslil obraz. Zmeňte iba port.

### Nižšia latencia

`rtpjitterbuffer` vyhladzuje pakety, ktoré prídu neskoro, na úkor asi 200 ms oneskorenia. Pri dobrom spojení ho môžete skrátiť:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Pri slabom 4G spojení ponechajte predvolený jitter buffer. Obraz sa tak rozpadá menej.

## Povolenie Mission Planner cez firewall Windows

Windows sa spýta pri prvom počúvaní Mission Planner v sieti. Povoľte ho pre siete **Private** aj **Public**. Adaptér ZeroTier alebo Tailscale bývajú často označené ako **Public**, takže ak označíte iba Private, zablokuje to VPN.

Ak ste výzvu zavreli, otvorte porty v PowerShell so správcom:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Druhá kamera (dvojitý stream)

Pri zapnutom [dvojitom streame](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/) ide kamera 2 na **Port videa (kamera 2)**, predvolene `5601`. HUD v Mission Planner zobrazuje jeden zdroj. Buď prepnite zdroj HUD na port 5601, keď potrebujete kameru 2, alebo sledujte kameru 2 v samostatnom okne GStreamer. Pozri [GStreamer na Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/).

Zvuk (Port videa + 2) Mission Planner ignoruje. Prehrajte ho cez GStreamer.

## Bežné problémy

| Príznak | Príčina a riešenie |
| --- | --- |
| Pripojí sa cez Wi-Fi, cez 4G nič | Cieľ používa LAN IP. Použite VPN IP tohto PC. |
| *No heartbeat packets received* | Dron neposiela na tento PC: zlá IP, vypnuté **Zapnúť telemetriu** alebo firewall blokuje UDP 14550. |
| Telemetria funguje, HUD zostáva čierny | Pre tento cieľ je vypnuté **Zapnúť video**, kamera nebeží alebo je blokovaný UDP 5600. Otestujte to cez [GStreamer na Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video zamrzne alebo sa rozmazáva do sivej | Strata paketov. Znížte bitovú rýchlosť na drone a nastavte **Rýchlosť obnovy streamu** na 15 až 30 snímok. |
| Video sa zastaví, keď sa otvorí iný program | Na porte UDP môže počúvať iba jeden program. Zatvorte okno GStreamer alebo QGroundControl, ktoré tiež používa port 5600. |

Ďalšie kontroly: [Žiadne video v QGroundControl alebo Mission Planner](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/) a [Žiadna telemetria na pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/
