# Mga injector

> Gamitin ang mga injector ng UAVcast-Pro para itulak ang sensor reading mula sa script, Arduino o LTE modem papunta sa MAVLink stream sa pamamagitan ng HTTP, UDP o serial, para makita ito ng QGC at Mission Planner.

Ang injector ay nagpapasok ng data mula sa labas ng UAVcast-Pro, gaya ng Python script, Arduino o sensor sa network, sa MAVLink stream bilang mga `NAMED_VALUE_FLOAT` (o `NAMED_VALUE_INT`) na message. Tumatanggap ang bawat nakakonektang ground station ng mga value bilang karaniwang telemetry. Ipinapakita ito ng Mission Planner sa tab na **Status**, at ng QGroundControl sa MAVLink Inspector. Awtomatiko rin silang lumalabas sa mga dashboard ng [Data Streams](https://docs.uavmatrix.com/fil/uavcast-pro/data-streams/). Buksan ang **Flight Controller → Mga injector**.

Karaniwang gamit: mga radiation, gas o weather sensor sa companion computer, mga LTE signal value (RSRP, SINR) para sa pagsubaybay sa link, o mga value na kinukuwenta ng sarili mong script.

## Pumili ng transport

| Uri | Paano dumarating ang data | Pinakamainam para sa |
| --- | --- | --- |
| **HTTP** | POST ng JSON sa isang natatanging URL na may secret token | Pinakamadali. Anumang kayang gumawa ng HTTP request. |
| **UDP** | Mga packet sa isang port ng drone, bilang mga linyang `NAME=VALUE` o JSON | Pinakamababang overhead, mga pinagkakatiwalaang lokal na network. Walang authentication. |
| **Serial** | Mga linyang binabasa mula sa `/dev/tty*` na device | Mga sensor na direktang nakakabit, gaya ng Arduino sa USB. |

Hindi na mapapalitan ang uri pagkatapos mong gumawa ng injector.

## Gumawa ng injector

1. Pumunta sa **Flight Controller → Mga injector** at piliin ang **Magdagdag ng injector**.
2. Maglagay ng **Pangalan** (nakikita lang sa UI) at piliin ang **Uri ng input**.
3. Iwanan ang **MAVLink sysid** sa `1` para mapabilang ang mga value sa parehong sasakyan ng flight controller, at ang **MAVLink compid** sa `194` (user payload), maliban kung kailangan mo ng iba.
4. Opsyonal: magtakda ng **Prefix ng pangalan**, halimbawa `BAL_`, para ang `RAD1` ay maging `BAL_RAD1`.
5. Para sa UDP o Serial, punan ang mga setting ng listener. Pagkatapos, piliin ang **Gumawa**.
6. Piliin ang **Ipadala ang test signal** sa card ng injector para magpadala ng value at tingnan ito sa ground station mo.

![Tab ng Injectors na walang injector pa, mga tipikal na gamit, ang HTTP, UDP at Serial na transport, at ang button na Magdagdag ng injector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Flight Controller → Mga injector bago ang unang injector: mga tipikal na gamit at ang tatlong transport.*

## Magpadala ng data

**HTTP**

Pagkatapos mong gumawa ng HTTP injector, ipinapakita ng card nito ang **HTTP endpoint**. Ang URL ay nasa anyong `http://<drone-ip>/api/inject/<token>` at dumadaan sa karaniwang port ng web interface. Kinokopya ito ng **Kopyahin ang URL**.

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

Binibilang ng sagot ang nangyari: `{"accepted":2,"rateLimited":0,"rejected":0}`. Ang token lang ang proteksyon. Kung nakalabas ito, piliin ang **Palitan ang token** at i-update ang client mo.

**UDP**

Bilang default, nakikinig ang injector sa **Port** `14600` at sa **Bind address** `0.0.0.0` (lahat ng interface). Gamitin ang `127.0.0.1` kung ang nagpapadala ay tumatakbo mismo sa drone.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Serial**

Binabasa ng injector ang mga linyang nagtatapos sa newline mula sa **Path ng device** (default `/dev/ttyUSB0`) sa **Baud rate** (default `115200`). Isang sample ang bawat linya: `NAME=VALUE` para sa Key=Value protocol, o isang JSON object. Kusa itong muling kumokonekta kapag naka-unplug ang device.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Sampung character lang ang MAVLink name**
>
> Hanggang 10 character lang ang pangalan ng `NAMED_VALUE_FLOAT`, kasama ang prefix. Panatilihing maikli ang prefix (hanggang 8 character) at maiikli ang mga pangalan.

## Reference ng mga setting

| Setting | Default | Mga value | Tala |
| --- | --- | --- | --- |
| **Pangalan** | walang laman | teksto | Label sa UI lang. |
| **Uri ng input** | **HTTP** | **HTTP**, **UDP**, **Serial** | Hindi na mababago pagkatapos gumawa. |
| **Naka-enable** | On | On, off | Ang Off ay nagpapanatili ng configuration pero humihinto sa listener. |
| **MAVLink sysid** | `1` | 1–255 | Kapag kapareho ng flight controller, mapapabilang ang mga value sa sasakyang iyon. |
| **MAVLink compid** | `194` | 0–255 | Karaniwan ang 194 para sa mga user payload sensor. |
| **Prefix ng pangalan** | walang laman | hanggang 8 ASCII na character | Idinadagdag sa unahan ng bawat pangalan ng signal. |
| **Limitasyon sa rate (Hz bawat signal)** | `10` | samples bawat segundo | Ang sobrang sample ay tinatanggal at binibilang bilang **Na-rate-limit**. Pinoprotektahan nito ang link mula sa sender na wala nang kontrol. |
| **Protocol** (UDP, Serial) | **Key=Value (line-delimited)** | **Key=Value (line-delimited)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Bind address** (UDP) | `0.0.0.0` | IP address | Ang `127.0.0.1` ay tumatanggap lang ng lokal na sender. |
| **Path ng device** (Serial) | `/dev/ttyUSB0` | path ng device | Patakbuhin ang `ls /dev/tty*` para mahanap ito. |
| **Baud rate** (Serial) | `115200` |  | Dapat tumugma sa sender. |

Ipinapakita ng bawat card ang mga counter na **Tinanggap**, **Na-rate-limit** at **Na-reject**, para makita mo kung dumarating ang data at kung valid ito.

Tumatakbo ang mga injector sa loob ng mga service ng UAVcast-Pro at nagsisimula sa boot. Kaya patuloy na dumadaloy ang mga value kahit nakasara ang web interface.

Source: https://docs.uavmatrix.com/fil/uavcast-pro/flight-controller/injectors/
