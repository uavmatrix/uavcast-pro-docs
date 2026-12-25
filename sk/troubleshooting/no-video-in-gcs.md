# Žiadne video v QGroundControl alebo Mission Planner

> Telemetria funguje, ale video v QGroundControl alebo Mission Planner zostáva čierne? Skontrolujte kameru, Zapnúť video, cieľovú IP adresu, UDP 5600 a pozemnú stanicu.

Telemetria prichádza a dron sa zobrazuje na mape, ale oblasť videa zostáva čierna alebo okno videa v QGroundControl hlási **WAITING FOR VIDEO**. Postupujte podľa kontrol v poradí. Väčšinu prípadov vyrieši kontrola 2 alebo 3.

![Zobrazenie Fly v QGroundControl pripojené k vozidlu ArduPilot: panel s Not Ready a Stabilize, päťbodová misia na mape s hlásením No GPS Lock for Vehicle a okno videa v ľavom dolnom rohu s hlásením WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Príznak v QGroundControl: telemetria prichádza (Not Ready a Stabilize na paneli, No GPS Lock, lebo tento stolový testovací setup nemá GPS), ale okno videa v ľavom dolnom rohu hlási WAITING FOR VIDEO.*

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Video je čierne v pozemnej stanici aj v živom náhľade UAVcast-Pro | Kamera na drone nebeží | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-1) |
| Živý náhľad funguje, pozemná stanica zostáva čierna | Zapnúť video je pre túto pozemnú stanicu vypnuté alebo je IP zlá | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-2) |
| Doma na Wi-Fi fungovalo, cez 4G čierne | Cieľ používa lokálnu IP namiesto VPN adresy | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-2) |
| Všetko vyzerá správne, na Windows stále čierne | Firewall blokuje prichádzajúce UDP na porte 5600 | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl zobrazuje video, Mission Planner nie | Mission Planner nemá nastavený zdroj GStreamer | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-4) |

## Kontrola 1: Potvrďte, že kamera na drone streamuje

Ak dron nevytvára video, žiadne nastavenie pozemnej stanice nepomôže.

1. Otvorte webové rozhranie UAVcast-Pro a prejdite na **Kamera → Nastavenia kamery**.
2. Skontrolujte, že **Zapnúť kameru?** je nastavené na **Áno** a v **Vybrať kameru** je vybraná kamera.
3. Skontrolujte, že kamera beží: riadok **Video** na Dashboard má hlásiť **Beží**. Ak je zastavená, kliknite na **Spustiť** na stránke Kamera (tlačidlo má nápis **Reštartovať**, keď kamera beží).
4. Zapnite **Zapnúť živý náhľad?** a pozrite sa na **Živý náhľad**. Ak vidíte obraz, kamera funguje a môžete prejsť na kontrolu 2.
5. Ak **Vybrať kameru** hlási **Nie sú dostupné žiadne kamery**, pozrite si [Kamera sa nezistila](https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/).

![Stránka Nastavenia kamery v UAVcast-Pro so zapnutou CAM 1 a panelom Živý náhľad, ktorý zobrazuje Video nie je k dispozícii](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Nastavenia kamery so zapnutou CAM 1. Kým nie je zapnuté Zapnúť živý náhľad?, panel Živý náhľad zobrazuje Video nie je k dispozícii.*

> **Náhľad nie je stream pre pozemnú stanicu**
>
> Náhľad v prehliadači ide cez zabudovaný mediálny server (WebRTC na porte 8889). Pozemná stanica dostáva samostatný stream H.264 cez UDP. Funkčný náhľad dokazuje, že kamera funguje, nie že sa stream UDP dostane k vášmu notebooku.

Ak **Záznamy akcií** na stránke Kamera hlásia, že kamera *does not support* nejaké rozlíšenie, vyberte inú hodnotu v **Rozlíšenie**. UAVcast-Pro použije najväčšiu podporovanú veľkosť a zapíše do záznamu, ktorú použil.

## Kontrola 2: Skontrolujte cieľ pozemnej stanice

UAVcast-Pro posiela video len na ciele, kde je video zapnuté. Telemetria a video majú oddelené prepínače a **oba sú pri novom cieli vypnuté**.

1. Prejdite na **Pozemné stanice** a nájdite kartu počítača, na ktorom beží pozemná stanica.
2. Skontrolujte, že sú zapnuté **Zapnúť koncový bod** aj **Zapnúť video**.
3. Skontrolujte **Cieľová IP adresa alebo hostiteľ**. Musí to byť IPv4 adresa počítača s pozemnou stanicou, tak ako ju vidí dron. Názvy hostiteľov sa neprijímajú.
4. Skontrolujte, že **Port videa** je `5600`, alebo port, na ktorom počúva vaša pozemná stanica.
5. Polia sa uložia, keď z nich odídete alebo stlačíte Enter. Zelená fajka potvrdzuje uloženie.

![Port videa 5600 a prepínač Zapnúť video zapnutý](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Pozemné stanice: cieľ so zapnutým Zapnúť video a Port videa 5600.*

> **Lietate cez 4G? Použite IP adresu VPN**
>
> Cez mobilné spojenie dron nedosiahne lokálnu adresu vášho notebooku (napríklad `192.168.1.20`). Použite adresu, ktorú má váš notebook vo VPN (VPN služby Fleet Manager, Tailscale alebo ZeroTier). V systéme Windows spustite `ipconfig` a hľadajte adaptér Tailscale alebo ZeroTier.

Používate Fleet Manager? Ciele sa vytvoria automaticky, keď pridáte väzbu streamu, a každý ďalší dron na tej istej pozemnej stanici dostane vlastné porty. Skontrolujte port videa zobrazený vo väzbe, nie 5600. Pozrite si [Väzby streamov](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/).

## Kontrola 3: Povoľte UDP 5600 cez firewall

Video prichádza ako prichádzajúca premávka UDP. Vo Windows je to štandardne blokované, aj keď telemetria prejde, lebo pozemná stanica si pre seba vyžiadala výnimku.

**Windows**

Otvorte **PowerShell (správca)** a spustite:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Adaptéry ZeroTier a Tailscale sa často zaradia do siete *Public*. Pravidlo vytvorené takto platí pre všetky profily.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Firewall v macOS povoľuje prichádzajúcu UDP premávku pre aplikácie, ktoré schválite. Ak ste pri prvom spustení QGroundControl kliknuli na *Deny*, povoľte ju znova v **System Settings → Network → Firewall → Options**.

## Kontrola 4: Nastavte video v pozemnej stanici

**QGroundControl**

1. Kliknite na ikonu **Q** a potom na **Application Settings**.
2. Otvorte nastavenia videa (**Video**, alebo **General → Video** v starších verziách).
3. Nastavte **Source** na **UDP h.264 Video Stream** a skontrolujte, že UDP adresa používa port `5600` (**UDP URL** `0.0.0.0:5600` v aktuálnych verziách, **UDP Port** `5600` v starších).
4. Vráťte sa do Fly view. Dlaždica videa by mala do pár sekúnd ukázať obraz.

**Mission Planner**

Mission Planner zobrazuje video v HUD. Ak zostáva čierne, nastavte zdroj ručne:

1. Kliknite pravým tlačidlom na HUD a vyberte **Video → Set GStreamer Source**.
2. Vložte tento pipeline a potvrďte:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Kontrola 5: Otestujte stream bez pozemnej stanice

Tento krok vyradí softvér pozemnej stanice. Ak sa otvorí okno s videom, dron, sieť a firewall sú v poriadku a problém je v nastaveniach pozemnej stanice.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: vyberte inštaláciu Complete**
>
> Pri inštalácii GStreamer (MSVC 64-bit runtime) vyberte **Complete**. Inštalácia Typical vynechá dekodér H.264 a príkaz zlyhá s `no element "avdec_h264"`.

Test ukončite skôr, než znova otvoríte pozemnú stanicu: na porte 5600 môže naraz počúvať len jeden program. Podrobné postupy nastavenia prijímača nájdete tu: [Mission Planner](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/qgroundcontrol/) a GStreamer v systémoch [Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-linux/) alebo [macOS](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video teraz, ale cez 4G trhá?**
>
> Pozrite si [Trhavé alebo oneskorené video](https://docs.uavmatrix.com/sk/troubleshooting/choppy-or-delayed-video/).

## Stále žiadne video?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Server kamery** v zozname záznamov a pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s verziou UAVcast-Pro, modelom kamery a pozemnou stanicou, ktorú používate.

Súvisiace: [Nastavenia kamery](https://docs.uavmatrix.com/sk/uavcast-pro/camera/) · [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/
