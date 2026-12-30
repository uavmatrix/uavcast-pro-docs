# Android a tablety

> Prijímajte telemetriu UAVcast-Pro a živé video na telefóne alebo tablete s Androidom v QGroundControl cez Wi-Fi alebo 4G cez VPN. Pre iPad je k dispozícii aj prehliadač.

QGroundControl pre Android prijíma telemetriu UAVcast-Pro na porte UDP 14550 a video na porte UDP 5600, presne ako desktopová verzia. Cez 4G nainštalujte na tablet aplikáciu Tailscale alebo ZeroTier, aby ho dron mohol dosiahnuť.

## Nastavenie QGroundControl na Androide

1. Nainštalujte **QGroundControl** z [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Pripojte tablet k sieti, do ktorej dron posiela dáta:

   - **Rovnaká Wi-Fi**: IP adresu tabletu nájdete v **Settings → Wi-Fi → (vaša sieť) → Advanced** alebo podobne.
   - **Cez 4G**: nainštalujte aplikáciu [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) alebo [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), pripojte sa do rovnakej siete ako dron (pozri [VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/)) a zapíšte si VPN adresu tabletu.

3. Na drone pridajte cieľ na stránke [Pozemné stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) s IP adresou tabletu a zapnite **Zapnúť telemetriu** a **Zapnúť video**.

4. Otvorte QGroundControl. Vozidlo sa zobrazí, keď príde telemetria.

5. Pre video: ikona **Q** → **Application Settings** → **Video** (v starších verziách sekcia **Video** v časti **General**), nastavte **Source** na **UDP h.264 Video Stream** a skontrolujte, že UDP adresa používa port `5600`.

Keď to funguje, zobrazenie **Fly** ukazuje dron na mape s režimom letu a batériou na paneli nástrojov a obraz z kamery v malom okne v rohu. Klepnutím na okno vymeníte video a mapu.

> **Nechajte aplikáciu VPN pripojenú**
>
> Android môže zastaviť aplikácie VPN na pozadí, aby šetril batériu. Vylúčte ZeroTier alebo Tailscale z optimalizácie batérie a počas letu nechajte VPN zapnutú.

Podrobnosti o nastaveniach videa, režime nízkej latencie a bežných problémoch nájdete na [stránke QGroundControl](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone a ďalšie zariadenia: použite prehliadač

Webové rozhranie UAVcast-Pro beží v každom modernom prehliadači. Na iPade alebo telefóne otvorte `http://<drone-ip>` (VPN adresu cez 4G) a použite [Letovú mapu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/): živú mapu, kokpit HUD, video z kamery, armovanie a disarmovanie a RTL. Video tu je živý náhľad (WebRTC), takže prehliadač musí dosiahnuť port 8889 na drone.

## Bežné problémy

| Príznak | Riešenie |
| --- | --- |
| Vozidlo sa cez 4G nikdy nezobrazí | Aplikácia VPN na tablete je vypnutá alebo cieľ používa IP adresu Wi-Fi. Použite VPN adresu tabletu. |
| Funguje, kým sa obrazovka nevypne | Android pozastavil aplikáciu VPN. Vypnite pre ňu optimalizáciu batérie. |
| Telemetria funguje, video nie | Skontrolujte **Zapnúť video**, kameru a nastavenia zdroja videa v QGroundControl. |

Source: https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/android/
