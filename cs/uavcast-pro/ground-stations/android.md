# Android a tablety

> Přijímejte telemetrii a živé video UAVcast-Pro na telefonu nebo tabletu s Androidem pomocí QGroundControl, přes Wi-Fi nebo 4G přes VPN, a také možnost přes prohlížeč pro iPad.

QGroundControl pro Android přijímá telemetrii UAVcast-Pro na UDP 14550 a video na UDP 5600, stejně jako desktopová verze. Přes 4G nainstalujte na tablet aplikaci Tailscale nebo ZeroTier, aby se k němu dron dostal.

## Nastavení QGroundControl na Androidu

1. Nainstalujte **QGroundControl** z [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Připojte tablet do sítě, kam dron posílá data:

   - **Stejná Wi-Fi**: IP adresu tabletu najdete v **Nastavení → Wi-Fi → (vaše síť) → Pokročilé** nebo podobně.
   - **Přes 4G**: nainstalujte aplikaci [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) nebo [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), připojte se ke stejné síti jako dron (viz [VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/)) a zapište si VPN adresu tabletu.

3. Na dronu přidejte na [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) cíl s IP adresou tabletu a zapnutými **Zapnout telemetrii** a **Zapnout video**.

4. Otevřete QGroundControl. Vozidlo se objeví, jakmile přijde telemetrie.

5. Pro video: ikona **Q** → **Application Settings** → **Video** (ve starších verzích sekce **Video** na stránce **General**), nastavte **Source** na **UDP h.264 Video Stream** a zkontrolujte, že UDP adresa používá port `5600`.

Když to funguje, pohled **Fly** ukazuje dron na mapě s letovým režimem a baterií v panelu nástrojů a obraz z kamery v malém okně v rohu. Klepnutím na okno prohodíte video a mapu.

> **Nechte VPN aplikaci připojenou**
>
> Android může VPN aplikace v pozadí zastavit, aby šetřil baterii. Vyjměte ZeroTier nebo Tailscale z optimalizace baterie a při letu nechte VPN zapnutou.

Podrobnosti k nastavení videa, režimu nízké latence a běžným problémům najdete na stránce [QGroundControl](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone a další zařízení: použijte prohlížeč

Webové rozhraní UAVcast-Pro běží v každém moderním prohlížeči. Na iPadu nebo telefonu otevřete `http://<drone-ip>` (VPN adresu přes 4G) a použijte [Letovou mapu](https://docs.uavmatrix.com/cs/uavcast-pro/flight-map/): živou mapu, kokpitové HUD, video z kamery, armování a odarmování a RTL. Video tam je živý náhled (WebRTC), takže prohlížeč se musí dostat na port 8889 dronu.

## Časté problémy

| Příznak | Řešení |
| --- | --- |
| Vozidlo se přes 4G nikdy neobjeví | Aplikace VPN na tabletu je vypnutá, nebo cíl používá IP adresu Wi-Fi. Použijte VPN adresu tabletu. |
| Funguje, dokud se obrazovka nevypne | Android pozastavil aplikaci VPN. Vypněte pro ni optimalizaci baterie. |
| Telemetrie funguje, video ne | Zkontrolujte **Zapnout video**, kameru a nastavení zdroje videa v QGroundControl. |

Source: https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/android/
