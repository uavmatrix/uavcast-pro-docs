# Nätverk

> Se alla nätverksgränssnitt på drönaren och välj om Wi-Fi eller 4G/LTE-modemet bär trafiken, så att länken stannar på mobilnätet när du flyger utanför Wi-Fi-räckvidden.

Sidan Nätverk visar alla nätverksgränssnitt på drönaren (Ethernet, Wi-Fi, modem, VPN) och vilket som är standardrutten. Här väljer du också om Wi-Fi eller mobilmodemet ska föredras när båda är anslutna. Öppna **Nätverk** i sidofältet.

![Nätverkssidan med sammanfattningskort, Nätverksprioritet satt till Auto och gränssnittstabellen med eth0 och wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Nätverk med Auto (systemstandard) aktivt och Wi-Fi som standardrutt.*

## Välj nätverksprioritet

När Wi-Fi och modemet är anslutna båda skickar Linux trafiken via det med lägst ruttmetrik. **Nätverksprioritet** ställer in metrikerna åt dig:

| Alternativ | Använd när | Effekt |
| --- | --- | --- |
| **WiFi-prioritet (inomhusläge)** | På bänken eller hemma, för att spara mobildata. | Wi-Fi-metrik 100, modem-metrik 600. |
| **Modemprioritet (utomhusläge)** | Före varje flygning över mobilnät. | Modem-metrik 100, Wi-Fi-metrik 600. |
| **Auto (systemstandard)** | Du vill inte att UAVcast-Pro ändrar något. | NetworkManagers egna metriker. |

> **Byt till Modemprioritet före start**
>
> Om drönaren startar med WiFi-prioritet stannar länken på Wi-Fi tills Wi-Fi förloras, och måste då växla över till modemet i luften. Det ger ett avbrott i telemetrin och videon. Välj **Modemprioritet (utomhusläge)** på marken.

Ändringen gäller för de aktiva anslutningarna utan att de startas om (*Tillämpar ändringar...*).

> **Vilka anslutningar som ändras**
>
> Wi-Fi-metriken sätts på NetworkManager-anslutningen med namnet `preconfigured`, som är namnet Raspberry Pi Imager ger Wi-Fi-nätverket du anger när du skriver kortet. Wi-Fi som ställts in på något annat sätt behåller sin egen metrik, och Ethernet ändras aldrig.

## Gränssnittsinformation

Sammanfattningskorten visar **Aktiva gränssnitt**, **Standard-gateway** (och gränssnittet den går genom) och **Totalt antal gränssnitt**. **Nätverksgränssnitt** listar varje gränssnitt med **Namn**, **IP-adress**, **Gateway**, **Status** (**Aktivt**, **Inaktivt**, **VPN**), **Hastighet**, **Typ** och vilket som är **Standard**.

Vanliga gränssnittsnamn:

| Namn | Vad det är |
| --- | --- |
| `eth0`, `end0` | Kabelansluten Ethernet |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Traditionellt modem |
| `usb0`, `eth1` | HiLink-modem |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/networks/
