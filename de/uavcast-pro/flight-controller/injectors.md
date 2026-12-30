# Injektoren

> Mit UAVcast-Injektoren Sensormesswerte aus Skripten, Arduinos oder dem LTE-Modem per HTTP, UDP oder seriell in den MAVLink-Strom einspeisen, damit QGC und Mission Planner sie sehen.

Ein Injektor speist Daten von außerhalb von UAVcast-Pro ein, etwa von einem Python-Skript, einem Arduino oder einem Sensor im Netzwerk. Die Daten gehen als `NAMED_VALUE_FLOAT`- (oder `NAMED_VALUE_INT`-) Nachrichten in den MAVLink-Strom. Jede angeschlossene Bodenstation empfängt die Werte als normale Telemetrie: Mission Planner zeigt sie im Reiter **Status**, QGroundControl im MAVLink-Inspektor. Außerdem erscheinen sie automatisch in [Datenströme](https://docs.uavmatrix.com/de/uavcast-pro/data-streams/)-Dashboards. Öffnen Sie **Flugcontroller → Injektoren**.

Typische Einsatzzwecke: Strahlungs-, Gas- oder Wettersensoren am Begleitcomputer, LTE-Signalwerte (RSRP, SINR) zur Überwachung der Verbindung oder Werte, die Ihre eigenen Skripte berechnen.

## Übertragung wählen

| Typ | Wie Daten ankommen | Geeignet für |
| --- | --- | --- |
| **HTTP** | JSON per POST an eine eindeutige URL mit einem geheimen Token | Am einfachsten. Alles, was eine HTTP-Anfrage stellen kann. |
| **UDP** | Pakete an einen Port der Drohne, als `NAME=VALUE`-Zeilen oder JSON | Geringster Aufwand, vertrauenswürdige lokale Netze. Keine Authentifizierung. |
| **Seriell** | Zeilen von einem `/dev/tty*`-Gerät | Fest verkabelte Sensoren, etwa ein Arduino per USB. |

Der Typ lässt sich nach dem Anlegen des Injektors nicht mehr ändern.

## Injektor anlegen

1. Gehen Sie zu **Flugcontroller → Injektoren** und wählen Sie **Injektor hinzufügen**.
2. Geben Sie einen **Name** ein (nur in der Oberfläche sichtbar) und wählen Sie den **Eingabetyp**.
3. Lassen Sie **MAVLink-sysid** auf `1`, damit die Werte zum selben Fahrzeug gehören wie der Flugcontroller. Lassen Sie **MAVLink-compid** auf `194` (Nutzlast des Benutzers), sofern Sie nichts anderes brauchen.
4. Optional: Setzen Sie ein **Namenspräfix**, zum Beispiel `BAL_`, sodass `RAD1` als `BAL_RAD1` gesendet wird.
5. Für UDP oder seriell füllen Sie die Einstellungen des Listeners aus. Wählen Sie dann **Erstellen**.
6. Wählen Sie **Testsignal senden** auf der Karte des Injektors, um einen Wert zu senden, und prüfen Sie ihn in Ihrer Bodenstation.

![Reiter Injektoren mit Noch keine Injektoren, typischen Einsatzzwecken, den Übertragungen HTTP, UDP und Seriell und der Schaltfläche Injektor hinzufügen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Flugcontroller → Injektoren vor dem ersten Injektor: typische Einsatzzwecke und die drei Übertragungen.*

## Daten senden

**HTTP**

Nach dem Anlegen eines HTTP-Injektors zeigt seine Karte den **HTTP-Endpunkt**. Die URL hat die Form `http://<drone-ip>/api/inject/<token>` und läuft über den normalen Port der Weboberfläche. **URL kopieren** kopiert sie.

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

Die Antwort zählt, was passiert ist: `{"accepted":2,"rateLimited":0,"rejected":0}`. Das Token ist der einzige Schutz. Wenn es bekannt wird, wählen Sie **Token erneuern** und aktualisieren Sie Ihren Client.

**UDP**

Der Injektor lauscht standardmäßig auf dem **Port** `14600` und der **Bindeadresse** `0.0.0.0` (alle Schnittstellen). Nutzen Sie `127.0.0.1`, wenn der Absender auf der Drohne selbst läuft.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Seriell**

Der Injektor liest zeilenweise Daten vom **Gerätepfad** (Standard `/dev/ttyUSB0`) mit der **Baudrate** (Standard `115200`). Jede Zeile ist ein Messwert: `NAME=VALUE` für das Key=Value-Protokoll oder ein JSON-Objekt. Ist das Gerät abgezogen, verbindet sich der Injektor selbstständig neu.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **MAVLink-Namen sind 10 Zeichen lang**
>
> `NAMED_VALUE_FLOAT`-Namen sind auf 10 Zeichen begrenzt, inklusive Präfix. Halten Sie das Präfix kurz (bis zu 8 Zeichen) und die Namen knapp.

## Einstellungen im Überblick

| Einstellung | Standard | Werte | Hinweis |
| --- | --- | --- | --- |
| **Name** | leer | Text | Bezeichnung nur in der Oberfläche. |
| **Eingabetyp** | **HTTP** | **HTTP**, **UDP**, **Seriell** | Nach dem Anlegen nicht mehr änderbar. |
| **Aktiviert** | Ein | Ein, Aus | Aus behält die Konfiguration, stoppt aber den Listener. |
| **MAVLink-sysid** | `1` | 1–255 | Derselbe Wert wie beim Flugcontroller ordnet die Werte diesem Fahrzeug zu. |
| **MAVLink-compid** | `194` | 0–255 | 194 ist üblich für Nutzlast-Sensoren. |
| **Namenspräfix** | leer | bis zu 8 ASCII-Zeichen | Wird vor jedem Signalnamen ergänzt. |
| **Ratenbegrenzung (Hz pro Signal)** | `10` | Messwerte pro Sekunde | Überzählige Messwerte werden verworfen und als **Ratenbegrenzt** gezählt. Schützt die Verbindung vor einem außer Kontrolle geratenen Sender. |
| **Protokoll** (UDP, seriell) | **Key=Value (zeilenweise)** | **Key=Value (zeilenweise)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Bindeadresse** (UDP) | `0.0.0.0` | IP-Adresse | `127.0.0.1` akzeptiert nur lokale Absender. |
| **Gerätepfad** (seriell) | `/dev/ttyUSB0` | Gerätepfad | Mit `ls /dev/tty*` finden Sie ihn. |
| **Baudrate** (seriell) | `115200` |  | Muss zum Absender passen. |

Jede Karte zeigt die Zähler **Angenommen**, **Ratenbegrenzt** und **Abgelehnt**. So sehen Sie, ob Daten ankommen und ob sie gültig sind.

Injektoren laufen innerhalb der UAVcast-Pro-Dienste und starten beim Hochfahren. Die Werte fließen deshalb weiter, auch wenn die Weboberfläche nicht geöffnet ist.

Source: https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/injectors/
