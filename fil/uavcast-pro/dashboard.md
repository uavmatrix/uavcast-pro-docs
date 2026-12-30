# Dashboard

> Basahin ang dashboard ng UAVcast-Pro para makita ang flight controller, GPS, baterya, link sa ground station, cellular, VPN, RTK, video at power supply ng Raspberry Pi, pati ang temperatura at throttling nito.

Ang dashboard ang pre-flight checklist ng companion computer. Sa isang status card makikita mo kung maayos ang flight controller, GPS, baterya, link sa ground station, modem, VPN, RTK, video at power supply, na may buod gaya ng *Normal ang lahat ng system* o *2 problema*. Sa ibaba nito ay ang impormasyon ng sistema, trapiko ng network, memory at storage. Buksan ang **Dashboard** sa sidebar.

![UAVcast-Pro dashboard na may status card na nagpapakitang 2 problema, impormasyon ng sistema na may temperatura, at chart ng trapiko ng network](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard sa bench unit: dalawang problema (walang GPS fix, hindi konektado ang VPN), impormasyon ng sistema at trapiko ng network.*

## Status card

May tatlong grupo ang card. May kulay na tuldok ang bawat row: berde ay maayos, amber ay babala, at pula ay problema.

| Row | Halimbawang value | Gawin kung hindi berde |
| --- | --- | --- |
| **Flight controller** | *Naka-arm*, *Naka-disarm*, *Huminto ang link*, *Kumokonekta…* | Tingnan ang [Flight controller](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/). |
| **GPS** | *3D fix · 14 satellite*, *RTK fixed*, *Walang fix*, *Walang GPS* | Maghintay ng fix sa labas, o tingnan ang wiring ng GPS. |
| **Baterya** | Boltahe at porsyento | I-charge ito, o tingnan ang setup ng battery monitor ng flight controller. |
| **Ground station** | *Nagpapadala sa 2 · 16 packet/s*, *Hindi nagpapadala*, *1 naka-set up · naghihintay ng flight controller*, *Walang naka-set up* | Tingnan ang [Ground control stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/). |
| **Cellular** | Operator at signal, *Walang nakitang modem* | Tingnan ang [Cellular modem](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Konektado*, *Hindi konektado*, *Naka-off* | Tingnan ang [VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/). |
| **RTK corrections** | *Kumokonekta…*, *Error - tingnan ang mga setting*, *Naka-off* | Tingnan ang [NTRIP / RTK](https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Tumatakbo*, *Nakahinto*, *Naka-off* | Tingnan ang [Camera](https://docs.uavmatrix.com/fil/uavcast-pro/camera/). |
| **Dynamic DNS** | *Tumatakbo*, *Naka-off* | Tingnan ang [Dynamic DNS](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/dynamic-dns/). |
| **Power supply** | *Stable*, *Masyadong mababa ang boltahe - gumamit ng mas malakas na power supply*, *Pinabagal (init o kuryente)*, *Bumaba ang boltahe mula nang mag-start* | Tingnan ang [Kuryente](https://docs.uavmatrix.com/fil/uavcast-pro/dashboard/#power-and-temperature). |

Ang *Pumalya ang service - nagre-restart* sa anumang row ay nangangahulugang bumagsak ang service at awtomatikong nire-restart ito. Kung patuloy itong lumalabas, i-download ang mga log mula sa **Application → Logging**.

## Kuryente at temperatura

Sa Raspberry Pi, ipinapakita ng **Impormasyon ng System** ang **Kuryente**, **CPU throttling** at **Temperatura**:

- **Masyadong mababa ang boltahe - gumamit ng mas malakas na power supply**: kulang sa boltahe ang Pi ngayon. Nagdudulot ito ng USB reset, kaya maaaring mawala ang modem o flight controller. Ayusin ang power supply bago lumipad.
- **Bumaba ang boltahe mula nang mag-start**: nangyari ito sa isang punto mula nang mag-boot. Kadalasan itong dahil sa mga transmit peak ng modem.
- **Pinabagal (init o kuryente)**: naka-throttle ang CPU. Unang naaapektuhan ang video encoding. Maglagay ng heatsink o daloy ng hangin, o ayusin ang power supply.

Nagiging pula ang temperature bar habang papalapit ang Pi sa punto ng throttling nito.

## Iba pang card

| Card | Ipinapakita |
| --- | --- |
| **Impormasyon ng System** | **Operating System**, **Hardware** (CPU at mga core), **Uptime**, kuryente at **Temperatura**. |
| **Trapiko ng network** | Kabuuang natanggap at na-transmit, at rate bawat interface. Pumili ng **Huling 50** hanggang **Huling 1000** na sample. Kapaki-pakinabang para tingnan kung gaano karaming video ang nagagamit sa modem. |
| **Paggamit ng memory** | **Kabuuan**, **Nagamit** at **Free**. Kinokolekta ang data tuwing 10 segundo. |
| **Storage** | **Kabuuan**, **Nagamit** at **Free** kada partition. |

Kailangan ng ilang minutong data pagkatapos mag-boot bago magpakita ng kahit ano ang mga chart.

## Guided tour

Sa unang pagbukas mo ng web interface, mag-aalok ang tour na gabayan ka sa mga pangunahing page. Puwede mong piliin ang **Laktawan ang Tour** o ang **Huwag nang ipakita kailanman**. Simulan ulit ito mula sa **Application → Mga setting → Mag-tour**.

Detalyadong paliwanag ng mga problema sa kuryente: [Under-voltage at throttling](https://docs.uavmatrix.com/fil/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/dashboard/
