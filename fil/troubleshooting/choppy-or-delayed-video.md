# Putol-putol, may lag o grey ang video sa 4G

> Ayusin ang pagkaputol, grey na batik at lag ng video ng UAVcast-Pro sa LTE o VPN sa pamamagitan ng pagtutugma ng bitrate, resolution, FPS at Bilis ng Pagbawi ng Stream sa link.

Dumarating ang larawan, pero nauutal ito, nagfa-freeze, nag-iiwan ng grey na blocks sa screen, o nahuhuli nang ilang segundo. Halos palagi, humihingi ang stream ng mas maraming data kaysa kaya ng link, o masyadong bihira ang keyframe ng encoder para makabawi sa nawalang packet.

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Grey o berdeng batik na nawawala pagkalipas ng isa o dalawang segundo | Nawalang packet at kulang na keyframe para makabawi | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/choppy-or-delayed-video/#check-2) |
| Maayos sa Wi-Fi, pero nauutal o nagfa-freeze sa LTE | Mas mataas ang bitrate kaysa kayang dalhin ng cellular uplink | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/choppy-or-delayed-video/#check-1) |
| Nauutal kahit sa lokal na network | CPU limit sa drone, o hindi kayang i-decode nang mabilis ng GCS | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/choppy-or-delayed-video/#check-3) |
| Ilang segundo ang nahuhuli ng video sa drone | Browser preview ang tinitingnan mo, o nag-buffer ang GCS | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/choppy-or-delayed-video/#check-4) |

## Suriin 1: Ibaba ang bitrate at resolution

Mas mabagal ang cellular uplink kaysa sa download speed nito, at nagbabago ito habang gumagalaw ang drone sa pagitan ng mga cell. Magsimula sa mababa, saka dahan-dahang itaas.

1. Pumunta sa **Camera → Mga setting ng camera**.
2. Itakda ang **Resolution** sa 1280×720 o mas mababa.
3. Itakda ang **Piliin ang FPS** sa 15 o 20.
4. Ilipat ang slider ng **Bitrate:** sa mga 1000–1500 kbps. Ang `0` ay auto.
5. Awtomatikong nase-save ang mga setting habang binabago mo ang mga ito, at agad itong ginagamit ng camera.
6. Lumipad, o magmaneho, sa rutang gusto mo. Kung maayos ito, itaas ang isang value sa bawat pagkakataon.

![Card na Mga Setting ng Camera na may Resolution, Piliin ang FPS, Bitrate at Bilis ng Pagbawi ng Stream](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Camera → Mga Setting ng Camera: Resolution, Piliin ang FPS, Bitrate at Bilis ng Pagbawi ng Stream ang mga value na iaayon para sa uplink.*

> **Gaano karami ang kayang dalhin ng link?**
>
> **Dashboard → Trapiko ng network** ang nagpapakita ng live na TX rate bawat interface. Kung nasa iisang ceiling lagi ang modem interface anuman ang bitrate na itakda mo, iyon ang uplink mo.

## Suriin 2: Magtakda ng mas mabilis na Bilis ng Pagbawi ng Stream

Ang grey na overlay ay galing sa nawawalang packet. Maaayos lang ng decoder ang larawan sa susunod na keyframe. Itinatakda ng **Bilis ng Pagbawi ng Stream** kung gaano kadalas ipinapadala ang mga keyframe.

1. Sa **Camera → Mga setting ng camera**, hanapin ang **Bilis ng Pagbawi ng Stream**.
2. Ilipat ang slider mula **Auto** papunta sa **Ultra Fast**: mas kaunting frame sa pagitan ng mga keyframe ang mas mabilis na nakakaayos ng larawan, pero mas maraming bandwidth ang nagagamit. Papunta sa **Pangtipid sa Bandwidth** ay nakakatipid ng bandwidth, pero mabagal makabawi. Ang hint sa ilalim ng slider (halimbawa *Angkop sa VPN/WiFi*) ay nagsasabi kung para saan ang bawat posisyon.
3. I-save, saka ikumpara. Kung napakabagal ng link, pagsamahin ang mas mabilis na recovery rate at mas mababang bitrate (suriin 1).

Sa **Auto**, nagpapadala ang UAVcast-Pro ng isang keyframe bawat segundo (isa bawat *FPS* na frame, o bawat 30 frame kapag naka-auto ang FPS).

## Suriin 3: Tingnan ang CPU load

Nag-e-encode ang UAVcast-Pro ng H.264 sa software. Sa Raspberry Pi Zero 2 W, o kapag dalawang camera ang nagsi-stream nang sabay, puwedeng maubos ang CPU.

1. Buksan ang **Camera → Mga setting ng camera** at tingnan ang card na **Load ng system**.
2. Kung sinasabi nito ang **Malapit na sa limit ang CPU. Ibaba ang resolution o bitrate.**, gawin mo nga iyon.
3. Kapag naka-on ang **Dual stream**, ibaba ang resolution o bitrate ng isang stream, o i-off ang pangalawang stream.
4. Tingnan ang **Dashboard** para sa **Pinabagal (init o kuryente)** sa ilalim ng **Suplay ng kuryente**. Mas mabagal mag-encode ang na-throttle na CPU. Tingnan ang [Undervoltage at throttling](https://docs.uavmatrix.com/fil/troubleshooting/undervoltage-and-throttling/).

## Suriin 4: Alamin kung aling stream ang pinapanood mo

Ang **Live preview** sa browser at ang video window sa **Flight Map** ay dumadaan sa built-in media server, na nagdaragdag ng delay. Para sa setup ang mga ito, hindi para sa paglipad. Ang stream na papunta sa ground station mo ay dumidiretso sa UDP at mas mababa ang latency.

Kung ang mismong ground station ang nahuhuli:

- Sa QGroundControl, tiyaking naka-on ang low-latency mode sa video settings.
- Sa mga GStreamer pipeline, gamitin ang `sync=false` sa video sink, gaya ng sa [test command](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/#check-5).
- Sa VPN, tiyakin na direktang naaabot ng ZeroTier o Tailscale ang drone at hindi dumadaan sa relay. Ipinapakita ng Tailscale ang relay na ginagamit sa ilalim ng **Relay** sa pahinang **Virtual Private Network**.

## Suriin 5: Tingnan ang signal ng cellular

Pumunta sa **Modem** at tingnan ang **Kalidad ng signal** at **Teknolohiya** sa ilalim ng **Impormasyon ng modem**. Ang mahinang signal, o pagbaba mula LTE papuntang 3G, ay pumuputol sa uplink. Ilayo ang modem sa flight controller, ESC at power wire, o gumamit ng modem na may external antenna.

## Hindi pa rin maayos?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) (**Camera Server**, huling 30 minuto) at ipadala ang mga ito sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kasama ang model ng camera mo, resolution, FPS, bitrate, at uri ng link na ginagamit mo sa paglipad.

Kaugnay: [Mga setting ng camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/) · [Cellular modem](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/choppy-or-delayed-video/
