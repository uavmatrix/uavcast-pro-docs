# Injectori

> Folosiți injectorii UAVcast-Pro ca să trimiteți citiri de la senzori, din scripturi, Arduino sau modemul LTE, în fluxul MAVLink prin HTTP, UDP sau serial, ca QGC și Mission Planner să le vadă.

Un injector trimite date din afara UAVcast-Pro, de exemplu dintr-un script Python, dintr-un Arduino sau de la un senzor din rețea, în fluxul MAVLink, ca mesaje `NAMED_VALUE_FLOAT` (sau `NAMED_VALUE_INT`). Fiecare stație de sol conectată primește valorile ca telemetrie normală: Mission Planner le arată în fila **Status**, iar QGroundControl în Inspectorul MAVLink. Ele apar și automat în panourile [Fluxuri de date](https://docs.uavmatrix.com/ro/uavcast-pro/data-streams/). Deschideți **Controler de zbor → Injectori**.

Utilizări tipice: senzori de radiații, de gaz sau meteo pe calculatorul companion, valori ale semnalului LTE (RSRP, SINR) pentru monitorizarea legăturii sau valori calculate de propriile scripturi.

## Alegerea unui transport

| Tip | Cum sosesc datele | Potrivit pentru |
| --- | --- | --- |
| **HTTP** | POST JSON către un URL unic, cu un token secret | Cel mai simplu. Orice care poate face o cerere HTTP. |
| **UDP** | Pachete către un port de pe dronă, ca linii `NAME=VALUE` sau JSON | Cea mai mică suprasarcină, rețele locale de încredere. Fără autentificare. |
| **Serial** | Linii citite de la un dispozitiv `/dev/tty*` | Senzori cablați direct, de exemplu un Arduino prin USB. |

Tipul nu se poate schimba după ce creați injectorul.

## Crearea unui injector

1. Mergeți la **Controler de zbor → Injectori** și selectați **Adaugă injector**.
2. Introduceți un **Nume** (apare doar în interfață) și alegeți **Tip de intrare**.
3. Lăsați **sysid MAVLink** la `1`, ca valorile să aparțină aceluiași vehicul ca și controlerul de zbor, iar **compid MAVLink** la `194` (sarcină utilă de utilizator), dacă nu aveți nevoie de altceva.
4. Opțional: setați un **Prefix nume**, de exemplu `BAL_`, ca `RAD1` să fie trimis ca `BAL_RAD1`.
5. Pentru UDP sau Serial, completați setările ascultătorului. Apoi selectați **Creează**.
6. Selectați **Trimite semnal de test** pe cardul injectorului, ca să trimiteți o valoare, și verificați-o în stația de sol.

![Fila Injectori, cu mesajul Niciun injector încă, utilizările tipice, cele trei transporturi HTTP, UDP și Serial și butonul Adaugă injector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Controler de zbor → Injectori înainte de primul injector: utilizările tipice și cele trei transporturi.*

## Trimiterea datelor

**HTTP**

După ce creați un injector HTTP, cardul lui arată **Punct final HTTP**. URL-ul are forma `http://<drone-ip>/api/inject/<token>` și trece prin portul obișnuit al interfeței web. **Copiază URL-ul** îl copiază.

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

Răspunsul numără ce s-a întâmplat: `{"accepted":2,"rateLimited":0,"rejected":0}`. Tokenul este singura protecție. Dacă ajunge în afară, selectați **Rotește tokenul** și actualizați clientul.

**UDP**

Injectorul ascultă implicit pe **Port** `14600` și pe **Adresă de legare** `0.0.0.0` (toate interfețele). Folosiți `127.0.0.1` dacă expeditorul rulează chiar pe dronă.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Serial**

Injectorul citește linii terminate cu caracterul de linie nouă de la **Cale dispozitiv** (implicit `/dev/ttyUSB0`), la **Rată baud** (implicit `115200`). Fiecare linie este un eșantion: `NAME=VALUE` pentru protocolul Key=Value sau un obiect JSON. Se reconectează singur dacă dispozitivul este scos din priză.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Numele MAVLink au 10 caractere**
>
> Numele `NAMED_VALUE_FLOAT` sunt limitate la 10 caractere, prefixul inclus. Păstrați prefixul scurt (cel mult 8 caractere) și numele compacte.

## Setări de referință

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Nume** | gol | text | Etichetă doar în interfață. |
| **Tip de intrare** | **HTTP** | **HTTP**, **UDP**, **Serial** | Fix după creare. |
| **Activat** | Pornit | Pornit, oprit | Oprit păstrează configurația, dar oprește ascultătorul. |
| **sysid MAVLink** | `1` | 1–255 | La fel ca controlerul de zbor, grupează valorile cu acel vehicul. |
| **compid MAVLink** | `194` | 0–255 | 194 este obișnuit pentru senzorii de sarcină utilă a utilizatorului. |
| **Prefix nume** | gol | până la 8 caractere ASCII | Adăugat în fața fiecărui nume de semnal. |
| **Limită de frecvență (Hz per semnal)** | `10` | eșantioane pe secundă | Eșantioanele în plus sunt eliminate și numărate ca **Limitate ca frecvență**. Protejează legătura de un expeditor scăpat de sub control. |
| **Protocol** (UDP, Serial) | **Key=Value (pe linii)** | **Key=Value (pe linii)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Adresă de legare** (UDP) | `0.0.0.0` | Adresă IP | `127.0.0.1` acceptă doar expeditori locali. |
| **Cale dispozitiv** (Serial) | `/dev/ttyUSB0` | calea dispozitivului | Rulați `ls /dev/tty*` ca să o găsiți. |
| **Rată baud** (Serial) | `115200` |  | Trebuie să se potrivească cu expeditorul. |

Fiecare card arată contoarele **Acceptate**, **Limitate ca frecvență** și **Respinse**, ca să vedeți dacă sosesc date și dacă sunt valide.

Injectorii rulează în serviciile UAVcast-Pro și pornesc la pornire, deci valorile continuă să curgă chiar fără interfața web deschisă.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/injectors/
