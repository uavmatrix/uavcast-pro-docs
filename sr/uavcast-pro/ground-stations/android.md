# Android i tableti

> Primajte telemetriju i video uživo iz UAVcast-Pro na Android telefonu ili tabletu uz QGroundControl, preko Wi-Fi-ja ili 4G-a kroz VPN, plus opcija pregledača za iPad.

QGroundControl za Android prima telemetriju iz UAVcast-Pro preko UDP 14550, a video preko UDP 5600, isto kao desktop verzija. Preko 4G-a instalirajte na tablet aplikaciju Tailscale ili ZeroTier da bi dron mogao da ga dosegne.

## Podešavanje QGroundControl-a na Android-u

1. Instalirajte **QGroundControl** sa [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Povežite tablet na mrežu na koju dron šalje podatke:

   - **Isti Wi-Fi**: pronađite IP adresu tableta u Settings → Wi-Fi → (vaša mreža) → Advanced ili sličnom meniju.
   - **Preko 4G-a**: instalirajte aplikaciju [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) ili [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), pridružite se istoj mreži kao dron (pogledajte [VPN](https://docs.uavmatrix.com/sr/uavcast-pro/connectivity/vpn/)) i zapišite VPN adresu tableta.

3. Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) sa IP adresom tableta, uz uključene **Uključi telemetriju** i **Uključi video**.

4. Otvorite QGroundControl. Vozilo se pojavi kada stigne telemetrija.

5. Za video: ikona **Q** → **Application Settings** → **Video** (u starijim verzijama odeljak **Video** na stranici **General**), postavite **Source** na **UDP h.264 Video Stream** i proverite da UDP adresa koristi port `5600`.

Kada sve radi, prikaz **Fly** pokazuje dron na mapi, sa režimom leta i baterijom na traci sa alatkama, a sliku kamere u malom prozoru u uglu. Dodirnite prozor da zamenite video i mapu.

> **Držite VPN aplikaciju povezanom**
>
> Android može da zaustavi VPN aplikacije u pozadini da bi uštedeo bateriju. Isključite ZeroTier ili Tailscale iz optimizacije baterije i ostavite VPN uključen dok letite.

Detalji o podešavanjima videa, režimu niskog kašnjenja i čestim problemima nalaze se na [stranici QGroundControl](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone i ostali uređaji: koristite pregledač

Veb-interfejs UAVcast-Pro radi u svakom savremenom pregledaču. Na iPad-u ili telefonu otvorite `http://<drone-ip>` (VPN adresu preko 4G-a) i koristite [Mapu leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/): mapu uživo, kokpit HUD, video kamere, armovanje i disarmovanje i RTL. Video tamo je pregled uživo (WebRTC), pa pregledač mora da dosegne port 8889 na dronu.

## Česti problemi

| Simptom | Rešenje |
| --- | --- |
| Vozilo se nikada ne pojavi preko 4G-a | VPN aplikacija na tabletu je isključena ili odredište koristi Wi-Fi IP adresu. Upotrebite VPN adresu tableta. |
| Radi dok se ekran ne ugasi | Android je pauzirao VPN aplikaciju. Isključite optimizaciju baterije za nju. |
| Telemetrija radi, nema videa | Proverite **Uključi video**, kameru i podešavanja izvora videa u QGroundControl-u. |

Source: https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/android/
