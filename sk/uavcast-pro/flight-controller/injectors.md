# Injektory

> Použite injektory UAVcast-Pro na posielanie údajov zo senzorov zo skriptov, Arduino alebo LTE modemu do streamu MAVLink cez HTTP, UDP alebo sériový port, aby ich QGC a Mission Planner videli.

Injektor posiela údaje zvonku UAVcast-Pro, napríklad z Python skriptu, z Arduino alebo zo senzora v sieti, do streamu MAVLink ako správy `NAMED_VALUE_FLOAT` (alebo `NAMED_VALUE_INT`). Každá pripojená pozemná stanica dostane hodnoty ako bežnú telemetriu: Mission Planner ich zobrazí na karte **Status** a QGroundControl v MAVLink Inspector. Automaticky sa objavia aj v nástenkách [Dátové toky](https://docs.uavmatrix.com/sk/uavcast-pro/data-streams/). Otvorte **Riadiaca jednotka letu → Injektory**.

Typické použitie: senzory žiarenia, plynu alebo počasia na palubnom počítači, hodnoty signálu LTE (RSRP, SINR) na sledovanie spojenia alebo hodnoty, ktoré vypočítavajú vaše vlastné skripty.

## Výber prenosu

| Typ | Ako sa údaje prijímajú | Najvhodnejšie pre |
| --- | --- | --- |
| **HTTP** | POST JSON na jedinečnú adresu URL s tajným tokenom | Najjednoduchšie. Všetko, čo dokáže odoslať požiadavku HTTP. |
| **UDP** | Pakety na port dronu ako riadky `NAME=VALUE` alebo JSON | Najmenšia réžia, dôveryhodné lokálne siete. Bez overovania. |
| **Sériový** | Riadky čítané zo zariadenia `/dev/tty*` | Pevne zapojené senzory, napríklad Arduino cez USB. |

Typ sa po vytvorení injektora nedá zmeniť.

## Vytvorenie injektora

1. Otvorte **Riadiaca jednotka letu → Injektory** a vyberte **Pridať injektor**.
2. Zadajte **Názov** (zobrazuje sa len v rozhraní) a vyberte **Typ vstupu**.
3. Ponechajte **MAVLink sysid** `1`, aby hodnoty patrili k tomu istému vozidlu ako riadiaca jednotka letu, a **MAVLink compid** `194` (užívateľský náklad), pokiaľ nepotrebujete niečo iné.
4. Voliteľne nastavte **Predponu názvu**, napríklad `BAL_`, aby sa `RAD1` odoslal ako `BAL_RAD1`.
5. Pri UDP alebo sériovom type vyplňte nastavenia poslucháča. Potom vyberte **Vytvoriť**.
6. Na karte injektora vyberte **Odoslať testovací signál**, aby sa odoslala hodnota, a skontrolujte ju na pozemnej stanici.

![Karta Injektory so zatiaľ žiadnymi injektormi, typickým použitím, prenosmi HTTP, UDP a Sériový a tlačidlom Pridať injektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Riadiaca jednotka letu → Injektory pred prvým injektorom: typické použitie a tri typy prenosu.*

## Odosielanie údajov

**HTTP**

Po vytvorení injektora HTTP karta zobrazí **Koncový bod HTTP**. Adresa URL má tvar `http://<drone-ip>/api/inject/<token>` a ide cez bežný port webového rozhrania. **Kopírovať URL** ju skopíruje.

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

Odpoveď zhŕňa, čo sa stalo: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token je jediná ochrana. Ak unikne, vyberte **Vymeniť token** a aktualizujte svojho klienta.

**UDP**

Injektor štandardne počúva na **Port** `14600` a **Viazacia adresa** `0.0.0.0` (všetky rozhrania). Ak odosielateľ beží priamo na dronu, použite `127.0.0.1`.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Sériový**

Injektor číta riadky ukončené znakom nového riadka z **Cesta zariadenia** (predvolene `/dev/ttyUSB0`) pri **Prenosová rýchlosť** (predvolene `115200`). Každý riadok je jedna vzorka: `NAME=VALUE` pre protokol Key=Value alebo objekt JSON. Ak sa zariadenie odpojí, pripojí sa znova samo.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Názvy MAVLink majú 10 znakov**
>
> Názvy `NAMED_VALUE_FLOAT` sú obmedzené na 10 znakov vrátane predpony. Predponu držte krátku (najviac 8 znakov) a názvy stručné.

## Prehľad nastavení

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Názov** | prázdne | text | Označenie iba v rozhraní. |
| **Typ vstupu** | **HTTP** | **HTTP**, **UDP**, **Sériový** | Po vytvorení sa nedá zmeniť. |
| **Zapnutý** | Zapnuté | Zapnuté, vypnuté | Vypnutie zachová nastavenia, ale zastaví poslucháča. |
| **MAVLink sysid** | `1` | 1–255 | Rovnaká hodnota ako u riadiacej jednotky letu zaradí údaje k tomuto vozidlu. |
| **MAVLink compid** | `194` | 0–255 | 194 sa používa často pre senzory užívateľského nákladu. |
| **Predpona názvu** | prázdne | až 8 znakov ASCII | Pridá sa pred názov každého signálu. |
| **Limit frekvencie (Hz na signál)** | `10` | vzoriek za sekundu | Ďalšie vzorky sa zahodia a započítajú ako **Obmedzené frekvenciou**. Chráni spojenie pred nekontrolovane posielajúcim odosielateľom. |
| **Protokol** (UDP, Sériový) | **Key=Value (po riadkoch)** | **Key=Value (po riadkoch)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Viazacia adresa** (UDP) | `0.0.0.0` | IP adresa | `127.0.0.1` prijíma iba lokálnych odosielateľov. |
| **Cesta zariadenia** (Sériový) | `/dev/ttyUSB0` | cesta k zariadeniu | Na zistenie spustite `ls /dev/tty*`. |
| **Prenosová rýchlosť** (Sériový) | `115200` |  | Musí zodpovedať odosielateľovi. |

Každá karta zobrazuje počítadlá **Prijaté**, **Obmedzené frekvenciou** a **Zamietnuté**, takže vidíte, či údaje prichádzajú a či sú platné.

Injektory bežia vnútri služieb UAVcast-Pro a spúšťajú sa pri štarte, takže hodnoty ďalej prúdia aj bez otvoreného webového rozhrania.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/injectors/
