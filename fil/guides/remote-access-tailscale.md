# Remote access gamit ang Tailscale

> Abutin ang drone mo sa LTE gamit ang Tailscale at UAVcast-Pro, nang walang port forwarding: mag-login gamit ang URL o auth key, idagdag ang laptop bilang GCS, at ihinto ang pag-expire ng key.

Ang Tailscale ay VPN na nakabatay sa WireGuard. Kung gamit na ito ng team mo, ito ang pinakamabilis na paraan para maabot ang drone sa 4G: sumasali ang drone at ang laptop mo sa iisang tailnet at nag-uusap sila gamit ang kanilang mga address na `100.x.y.z`.

Walang tailnet? Ginagawa ng Fleet Manager VPN, na kasama sa license mo, ang parehong bagay nang walang Tailscale account: tingnan ang [Lumipad nang lampas sa visual range sa 4G](https://docs.uavmatrix.com/fil/guides/bvlos-4g/) at [I-onboard ang fleet](https://docs.uavmatrix.com/fil/guides/fleet-onboarding/).

**Kailangan mo:** UAVcast-Pro na may internet sa drone (Wi-Fi o modem), isang Tailscale account, at ang Tailscale client sa laptop mo.

## 1. Mag-login ng drone sa Tailscale

1. Sa UAVcast-Pro, buksan ang **Virtual Private Network**.

2. Itakda ang **I-enable ang VPN** sa **Oo** at ang **Mga serbisyo** sa **Tailscale**.

3. Piliin kung paano mag-login:

   - **Web Login**: pindutin ang **Gumawa ng Login URL**, pagkatapos ang **I-authenticate ang device na ito** at mag-login gamit ang Tailscale account mo sa page na bubukas.
   - **Auth Key**: gumawa ng auth key sa Tailscale admin console, i-paste ito sa **Auth Key**, opsyonal na itakda ang **Hostname (Opsyonal)**, at pindutin ang **Kumonekta gamit ang Auth Key**. Gamitin ito kapag nagse-set up ka ng drone para sa iba, o marami nang sabay.

4. Maghintay ng **Konektado**. Itala ang **IPv4 Address** (100.x.y.z).

![Pahina ng Virtual Private Network na may I-enable ang VPN na Oo, Mga serbisyo na Tailscale, ang mga tab na Fleet Manager, Web Login at Auth Key, at Impormasyon ng VPN na nagpapakitang Hindi konektado](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtual Private Network na may Mga serbisyo na nakatakda sa Tailscale, bago mag-login ang drone (Hindi konektado). Pagkatapos mag-login, ipinapakita ng Impormasyon ng VPN ang mga detalye ng koneksyon.*

> **I-off ang pag-expire ng key para sa mga drone**
>
> Nag-e-expire ang mga device key ng Tailscale, at ang drone na may expired na key ay nawawala sa tailnet hanggang may mag-login ulit dito. Ipinapakita ng field na **Mag-e-expire** kung kailan. Sa Tailscale admin console, i-disable ang key expiry para sa mga drone na ide-deploy mo.

## 2. Ilagay ang laptop sa parehong tailnet

I-install ang Tailscale sa laptop at mag-login gamit ang parehong account o tailnet. Patakbuhin ang `tailscale status`: dapat nasa listahan ang drone. Pagkatapos:

```bash
ping <drone tailscale ip>
```

Buksan ang web interface ng drone sa `http://<drone tailscale ip>/`.

## 3. Ipadala ang telemetry at video sa laptop

1. Sa UAVcast-Pro, pumunta sa **Mga ground station** at pindutin ang **Magdagdag ng Destination**.
2. Sa **Destination IP o Host**, ilagay ang IPv4 address ng **laptop** (patakbuhin ang `tailscale ip -4` sa laptop).
3. I-on ang **I-enable ang Telemetry** at **I-enable ang Video**.
4. Payagan ang incoming UDP 14550 at 5600 sa firewall ng laptop. Madalas tratuhin ng Windows ang Tailscale adapter bilang pampublikong network.

Buksan ang QGroundControl o Mission Planner. Dumarating ang telemetry sa UDP 14550 at ang video sa UDP 5600.

## 4. Suriin ang kalidad ng koneksyon

Ipinapakita ng field na **Relay** sa pahinang **Virtual Private Network** kung dumadaan ang trapiko sa Tailscale relay. Gumagana ang relayed na path pero nagdadagdag ng delay. May ilang mobile operator na hindi pumapayag sa direktang koneksyon, kaya subukan sa operator na gagamitin mo sa paglipad.

## Pag-troubleshoot

- Hindi ma-ping ang drone: [Konektado ang VPN pero hindi maabot ang drone](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/)
- Gumagana ang ping, walang telemetry: [Walang telemetry sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/)
- Kung kalaunan ay i-pa-pair ang drone sa Fleet Manager at pipiliin mo ang **Palitan ng network ng Fleet Manager ang kasalukuyang VPN**, aalis ito sa tailnet mo at sasali sa network ng organisasyon.

Source: https://docs.uavmatrix.com/fil/guides/remote-access-tailscale/
