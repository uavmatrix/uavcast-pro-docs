# Injektorer

> Använd UAVcast-Pro-injektorer för att skicka sensoravläsningar från skript, Arduinos eller LTE-modemet till MAVLink-strömmen över HTTP, UDP eller seriell port, så att QGC och Mission Planner visar dem.

En injektor matar in data utifrån i UAVcast-Pro, till exempel från ett Python-skript, en Arduino eller en sensor i nätverket, i MAVLink-strömmen som `NAMED_VALUE_FLOAT`-meddelanden (eller `NAMED_VALUE_INT`). Varje ansluten markstation tar emot värdena som vanlig telemetri: Mission Planner visar dem på fliken **Status** och QGroundControl i MAVLink Inspector. De visas också automatiskt i [Dataströmmar](https://docs.uavmatrix.com/sv/uavcast-pro/data-streams/)-paneler. Öppna **Flygkontroller → Injektorer**.

Typiska användningsområden: strålnings-, gas- eller vädersensorer på följdatorn, LTE-signalvärden (RSRP, SINR) för övervakning av länken, eller värden som dina egna skript beräknar.

## Välj en överföringsmetod

| Typ | Så kommer data in | Bäst för |
| --- | --- | --- |
| **HTTP** | POST av JSON till en unik URL med en hemlig token | Enklast. Allt som kan göra en HTTP-förfrågan. |
| **UDP** | Paket till en port på drönaren, som `NAME=VALUE`-rader eller JSON | Minst extra belastning, betrodda lokala nätverk. Ingen autentisering. |
| **Seriell** | Rader som läses från en `/dev/tty*`-enhet | Kabelanslutna sensorer, till exempel en Arduino över USB. |

Typen kan inte ändras när du har skapat injektorn.

## Skapa en injektor

1. Gå till **Flygkontroller → Injektorer** och välj **Lägg till injektor**.
2. Ange ett **Namn** (visas bara i gränssnittet) och välj **Indatatyp**.
3. Låt **MAVLink sysid** vara `1` så att värdena hör till samma farkost som flygkontrollen, och **MAVLink compid** vara `194` (användarens nyttolast) om du inte behöver något annat.
4. Valfritt: ange ett **Namnprefix**, till exempel `BAL_`, så skickas `RAD1` som `BAL_RAD1`.
5. För UDP eller seriell port fyller du i inställningarna för lyssnaren. Välj sedan **Skapa**.
6. Välj **Skicka testsignal** på injektorns kort för att skicka ett värde och kontrollera det i din markstation.

![Fliken Injektorer med Inga injektorer ännu, vanliga användningsområden, överföringsmetoderna HTTP, UDP och Seriell samt knappen Lägg till injektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Flygkontroller → Injektorer före den första injektorn: vanliga användningsområden och de tre överföringsmetoderna.*

## Skicka data

**HTTP**

När du har skapat en HTTP-injektor visar dess kort **HTTP-slutpunkt**. URL:en har formen `http://<drone-ip>/api/inject/<token>` och går via den vanliga porten för webbgränssnittet. **Kopiera URL** kopierar den.

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"name":"RAD1","value":0.077}'
```

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"samples":[{"name":"TEMP","value":21.4},{"name":"HUM","value":48}]}'
```

Svaret räknar vad som hände: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token är det enda skyddet. Om den läcker väljer du **Byt token** och uppdaterar din klient.

**UDP**

Injektorn lyssnar som standard på **Port** `14600` och **Bindningsadress** `0.0.0.0` (alla gränssnitt). Använd `127.0.0.1` om avsändaren körs på drönaren själv.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Seriell**

Injektorn läser rader som avslutas med radbrytning från **Enhetssökväg** (standard `/dev/ttyUSB0`) vid **Baudrate** (standard `115200`). Varje rad är ett mätvärde: `NAME=VALUE` för Key=Value-protokollet, eller ett JSON-objekt. Den ansluter om av sig själv om enheten kopplas bort.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **MAVLink-namn är 10 tecken**
>
> Namn i `NAMED_VALUE_FLOAT` är begränsade till 10 tecken, inklusive prefixet. Håll prefixet kort (högst 8 tecken) och namnen korta.

## Inställningsreferens

| Inställning | Standard | Värden | Kommentar |
| --- | --- | --- | --- |
| **Namn** | tomt | text | Etikett bara i gränssnittet. |
| **Indatatyp** | **HTTP** | **HTTP**, **UDP**, **Seriell** | Låst efter skapandet. |
| **Aktiverad** | På | På, av | Av behåller konfigurationen men stoppar lyssnaren. |
| **MAVLink sysid** | `1` | 1–255 | Samma som flygkontrollen. Grupperar värdena med den farkosten. |
| **MAVLink compid** | `194` | 0–255 | 194 är vanligt för sensorer i användarens nyttolast. |
| **Namnprefix** | tomt | högst 8 ASCII-tecken | Läggs före varje signalnamn. |
| **Hastighetsgräns (Hz per signal)** | `10` | mätvärden per sekund | Extra mätvärden släpps och räknas som **Hastighetsbegränsade**. Skyddar länken från en avsändare som har spårat ur. |
| **Protokoll** (UDP, seriell) | **Key=Value (radavgränsad)** | **Key=Value (radavgränsad)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Bindningsadress** (UDP) | `0.0.0.0` | IP-adress | `127.0.0.1` tar bara emot lokala avsändare. |
| **Enhetssökväg** (seriell) | `/dev/ttyUSB0` | enhetssökväg | Kör `ls /dev/tty*` för att hitta den. |
| **Baudrate** (seriell) | `115200` |  | Måste matcha avsändaren. |

Varje kort visar räknarna **Godkända**, **Hastighetsbegränsade** och **Avvisade**, så att du ser om data kommer in och om den är giltig.

Injektorer körs inne i UAVcast-Pro-tjänsterna och startar vid uppstart. Värdena fortsätter alltså att flöda utan att webbgränssnittet är öppet.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/injectors/
