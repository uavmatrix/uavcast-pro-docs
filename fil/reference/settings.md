# Sanggunian ng settings

> Bawat setting ng UAVcast-Pro sa iisang page, may eksaktong label, default at range: flight controller, NTRIP, ground station, camera, recording, modem, VPN.

Bawat setting sa web interface ng UAVcast-Pro, nakapangkat ayon sa page, may label na eksaktong nakikita sa app at ang default sa fresh install. Agad na ina-apply ng mga page na nagbabago ng setting nang live ang mga ito, maliban kung may nakasaad. Inilalarawan ng mga feature page ang bawat bahagi nang mas malalim. Ang page na ito ay para sa paghahanap ng impormasyon.

## Flight controller → Koneksyon

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **Naka-enable ang link** | On | Ino-on o ino-off ang link ng flight controller. |
| **Uri ng link** | **USB** | **USB** (ang sariling USB port ng flight controller) o **UART / Serial** (TELEM port sa GPIO pin o sa USB-serial cable). |
| **Port** | **Automatic** | Hinahanap ng Automatic ang flight controller at sinusundan ito kung magbago ang device number. Ang **Custom path…** ay tumatanggap ng device gaya ng `/dev/ttyAMA0`. |
| **Baud rate** | **Automatic** | Dapat tugma sa `SERIALx_BAUD` ng flight controller. Sinusubukan ng Automatic ang 57600, 115200, 921600, 1500000, 460800, 230400 at 500000. Hindi ginagamit para sa USB. |

Mga button: **Auto-detect** (i-scan ang lahat ng port at bilis at i-save ang resulta), **Kumonekta**, **I-restart ang link**, **Itigil**. Agad na ina-apply ang mga pagbabago, nang walang restart.

## Flight controller → NTRIP / RTK

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **I-enable ang NTRIP client** | Off |  |
| **Host ng caster** | walang laman | Host name ng NTRIP caster. |
| **Port** | `2101` | May ilang TLS caster na gumagamit ng 2102 o 443. |
| **Mountpoint** | walang laman | Pumili gamit ang **I-browse ang mga mountpoint**. |
| **Gumamit ng TLS (HTTPS)** | Off | Para sa mga caster na nangangailangan ng TLS. |
| **Username** / **Password** | walang laman | rtk2go.com: email address bilang username, walang password. |
| **Ipadala ang GGA upstream** | On | Kailangan ng VRS at ng mga caster na nakabase sa pinakamalapit na mountpoint. |
| **Agwat ng pagpapadala (segundo)** | `10` |  |
| **Pinagmulan ng posisyon** | **Live na posisyon mula sa flight controller** | O **Nakapirming manu-manong posisyon** (**Latitude**, **Longitude**, **Altitude (m)**), ginagamit din bilang fallback bago ang unang GPS fix. |

## Flight controller → Mga injector

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **Uri ng input** |  | **HTTP**, **UDP** o **Serial**. Hindi na mapapalitan pagkatapos gawin. |
| **MAVLink sysid** | `1` | Pareho sa flight controller. |
| **MAVLink compid** | `194` | User payload. |
| **Prefix ng pangalan** | walang laman | Hanggang 8 ASCII character, idinadagdag sa unahan ng bawat pangalan ng signal. |
| **Limitasyon sa rate (Hz bawat signal)** |  | Pinakamataas na sample kada segundo kada pangalan ng signal. |
| **Protocol** (UDP, Serial) |  | **Key=Value (line-delimited)** o **JSON** (`{name, value}`). |
| **Port** / **Bind address** (UDP) |  | Pumili ng port na hindi pa ginagamit, halimbawa 14600. `0.0.0.0` = lahat ng interface, `127.0.0.1` = local lang. |
| **Path ng device** / **Baud rate** (Serial) |  | Halimbawa `/dev/ttyUSB0`. Dapat tugma ang baud rate sa nagpapadala. |

## Mga ground station

Isang card kada destination.

| Setting | Default sa bagong destination | Mga value at tala |
| --- | --- | --- |
| **Pangalan** | walang laman | Hanggang 50 character. |
| **Destination IP o Host** | walang laman | Isang IPv4 address. Kailangan bago ma-on ang video o telemetry. |
| **Telemetry port** | `14550` | 1–65535. |
| **Port ng Video** | `5600` | 1–65535. |
| **Port ng Video (Camera 2)** | walang laman (= Port ng Video + 1) | Lumalabas lang kapag naka-on ang **Dual stream**. |
| **I-enable ang Endpoint** | On | Kapag Off, hihinto ang lahat ng papunta sa destination na ito: telemetry, video at audio. |
| **I-enable ang Video** | **Off** |  |
| **I-enable ang Telemetry** | **Off** |  |
| **Read only** | Off | Tumatanggap ng telemetry ang ground station pero hindi nito nababago ang anuman sa sasakyan. Nalalapat ito mula UAVcast-Pro 6.5.3. Sa mas naunang bersyon, hindi hinaharangan ng Read only ang pagsulat ng parameter. |

## Camera → Mga setting ng camera

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **I-enable ang Camera?** | Oo |  |
| **Piliin ang Camera** | Raspberry Pi camera | Mga nade-detect na CSI at USB camera. |
| **Resolution** | 640×480 | Sukat na sinusuportahan lang ng camera ang iniaalok. |
| **Piliin ang FPS** | **Auto** | Ang camera ang nakikipag-negotiate. |
| **Bitrate:** | `0` (auto) | 0–10000 kbps. |
| **Bilis ng Pagbawi ng Stream** | **Auto** | Pagitan ng keyframe. Ang Auto = isang keyframe kada segundo. Mas mabilis na antas ang mas mabilis makabawi sa packet loss, pero mas maraming bandwidth ang nagagamit. |
| **Pag-ikot:** / **Mga setting ng Flip** | 0°, walang flip | **Horizontal Flip**, **Vertical Flip**. |
| **I-enable ang Live Preview?** | Oo | Preview sa page na ito at sa Flight Map. |
| **Custom Pipeline** | test pipeline | Pinapalitan ang mga destination ng Mga ground station. Huwag isama ang prefix na `gst-launch-1.0`. |
| **I-enable ang paglipat ng camera sa RC channel** | Off |  |
| **RC Channel** | 7 | PWM < 1500 = Camera 1, PWM > 1500 = Camera 2. |
| **Itugma sa Resolution ng Camera 1** | Off | Kumukuha ang camera 2 sa resolution ng camera 1. |
| **Dual stream** | Off | Sabay na nagsa-stream ng dalawang camera. |
| **Audio** | Off | Tunog mula sa mikropono sa preview. |
| **Audio device** | **Auto (mic ng camera kung mayroon)** | O isang capture device, o **Test tone (hindi kailangan ng mikropono)**. |
| **Format** (audio) | **Opus** | O [AAC](https://docs.uavmatrix.com/fil/uavcast-pro/camera/audio/#aac), para sa streaming server at player na walang suporta sa Opus. Kailangan ng v6.6.5 o mas bago. |
| **Bitrate** (audio) | 64 kbps |  |
| **Ipadala ang audio sa ground station** | Off | RTP (Opus o AAC) sa bawat video destination sa Port ng Video + 2. |

## Camera → Mga recording → Mga setting

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **Lokasyon ng storage** | **Internal storage** | USB drive o SSD, o **O ibang folder**. |
| **Panatilihing libre** | 2 GB | 0.5–1000 GB. |
| **Burahin ang pinakalumang recording kapag kulang na ang espasyo** | On | Off = titigil ang recording kapag puno na ang disk. |
| **Burahin ang mga recording na mas luma sa** | 0 araw | 0 ang magpapanatili sa mga ito hanggang kailanganin ang espasyo. |
| **Awtomatikong mag-record kapag naka-arm** | On |  |
| **I-record ang camera 1** / **I-record ang camera 2** | On / On | Camera 2 lang kapag may dual stream. |
| **Haba ng file** | 1 min | 1–30 minuto kada file. |
| **I-record ang telemetry** | **Habang naka-arm** | **Palaging habang konektado** o **Off**. |

## Modem

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **I-enable ang cellular modem?** | Oo |  |
| **Uri ng modem** | **Traditional (PPP)** | O **HiLink**. |
| **Access Point Name (Opsyonal)** | walang laman (**Automatic**) | Iwanang walang laman para awtomatikong ma-detect ito. |
| **Username (Opsyonal)** / **Password (Opsyonal)** | walang laman | Karamihan sa mobile operator ay hindi nangangailangan ng alinman. |
| **PIN code (Opsyonal)** | walang laman | SIM PIN, maliban kung naka-disable ang PIN. |

## Virtual private network

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **I-enable ang VPN** | Hindi |  |
| **Mga serbisyo** | **ZeroTier** | **ZeroTier** o **Tailscale**. |
| **Network ID** (ZeroTier) | walang laman | Galing sa sarili mong ZeroTier controller. |
| **Auth Key** / **Hostname (Opsyonal)** (Tailscale) | walang laman | O mag-log in gamit ang **Web Login**, o ang tab na **Fleet Manager** pagkatapos ng pag-pair. |

## Dynamic DNS

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **I-enable ang Dynamic DNS?** | Hindi |  |
| **DNS System** | `noip` | `generic` (kasama ang **DNS URL**), `noip`, `dyndns`, `duck`. |
| Username, **Password**, **Alias** | walang laman | Galing sa DNS provider mo. |

## Mga network

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **Priyoridad ng Network** | routing ng system | **Priyoridad ang WiFi (Indoor Mode)**, **Priyoridad ang Modem (Outdoor Mode)** o **Auto (Default ng System)**. |

## Pamamahala ng fleet

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **Pangalan ng Device** | walang laman | Ipinapakita sa Fleet Manager. Kapag walang ito, ang hostname ang gagamitin. |

## Mga user

| Setting | Mga value at tala |
| --- | --- |
| **Role** | **Admin - Buong access** o **Read Only - Panonood lang**. Dapat admin ang unang user. |

## Application

| Setting | Default | Mga value at tala |
| --- | --- | --- |
| **Port ng server** | `80` | 80 o mas mataas. Ina-apply ito ng **Isumite at i-restart ang server**. Magiging `http://<device>:<port>/` ang address. |
| **Wika** | Wika ng browser | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Madilim na Tema** |  |  |
| **Logging**: listahan ng log / saklaw ng oras | **Lahat ng Log** / **Huling 2 oras** | Tingnan ang [Mangolekta ng log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/). |

Nag-aalok ang **Database** ng **I-backup ang Database**, **I-restore ang Database** (isang `.db` file) at **I-reset ang Database**, na nagbubura ng lahat ng setting.

Source: https://docs.uavmatrix.com/fil/reference/settings/
