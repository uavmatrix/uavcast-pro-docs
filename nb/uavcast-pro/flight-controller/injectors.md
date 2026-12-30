# Injektorer

> Bruk UAVcast-Pro-injektorer til å sende sensoravlesninger fra skript, Arduinoer eller LTE-modemet inn i MAVLink-strømmen over HTTP, UDP eller serielt, slik at QGC og Mission Planner ser dem.

En injektor mater data fra utenfor UAVcast-Pro, for eksempel et Python-skript, en Arduino eller en sensor på nettverket, inn i MAVLink-strømmen som `NAMED_VALUE_FLOAT`- (eller `NAMED_VALUE_INT`-) meldinger. Hver tilkoblede bakkestasjon mottar verdiene som vanlig telemetri: Mission Planner viser dem på fanen **Status**, og QGroundControl viser dem i MAVLink-inspektøren. De vises også automatisk i [Datastrømmer](https://docs.uavmatrix.com/nb/uavcast-pro/data-streams/)-dashbord. Åpne **Flykontroller → Injektorer**.

Typiske bruksområder: stråling-, gass- eller værsensorer på følgedatamaskinen, LTE-signalverdier (RSRP, SINR) for overvåking av forbindelsen, eller verdier dine egne skript beregner.

## Velg en overføringsmetode

| Type | Slik kommer data inn | Passer best til |
| --- | --- | --- |
| **HTTP** | POST av JSON til en unik URL med en hemmelig token | Enklest. Alt som kan sende en HTTP-forespørsel. |
| **UDP** | Pakker til en port på dronen, som `NAME=VALUE`-linjer eller JSON | Lavest overhead, og best på pålitelige lokale nettverk. Ingen autentisering. |
| **Seriell** | Linjer som leses fra en `/dev/tty*`-enhet | Kablede sensorer, for eksempel en Arduino over USB. |

Typen kan ikke endres etter at du har laget injektoren.

## Lag en injektor

1. Gå til **Flykontroller → Injektorer** og velg **Legg til injektor**.
2. Skriv inn et **Navn** (vises bare i grensesnittet), og velg **Inndatatype**.
3. Behold **MAVLink sysid** `1`, slik at verdiene hører til samme fartøy som flykontrolleren, og **MAVLink compid** `194` (brukernyttelast), med mindre du trenger noe annet.
4. Valgfritt: sett et **Navneprefiks**, for eksempel `BAL_`, slik at `RAD1` sendes som `BAL_RAD1`.
5. For UDP eller Seriell fyller du inn innstillingene for lytteren. Velg deretter **Opprett**.
6. Velg **Send testsignal** på injektorens kort for å sende en verdi og sjekke den i bakkestasjonen din.

![Fanen for injektorer med Ingen injektorer ennå, typiske bruksområder, transportene HTTP, UDP og Seriell og knappen Legg til injektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Flykontroller → Injektorer før den første injektoren: typiske bruksområder og de tre overføringsmetodene.*

## Send data

**HTTP**

Etter at du har laget en HTTP-injektor, viser kortet **HTTP-endepunkt**. URL-en har formen `http://<drone-ip>/api/inject/<token>` og går gjennom den vanlige porten for nettgrensesnittet. **Kopier URL** kopierer den.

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

Svaret teller hva som skjedde: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token er den eneste beskyttelsen. Hvis den lekker, velger du **Bytt token** og oppdaterer klienten din.

**UDP**

Injektoren lytter på **Port** `14600` og **Bindingsadresse** `0.0.0.0` (alle grensesnitt) som standard. Bruk `127.0.0.1` hvis avsenderen kjører på dronen selv.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Seriell**

Injektoren leser linjer som avsluttes med linjeskift fra **Enhetssti** (standard `/dev/ttyUSB0`) med **Baud-hastighet** (standard `115200`). Hver linje er én prøve: `NAME=VALUE` for Key=Value-protokollen, eller et JSON-objekt. Den kobler seg til igjen av seg selv hvis enheten kobles fra.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **MAVLink-navn er 10 tegn**
>
> `NAMED_VALUE_FLOAT`-navn er begrenset til 10 tegn, inkludert prefikset. Hold prefikset kort (opptil 8 tegn) og navnene korte.

## Innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Navn** | tom | tekst | Vises bare i grensesnittet. |
| **Inndatatype** | **HTTP** | **HTTP**, **UDP**, **Seriell** | Låst etter opprettelse. |
| **Aktivert** | På | På, av | Av beholder oppsettet, men stopper lytteren. |
| **MAVLink sysid** | `1` | 1–255 | Samme verdi som flykontrolleren gjør at verdiene grupperes med det fartøyet. |
| **MAVLink compid** | `194` | 0–255 | 194 er vanlig for sensorer for brukernyttelast. |
| **Navneprefiks** | tom | opptil 8 ASCII-tegn | Legges foran hvert signalnavn. |
| **Hastighetsgrense (Hz per signal)** | `10` | prøver per sekund | Ekstra prøver droppes og telles som **Hastighetsbegrenset**. Beskytter forbindelsen mot en avsender som går løpsk. |
| **Protokoll** (UDP, Seriell) | **Key=Value (linjeavgrenset)** | **Key=Value (linjeavgrenset)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Bindingsadresse** (UDP) | `0.0.0.0` | IP-adresse | `127.0.0.1` godtar bare lokale avsendere. |
| **Enhetssti** (Seriell) | `/dev/ttyUSB0` | enhetssti | Kjør `ls /dev/tty*` for å finne den. |
| **Baud-hastighet** (Seriell) | `115200` |  | Må stemme med avsenderen. |

Hvert kort viser tellerne **Godtatt**, **Hastighetsbegrenset** og **Avvist**, så du kan se om data kommer inn og om de er gyldige.

Injektorene kjører inne i UAVcast-Pro-tjenestene og starter ved oppstart, så verdiene fortsetter å flyte selv uten at nettgrensesnittet er åpent.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/flight-controller/injectors/
