# Sítě

> Zobrazte všechna síťová rozhraní dronu a vyberte, zda provoz nese Wi-Fi, nebo 4G/LTE modem, aby spojení zůstalo na mobilní síti, když vyletíte mimo dosah Wi-Fi.

Stránka Sítě zobrazuje všechna síťová rozhraní dronu (Ethernet, Wi-Fi, modem, VPN) a to, které z nich je výchozí trasa. Také tu vyberete, zda má přednost Wi-Fi, nebo mobilní modem, když jsou připojené oba. V bočním panelu otevřete **Sítě**.

![Stránka Sítě se souhrnnými kartami, Prioritou sítí nastavenou na Auto (výchozí nastavení systému) a tabulkou rozhraní s eth0 a wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Sítě s aktivní volbou Auto (výchozí nastavení systému) a Wi-Fi jako výchozí trasou.*

## Výběr priority sítě

Když jsou připojené Wi-Fi i modem, Linux posílá provoz tím, který má nejnižší metriku trasy. **Priorita sítí** tyto metriky nastaví za vás:

| Volba | Použijte, když | Účinek |
| --- | --- | --- |
| **Priorita WiFi (vnitřní režim)** | Na dílně nebo doma, abyste šetřili mobilní data. | Metrika Wi-Fi 100, metrika modemu 600. |
| **Priorita modemu (venkovní režim)** | Před každým letem s mobilní sítí. | Metrika modemu 100, metrika Wi-Fi 600. |
| **Auto (výchozí nastavení systému)** | Nechcete, aby UAVcast-Pro cokoli měnil. | Vlastní metriky NetworkManageru. |

> **Před vzletem přepněte na prioritu modemu**
>
> Pokud dron vzlétne s prioritou Wi-Fi, spojení zůstane na Wi-Fi, dokud se Wi-Fi neztratí, a pak musí ve vzduchu přejít na modem. To způsobí výpadek telemetrie a videa. Na zemi vyberte **Priorita modemu (venkovní režim)**.

Změna se použije na aktivní spojení bez jejich restartu (*Používají se změny...*).

> **Které spojení se mění**
>
> Metrika Wi-Fi se nastavuje na spojení NetworkManageru s názvem `preconfigured`. Tak se jmenuje Wi-Fi, kterou zadáte při zápisu obrazu pomocí Raspberry Pi Imager. Wi-Fi nastavená jiným způsobem si zachová vlastní metriku a Ethernet se nikdy nemění.

## Informace o rozhraních

Souhrnné karty ukazují **Aktivní rozhraní**, **Výchozí bránu** (a rozhraní, kterým vede) a **Rozhraní celkem**. **Síťová rozhraní** vypisují každé rozhraní s **Název**, **IP adresa**, **Brána**, **Stav** (**Aktivní**, **Neaktivní**, **VPN**), **Rychlost**, **Typ** a tím, které je **Výchozí**.

Běžné názvy rozhraní:

| Název | Co to je |
| --- | --- |
| `eth0`, `end0` | Kabelový Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Klasický modem |
| `usb0`, `eth1` | Modem HiLink |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/networks/
