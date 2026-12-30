# Injektorer

> Brug UAVcast-Pro-injektorer til at skubbe sensoraflæsninger fra scripts, Arduinoer eller LTE-modemmet ind i MAVLink-streamen over HTTP, UDP eller seriel, så QGC og Mission Planner kan se dem.

En injektor sender data fra uden for UAVcast-Pro, for eksempel et Python-script, en Arduino eller en sensor på netværket, ind i MAVLink-streamen som `NAMED_VALUE_FLOAT`-meddelelser (eller `NAMED_VALUE_INT`). Hver tilsluttet jordstation modtager værdierne som almindelig telemetri: Mission Planner viser dem på fanen **Status**, og QGroundControl i MAVLink Inspector. De vises også automatisk i [Datastrømme](https://docs.uavmatrix.com/da/uavcast-pro/data-streams/)-dashboards. Åbn **Flycontroller → Injektorer**.

Typiske anvendelser: stråling-, gas- eller vejrsensorer på companion-computeren, LTE-signalværdier (RSRP, SINR) til overvågning af forbindelsen, eller værdier, dine egne scripts beregner.

## Vælg en transport

| Type | Sådan kommer data ind | Bedst til |
| --- | --- | --- |
| **HTTP** | POST af JSON til en unik URL med en hemmelig token | Nemmest. Alt, der kan lave en HTTP-forespørgsel. |
| **UDP** | Pakker til en port på dronen, som `NAME=VALUE`-linjer eller JSON | Lavest overhead, betroede lokale netværk. Ingen godkendelse. |
| **Seriel** | Linjer, der læses fra en `/dev/tty*`-enhed | Hårdt tilsluttede sensorer, for eksempel en Arduino over USB. |

Typen kan ikke ændres, når du har oprettet injektoren.

## Opret en injektor

1. Gå til **Flycontroller → Injektorer**, og vælg **Tilføj injektor**.
2. Skriv et **Navn** (vises kun i grænsefladen), og vælg **Inputtype**.
3. Lad **MAVLink sysid** stå på `1`, så værdierne hører til samme køretøj som flycontrolleren, og lad **MAVLink compid** stå på `194` (brugernyttelast), medmindre du har brug for noget andet.
4. Valgfrit: Sæt et **Navnepræfiks**, for eksempel `BAL_`, så `RAD1` sendes som `BAL_RAD1`.
5. Ved UDP eller Seriel udfylder du indstillingerne for lytteren. Vælg derefter **Opret**.
6. Vælg **Send testsignal** på injektorens kort for at sende en værdi og kontrollere den i din jordstation.

![Fanen Injektorer med Ingen injektorer endnu, typiske anvendelser, transporterne HTTP, UDP og Seriel og knappen Tilføj injektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Flycontroller → Injektorer før den første injektor: typiske anvendelser og de tre transporter.*

## Send data

**HTTP**

Når du har oprettet en HTTP-injektor, viser dens kort **HTTP-endpoint**. URL'en har formen `http://<drone-ip>/api/inject/<token>` og går gennem den normale port til webgrænsefladen. **Kopiér URL** kopierer den.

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

Svaret tæller, hvad der skete: `{"accepted":2,"rateLimited":0,"rejected":0}`. Tokenen er den eneste beskyttelse. Hvis den lækker, vælg **Roter token**, og opdater din klient.

**UDP**

Injektoren lytter på **Port** `14600` og **Bindeadresse** `0.0.0.0` (alle grænseflader) som standard. Brug `127.0.0.1`, hvis afsenderen kører på dronen selv.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Seriel**

Injektoren læser linjer, der slutter med et linjeskift, fra **Enhedssti** (standard `/dev/ttyUSB0`) med **Baudrate** (standard `115200`). Hver linje er én prøve: `NAME=VALUE` for Key=Value-protokollen eller et JSON-objekt. Den genforbinder af sig selv, hvis enheden tages ud.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **MAVLink-navne er 10 tegn**
>
> `NAMED_VALUE_FLOAT`-navne er begrænset til 10 tegn, inklusive præfikset. Hold præfikset kort (op til 8 tegn), og hold navnene kompakte.

## Oversigt over indstillinger

| Indstilling | Standard | Værdier | Noter |
| --- | --- | --- | --- |
| **Navn** | tom | tekst | Kun en etiket i grænsefladen. |
| **Inputtype** | **HTTP** | **HTTP**, **UDP**, **Seriel** | Fast efter oprettelse. |
| **Aktiveret** | Til | Til, fra | Fra beholder konfigurationen, men stopper lytteren. |
| **MAVLink sysid** | `1` | 1–255 | Samme sysid som flycontrolleren, så værdierne hører til det køretøj. |
| **MAVLink compid** | `194` | 0–255 | 194 bruges ofte til sensorer i nyttelasten. |
| **Navnepræfiks** | tom | op til 8 ASCII-tegn | Sættes foran hvert signalnavn. |
| **Hastighedsgrænse (Hz pr. signal)** | `10` | prøver pr. sekund | Ekstra prøver bliver kasseret og talt som **Hastighedsbegrænset**. Beskytter forbindelsen mod en afsender, der kører løbsk. |
| **Protokol** (UDP, Seriel) | **Key=Value (linjeopdelt)** | **Key=Value (linjeopdelt)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Bindeadresse** (UDP) | `0.0.0.0` | IP-adresse | `127.0.0.1` accepterer kun lokale afsendere. |
| **Enhedssti** (Seriel) | `/dev/ttyUSB0` | enhedssti | Kør `ls /dev/tty*` for at finde den. |
| **Baudrate** (Seriel) | `115200` |  | Skal matche afsenderen. |

Hvert kort viser tællerne **Accepteret**, **Hastighedsbegrænset** og **Afvist**, så du kan se, om data kommer ind, og om de er gyldige.

Injektorerne kører inde i UAVcast-Pro-tjenesterne og starter ved opstart, så værdierne fortsat flyder, uden at webgrænsefladen er åben.

Source: https://docs.uavmatrix.com/da/uavcast-pro/flight-controller/injectors/
