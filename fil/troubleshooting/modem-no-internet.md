# Naka-konekta ang 4G modem pero walang internet

> Nagpapakita ng signal at operator ang LTE modem pero walang internet ang drone? Suriin ang uri ng modem, APN, SIM PIN at data, network priority, at default route.

Nagpapakita ang **Modem** page ng signal, operator, at posibleng IP address, pero hindi maabot ng drone ang internet: hindi kumokonekta ang VPN, hindi ma-check ang license, at hindi nakakarating ang video at telemetry sa ground station sa LTE.

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Walang nakakonektang modem | Hindi nakikita ng Linux ang modem, o walang power ito | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/#check-1) |
| Error na nagsasabi ng HiLink modem, o walang Kumonekta button para sa USB stick | Maling uri ng modem | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/#check-2) |
| Nakarehistro sa network, pero walang IPv4 address | Maling APN, PIN, o walang data sa SIM | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/#check-3) |
| May IP address ang modem, pero dumadaan pa rin sa Wi-Fi ang internet | Mas pinapaboran ng network priority ang Wi-Fi | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/#check-4) |
| Gumagana sa bahay, hindi sa field (o kabaligtaran) | Roaming, coverage, o home network sa modem subnet | [Pagsusuri 5](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/#check-5) |

![Pahina ng Modem sa UAVcast-Pro na may napiling Traditional (PPP) at ang panel na Walang nakakonektang modem](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Pahina ng Modem na may napiling Traditional (PPP) at walang nakasaksak na modem. Kapag nakakonekta ang modem, ipinapakita ng card sa kanan ang kalidad ng signal, estado, operator, at impormasyon ng IPv4.*

## Suriin 1: Nakikita ba ang modem?

Kung sinasabi ng page na **Walang nakakonektang modem**:

1. Tiyaking nakabukas ang power light ng modem at matatag itong nakapasok sa USB port.
2. Puwedeng kumuha ang modem ng mas maraming current kaysa kaya ng USB port ng Raspberry Pi. Bantayan ang row na **Suplay ng kuryente** sa dashboard. Kung sinasabi nitong **Masyadong mababa ang boltahe - gumamit ng mas malakas na power supply**, ayusin muna ang power: [Undervoltage at throttling](https://docs.uavmatrix.com/fil/troubleshooting/undervoltage-and-throttling/).
3. Sa Pi, patakbuhin ang `lsusb` para makita ang modem, at ang `mmcli -L` para makita kung nahanap ito ng ModemManager. Hindi lumalabas sa `mmcli` ang HiLink modem; lumalabas ito bilang network interface sa `ip addr`.

Lalabas ang modem sa page nang kusa kapag natukoy na ito.

## Suriin 2: Piliin ang tamang uri ng modem

Dalawa ang uri ng USB modem, at dapat tumugma sa modem mo ang **Uri ng modem**.

|  | **HiLink** | **Traditional (PPP)** |
| --- | --- | --- |
| Paano ito nakikita ng Linux | Network adapter (maliit na router ang modem) | Modem na pinamamahalaan ng ModemManager |
| Sino ang kumokonekta | Ang modem mismo, awtomatiko | Ang UAVcast-Pro, gamit ang mga button na **Kumonekta** at **Idiskonekta** |
| Halimbawa sa Huawei | E3372**h** | E3372**s** |

Kung pipiliin mo ang **Traditional (PPP)** para sa HiLink modem, sinasabi ng log ang *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Palitan ang **Uri ng modem** at mawawala na ang error.

## Suriin 3: APN, PIN, at SIM

Para sa **Traditional (PPP)** na modem:

1. Iwanang walang laman muna ang **Access Point Name (Opsyonal)**. Susubukan ng UAVcast-Pro ang default APN ng network mo at ang mga kilalang APN para sa SIM, at tatandaan ang gumana (*Found a working … it will be used from now on* sa log).
2. Kung pumalpak iyon, ilagay ang APN na ibinigay ng carrier mo para sa mobile data. Ang ilang carrier ay nangangailangan din ng **Username (Opsyonal)** at **Password (Opsyonal)**.
3. Kung may PIN ang SIM, ilagay ito sa **PIN code (Opsyonal)**, o i-disable ang PIN sa pamamagitan ng paglalagay ng SIM sa telepono. Ipinapakita ng **Kailangan ng unlock** sa ilalim ng **Impormasyon ng modem** kung naka-lock ang SIM.
4. Ilagay ang SIM sa telepono at tingnan kung gumagana ang mobile data at may natitira pang data ang plan.

Para sa **HiLink** na modem, itinatakda ang APN sa sariling web page ng modem, kadalasan sa `http://192.168.8.1`. Buksan ito mula sa Pi, o isaksak ang modem sa laptop.

> **Patuloy na sumusubok ang UAVcast-Pro**
>
> Kumokonekta ang Traditional na modem sa boot at awtomatikong kumokonekta ulit pagkawala ng signal. Kung kumonekta ang modem nang walang nakukuhang address, inililipat ito ng UAVcast-Pro sa raw-IP mode at sinusubukan ulit. Bigyan ito ng isang minuto pagkatapos mag-boot bago ka magbago ng setting.

## Suriin 4: Gawing default route ang modem

Kung nakakonekta rin ang Pi sa Wi-Fi o Ethernet, dumadaan ang trapiko sa interface na may priority, hindi basta sa modem.

1. Pumunta sa **Mga network**.
2. Sa ilalim ng **Priyoridad ng Network**, piliin ang **Priyoridad ang Modem (Outdoor Mode)** bago lumipad. Ang **Priyoridad ang WiFi (Indoor Mode)** ay nagtitipid ng cellular data sa bahay, pero dinadaan ang lahat sa Wi-Fi.
3. Sa **Mga network interface**, tiyaking nakamarka bilang **Default** ang modem interface, at ang **Default Gateway** ay nagpapakitang *via* ang modem interface.

![Pahina ng Mga network, nakatakda sa Auto (Default ng System) ang Priyoridad ng Network, at ipinapakita ng talahanayan ng interface na wlan0 ang default](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Pahina ng Mga network na aktibo ang Auto (Default ng System) at ang Wi-Fi (wlan0) bilang default route. Piliin dito ang Priyoridad ang Modem (Outdoor Mode) para dumaan sa modem.*

Subukan mula sa Pi sa pamamagitan ng modem lang:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Traditional na modem (maaaring iba ang pangalan ng interface)
ip route                     # ang unang linyang "default via" ang route na ginagamit
```

## Suriin 5: Mga problemang sa field lang nangyayari

- **Roaming**: maaaring kailanganing i-enable ng carrier ang roaming para sa SIM na ginamit sa ibang bansa. Tingnan sa telepono na may parehong SIM.
- **Coverage**: tingnan ang **Kalidad ng signal** at **Teknolohiya**. Ang ilang IoT SIM ay gumagana lang sa ilang band o teknolohiya.
- **Subnet clash**: nagbibigay ang HiLink na modem ng `192.168.8.x`. Kung ang home o opisinang network mo ay gumagamit din ng `192.168.8.0/24`, masisira ang routing. Palitan ang LAN o ang subnet ng modem.

## Hindi pa rin may internet?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **Modem Manager**, idagdag ang output ng `mmcli -m 0` at `ip route`, at ipadala ang mga ito sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kasama ang model at carrier ng modem.

Kaugnay: [Cellular modem](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/cellular-modem/) · [Mga network](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/
