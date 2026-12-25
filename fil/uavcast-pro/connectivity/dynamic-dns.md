# Dynamic DNS

> Panatilihing nakaturo ang hostname sa nagbabagong public IP ng drone gamit ang UAVcast-Pro Dynamic DNS (No-IP, DynDNS, DuckDNS o generic URL), at kung kailan mas mabuting gumamit ng VPN.

Pinapanatili ng Dynamic DNS na nakaturo ang isang hostname, gaya ng `mydrone.ddns.net`, sa kasalukuyang public IP address ng drone. Sinusuri ng UAVcast-Pro ang public IP tuwing 5 minuto at ina-update ang DNS provider mo kapag nagbago ito. Buksan ang **Dynamic DNS** sa sidebar.

> **Karamihan sa cellular link ay nangangailangan ng VPN**
>
> Gumagana lang ang Dynamic DNS kung kayang tumanggap ng papasok na koneksyon ang public IP ng drone. Karamihan sa mobile operator ay naglalagay ng SIM card sa likod ng carrier-grade NAT, kaya ang operator ang may-ari ng public IP, hindi ang drone mo. Gumamit ng [VPN](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/) maliban kung ang SIM mo ay may public IP address (madalas tinatawag na "static" o "M2M").

Hindi binabago ng Dynamic DNS kung saan ipinapadala ng UAVcast-Pro ang telemetry at video: palaging napupunta ang mga ito sa mga IP address sa [Mga ground station](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/). Para ito sa pag-abot sa web interface o SSH ng drone mula sa labas.

## I-set up ito

1. Gumawa ng hostname sa DNS provider mo (No-IP, DynDNS o DuckDNS).
2. Sa UAVcast-Pro, pumunta sa **Dynamic DNS**. Itakda ang **I-enable ang Dynamic DNS?** sa **Oo**.
3. Piliin ang **DNS System** mo.
4. Ilagay ang username ng account mo (may label na **Configuration ng Dynamic DNS** ang field), ang **Password** mo, at ang hostname sa **Alias**. Para sa DuckDNS, ilagay ang token mo sa username field at kahit ano sa **Password** (kailangan ito ng form, binabalewala ito ng DuckDNS). Nase-save ang mga field kapag umalis ka sa bawat isa.
5. Piliin ang **Kumonekta** para simulan ang updater. Agad nitong ipinapadala ang kasalukuyang IP at pagkatapos ay sinusuri ito tuwing 5 minuto. Pinapatigil ng **Idiskonekta** ang updater.

![Dynamic DNS Manager na nakatakda ang Enable Dynamic DNS sa No, walang laman ang username, password at alias field, at DNS System na noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Dynamic DNS Manager bago ito i-enable.*

## Sanggunian sa mga setting

| Setting | Default | Mga halaga | Tala |
| --- | --- | --- | --- |
| **I-enable ang Dynamic DNS?** | **Hindi** | **Oo**, **Hindi** |  |
| **DNS System** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Generic** |  |
| **DNS URL** | walang laman | update URL | Para lang sa **Generic**. Ang DynDNS-compatible na update URL ng provider. |
| **Configuration ng Dynamic DNS** (username) | walang laman |  | Username ng DNS account mo, o token mo para sa DuckDNS. Kakaiba ang label ng UI sa field na ito; username ito. |
| **Password** | walang laman |  | Password ng DNS account mo. Kailangan ng form; binabalewala para sa DuckDNS. |
| **Alias** | walang laman | hostname | Ang hostname na ia-update, halimbawa `mydrone.ddns.net`. |
| Update interval | 5 minuto | nakapirmi |  |

Ipinapakita ng **Dynamic DNS** row sa [Dashboard](https://docs.uavmatrix.com/fil/uavcast-pro/dashboard/) kung tumatakbo ang updater. Ipinapakita ng **Mga Action Log** ang bawat update at ang sagot ng provider.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/dynamic-dns/
