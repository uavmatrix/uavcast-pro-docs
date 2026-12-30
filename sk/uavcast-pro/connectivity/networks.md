# Siete

> Pozrite si každé sieťové rozhranie dronu a vyberte, či prenos nesie Wi-Fi alebo 4G/LTE modem. Spojenie tak zostane na mobilnej sieti, keď odletíte mimo dosahu Wi-Fi.

Stránka Siete zobrazuje všetky sieťové rozhrania dronu (Ethernet, Wi-Fi, modem, VPN) a to, ktoré z nich je predvolenou trasou. Tu tiež vyberiete, či sa uprednostní Wi-Fi alebo mobilný modem, keď sú pripojené obe. Na bočnom paneli otvorte **Siete**.

![Stránka Siete so sumárnymi kartami, Priorita siete nastavená na Auto a tabuľkou rozhraní so zoznamom eth0 a wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Siete s aktívnym Auto (predvolené systémom) a Wi-Fi ako predvolenou trasou.*

## Výber priority siete

Keď sú pripojené Wi-Fi aj modem, Linux posiela prenos cez to rozhranie, ktoré má najnižšiu metriku trasy. **Priorita siete** tieto metriky nastaví za vás:

| Možnosť | Použite, keď | Efekt |
| --- | --- | --- |
| **Priorita WiFi (vnútorný režim)** | Na stole alebo doma, aby ste ušetrili mobilné dáta. | Metrika Wi-Fi 100, metrika modemu 600. |
| **Priorita modemu (vonkajší režim)** | Pred každým letom cez mobilnú sieť. | Metrika modemu 100, metrika Wi-Fi 600. |
| **Auto (predvolené systémom)** | Nechcete, aby UAVcast-Pro niečo menil. | Vlastné metriky NetworkManagera. |

> **Pred vzletom prepnite na prioritu modemu**
>
> Ak dron vzlietne s prioritou Wi-Fi, spojenie zostane na Wi-Fi, kým sa Wi-Fi nestratí. Potom sa musí vo vzduchu prepnúť na modem, čo spôsobí medzeru v telemetrii a videu. Na zemi vyberte **Priorita modemu (vonkajší režim)**.

Zmena sa použije na aktívne spojenia bez ich reštartu (*Uplatňujú sa zmeny…*).

> **Ktoré spojenia sa menia**
>
> Metrika Wi-Fi sa nastavuje na spojení NetworkManagera s názvom `preconfigured`. Tento názov dá Raspberry Pi Imager Wi-Fi sieti, ktorú zadáte pri zapisovaní obrazu. Wi-Fi nastavené iným spôsobom si zachová vlastnú metriku a Ethernet sa nikdy nemení.

## Informácie o rozhraniach

Sumárne karty zobrazujú **Aktívne rozhrania**, **Predvolenú bránu** (a rozhranie, cez ktoré vedie) a **Rozhrania celkom**. **Sieťové rozhrania** uvádzajú každé rozhranie s **Názvom**, **IP adresou**, **Bránou**, **Stavom** (**Aktívne**, **Neaktívne**, **VPN**), **Rýchlosťou**, **Typom** a tým, ktoré je **Predvolené**.

Bežné názvy rozhraní:

| Názov | Čo je |
| --- | --- |
| `eth0`, `end0` | Káblový Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Tradičný modem |
| `usb0`, `eth1` | Modem HiLink |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/networks/
