# Konektado ang VPN pero hindi maabot ang drone

> Sinasabing konektado ang VPN ng Fleet Manager, Tailscale, o ZeroTier pero hindi mo ma-ping ang drone? Suriin ang authorization, network o tailnet, internet, at IP ng GCS.

Parehong sinasabi ng drone at laptop mo na nasa VPN sila, pero nagta-timeout ang `ping` sa VPN address ng drone, hindi bumubukas ang web interface sa VPN, o hindi dumarating ang telemetry at video.

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Ipinapakita ng ZeroTier network ang ACCESS_DENIED, o walang IP address | Hindi awtorisado ang drone sa network | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Maayos ang drone, pero walang address ang laptop o mali ang nakuha | Sumali ang laptop sa ibang network o tailnet | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Gumana ang Tailscale nang ilang linggo, tapos tumigil | Nag-expire ang device key | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/#check-3) |
| Hindi kumokonekta ang VPN ng drone sa field | Walang internet ang drone sa modem | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Gumagana ang ping, pero walang telemetry o video | Maling IP ang gamit ng ground station destination | [Pagsusuri 5](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Suriin 1: I-authorize ang drone sa network

**ZeroTier:**

1. Sa UAVcast-Pro, buksan ang **Virtual Private Network**. Tiyaking naka-**Oo** ang **I-enable ang VPN**, ang **Mga serbisyo** ay **ZeroTier**, at ang **Network ID** ay ang galing sa ZeroTier controller mo.
2. Tingnan ang network mo sa ilalim ng **Mga nakakonektang network**. Kung ang status badge nito ay **ACCESS_DENIED**, sumali ang drone pero hindi awtorisado.
3. Sa ZeroTier controller mo, buksan ang network at i-authorize ang member gamit ang node ID ng drone.
4. Bumalik sa UAVcast-Pro, at maghintay hanggang ipakita ng network ang status na `OK` at isang IP address. Iyon ang address na gagamitin mo mula sa laptop.

Sa pribadong ZeroTier network, kailangang i-authorize nang isang beses sa controller ang bawat device na sumasali (drone, laptop, tablet) bago ito makakuha ng address. (Pribado rin ang mga UAVnet network; inaalis na ang UAVnet, kaya lumipat sa VPN ng Fleet Manager.)

**Tailscale:** ipinapakita ng drone ang **Connected** kasama ang **IPv4 Address** (100.x.y.z) kapag nakapasok na ito. Kung nakalagay na **Not Connected**, gamitin ang **Web Login → Gumawa ng Login URL**, o ang tab na **Auth Key** gamit ang key mula sa Tailscale admin console mo.

## Suriin 2: Ilagay ang laptop sa parehong network

Dapat nasa parehong ZeroTier network o parehong tailnet ang dalawang dulo.

- **ZeroTier**: sa laptop, sumali sa parehong Network ID at i-authorize din ang laptop sa controller mo. Sa Windows, tingnan ang ZeroTier tray icon; sa Linux, patakbuhin ang `sudo zerotier-cli listnetworks`. Dapat `OK` ang status.
- **Tailscale**: isang tailnet lang ang puwedeng kinabibilangan ng Tailscale client sa isang pagkakataon. Sa laptop, patakbuhin ang `tailscale status`. Dapat nasa listahan ang drone. Kung wala, naka-log in ang laptop sa ibang account o tailnet.
- **VPN ng Fleet Manager**: kung naka-pair ang drone sa Fleet Manager at VPN, nasa network ito ng organisasyon, hindi sa sarili mong Tailscale. Ikonekta ang laptop gamit ang command na ibinigay ng Fleet Manager sa ilalim ng **Network** (`tailscale up --login-server=… --authkey=…`), at patakbuhin ito **sa laptop, hindi sa drone**. Tingnan ang [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).

> **Maaaring palitan ng pag-pair ang VPN ng drone**
>
> Kapag ipina-pair mo ang drone sa Fleet Manager na may **Palitan ng network ng Fleet Manager ang kasalukuyang VPN**, aalis ang drone sa kasalukuyang Tailscale network nito at sasali sa network ng organisasyon. Hindi na maaabot ng mga laptop sa lumang tailnet ang drone.

## Suriin 3: Nag-expire na Tailscale key

Nag-e-expire ang mga device key ng Tailscale. Kapag nag-expire ang key ng drone, nawawala ito sa tailnet hanggang mag-log in ulit. Ipinapakita ng **Mag-e-expire** sa pahinang **Virtual Private Network** ang petsa. Sa Tailscale admin console, puwede mong i-off ang key expiry para sa drone, para hindi ito mawala sa gitna ng proyekto.

## Suriin 4: Kailangan muna ng internet ang drone

Tumatakbo ang VPN sa sarili nitong internet connection ng drone. Kung walang internet ang modem, ipinapakitang disconnected ang VPN o hindi ito nakakakuha ng address. Ayusin muna ang koneksyon: [Naka-konekta ang modem pero walang internet](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/).

## Suriin 5: Naaabot pero walang data

Kung gumagana ang `ping <drone-vpn-ip>`:

- **Web interface**: buksan ang `http://<drone-vpn-ip>/`. Kailangan ding maabot ng VPN ang port 8889 para gumana ang live preview.
- **Telemetry at video**: ipinapadala ang mga ito *mula sa* drone *papunta sa* address na nasa **Mga ground station → Destination IP o Host**. Dapat ito ang VPN address ng laptop mo, hindi ang address ng drone, at hindi ang Wi-Fi address ng laptop. Pagkatapos, tingnan ang [Walang telemetry](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/) o [Walang video](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/).
- **Mabagal, pero gumagana**: ipinapakita ng Tailscale ang **Relay** na ginagamit. Gumagana ang relay na koneksyon pero may dagdag na delay. May ilang cellular network na hindi pinapayagan ang direktang koneksyon, kaya maaaring relay ang pinakamahusay na makukuha mo sa carrier na iyon.

## Hindi pa rin maabot?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **VPN Manager** at ipadala ito sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, kasama ang output ng `zerotier-cli listnetworks` o `tailscale status` mula sa drone at sa laptop.

Kaugnay: [Mga setting ng VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/) · [Network ng Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/network/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/
