# Injektorok

> Injektorokkal szenzorértékeket küldhet az UAVcast-Pro szoftverbe szkriptekből, Arduinóról vagy az LTE-modemről a MAVLink-adatfolyamba HTTP, UDP vagy soros porton át, hogy a QGC és a Mission Planner is lássa őket.

Az injektor az UAVcast-Pro-n kívüli adatokat, például egy Python-szkriptet, egy Arduinót vagy a hálózaton lévő szenzort táplál a MAVLink-adatfolyamba `NAMED_VALUE_FLOAT` (vagy `NAMED_VALUE_INT`) üzenetekként. Minden csatlakoztatott földi állomás normál telemetriaként kapja meg az értékeket: a Mission Planner a **Státusz** fülön, a QGroundControl a MAVLink-vizsgálóban mutatja őket. Az [Adatfolyamok](https://docs.uavmatrix.com/hu/uavcast-pro/data-streams/) műszerfalakon is automatikusan megjelennek. Nyissa meg a **Repülésvezérlő → Injektorok** menüpontot.

Jellemző felhasználás: sugárzás-, gáz- vagy időjárás-szenzorok a társszámítógépen, LTE-jelértékek (RSRP, SINR) a kapcsolat figyeléséhez, vagy saját szkriptek által számolt értékek.

## Átviteli mód kiválasztása

| Típus | Hogyan érkeznek az adatok | Legjobb… |
| --- | --- | --- |
| **HTTP** | JSON POST egy egyedi URL-re, titkos tokennel | A legegyszerűbb. Bármi, ami HTTP-kérést tud küldeni. |
| **UDP** | Csomagok a drón egy portjára, `NAME=VALUE` sorokban vagy JSON-ban | A legkisebb többletterhelés, megbízható helyi hálózatok. Nincs hitelesítés. |
| **Soros** | A `/dev/tty*` eszközről olvasott sorok | Vezetékes szenzorok, például USB-n csatlakoztatott Arduino. |

A típus nem módosítható az injektor létrehozása után.

## Injektor létrehozása

1. Nyissa meg a **Repülésvezérlő → Injektorok** oldalt, és kattintson az **Injektor hozzáadása** gombra.
2. Adjon meg egy **Nevet** (csak a felületen látszik), és válassza ki a **Bemeneti típust**.
3. Hagyja a **MAVLink sysid** mezőt `1` értéken, hogy az értékek ugyanahhoz a járműhöz tartozzanak, mint a repülésvezérlő, a **MAVLink compid** mezőt pedig `194` értéken (felhasználói hasznos teher), hacsak másra nincs szüksége.
4. Opcionálisan adjon meg **Névelőtagot**, például `BAL_`-t, így a `RAD1` `BAL_RAD1` néven érkezik.
5. UDP vagy soros esetén töltse ki a figyelő beállításait, majd kattintson a **Létrehozás** gombra.
6. Kattintson az injektor kártyáján a **Tesztjel küldése** gombra, hogy küldjön egy értéket, és ellenőrizze a földi állomáson.

![Injektorok fül: még nincs injektor, a tipikus felhasználások, a HTTP, UDP és soros átviteli módok, valamint az Injektor hozzáadása gomb](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Repülésvezérlő → Injektorok az első injektor előtt: tipikus felhasználások és a három átviteli mód.*

## Adatok küldése

**HTTP**

Az HTTP-injektor létrehozása után a kártyán megjelenik a **HTTP-végpont**. Az URL a következő alakú: `http://<drone-ip>/api/inject/<token>`, és a szokásos webfelületi porton keresztül megy. Az **URL másolása** gomb a címet a vágólapra másolja.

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

A válasz összegzi, mi történt: `{"accepted":2,"rateLimited":0,"rejected":0}`. A token az egyetlen védelem. Ha kiszivárgott, kattintson a **Token cseréje** gombra, és frissítse a klienst.

**UDP**

Az injektor a **Port** `14600` és a **Kötési cím** `0.0.0.0` (minden felület) alapértékekkel figyel. Ha a küldő a drónon fut, használja a `127.0.0.1` címet.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Soros**

Az injektor az **Eszközútvonal** mezőben megadott eszközről (alapérték `/dev/ttyUSB0`) olvas sorvégjellel lezárt sorokat, a **Baud-ráta** (alapérték `115200`) sebességgel. Minden sor egy mintát jelent: `NAME=VALUE` a Kulcs=érték protokollnál, vagy egy JSON-objektum. Ha az eszközt lecsatlakoztatják, magától újracsatlakozik.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **A MAVLink-nevek legfeljebb 10 karakteresek**
>
> A `NAMED_VALUE_FLOAT` nevek legfeljebb 10 karakteresek, az előtagot is beleértve. Az előtag legfeljebb 8 karakter legyen, a nevek pedig tömörek legyenek.

## Beállítások leírása

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Név** | üres | szöveg | Csak a felületen látszó címke. |
| **Bemeneti típus** | **HTTP** | **HTTP**, **UDP**, **Soros** | Létrehozás után nem módosítható. |
| **Engedélyezve** | Be | Be, ki | Kikapcsolva megtartja a beállítást, de leállítja a figyelőt. |
| **MAVLink sysid** | `1` | 1–255 | Ugyanaz, mint a repülésvezérlőé: így az értékek ahhoz a járműhöz tartoznak. |
| **MAVLink compid** | `194` | 0–255 | A 194 gyakori a felhasználói hasznos teher szenzoroknál. |
| **Névelőtag** | üres | legfeljebb 8 ASCII karakter | Minden jelnév elé kerül. |
| **Sebességkorlát (Hz jelenként)** | `10` | minta másodpercenként | A többletmintákat eldobja, és a **Sebességkorlátozva** számlálóban jelenik meg. Megvédi a kapcsolatot egy elszabadult küldőtől. |
| **Protokoll** (UDP, soros) | **Kulcs=érték (soronként)** | **Kulcs=érték (soronként)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Kötési cím** (UDP) | `0.0.0.0` | IP-cím | A `127.0.0.1` csak helyi küldőket fogad el. |
| **Eszközútvonal** (soros) | `/dev/ttyUSB0` | eszközútvonal | A megkereséséhez futtassa az `ls /dev/tty*` parancsot. |
| **Baud-ráta** (soros) | `115200` |  | A küldőével meg kell egyeznie. |

Minden kártya mutatja az **Elfogadva**, a **Sebességkorlátozva** és az **Elutasítva** számlálókat, így látszik, érkeznek-e az adatok, és érvényesek-e.

Az injektorok az UAVcast-Pro szolgáltatásain belül futnak, és rendszerindításkor elindulnak, így az értékek a webfelület megnyitása nélkül is továbbáramlanak.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/injectors/
