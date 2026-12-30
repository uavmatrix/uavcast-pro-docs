# Hindi natukoy ang camera

> Walang available na camera sa UAVcast-Pro? Suriin ang CSI ribbon cable, rpicam-hello, suporta sa camera sa Ubuntu at v4l2-ctl para sa USB camera.

Ipinapakita ng **Camera → Mga setting ng camera** ang **Walang available na camera** sa **Piliin ang Camera**, wala sa listahan ang camera na gusto mo, o nakasulat sa **Mga Action Log** ang *No camera detected*.

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Nawawala ang Raspberry Pi CSI camera (ribbon cable) | Cable, connector, o ang camera stack | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/#check-1) |
| CSI camera sa Ubuntu | Walang default na Raspberry Pi camera stack ang Ubuntu | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/#check-2) |
| Nawawala ang USB camera | Hindi ito nakikita ng Linux, o hindi ito video capture device | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/#check-3) |
| Nakalista ang camera pero hindi nagsisimula ang video | Hindi suportadong resolution, o may ibang program na gumagamit nito | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/#check-4) |

## Suriin 1: Raspberry Pi CSI camera

1. I-power off ang Pi. Ipasok ulit ang ribbon cable sa magkabilang dulo, nakaharap ang mga contact sa tamang direksyon, at isara ang mga latch ng connector. Kailangan ng Pi 5 at Pi Zero 2 W ang mas makitid na 22-pin cable.

2. I-boot ang Pi at patakbuhin ito:

   ```bash
   rpicam-hello --list-cameras
   ```

   Sa mas lumang Raspberry Pi OS image, ang command ay `libcamera-hello --list-cameras`.

3. Kung hindi ito nakalista rito, hindi ito nakikita ng Linux. Subukan ang ibang cable o camera bago baguhin ang anuman sa UAVcast-Pro.

4. Kung nakalista ito, i-restart ang camera mula sa Camera page (**I-restart**, o **Itigil** at pagkatapos **Simulan**) at buksan ulit ang **Piliin ang Camera**. Bawat CSI camera ay lumalabas bilang sariling entry, halimbawa *CSI Camera 0 - imx708 (libcamera)*.

> **Dalawang CSI camera**
>
> Para sa dalawang camera, kailangan ng camera driver ng mas maraming memory. Mula v6.2.2, awtomatikong itinataas ng installer ang CMA memory sa `config.txt` para sa multi-camera setup. Pagkatapos ng pag-install, i-reboot ito kung idinagdag mo ang pangalawang camera mamaya.

## Suriin 2: CSI camera sa Ubuntu o Debian

Gumagamit ang UAVcast-Pro ng `rpicam-vid` para sa CSI camera. Ini-install ng installer ang `rpicam-apps` (o `rpicam-apps-core`) sa Raspberry Pi OS at Debian. Sa Ubuntu, walang package ang Raspberry Pi camera stack, at ganito ang sinasabi ng log: *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Gumamit ng Raspberry Pi OS 64-bit kung kailangan mo ng CSI camera, o gumamit ng USB camera sa Ubuntu.

## Suriin 3: USB camera

1. Isaksak ang camera nang direkta sa companion computer, hindi sa unpowered hub.

2. Patakbuhin ang:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Kung nawawala ang camera, hindi ito nakikita ng Linux. Tingnan ang `lsusb` at subukan ang ibang port at cable.

4. Kung nakalista ito, i-restart ang camera gamit ang **I-restart** sa Camera page at buksan ulit ang **Piliin ang Camera**.

Karamihan sa UVC webcam ay gumagana, halimbawa Logitech C920 at C615. Hindi nakalista ang mga camera na output lang ay format na hindi kayang kunin ng encoder, o mga device na hindi video capture device (may ilang capture card).

## Suriin 4: Nakalista pero hindi nagsisimula ang video

- Kung sinasabi ng log na *Camera … does not support …x… - streaming at …x… instead*, pumili ng resolution na suportado ng camera sa **Resolution**.
- Isara ang ibang program na gumagamit ng camera. Isang program lang ang puwedeng magbukas nito sa isang pagkakataon.
- Kung lumalabas ang *Kulang ang pahintulot* sa **I-enable ang Camera?**, i-update sa v6.5.2 o mas bago, na nag-ayos nito.

## Hindi pa rin natukoy?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **Lahat ng Log**, idagdag ang output ng `rpicam-hello --list-cameras` o `v4l2-ctl --list-devices`, at ipadala ang lahat sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Kaugnay: [Mga setting ng camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/) · [Suportadong hardware](https://docs.uavmatrix.com/fil/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/camera-not-detected/
