# Cellular modem (4G/LTE)

> Ikonekta ang HiLink o traditional na 4G/LTE USB modem sa UAVcast-Pro, may automatic na APN detection, SIM PIN, auto-reconnect at impormasyon ng signal para sa paglipad gamit ang cellular.

Nagbibigay ang 4G/LTE modem ng internet access sa drone saan man may cellular coverage, kaya umaabot ang telemetry at video sa ground station mo nang mas malayo kaysa sa Wi-Fi range. Sinusuportahan ng UAVcast-Pro ang **HiLink** na modem, na kusang kumokonekta, at ang **Traditional (PPP)** na modem, na kinokonekta ng UAVcast-Pro sa pamamagitan ng ModemManager. Sa traditional na modem, hinahanap ng UAVcast-Pro ang APN nang awtomatiko, kumokonekta ito pag-boot, at kumokonekta ulit kapag naputol. Buksan ang **Modem** sa sidebar.

![Modem page na may Traditional (PPP) na napili, naka-Automatic pa ang APN, at ang panel na Walang nakakonektang modem](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modem page na may Traditional (PPP) na napili at naka-Automatic ang APN, bago isaksak ang modem.*

## Anong uri ang modem ko?

|  | HiLink | Traditional (PPP) |
| --- | --- | --- |
| Paano ito lumalabas | Isang network card (`usb0` o `eth1`). May sariling router at web page ang modem, kadalasan sa `192.168.8.1`. | Isang modem device na pinamamahalaan ng ModemManager. Kadalasang lumalabas ang koneksyon bilang `ppp0` o `wwan0`. |
| Sino ang kumokonekta | Ang modem mismo. | Ang UAVcast-Pro, sa pamamagitan ng ModemManager at NetworkManager. |
| Mga setting sa UAVcast-Pro | Wala. Itakda ang APN sa web page ng modem kung kailangan. | APN (opsyonal), username, password, PIN. |
| Mga halimbawa | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Hindi ka sigurado? Isaksak ito at patakbuhin ang `mmcli -L` sa drone. Kung nakalista ito sa ModemManager, gamitin ang **Traditional (PPP)**. Kung hindi, at may lumabas na bagong network interface sa **Mga network**, HiLink ito.

## Mag-set up ng traditional na modem

1. Magpasok ng data SIM at isaksak ang modem sa companion computer.
2. Pumunta sa **Modem**. Itakda ang **I-enable ang modem** sa **Oo** at ang **Modem type** sa **Traditional (PPP)**.
3. Iwanang walang laman ang **Access Point Name (Opsyonal)**. Hahanapin ito ng UAVcast-Pro.
4. Ilagay ang **PIN code (Opsyonal)** kung humihingi ng PIN ang SIM mo.
5. Maghintay ng 30 hanggang 90 segundo. Ipinapakita ng **Impormasyon ng modem** ang operator, **Teknolohiya** at **Impormasyon ng IPv4** kapag konektado na.

Kusang kumokonekta ang modem na nakasaksak. Kapag pinili mo ang **Idiskonekta**, mananatili itong disconnected hanggang kumonekta ka ulit, kahit pagkatapos ng reboot.

### Paano gumagana ang automatic na APN

Kapag walang laman ang APN field, sinusubukan ng UAVcast-Pro ang mga ito, sa ganitong pagkakasunod:

1. ang APN na gumana noong huli sa operator ng SIM na ito,
2. ang default ng network (walang laman na APN),
3. ang APN na ginamit ng modem sa pag-attach sa LTE,
4. ang mga internet APN ng operator mula sa database ng mobile broadband provider.

Ang unang makakakuha ng internet address ay sine-save para sa operator na iyon. Kapag naglagay ka ng bagong SIM mula sa ibang operator, magde-detect ulit ito. Kung kailangan ng operator mo ng espesyal na APN (private APN, M2M o corporate SIM), i-type ito. Ang APN na ikaw mismo ang nagtakda ang tanging susubukan.

## Mag-set up ng HiLink modem

1. Isaksak ang modem. Hintayin na tuloy-tuloy nang umilaw ang LED nito, hudyat ng koneksyon.
2. Sa **Modem**, itakda ang **I-enable ang modem** sa **Oo** at ang **Modem type** sa **HiLink**.
3. Tingnan ang **Impormasyon ng Hilink modem**: dapat makita mo ang **Interface** at isang **IP Address**.

Kusang kumokonekta, pumipili ng network, at kumokonekta ulit ang HiLink modem, kaya walang connect button. Baguhin ang APN, PIN o network mode sa sarili nitong web page ng modem (puntahan ito mula sa network ng drone, kadalasan sa `http://192.168.8.1`).

## Sanggunian sa mga setting

| Setting | Default | Mga halaga | Tala |
| --- | --- | --- | --- |
| **I-enable ang modem** | **Oo** | **Oo**, **Hindi** |  |
| **Modem type** | **Traditional (PPP)** | **HiLink**, **Traditional (PPP)** |  |
| **Access Point Name (Opsyonal)** | walang laman (**Automatic**) | APN mula sa operator mo | Traditional lang. |
| **Username (Opsyonal)** / **Password (Opsyonal)** | walang laman |  | Traditional lang. Karamihan sa operator ay hindi nangangailangan ng alinman sa dalawa. |
| **PIN code (Opsyonal)** | walang laman | SIM PIN | Traditional lang. Iwanang walang laman kung walang PIN ang SIM. |

## Impormasyon ng modem

Para sa traditional na modem, ipinapakita ng **Impormasyon ng modem** ang **Kalidad ng signal**, **Teknolohiya** (LTE, UMTS …), **Kailangan ng unlock**, **Estado**, **Manufacturer**, **IMEI**, ang network (**Operator**, **Code**, **Registration**), ang **Impormasyon ng IPv4** (**IP Address**, **Gateway**, **DNS**, **MTU**) at ang **Mga katangian ng koneksyon** (**APN**, **IP Type**, **Roaming**).

Ipinapakita rin ng **Cellular** row sa dashboard ang parehong buod ng signal.

## Bago lumipad sa cellular

- Sa [Mga network](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/networks/), piliin ang **Priyoridad ang Modem (Outdoor Mode)** para manatili ang trapiko sa modem kahit nasa range pa ang Wi-Fi sa pag-take off.
- Gumamit ng [VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/): hindi nagbibigay ang cellular operator ng address sa drone na maaabot ng ground station mo.
- I-on ang GCS failsafe sa flight controller.
- Suriin ang signal sa altitude: pinlano ang coverage para sa lupa, at nagbabago ang signal habang umaakyat ang drone.

## Pag-troubleshoot

| Sintomas | Suriin |
| --- | --- |
| *Walang nakakonektang modem* | Hindi na-detect ang modem. Suriin ang USB connection at ang power LED ng modem. Gumamit ng powered hub kung nagre-reset ang Pi kapag kumokonekta ang modem. |
| **Kailangan ng unlock** na nagpapakitang *locked* | Ilagay ang SIM PIN, o i-disable ang PIN sa isang phone. |
| Naka-register, pero walang IP address | Maling APN. I-type ang APN ng operator sa halip na gamitin ang automatic. |
| Kumokonekta, saka nawawala kapag mabigat ang load | Kadalasang power ang sanhi. Suriin ang **Suplay ng kuryente** row sa dashboard. |

Ipinapakita ng **Mga Action Log** ang bawat pagsubok ng APN at ang dahilan kung bakit ito pumalya. Para sa dagdag na tulong, tingnan ang [Konektado ang modem pero walang internet](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/
