# Injektory

> Použijte injektory UAVcast-Pro k odeslání hodnot senzorů ze skriptů, Arduina nebo modemu LTE do proudu MAVLink přes HTTP, UDP nebo sériovou linku, aby je QGC a Mission Planner viděly.

Injektor přivádí data zvenku do UAVcast-Pro, například z Python skriptu, Arduina nebo senzoru v síti, a vkládá je do proudu MAVLink jako zprávy `NAMED_VALUE_FLOAT` (nebo `NAMED_VALUE_INT`). Každá připojená pozemní stanice dostane hodnoty jako běžnou telemetrii: Mission Planner je ukáže na záložce **Status** a QGroundControl v MAVLink Inspectoru. Objeví se také automaticky v přehledech [Datových toků](https://docs.uavmatrix.com/cs/uavcast-pro/data-streams/). Otevřete **Řídicí jednotka → Injektory**.

Typické použití: radiační, plynové nebo meteorologické senzory na palubním počítači, hodnoty signálu LTE (RSRP, SINR) pro sledování spojení, nebo hodnoty, které počítají vaše vlastní skripty.

## Výběr přenosu

| Typ | Jak data přicházejí | Nejlepší pro |
| --- | --- | --- |
| **HTTP** | POST JSON na jedinečnou URL s tajným tokenem | Nejjednodušší. Cokoli, co umí poslat HTTP požadavek. |
| **UDP** | Pakety na port dronu, jako řádky `NAME=VALUE` nebo JSON | Nejmenší režie, důvěryhodné místní sítě. Bez ověření. |
| **Sériová** | Řádky čtené ze zařízení `/dev/tty*` | Pevně zapojené senzory, například Arduino přes USB. |

Typ nejde změnit poté, co injektor vytvoříte.

## Vytvoření injektoru

1. Přejděte na **Řídicí jednotka → Injektory** a vyberte **Přidat injektor**.
2. Zadejte **Název** (zobrazí se jen v rozhraní) a zvolte **Typ vstupu**.
3. Nechte **MAVLink sysid** na `1`, aby hodnoty patřily stejnému vozidlu jako řídicí jednotka, a **MAVLink compid** na `194` (uživatelský náklad), pokud nepotřebujete něco jiného.
4. Volitelně nastavte **Předpona názvu**, například `BAL_`, takže `RAD1` se odešle jako `BAL_RAD1`.
5. U UDP nebo sériové linky vyplňte nastavení posluchače. Potom vyberte **Vytvořit**.
6. Na kartě injektoru vyberte **Odeslat testovací signál**. Odešle se hodnota, kterou zkontrolujete ve své pozemní stanici.

![Záložka Injektory s textem Zatím žádné injektory, typickým použitím, přenosy HTTP, UDP a Serial a tlačítkem Přidat injektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Řídicí jednotka → Injektory před prvním injektorem: typické použití a tři přenosy.*

## Odeslání dat

**HTTP**

Po vytvoření HTTP injektoru karta ukáže **HTTP koncový bod**. URL má tvar `http://<drone-ip>/api/inject/<token>` a jde přes běžný port webového rozhraní. **Kopírovat URL** ji zkopíruje.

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

Odpověď počítá, co se stalo: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token je jediná ochrana. Pokud unikne, vyberte **Obnovit token** a aktualizujte svého klienta.

**UDP**

Injektor ve výchozím nastavení naslouchá na **Port** `14600` a **Vázací adresa** `0.0.0.0` (všechna rozhraní). Použijte `127.0.0.1`, pokud odesílač běží přímo na dronu.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Sériová**

Injektor čte řádky ukončené novým řádkem ze **Cesta k zařízení** (výchozí `/dev/ttyUSB0`) při **Přenosová rychlost** (výchozí `115200`). Každý řádek je jeden vzorek: `NAME=VALUE` pro protokol Key=Value, nebo objekt JSON. Pokud je zařízení odpojené, připojí se samo znovu.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Názvy MAVLink mají 10 znaků**
>
> Názvy `NAMED_VALUE_FLOAT` jsou omezené na 10 znaků, včetně předpony. Držte předponu krátkou (nejvýše 8 znaků) a názvy stručné.

## Přehled nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Název** | prázdné | text | Popisek jen v rozhraní. |
| **Typ vstupu** | **HTTP** | **HTTP**, **UDP**, **Sériová** | Po vytvoření se nemění. |
| **Zapnuto** | Zapnuto | Zapnuto, vypnuto | Vypnutí zachová nastavení, ale zastaví posluchače. |
| **MAVLink sysid** | `1` | 1–255 | Stejné jako u řídicí jednotky: hodnoty se seskupí s tímto vozidlem. |
| **MAVLink compid** | `194` | 0–255 | 194 je běžné pro uživatelské senzory nákladu. |
| **Předpona názvu** | prázdné | až 8 znaků ASCII | Přidá se před každý název signálu. |
| **Limit četnosti (Hz na signál)** | `10` | vzorků za sekundu | Přebytečné vzorky se zahodí a započítají jako **Omezeno limitem**. Chrání spojení před nekontrolovaným odesílačem. |
| **Protokol** (UDP, Sériová) | **Key=Value (po řádcích)** | **Key=Value (po řádcích)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Vázací adresa** (UDP) | `0.0.0.0` | IP adresa | `127.0.0.1` přijme jen místní odesílatele. |
| **Cesta k zařízení** (Sériová) | `/dev/ttyUSB0` | cesta k zařízení | Spusťte `ls /dev/tty*`, najdete ji. |
| **Přenosová rychlost** (Sériová) | `115200` |  | Musí odpovídat odesílači. |

Každá karta ukazuje počítadla **Přijato**, **Omezeno limitem** a **Odmítnuto**, takže vidíte, zda data přicházejí a zda jsou platná.

Injektory běží uvnitř služeb UAVcast-Pro a startují při zapnutí, takže hodnoty tečou dál, i když webové rozhraní není otevřené.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/injectors/
