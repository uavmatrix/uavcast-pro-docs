# Android i tableti

> Primite telemetriju i video uživo UAVcast-Pro drona na Android telefonu ili tabletu s QGroundControlom, preko Wi-Fi-ja ili 4G-a kroz VPN, uz mogućnost preglednika za iPad.

QGroundControl za Android prima telemetriju UAVcast-Pro drona na UDP 14550 i video na UDP 5600, točno kao i desktop verzija. Preko 4G-a instalirajte aplikaciju Tailscale ili ZeroTier na tablet da mu dron može doći do adrese.

## Postavljanje programa QGroundControl na Androidu

1. Instalirajte **QGroundControl** s [Google Playa](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Spojite tablet na mrežu na koju dron šalje:

   - **Isti Wi-Fi**: pronađite IP adresu tableta pod **Settings → Wi-Fi → (vaša mreža) → Advanced** ili sličnim izbornikom.
   - **Preko 4G-a**: instalirajte aplikaciju [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) ili [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), pridružite se istoj mreži kao dron (pogledajte [VPN](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/vpn/)) i zabilježite VPN adresu tableta.

3. Na dronu dodajte odredište na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) s IP adresom tableta, uz uključene **Omogući telemetriju** i **Omogući video**.

4. Otvorite QGroundControl. Vozilo se pojavi kad stigne telemetrija.

5. Za video: ikona **Q** → **Application Settings** → **Video** (na starijim verzijama odjeljak **Video** na stranici **General**). Postavite **Source** na **UDP h.264 Video Stream** i provjerite da UDP adresa koristi port `5600`.

Kad radi, prikaz **Fly** pokazuje dron na karti s načinom leta i baterijom u alatnoj traci, a sliku kamere u malom prozoru u kutu. Dodirnite prozor da zamijenite video i kartu.

> **Ostavite VPN aplikaciju povezanom**
>
> Android može zaustaviti VPN aplikacije u pozadini da uštedi bateriju. Isključite ZeroTier ili Tailscale iz optimizacije baterije i tijekom leta držite VPN uključen.

Detalji o postavkama videa, načinu niske latencije i čestim problemima nalaze se na [stranici QGroundControl](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone i drugi uređaji: koristite preglednik

Web sučelje UAVcast-Pro radi u svakom modernom pregledniku. Na iPadu ili telefonu otvorite `http://<drone-ip>` (VPN adresu preko 4G-a) i koristite [Kartu leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/): kartu uživo, kokpit HUD, video kamere, armiranje i disarmiranje te RTL. Video je tu pregled uživo (WebRTC), pa preglednik mora doći do porta 8889 na dronu.

## Česti problemi

| Simptom | Rješenje |
| --- | --- |
| Vozilo se nikad ne pojavi preko 4G-a | VPN aplikacija na tabletu je isključena ili odredište koristi Wi-Fi IP. Koristite VPN adresu tableta. |
| Radi dok se zaslon ne ugasi | Android je pauzirao VPN aplikaciju. Isključite optimizaciju baterije za nju. |
| Telemetrija radi, nema videa | Provjerite **Omogući video**, kameru i postavke izvora videa u programu QGroundControl. |

Source: https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/android/
