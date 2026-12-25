# Rýchly štart

> Pripojte riadiacu jednotku letu MAVLink k UAVcast-Pro a získajte telemetriu a video naživo v Mission Planner alebo QGroundControl, najprv v lokálnej sieti, potom cez 4G/LTE.

Tento návod previedie dron s nainštalovaným UAVcast-Pro k telemetrii a videu naživo v Mission Planner alebo QGroundControl. Najprv to urobíte v lokálnej sieti, kde je menej vecí, ktoré sa môžu pokaziť, a potom prejdete na 4G/LTE. Lokálna časť trvá asi 10 minút.

## Než začnete

- UAVcast-Pro nainštalovaný a zariadenie reštartované. Pozrite [Inštalácia](https://docs.uavmatrix.com/sk/get-started/installation/).
- Váš licenčný kľúč. Pozrite [Licencovanie a aktivácia](https://docs.uavmatrix.com/sk/get-started/license-activation/).
- Riadiaca jednotka letu pripojená k palubnému počítaču cez USB alebo port TELEM a napájaná.
- Pripojená kamera (voliteľné).
- Notebook s Mission Planner alebo QGroundControl v **rovnakej sieti** ako dron. Zapíšte si IP adresu notebooku (`ipconfig` vo Windows, `ip a` v Linuxe, **Nastavenia systému → Sieť** v macOS).

## 1. Aktivujte licenciu

> Na aktiváciu dronu potrebujete licenciu UAVcast-Pro. Kúpte si ju v obchode UAVmatrix.
>
> [Kúpiť UAVcast-Pro](https://uavmatrix.com/sk/checkout) · [Pozrieť balíky a ceny](https://uavmatrix.com/sk/products)

1. Otvorte v prehliadači `http://<drone-ip>`. Ocitnete sa na stránke **Aplikácia**.
2. Vložte kľúč do poľa **Zadajte licenčný kľúč** a vyberte **Overiť**.

Bočný panel sa odomkne. Teraz prejdite na **Používatelia**, vyberte **Pridať používateľa** a vytvorte účet správcu, aby webové rozhranie nebolo otvorené pre každého v sieti.

## 2. Pripojte riadiacu jednotku letu

1. Prejdite na **Riadiaca jednotka letu → Pripojenie**.
2. V časti **Typ spojenia** vyberte **USB** alebo **UART / Serial** podľa zapojenia.
3. Nechajte **Port** a **Prenosová rýchlosť** na **Automaticky**.
4. Ak stavový panel hlási **Spojenie zastavené**, vyberte **Pripojiť**.
5. Počkajte, kým sa stav zmení na **Pripojené**. **Informácie MAVLink** sa naplnia typom vozidla, letovým režimom, GPS a batériou a horný panel zobrazí **FC pripojené**.

![Stránka Riadiaca jednotka letu, Pripojenie, zobrazuje pripojenie cez USB, kontrolu pripojenia so štyrmi úspešnými krokmi a inšpektor MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Riadiaca jednotka letu → Pripojenie s funkčným pripojením cez USB.*

Zasekli ste sa na **Čaká sa na zariadenie**, **Zisťuje sa prenosová rýchlosť** alebo **Žiadny heartbeat**? Vyberte **Automatické zistenie** a prečítajte si panel **Kontrola pripojenia**: povie vám, čo je prvé zle. Viac v článku [Riadiaca jednotka letu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/).

## 3. Pošlite telemetriu a video do notebooku

1. Prejdite na **Pozemné stanice**. Už tam je jedna prázdna karta cieľa.
2. Zadajte **Názov**, napríklad `Laptop`.
3. V poli **Cieľová IP adresa alebo hostiteľ** zadajte IPv4 adresu notebooku, napríklad `192.168.1.20`, a stlačte Enter. Zelená fajka znamená, že je uložená.
4. Nechajte **Port telemetrie** na `14550` a **Port videa** na `5600`.
5. Zapnite prepínač **Zapnúť telemetriu**.
6. Zapnite prepínač **Zapnúť video**, ak máte kameru.

Polia sa ukladajú hneď, ako z nich odídete. Tlačidlo Uložiť nie je.

## 4. Spustite kameru

Ak nemáte kameru, preskočte tento krok.

1. Prejdite na **Kamera → Nastavenia kamery**.
2. Nastavte **Zapnúť kameru?** na **Áno**.
3. Kliknite na slot **CAM 1** a vyberte svoju kameru, napríklad *Raspberry Pi Camera - imx708 (CSI)*, alebo vašu USB webkameru.
4. V časti **Nastavenia kamery** vyberte **Rozlíšenie**. Začnite s `1280x720` alebo najbližšou veľkosťou, akú kamera ponúka.
5. Nechajte **Vyberte FPS** na **Auto** a **Bitová rýchlosť** na `0` (auto).
6. V časti **Nastavenia streamu** označte **Zapnúť živý náhľad?** a vyberte **Spustiť**. **Živý náhľad** zobrazí obraz.

## 5. Otvorte pozemnú stanicu

**QGroundControl**

QGroundControl počúva predvolene na UDP 14550, takže sa dron objaví sám počas niekoľkých sekúnd.

Pre video kliknite na ikonu **Q** → **Nastavenia aplikácie** → **Video** (v starších verziách sekcia **Video** v časti **Všeobecné**). Nastavte **Zdroj** na **UDP h.264 Video Stream** a ponechajte predvolený UDP port `5600`. Video sa zobrazí v zobrazení Fly.

**Mission Planner**

V pravom hornom rohu vyberte **UDP**, vyberte **Pripojiť** a potvrďte port `14550`.

![Zobrazenie Flight Data v Mission Planner pripojené cez UDP: pravý horný box spojenia zobrazuje UDP, spojenie UDP14550-1-QUADRO a tlačidlo DISCONNECT; HUD zobrazuje DISARMED, Unhealthy AHRS a GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner pripojený cez UDP 14550: box spojenia (vpravo hore) zobrazuje spojenie a tlačidlo DISCONNECT. Testovacia zostava bez GPS, preto Unhealthy AHRS a GPS: No Fix na HUD.*

Pre video kliknite pravým tlačidlom na HUD → **Video** → **Set GStreamer Source** a vložte:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Úplné návody so snímkami obrazovky a riešeniami: [Mission Planner](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/android/), a GStreamer pre [Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-linux/) alebo [macOS](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-macos/).

> **Firewall vo Windows**
>
> Windows blokuje prichádzajúci UDP, pokiaľ aplikácia nepožiadala o výnimku. Ak telemetria alebo video neprichádza, povoľte Mission Planner alebo QGroundControl cez firewall pre **súkromné a verejné** siete, alebo otvorte UDP 14550 a 5600.

Teraz máte telemetriu a video v lokálnej sieti. Riadok **Pozemná stanica** na nástenke zobrazuje *Sending · … packets/s*.

## 6. Lietajte cez 4G/LTE

Cez mobilnú sieť nemá dron adresu, ku ktorej sa dostane váš notebook, preto sa obaja pripojíte k tej istej VPN. VPN služby Fleet Manager je súčasťou vašej licencie.

1. Zapojte modem. Na **Modem** nastavte **Typ modemu** na **HiLink** alebo **Tradičný (PPP)**. Pole **Názov prístupového bodu (APN, voliteľné)** nechajte prázdne: UAVcast-Pro APN nájde sám. Pozrite [Mobilný modem](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/cellular-modem/).
2. Prihláste sa do [Fleet Manager](https://fleet-manager.uavmatrix.com/), otvorte **Sieť** a vyberte **Zapnúť sieť VPN**, ak ešte nie je zapnutá.
3. Spárujte dron: v UAVcast-Pro prejdite na **Správa → Správa flotily → Pripojiť k Fleet Manager** a potom zadajte kód vo Fleet Manager v časti **Flotila → Spárovať zariadenie**. Nechajte zaškrtnuté **Zapnúť VPN pre toto UAV**.
4. Pripojte notebook do VPN: nainštalujte Tailscale a spustite **Príkaz na pripojenie GCS** zo stránky **Sieť** vo Fleet Manager, potom označte notebook ako **Riadiaca pozemná stanica (GCS)**.
5. V časti **Sieť → Priradenia streamov** pridajte priradenie z dronu do notebooku. Fleet Manager pošle cieľ na dron a stĺpec **Porty** ukazuje, na ktorých portoch počúvať.
6. V časti **Siete** vyberte **Priorita modemu (vonkajší režim)**, aby premávka išla cez modem, keď Wi-Fi vypadne.

Celý postup: [Lietanie mimo dohľadu cez 4G](https://docs.uavmatrix.com/sk/guides/bvlos-4g/). Už máte vlastnú sieť Tailscale alebo ZeroTier? Pridajte do nej dron aj notebook a ako cieľ použite VPN IP adresu notebooku. Pozrite [VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/).

> **Pred letom cez LTE nastavte failsafe GCS**
>
> Mobilné spojenia vypadávajú. Uistite sa, že riadiaca jednotka letu má nastavený failsafe GCS (`FS_GCS_ENABLE` na ArduPilot, `NAV_DLL_ACT` na PX4). Horný panel zobrazuje **Failsafe GCS bol zapnutý** alebo **Failsafe GCS bol vypnutý**.

## Ďalšie kroky

- [Dve kamery, prepínanie cez RC a dvojitý stream](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/)
- [Nahrávajte každý let priamo na drone](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/)
- [Korekcie RTK cez 4G s NTRIP](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/ntrip-rtk/)
- [Spárujte dron so službou Fleet Manager](https://docs.uavmatrix.com/sk/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/sk/get-started/quick-start/
