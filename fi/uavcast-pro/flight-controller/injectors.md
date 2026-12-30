# Injektorit

> Käytä UAVcast-Pron injektoreita työntämään anturilukemat skripteistä, Arduinoista tai LTE-modeemista MAVLink-virtaan HTTP:n, UDP:n tai sarjaportin kautta, jotta QGC ja Mission Planner näkevät ne.

Injektori syöttää dataa UAVcast-Pron ulkopuolelta, kuten Python-skriptistä, Arduinosta tai verkon anturista, MAVLink-virtaan viesteinä `NAMED_VALUE_FLOAT` (tai `NAMED_VALUE_INT`). Jokainen yhdistetty maa-asema vastaanottaa arvot tavallisena telemetriana: Mission Planner näyttää ne **Status**-välilehdellä ja QGroundControl MAVLink Inspectorissa. Ne näkyvät automaattisesti myös [Datavirrat](https://docs.uavmatrix.com/fi/uavcast-pro/data-streams/)-kojelaudoissa. Avaa **Lentokontrolleri → Injektorit**.

Tyypillisiä käyttötapoja: säteily-, kaasu- tai sääanturit aputietokoneessa, LTE-signaaliarvot (RSRP, SINR) yhteyden valvontaan tai omien skriptien laskemat arvot.

## Valitse siirtotapa

| Tyyppi | Miten data saapuu | Sopii parhaiten |
| --- | --- | --- |
| **HTTP** | POST-pyyntö JSON-datalla ainutlaatuiseen URL-osoitteeseen salaisella tunnuksella | Helpoin. Kaikki, mikä voi lähettää HTTP-pyynnön. |
| **UDP** | Paketit dronen porttiin, rivinä `NAME=VALUE` tai JSON-muodossa | Pienin yleiskustannus, luotetut lähiverkot. Ei todennusta. |
| **Sarja** | `/dev/tty*`-laitteelta luetut rivit | Kiinteästi kytketyt anturit, kuten Arduino USB:n yli. |

Tyyppiä ei voi vaihtaa injektorin luomisen jälkeen.

## Injektorin luominen

1. Avaa **Lentokontrolleri → Injektorit** ja valitse **Lisää injektori**.
2. Kirjoita **Nimi** (näkyy vain käyttöliittymässä) ja valitse **Syötetyyppi**.
3. Jätä **MAVLink sysid** arvoon `1`, jotta arvot kuuluvat samaan ajoneuvoon kuin lentokontrolleri, ja **MAVLink compid** arvoon `194` (käyttäjän hyötykuorma), ellei tarvitse muuta.
4. Valinnainen: aseta **Nimen etuliite**, esimerkiksi `BAL_`, jolloin `RAD1` lähetetään nimellä `BAL_RAD1`.
5. UDP:n tai sarjan kohdalla täytä kuuntelijan asetukset. Valitse sitten **Luo**.
6. Valitse injektorin kortista **Lähetä testisignaali**, lähetä arvo ja tarkista se maa-asemalta.

![Injektorit-välilehti, jossa ei vielä ole injektoreita, tyypilliset käyttötavat, HTTP-, UDP- ja sarjasiirrot sekä painike Lisää injektori](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Lentokontrolleri → Injektorit ennen ensimmäistä injektoria: tyypilliset käyttötavat ja kolme siirtotapaa.*

## Datan lähettäminen

**HTTP**

Kun olet luonut HTTP-injektorin, sen kortissa näkyy **HTTP-päätepiste**. URL-osoite on muodossa `http://<drone-ip>/api/inject/<token>` ja kulkee tavallisen verkkokäyttöliittymän portin kautta. **Kopioi URL** kopioi sen.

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

Vastaus laskee, mitä tapahtui: `{"accepted":2,"rateLimited":0,"rejected":0}`. Tunnus on ainoa suoja. Jos se vuotaa, valitse **Vaihda tunnus** ja päivitä asiakasohjelmasi.

**UDP**

Injektori kuuntelee oletuksena **Portti** `14600` ja **Sidontaosoite** `0.0.0.0` (kaikki liitännät) -osoitteessa. Käytä `127.0.0.1`-osoitetta, jos lähettäjä toimii dronella itsessään.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Sarja**

Injektori lukee rivinvaihdolla päättyviä rivejä laitepolusta **Laitepolku** (oletus `/dev/ttyUSB0`) nopeudella **Siirtonopeus** (oletus `115200`). Jokainen rivi on yksi näyte: `NAME=VALUE` Key=Value-protokollalle tai JSON-objekti. Se yhdistää itsensä uudelleen, jos laite irrotetaan.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **MAVLink-nimet ovat 10 merkkiä**
>
> `NAMED_VALUE_FLOAT`-nimet ovat enintään 10 merkkiä pitkiä, etuliite mukaan lukien. Pidä etuliite lyhyenä (enintään 8 merkkiä) ja nimet tiiviinä.

## Asetusluettelo

| Asetus | Oletus | Arvot | Huomautukset |
| --- | --- | --- | --- |
| **Nimi** | tyhjä | teksti | Nimi näkyy vain käyttöliittymässä. |
| **Syötetyyppi** | **HTTP** | **HTTP**, **UDP**, **Sarja** | Ei muutettavissa luomisen jälkeen. |
| **Käytössä** | Päällä | Päällä, pois | Pois päältä säilyttää asetukset, mutta pysäyttää kuuntelijan. |
| **MAVLink sysid** | `1` | 1–255 | Sama kuin lentokontrollerilla. Ryhmittelee arvot samaan ajoneuvoon. |
| **MAVLink compid** | `194` | 0–255 | 194 on yleinen käyttäjän hyötykuorman antureille. |
| **Nimen etuliite** | tyhjä | enintään 8 ASCII-merkkiä | Lisätään jokaisen signaalinimen eteen. |
| **Nopeusraja (Hz / signaali)** | `10` | näytettä sekunnissa | Ylimääräiset näytteet pudotetaan ja lasketaan kohtaan **Nopeusrajoitettu**. Suojaa yhteyttä hallitsemattomalta lähettäjältä. |
| **Protokolla** (UDP, Sarja) | **Key=Value (rivipohjainen)** | **Key=Value (rivipohjainen)**, **JSON** (`{name, value}`) |  |
| **Portti** (UDP) | `14600` | 1–65535 |  |
| **Sidontaosoite** (UDP) | `0.0.0.0` | IP-osoite | `127.0.0.1` hyväksyy vain paikalliset lähettäjät. |
| **Laitepolku** (Sarja) | `/dev/ttyUSB0` | laitepolku | Etsi se komennolla `ls /dev/tty*`. |
| **Siirtonopeus** (Sarja) | `115200` |  | Täytyy vastata lähettäjän nopeutta. |

Jokaisessa kortissa näkyvät laskurit **Hyväksytty**, **Nopeusrajoitettu** ja **Hylätty**, joten näet, saapuuko data ja onko se kelvollista.

Injektorit toimivat UAVcast-Pron palveluiden sisällä ja käynnistyvät käynnistyksen yhteydessä, joten arvot virtaavat ilman verkkokäyttöliittymää.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/injectors/
