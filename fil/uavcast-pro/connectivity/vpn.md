# VPN

> Ilagay ang drone at ground station sa iisang pribadong network gamit ang sarili mong Tailscale o ZeroTier network, para gumana ang telemetry at video sa 4G/LTE.

Sa 4G/LTE, nakakakuha ang drone ng address mula sa mobile operator na hindi maaabot ng ground station mo. Inaayos ito ng VPN: sumasali ang drone at ang ground station sa iisang pribadong network at nakakakuha ng nakapirming address doon, saan man sila naroroon at anumang network ang gamit nila. Buksan ang **Virtual Private Network** sa sidebar.

Sumasali ang UAVcast-Pro sa sarili mong **Tailscale** tailnet o **ZeroTier** network. Piliin ang gamit mo na, o ang pinakamadaling i-set up para sa team mo.

![Page ng Virtual Private Network na naka-enable ang VPN, napili ang Tailscale, at ang VPN Information na nagpapakitang Hindi konektado](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtual Private Network na may napiling Tailscale sa drone na hindi pa naka-login.*

> **Hindi na nagpapatakbo ng sarili nitong VPN ang Fleet Manager**
>
> Ipinapakita ng Fleet Manager ang mga drone mo sa live na mapa at kinokontrol ang mga ito sa sarili nilang naka-encrypt na koneksyon, nang walang VPN na kailangang i-set up. Ang VPN sa pahinang ito ay para lang sa direktang pagpapadala ng telemetry at video papunta sa ground station gaya ng QGroundControl o Mission Planner. Para lumipad ng naka-pair na drone mula sa ground station, tingnan ang [Ikonekta ang ground station sa Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).

## Alin ang dapat kong gamitin?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Account | Sarili mong Tailscale account | Sarili mong ZeroTier network (ikaw ang namamahala) |
| I-set up sa drone | Mag-log in gamit ang browser link o auth key | Idikit ang network ID |
| Mga ground station | Sumali sa tailnet mo | Sumali sa network mo |
| Pinakamainam para sa | Mga team na gumagamit na ng Tailscale | Mga team na gumagamit na ng ZeroTier |

Isang VPN lang sa isang pagkakataon ang puwedeng salihan ng drone sa pamamagitan ng pahinang ito.

> **Itinitigil na ang UAVnet**
>
> Ang UAVnet, ang hosted ZeroTier controller ng UAVmatrix sa uavnet.uavmatrix.com, ay itinitigil na. Kung gumagamit ng UAVnet network ang mga drone mo, ilipat ang mga ito sa sarili mong Tailscale o ZeroTier network. Ang button na **Buksan ang UAVNet Controller** sa pahinang ito ay magbubukas ng UAVnet.

## Tailscale

Ini-install ng UAVcast-Pro ang Tailscale. Piliin kung paano mag-log in ang drone sa isa sa dalawang tab.

**Web Login**

1. Itakda ang **Enable VPN** sa **Yes** at piliin ang **Tailscale** sa **Services**.
2. Sa **Web Login**, piliin ang **Generate Login URL**, saka ang **Authenticate this device**.
3. Mag-log in sa Tailscale sa bagong tab at aprubahan ang device.
4. Pagbalik sa UAVcast-Pro, magbabago ang status sa **Connected** at ipapakita ang **IPv4 Address**, **Host Name** at **Tailnet**.

**Auth Key**

1. Sa [Tailscale admin console](https://login.tailscale.com/admin/settings/keys), gumawa ng auth key. Gawin itong pre-approved; gawin itong reusable kung maraming drone ang sine-set up mo.
2. Sa UAVcast-Pro, piliin ang **Tailscale**, buksan ang **Auth Key**, idikit ang key (`tskey-auth-…`), at opsyonal na itakda ang **Hostname (Optional)**.
3. Piliin ang **Connect with Auth Key**.

Gamitin ito para sa mga drone na walang browser sa malapit, o para mag-set up ng maraming drone sa iisang paraan.

I-install ang Tailscale sa ground station, mag-log in sa parehong tailnet, at gamitin ang Tailscale IP nito (`100.x.y.z`) bilang destination sa Mga ground station.

Kapag konektado na, pinapatay ng **Interface Down** ang Tailscale interface nang hindi nalo-logout, ibinabalik ito ng **Interface Up**, at inaalis ng **Logout** ang device sa tailnet.

## ZeroTier

Gamitin ito kung may sarili kang ZeroTier network, halimbawa sa ZeroTier Central o sa sarili mong controller.

### Sumali ang drone sa network

1. Sa UAVcast-Pro, pumunta sa **Virtual Private Network**.
2. Itakda ang **Enable VPN** sa **Yes**.
3. Sa **Services**, piliin ang **ZeroTier**.
4. Idikit ang 16-character na network ID sa **Network ID** at piliin ang **Join Network**.
5. I-authorize ang drone sa ZeroTier controller mo kung pribado ang network. Ipapakita ng panel na **ZeroTier Network** ang **Connected** at ang **Device IP**.

Ibig sabihin ng **ACCESS_DENIED** na hindi pa na-authorize ang member.

### Sumali ang ground station sa network

1. I-install ang [ZeroTier One](https://www.zerotier.com/download/) sa computer ng ground station.
2. Sumali sa parehong network ID: sa Windows at macOS mula sa ZeroTier tray o menu-bar icon (**Join New Network**); sa Linux gamit ang `sudo zerotier-cli join <network-id>`.
3. I-authorize ito sa controller mo at tandaan ang IP address na nakuha nito.

Sa [Ground Control Stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/), itakda ang **Destination IP or Host** sa **ZeroTier** IP ng ground station. Dumadaan na ngayon sa VPN ang telemetry at video.

> **Pagpapalit sa pagitan ng Wi-Fi at 4G**
>
> Sinusundan ng ZeroTier at Tailscale ang pinakamahusay na available na network. Puwede kang magsimula sa Wi-Fi sa field, at lilipat ang link sa modem kapag lumabas sa range ang Wi-Fi, nang hindi binabago ang anumang address.

## Sanggunian sa mga setting

| Setting | Default | Mga halaga | Tala |
| --- | --- | --- | --- |
| **Enable VPN** | **No** | **Yes**, **No** |  |
| **Services** | **ZeroTier** | **ZeroTier**, **Tailscale** | Naka-disable hanggang ma-enable ang VPN. |
| **Network ID** (ZeroTier) | walang laman | 16-character na ZeroTier network ID | Mula sa sarili mong ZeroTier controller. |
| **Auth Key** (Tailscale) | walang laman | `tskey-auth-…` |  |
| **Hostname (Optional)** (Tailscale) | system hostname | text | Pangalang makikita sa Tailscale admin console. |

## Pag-troubleshoot

| Sintomas | Suriin |
| --- | --- |
| Nagpapakita ang ZeroTier ng **ACCESS_DENIED** | I-authorize ang member sa ZeroTier controller mo. |
| Konektado, pero walang telemetry sa ground station | Ginagamit pa rin ng destination ang LAN IP. Gamitin ang VPN IP ng ground station, at payagan ang UDP 14550 at 5600 sa firewall nito. |
| *No VPN Information Available* | Naka-disable ang VPN o hindi tumatakbo ang serbisyo. Suriin ang **Enable VPN** at ang **Action Logs**. |
| Ipinapakita ng Tailscale web login ang *No Authentication URL* | Gamitin ang tab na **Auth Key** sa halip. |

Lumalabas ang mga interface sa [Mga network](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/networks/) bilang `zt…` (ZeroTier) o `tailscale0`, may markang **VPN**.

Hindi pa rin gumagana? Tingnan ang [Konektado ang VPN pero hindi maabot ang drone](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/
