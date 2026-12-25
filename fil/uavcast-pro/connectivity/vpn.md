# VPN

> Ilagay ang drone at ground station sa iisang pribadong network gamit ang Fleet Manager VPN, o sarili mong Tailscale o ZeroTier network, para gumana ang telemetry at video sa 4G/LTE.

Sa 4G/LTE, nakakakuha ang drone ng address mula sa mobile operator na hindi maaabot ng ground station mo. Inaayos ito ng VPN: sumasali ang drone at ang ground station sa iisang pribadong network at nakakakuha ng nakapirming address doon, saan man sila naroroon at anumang network ang gamit nila. Buksan ang **Virtual Private Network** sa sidebar.

Pinakamabilis na paraan ang **Fleet Manager VPN**, na kasama sa license ng UAVcast-Pro mo. Kung mayroon ka nang sariling Tailscale tailnet o ZeroTier network, maaaring sumali doon ang UAVcast-Pro.

![Page ng Virtual Private Network na naka-enable ang VPN, napili ang Tailscale, ang Fleet Manager tab, at ang VPN Information na nagpapakitang Hindi konektado](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtual Private Network na may napiling Tailscale sa drone na hindi pa naka-pair o naka-login.*

## Alin ang dapat kong gamitin?

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Account | Organisasyon mo sa Fleet Manager (kasama sa license mo) | Sarili mong Tailscale account | Sarili mong ZeroTier network (ikaw ang namamahala) |
| I-set up sa drone | Isang click habang o pagkatapos ng pairing | Mag-log in gamit ang browser link o auth key | Idikit ang network ID |
| Mga ground station | Sumasali mula sa **Network** page ng Fleet Manager, at ang mga stream ay itinatakda gamit ang stream binding | Sumali sa tailnet mo | Sumali sa network mo |
| Pinakamainam para sa | Karamihan sa operator, at bawat fleet | Mga team na gumagamit na ng Tailscale | Mga team na gumagamit na ng ZeroTier |

Isang VPN lang sa isang pagkakataon ang puwedeng salihan ng drone sa pamamagitan ng pahinang ito.

> **Itinitigil na ang UAVnet**
>
> Ang UAVnet, ang hosted ZeroTier controller ng UAVmatrix sa uavnet.uavmatrix.com, ay itinitigil na kapalit ng Fleet Manager. Kung gumagamit ng UAVnet network ang mga drone mo, ilipat ang mga ito sa Fleet Manager VPN. Ang button na **Buksan ang UAVNet Controller** sa pahinang ito ay magbubukas ng UAVnet.

## Fleet Manager VPN

Ang Fleet Manager VPN ay pribadong network ng organisasyon mo, pinapatakbo ng Fleet Manager sa Tailscale client. Hindi mo kailangan ng Tailscale account.

1. Sa Fleet Manager, buksan ang **Network** at piliin ang **I-enable ang VPN network** kung hindi pa ito naka-on. Tingnan ang [Network at VPN](https://docs.uavmatrix.com/fil/fleet-manager/network/).
2. [I-pair ang drone](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/) at panatilihing naka-tick ang **I-enable ang VPN para sa UAV na ito** sa pairing wizard. Ang drone na naka-pair na ay sumasali mula sa **Fleet Manager** tab sa pahinang ito (tingnan sa ibaba), o gamit ang **I-push sa drone** sa **Network** page ng Fleet Manager.
3. Ilagay ang bawat ground station sa network mula sa **Network** page ng Fleet Manager: [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).
4. Magpadala ng stream dito gamit ang [stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/). Idinadagdag ng Fleet Manager ang destination sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) page ng drone para sa iyo.

May step-by-step na setup para sa paglipad sa 4G sa [Lumipad nang lampas sa visual range sa 4G](https://docs.uavmatrix.com/fil/guides/bvlos-4g/).

## Tailscale

Gamitin ito para sa sarili mong tailnet, o para sa Fleet Manager VPN sa drone na naka-pair na. Ini-install ng UAVcast-Pro ang Tailscale. Piliin kung paano mag-log in ang drone sa isa sa tatlong tab.

**Web Login**

1. Itakda ang **I-enable ang VPN** sa **Oo** at piliin ang **Tailscale** sa **Mga serbisyo**.
2. Sa **Web Login**, piliin ang **Gumawa ng Login URL**, saka ang **I-authenticate ang device na ito**.
3. Mag-log in sa Tailscale sa bagong tab at aprubahan ang device.
4. Pagbalik sa UAVcast-Pro, magbabago ang status sa **Konektado** at ipapakita ang **IPv4 Address**, **Host name** at **Tailnet**.

**Auth Key**

1. Sa [Tailscale admin console](https://login.tailscale.com/admin/settings/keys), gumawa ng auth key. Gawin itong pre-approved; gawin itong reusable kung maraming drone ang sine-set up mo.
2. Sa UAVcast-Pro, piliin ang **Tailscale**, buksan ang **Auth Key**, idikit ang key (`tskey-auth-…`), at opsyonal na itakda ang **Hostname (Opsyonal)**.
3. Piliin ang **Kumonekta gamit ang Auth Key**.

Gamitin ito para sa mga drone na walang browser sa malapit, o para mag-set up ng maraming drone sa iisang paraan.

**Fleet Manager**

Kung naka-[pair sa Fleet Manager](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/) ang drone at naka-enable ang VPN sa organisasyon mo, piliin ang **Kumonekta sa Fleet Manager VPN**. Maaaring tumagal nang hanggang 30 segundo ang pagkonekta. Ipapakita ng status ang **Nakakonekta sa Fleet Manager**.

Hindi pa naka-pair? Sinasabi ng tab na **Hindi naka-pair sa Fleet Manager** at may link ito sa **Pumunta sa Pairing ng Fleet Manager**.

I-install ang Tailscale sa ground station, mag-log in sa parehong tailnet, at gamitin ang Tailscale IP nito (`100.x.y.z`) bilang destination sa Mga ground station.

Kapag konektado na, pinapatay ng **Patayin ang Interface** ang Tailscale interface nang hindi nalo-logout, ibinabalik ito ng **Buhayin ang Interface**, at inaalis ng **Mag-logout** ang device sa tailnet.

> **Pinapalitan ng Fleet Manager VPN ang sarili mong Tailscale login**
>
> Tumatakbo ang Fleet Manager VPN sa Tailscale na may sariling login server ng Fleet Manager. Kapag kumonekta rito, mao-logout ang drone sa sarili mong tailnet. Kung tumatakbo sa tailnet na iyon ang SSH session mo, puputol ito. Gawin ito mula sa local network.

## ZeroTier

Gamitin ito kung may sarili kang ZeroTier network, halimbawa sa ZeroTier Central o sa sarili mong controller.

### Sumali ang drone sa network

1. Sa UAVcast-Pro, pumunta sa **Virtual Private Network**.
2. Itakda ang **I-enable ang VPN** sa **Oo**.
3. Sa **Services**, piliin ang **ZeroTier**.
4. Idikit ang 16-character na network ID sa **Network ID** at piliin ang **Sumali sa Network**.
5. I-authorize ang drone sa ZeroTier controller mo kung pribado ang network. Ipapakita ng panel na **ZeroTier Network** ang **Konektado** at ang **Device IP**.

Ibig sabihin ng **ACCESS_DENIED** na hindi pa na-authorize ang member.

### Sumali ang ground station sa network

1. I-install ang [ZeroTier One](https://www.zerotier.com/download/) sa computer ng ground station.
2. Sumali sa parehong network ID: sa Windows at macOS mula sa ZeroTier tray o menu-bar icon (**Join New Network**); sa Linux gamit ang `sudo zerotier-cli join <network-id>`.
3. I-authorize ito sa controller mo at tandaan ang IP address na nakuha nito.

Sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/), itakda ang **Destination IP o Host** sa **ZeroTier** IP ng ground station. Dumadaan na ngayon sa VPN ang telemetry at video.

> **Pagpapalit sa pagitan ng Wi-Fi at 4G**
>
> Sinusundan ng ZeroTier at Tailscale ang pinakamahusay na available na network. Puwede kang magsimula sa Wi-Fi sa field, at lilipat ang link sa modem kapag lumabas sa range ang Wi-Fi, nang hindi binabago ang anumang address.

## Sanggunian sa mga setting

| Setting | Default | Mga halaga | Tala |
| --- | --- | --- | --- |
| **I-enable ang VPN** | **Hindi** | **Oo**, **Hindi** |  |
| **Services** | **ZeroTier** | **ZeroTier**, **Tailscale** | Naka-disable hanggang ma-enable ang VPN. |
| **Network ID** (ZeroTier) | walang laman | 16-character na ZeroTier network ID | Mula sa sarili mong ZeroTier controller. |
| **Auth Key** (Tailscale) | walang laman | `tskey-auth-…` |  |
| **Hostname (Opsyonal)** (Tailscale) | system hostname | text | Pangalang makikita sa Tailscale admin console. |

## Pag-troubleshoot

| Sintomas | Suriin |
| --- | --- |
| Nagpapakita ang ZeroTier ng **ACCESS_DENIED** | I-authorize ang member sa ZeroTier controller mo. |
| Konektado, pero walang telemetry sa ground station | Ginagamit pa rin ng destination ang LAN IP. Gamitin ang VPN IP ng ground station, at payagan ang UDP 14550 at 5600 sa firewall nito. |
| *Walang available na impormasyon ng VPN* | Naka-disable ang VPN o hindi tumatakbo ang serbisyo. Suriin ang **I-enable ang VPN** at ang **Mga Action Log**. |
| Ipinapakita ng Tailscale web login ang *No Authentication URL* | Gamitin ang tab na **Auth Key** sa halip. |

Lumalabas ang mga interface sa [Mga network](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/networks/) bilang `zt…` (ZeroTier) o `tailscale0`, may markang **VPN**.

Hindi pa rin gumagana? Tingnan ang [Konektado ang VPN pero hindi maabot ang drone](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/
