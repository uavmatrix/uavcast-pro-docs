# Injektori

> Koristite injektore UAVcast-Pro za slanje očitanja senzora iz skripti, Arduina ili LTE modema u MAVLink tok preko HTTP-a, UDP-a ili serijskog porta, da ih vide QGC i Mission Planner.

Injektor šalje podatke izvan UAVcast-Pro, na primjer iz Python skripte, Arduina ili senzora na mreži, u MAVLink tok kao poruke `NAMED_VALUE_FLOAT` (ili `NAMED_VALUE_INT`). Svaka spojena zemaljska stanica prima vrijednosti kao običnu telemetriju: Mission Planner ih prikazuje na kartici **Status**, a QGroundControl u MAVLink Inspectoru. Automatski se pojavljuju i na nadzornim pločama na stranici [Tokovi podataka](https://docs.uavmatrix.com/hr/uavcast-pro/data-streams/). Otvorite **Kontroler leta → Injektori**.

Tipične primjene: senzori zračenja, plina ili vremena na pomoćnom računalu, vrijednosti LTE signala (RSRP, SINR) za praćenje veze ili vrijednosti koje računaju vaše vlastite skripte.

## Odabir prijenosa

| Vrsta | Kako podaci stižu | Najbolje za |
| --- | --- | --- |
| **HTTP** | Šalje POST JSON na jedinstveni URL s tajnim tokenom | Najjednostavnije. Sve što može slati HTTP zahtjeve. |
| **UDP** | Paketi na port na dronu, kao redci `NAME=VALUE` ili JSON | Najmanje opterećenje, pouzdane lokalne mreže. Bez autentikacije. |
| **Serijski** | Redci pročitani s uređaja `/dev/tty*` | Čvrsto spojeni senzori, poput Arduina preko USB-a. |

Vrstu nije moguće promijeniti nakon što injektor stvorite.

## Stvaranje injektora

1. Idite na **Kontroler leta → Injektori** i odaberite **Dodaj injektor**.
2. Unesite **Naziv** (prikazuje se samo u sučelju) i odaberite **Vrsta ulaza**.
3. Ostavite **MAVLink sysid** na `1` da vrijednosti pripadaju istom vozilu kao kontroler leta, a **MAVLink compid** na `194` (korisnički teret), osim ako trebate nešto drugo.
4. Po želji postavite **Prefiks naziva**, na primjer `BAL_`, pa se `RAD1` šalje kao `BAL_RAD1`.
5. Za UDP ili serijski prijenos ispunite postavke slušatelja. Zatim odaberite **Stvori**.
6. Odaberite **Pošalji testni signal** na kartici injektora da pošaljete vrijednost i provjerite je u zemaljskoj stanici.

![Kartica Injektori prije prvog injektora, s tipičnim primjenama, prijenosima HTTP, UDP i Serijski te gumbom Dodaj injektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Kontroler leta → Injektori prije prvog injektora: tipične primjene i tri prijenosa.*

## Slanje podataka

**HTTP**

Nakon što stvorite HTTP injektor, njegova kartica prikazuje polje **HTTP krajnja točka**. URL ima oblik `http://<drone-ip>/api/inject/<token>` i ide kroz uobičajeni port web sučelja. Gumb **Kopiraj URL** kopira ga.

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

Odgovor broji što se dogodilo: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token je jedina zaštita. Ako procuri, odaberite **Zamijeni token** i ažurirajte svog klijenta.

**UDP**

Injektor sluša na **Port** `14600` i **Adresa za vezanje** `0.0.0.0` (sva sučelja) prema zadanim postavkama. Upotrijebite `127.0.0.1` ako pošiljatelj radi na samom dronu.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Serijski**

Injektor čita retke koji završavaju novim redom s **Putanja uređaja** (zadano `/dev/ttyUSB0`) uz **Brzina prijenosa** (zadano `115200`). Svaki redak je jedan uzorak: `NAME=VALUE` za protokol Key=Value ili JSON objekt. Ponovno se sam povezuje ako se uređaj iskopča.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Imena u MAVLinku imaju 10 znakova**
>
> Imena `NAMED_VALUE_FLOAT` ograničena su na 10 znakova, uključujući prefiks. Držite prefiks kratkim (do 8 znakova), a imena sažetima.

## Referenca postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Naziv** | prazno | tekst | Oznaka samo u sučelju. |
| **Vrsta ulaza** | **HTTP** | **HTTP**, **UDP**, **Serijski** | Nakon stvaranja se ne može mijenjati. |
| **Uključeno** | Uključeno | Uključeno, isključeno | Isključeno zadržava konfiguraciju, ali zaustavlja slušatelja. |
| **MAVLink sysid** | `1` | 1–255 | Isti broj kao kod kontrolera leta grupira vrijednosti s tim vozilom. |
| **MAVLink compid** | `194` | 0–255 | 194 je uobičajen za korisničke senzore tereta. |
| **Prefiks naziva** | prazno | do 8 ASCII znakova | Dodaje se ispred svakog naziva signala. |
| **Ograničenje brzine (Hz po signalu)** | `10` | uzoraka u sekundi | Viši uzorci se odbacuju i broje kao **Ograničeno brzinom**. Štiti vezu od pošiljatelja koji izmiče kontroli. |
| **Protokol** (UDP, serijski) | **Key=Value (redak po redak)** | **Key=Value (redak po redak)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Adresa za vezanje** (UDP) | `0.0.0.0` | IP adresa | `127.0.0.1` prihvaća samo lokalne pošiljatelje. |
| **Putanja uređaja** (serijski) | `/dev/ttyUSB0` | putanja uređaja | Pokrenite `ls /dev/tty*` da je pronađete. |
| **Brzina prijenosa** (serijski) | `115200` |  | Mora odgovarati pošiljatelju. |

Svaka kartica prikazuje brojače **Prihvaćeno**, **Ograničeno brzinom** i **Odbijeno**, pa vidite stižu li podaci i jesu li valjani.

Injektori rade unutar UAVcast-Pro servisa i pokreću se pri pokretanju, pa vrijednosti i dalje teku bez otvorenog web sučelja.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/injectors/
