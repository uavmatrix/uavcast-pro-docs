# Vliegen buiten zichtafstand over 4G

> Vlieg een drone over 4G/LTE met UAVcast-Pro, een mobiel modem en uw eigen Tailscale- of ZeroTier-VPN, met telemetrie en live video in QGroundControl of Mission Planner.

Deze handleiding brengt een drone van de werkbank naar een vlucht over het mobiele netwerk: telemetrie en live video in QGroundControl of Mission Planner, waar beide uiteinden dekking hebben. Over 4G heeft de drone geen publiek adres dat uw laptop kan bereiken, dus komen de drone en de laptop op dezelfde VPN: uw eigen Tailscale-tailnet of ZeroTier-netwerk. Geen van beide kanten heeft een publiek IP-adres of portdoorstuur nodig.

[Fleet Manager](https://docs.uavmatrix.com/nl/fleet-manager/) toont en bedient de drone helemaal zonder VPN. Deze handleiding is er voor als u daarnaast ook een eigen grondstation wilt gebruiken.

**Duur:** ongeveer een uur. **U hebt nodig:**

- Een companion computer (Raspberry Pi 4 of 5, of een ander [ondersteund bord](https://docs.uavmatrix.com/nl/reference/supported-hardware/)) met UAVcast-Pro [geïnstalleerd](https://docs.uavmatrix.com/nl/get-started/installation/) en de [licentie geactiveerd](https://docs.uavmatrix.com/nl/get-started/license-activation/).
- Een MAVLink-vluchtcontroller (ArduPilot of PX4), een USB-datakabel of TELEM-bedrading.
- Een USB 4G/LTE-modem en een data-simkaart. Schakel de SIM-pincode eerst op een telefoon uit, dat scheelt problemen.
- Een camera, als u video wilt.
- Een laptop met QGroundControl of Mission Planner, en de [Tailscale-client](https://tailscale.com/download) of ZeroTier.
- Uw eigen Tailscale-tailnet of ZeroTier-netwerk, met een account waarmee u apparaten kunt aanmelden.

> **Regels voor vliegen buiten zichtafstand (BVLOS)**
>
> Vliegen buiten de zichtlijn (BVLOS, beyond visual line of sight) vereist in de meeste landen een vergunning. UAVcast-Pro levert de verbinding; de operationele goedkeuring, de risicobeoordeling en de failsafes zijn uw verantwoordelijkheid.

## Hoe het samenhangt

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

De drone stuurt MAVLink en H.264-video naar het VPN-adres van uw laptop. De VPN maakt de laptop bereikbaar via 4G, alsof beide zich op hetzelfde lokale netwerk bevinden.

## 1. De vluchtcontroller verbinden

1. Sluit de vluchtcontroller met USB aan op de companion computer, of bedraad een TELEM-poort (TX→RX, RX→TX, GND→GND) en schakel MAVLink op die poort in (`SERIALx_PROTOCOL = 2` op ArduPilot, `MAV_x_CONFIG` op PX4).
2. Open in UAVcast-Pro **Vluchtcontroller → Verbinding**. Kies **USB** of **UART / Serial** onder **Linktype**, en laat **Poort** en **Baudrate** op **Automatisch** staan.
3. Wacht op de status **Verbonden** en een voertuig onder **Voertuig**. Blijft die op **Geen heartbeat** staan, zie [Geen MAVLink-heartbeat](https://docs.uavmatrix.com/nl/troubleshooting/no-mavlink-heartbeat/).

## 2. Het modem instellen

1. Sluit het modem aan en open **Modem**.
2. Stel **Mobiel modem inschakelen?** in op **Ja** en kies het **Modemtype**: **HiLink** voor modems die als USB-netwerkadapter werken (bijvoorbeeld Huawei E3372h), **Traditioneel (PPP)** voor de rest.
3. Laat bij een traditioneel modem **Access Point Naam (Optioneel)** leeg. UAVcast-Pro zoekt de APN voor uw simkaart en onthoudt die.
4. Wacht onder **Modeminformatie** op een provider en een IPv4-adres.
5. Ga naar **Netwerken** en kies **Modem Prioriteit (Buitenmodus)**, zodat het verkeer via het modem verloopt, ook als er wifi in de buurt is.

Details: [Mobiel modem](https://docs.uavmatrix.com/nl/uavcast-pro/connectivity/cellular-modem/). Als het modem verbinding maakt maar niets laadt: [Modem verbonden, geen internet](https://docs.uavmatrix.com/nl/troubleshooting/modem-no-internet/).

## 3. De drone op een VPN zetten

1. Open in UAVcast-Pro de **VPN**-instellingen en zet **VPN Inschakelen** op **Ja**.
2. Kies **Tailscale** of **ZeroTier** en meld de drone aan: voor Tailscale gebruikt u **Web Login → Login-URL genereren** of een **Authenticatiesleutel**; voor ZeroTier voert u uw **Network ID** in en autoriseert u de drone in uw ZeroTier-controller.
3. Wacht tot **VPN Informatie** **Verbonden** toont met een adres `100.x.y.z` (Tailscale) of `10.x` (ZeroTier).

Details: [VPN-instellingen](https://docs.uavmatrix.com/nl/uavcast-pro/connectivity/vpn/) en [Externe toegang met Tailscale](https://docs.uavmatrix.com/nl/guides/remote-access-tailscale/).

## 4. De laptop op dezelfde VPN zetten

1. Installeer de Tailscale- of ZeroTier-client op de laptop en meld u aan bij hetzelfde tailnet of netwerk.
2. Noteer het VPN-adres van de laptop: `tailscale ip` (of de Tailscale-app), of het adres van de ZeroTier-adapter.
3. Test: `ping <drone VPN IP>` vanaf de laptop. U kunt nu de webinterface van de drone openen op `http://<drone VPN IP>/`.

## 5. Telemetrie en video naar de laptop sturen

1. Open in UAVcast-Pro **Grondcontrolestations** en druk op **Bestemming Toevoegen**.
2. Vul bij **Bestemmings-IP of Host** het VPN-adres van de laptop in, niet het wifi-adres.
3. Stel de telemetrie- en videopoorten in. De standaardwaarden zijn `14550` en `5600`. Zet **Telemetrie Inschakelen** en **Video Inschakelen** aan.
4. Sta op de laptop inkomend UDP op die poorten toe in de firewall (commando's in [Geen video, controle 3](https://docs.uavmatrix.com/nl/troubleshooting/no-video-in-gcs/#check-3)).

## 6. De camera starten

1. Open **Camera → Camera-instellingen**, zet **Camera Inschakelen?** op **Ja** en kies de camera bij **Selecteer Camera**.
2. Gebruik voor LTE beginnen met **Resolutie** 1280×720, **Selecteer FPS** 15–20 en **Bitsnelheid:** ongeveer 1000–1500 kbps.
3. Instellingen worden opgeslagen terwijl u ze wijzigt. Druk op **Starten** als de camera nog niet draait.

## 7. Het grondstation openen

- **QGroundControl** verbindt zelfstandig met UDP 14550. Stel voor video onder de videoinstellingen **Source** in op **UDP h.264 Video Stream** op de videopoort van de bestemming.
- **Mission Planner**: kies **UDP**, druk op **Connect** en voer de telemetriepoort van de bestemming in. Stel voor video de GStreamer-bron in zoals beschreven op de pagina [Mission Planner](https://docs.uavmatrix.com/nl/uavcast-pro/ground-stations/mission-planner/).

## 8. Testen op 4G voordat u vliegt

1. Schakel de wifi van de companion computer uit, of breng de drone uit het bereik ervan, zodat het modem de enige route is.
2. Controleer het dashboard: **Mobiel** verbonden, **VPN** verbonden, **Grondstation** *Verzenden*, **Video** actief.
3. Bekijk de verbinding 10 minuten op de grond, bij voorkeur op de startlocatie. Let op videostoringen en telemetriegaten.
4. Controleer onder **Vluchtcontroller → Verbinding** de **GCS Failsafe Informatie**. Staat er **Waarschuwing - Failsafe Uitgeschakeld**, schakel dan de GCS-failsafe in op de vluchtcontroller (ArduPilot: `FS_GCS_ENABL` op Plane, `FS_GCS_ENABLE` op Copter; PX4: `NAV_DLL_ACT`) en kies de actie, zodat de drone zelfstandig handelt wanneer de verbinding wegvalt.

> **Leg elke vlucht vast**
>
> Schakel onder **Camera → Opnames → Instellingen** de optie **Automatisch opnemen bij armen** in. U krijgt van elke vlucht de video en een telemetrielog voor later terugkijken: [Vluchten opnemen en terugkijken](https://docs.uavmatrix.com/nl/guides/recording-flight-review/).

> **UAVnet wordt uitgefaseerd**
>
> UAVnet, de gehoste ZeroTier-controller van UAVmatrix, wordt stopgezet. Gebruiken uw drones vandaag een UAVnet-netwerk, verplaats ze dan naar uw eigen Tailscale- of ZeroTier-netwerk zoals hierboven beschreven.

## Volgende stappen

- [Streamen naar meerdere grondstations](https://docs.uavmatrix.com/nl/guides/multiple-ground-stations/)
- [RTK-correcties toevoegen vanaf een NTRIP-caster](https://docs.uavmatrix.com/nl/guides/rtk-ntrip-caster/)
- Meerdere drones beheren? [Een vloot onboarden met Fleet Manager](https://docs.uavmatrix.com/nl/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/nl/guides/bvlos-4g/
