# Android at mga tablet

> Tanggapin ang UAVcast-Pro telemetry at live na video sa Android phone o tablet gamit ang QGroundControl, sa Wi-Fi o 4G sa pamamagitan ng VPN, kasama ang browser option para sa iPad.

Tumatanggap ang QGroundControl para sa Android ng UAVcast-Pro telemetry sa UDP 14550 at video sa UDP 5600, eksaktong gaya ng desktop na bersyon. Sa 4G, mag-install ng Tailscale o ZeroTier app sa tablet para maabot ito ng drone.

## I-set up ang QGroundControl sa Android

1. I-install ang **QGroundControl** mula sa [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Ikonekta ang tablet sa network kung saan nagpapadala ang drone:

   - **Parehong Wi-Fi**: hanapin ang IP ng tablet sa **Settings → Wi-Fi → (ang network mo) → Advanced** o katulad nito.
   - **Sa 4G**: mag-install ng [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) o [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn) app, sumali sa parehong network ng drone (tingnan ang [VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/)), at tandaan ang VPN address ng tablet.

3. Sa drone, magdagdag ng destination sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) gamit ang IP ng tablet, at i-on ang **I-enable ang Telemetry** at **I-enable ang Video**.

4. Buksan ang QGroundControl. Lumalabas ang sasakyan kapag dumating na ang telemetry.

5. Para sa video: **Q** icon → **Application Settings** → **Video** (sa mas lumang bersyon, ang seksyong **Video** sa ilalim ng **General**), itakda ang **Source** sa **UDP h.264 Video Stream**, at tiyaking gumagamit ang UDP address ng port `5600`.

Kapag gumagana na, ipinapakita ng **Fly** view ang drone sa map kasama ang flight mode at baterya sa toolbar, at ang camera picture sa maliit na video window sa sulok. I-tap ang window para magpalit ng video at map.

> **Panatilihing nakakonekta ang VPN app**
>
> Maaaring ihinto ng Android ang mga VPN app sa background para makatipid ng baterya. Ibukod ang ZeroTier o Tailscale sa battery optimization, at panatilihing naka-on ang VPN habang lumilipad.

Ang mga detalye ng video settings, **Low Latency Mode** at karaniwang problema ay nasa [pahina ng QGroundControl](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone at iba pang device: gamitin ang browser

Gumagana ang UAVcast-Pro web interface sa anumang modernong browser. Sa iPad o phone, buksan ang `http://<drone-ip>` (ang VPN address sa 4G) at gamitin ang [Flight Map](https://docs.uavmatrix.com/fil/uavcast-pro/flight-map/): live map, cockpit HUD, camera video, arm/disarm at RTL. Ang video doon ay ang live preview (WebRTC), kaya dapat maabot ng browser ang port 8889 ng drone.

## Karaniwang problema

| Sintomas | Ayos |
| --- | --- |
| Hindi lumalabas ang sasakyan sa 4G | Naka-off ang VPN app sa tablet, o ang destination ay gumagamit ng Wi-Fi IP. Gamitin ang VPN address ng tablet. |
| Gumagana hanggang mamatay ang screen | Pinatigil ng Android ang VPN app. I-off ang battery optimization para dito. |
| Gumagana ang telemetry, walang video | Suriin ang **I-enable ang Video**, ang camera, at ang mga setting ng video source sa QGroundControl. |

Source: https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/android/
