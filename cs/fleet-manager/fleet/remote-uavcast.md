# Otevření UAVcast-Pro na dálku

> Otevřete nastavení UAVcast-Pro na dronu odkudkoli přes Fleet Manager, buď přes vestavěný proxy server bez VPN, nebo přímo přes VPN vaší organizace.

Nastavení UAVcast-Pro na dronu (kameru, modem, pozemní stanice a další) můžete měnit i tehdy, když nejste ve stejné síti jako dron. Na [stránce dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/) mají karty **Aplikace UAVcast** dvě tlačítka:

| Tlačítko | Jak se připojuje | K čemu slouží |
| --- | --- | --- |
| **Otevřít přes proxy** | Přes šifrované spojení z Fleet Manageru k dronu. Funguje u každého online dronu, VPN není potřeba. | Změny nastavení a základní správa. |
| **Otevřít přes VPN** | Otevře přímo `http://<drone VPN address>`. Zobrazí se jen tehdy, když je dron ve VPN vaší organizace, a váš počítač musí být také ve VPN. | Všechno včetně živé letové mapy a telemetrie. |

Proxy je určena pro vlastníky a správce. Fleet Manager ji pozorovatelům odmítne s hlášením **Přístup odepřen. K UAVcast na dálku mají přístup jen správci.**

## Otevřít přes proxy

1. Na stránce dronu vyberte **Otevřít přes proxy**.
2. Přečtěte si dialog **Vzdálený přístup k UAVcast přes proxy** a vyberte **Pokračovat**.
3. UAVcast-Pro se otevře v nové záložce na stránce **Aplikace**. Přihlaste se uživatelem UAVcast-Pro na dronu: proxy nepředává vaše přihlášení do Fleet Manageru. (Dron, který zatím nemá žádné uživatele UAVcast-Pro, se otevře bez přihlášení.)

![Dialog Vzdálený přístup k UAVcast přes proxy se seznamem nedostupných funkcí](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialog Vzdálený přístup k UAVcast přes proxy s hlášením Funkce WebSocket nejsou dostupné: živá telemetrie, stav spojení MAVLink a letová mapa.*

Proxy přenáší běžné požadavky na stránky, ne živá spojení. **Funkce WebSocket nejsou dostupné** znamená, že tyto funkce přes ni nefungují:

- živá telemetrie a aktualizace v reálném čase
- stav spojení MAVLink
- letová mapa

Každý požadavek má na dokončení 30 sekund. Při pomalém spojení se velké stránky mohou zastavit s hlášením **Vypršel časový limit požadavku. UAVcast může být nedostupný.** Pokud je dron offline, uvidíte **Dron je offline. Rozhraní UAVcast není dostupné.**

> **Pozor na nastavení sítě přes proxy**
>
> Proxy běží přes vlastní internetové připojení dronu. Pokud změníte modem, prioritu sítí nebo nastavení VPN a dron ztratí internet, proxy přestane fungovat spolu s ním a k opravě budete potřebovat místní přístup.

## Otevřít přes VPN

Připojte počítač k VPN organizace stejně jako pozemní stanici (viz [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/)). Potom **Otevřít přes VPN** otevře rozhraní dronu přímo, se všemi živými funkcemi. Pro cokoli víc než změnu jednoho nastavení je to lepší volba.

Source: https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-uavcast/
