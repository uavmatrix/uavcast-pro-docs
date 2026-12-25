# Mga network

> Tingnan ang bawat network interface sa drone at piliin kung Wi-Fi o 4G/LTE modem ang magdadala ng trapiko, para manatili sa cellular ang link kapag lumipad ka palabas ng Wi-Fi range.

Ipinapakita ng page ng Mga network ang bawat network interface sa drone (Ethernet, Wi-Fi, modem, VPN) at kung alin ang default route. Dito mo rin pinipili kung uunahin ang Wi-Fi o ang cellular modem kapag parehong konektado. Buksan ang **Mga network** sa sidebar.

![Networks page na may summary card, nakatakda sa Auto ang Priyoridad ng Network, at talaan ng interface na naglilista ng eth0 at wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Mga network na may Auto (Default ng System) na aktibo at Wi-Fi bilang default route.*

## Piliin ang network priority

Kapag konektado ang Wi-Fi at ang modem, dinadaan ng Linux ang trapiko sa route na may pinakamababang metric. Itinatakda ng **Priyoridad ng Network** ang mga metric na iyon para sa iyo:

| Option | Gamitin kapag | Epekto |
| --- | --- | --- |
| **Priyoridad ang WiFi (Indoor Mode)** | Nasa bench ka o sa bahay, para makatipid ng mobile data. | Wi-Fi metric 100, modem metric 600. |
| **Priyoridad ang Modem (Outdoor Mode)** | Bago ang bawat paglipad sa cellular. | Modem metric 100, Wi-Fi metric 600. |
| **Auto (Default ng System)** | Ayaw mong may baguhin ang UAVcast-Pro. | Sariling metric ng NetworkManager. |

> **Lumipat sa Modem Priority bago lumipad**
>
> Kung nag-take off ang drone na naka-WiFi priority, mananatili ang link sa Wi-Fi hanggang mawala ang Wi-Fi, saka kailangang lumipat sa modem habang nasa ere. Nagdudulot ito ng puwang sa telemetry at video. Piliin ang **Priyoridad ang Modem (Outdoor Mode)** sa lupa.

Ina-apply ang pagbabago sa mga aktibong koneksyon nang hindi nire-restart ang mga ito (*Ina-apply ang mga pagbabago...*).

> **Aling mga koneksyon ang binabago**
>
> Ang Wi-Fi metric ay itinatakda sa NetworkManager connection na pinangalanang `preconfigured`, ang pangalang ibinibigay ng Raspberry Pi Imager sa Wi-Fi na inilagay mo habang nag-flash. Ang Wi-Fi na na-set up sa ibang paraan ay pinananatili ang sarili nitong metric, at hindi kailanman binabago ang Ethernet.

## Impormasyon ng interface

Ipinapakita ng summary card ang **Aktibong interface**, ang **Default Gateway** (at ang interface nito) at ang **Kabuuang interface**. Inililista ng **Mga network interface** ang bawat interface kasama ang **Pangalan**, **IP Address**, **Gateway**, **Status** (**Aktibo**, **Hindi aktibo**, **VPN**), **Bilis**, **Uri**, at kung alin ang **Default**.

Mga karaniwang pangalan ng interface:

| Pangalan | Ano ito |
| --- | --- |
| `eth0`, `end0` | Wired na Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Traditional na modem |
| `usb0`, `eth1` | HiLink na modem |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/networks/
