# Injektori

> Koristite UAVcast-Pro injektore da šaljete očitavanja senzora iz skripti, Arduina ili LTE modema u MAVLink strim preko HTTP-a, UDP-a ili serijske veze, pa ih QGC i Mission Planner vide.

Injektor šalje podatke spolja, na primer iz Python skripte, Arduina ili senzora na mreži, u MAVLink strim kao poruke `NAMED_VALUE_FLOAT` (ili `NAMED_VALUE_INT`). Svaka povezana zemaljska stanica prima vrednosti kao običnu telemetriju: Mission Planner ih prikazuje na kartici **Status**, a QGroundControl u MAVLink inspektoru. Vrednosti se takođe automatski pojavljuju na [kontrolnim tablama Tokova podataka](https://docs.uavmatrix.com/sr/uavcast-pro/data-streams/). Otvorite **Kontroler leta → Injektori**.

Tipične primene: senzori zračenja, gasa ili vremena na pratećem računaru, vrednosti LTE signala (RSRP, SINR) za praćenje veze ili vrednosti koje računaju vaše skripte.

## Izaberite prenos

| Tip | Kako stižu podaci | Najbolje za |
| --- | --- | --- |
| **HTTP** | POST JSON na jedinstveni URL sa tajnim tokenom | Najlakše. Sve što može da pošalje HTTP zahtev. |
| **UDP** | Paketi na port drona, kao redovi `NAME=VALUE` ili JSON | Najmanje opterećenje, pouzdane lokalne mreže. Bez autentifikacije. |
| **Serijski** | Redovi koji se čitaju sa uređaja `/dev/tty*` | Senzori žično povezani, na primer Arduino preko USB-a. |

Tip se ne može promeniti posle kreiranja injektora.

## Napravite injektor

1. Idite na **Kontroler leta → Injektori** i izaberite **Dodaj injektor**.
2. Unesite **Naziv** (prikazuje se samo u interfejsu) i izaberite **Vrsta ulaza**.
3. Ostavite **MAVLink sysid** na `1` da vrednosti pripadaju istom vozilu kao kontroler leta, i **MAVLink compid** na `194` (korisnički teret), osim ako vam ne treba nešto drugo.
4. Opciono: podesite **Prefiks naziva**, na primer `BAL_`, pa se `RAD1` šalje kao `BAL_RAD1`.
5. Za UDP ili serijsku vezu popunite podešavanja slušaoca. Zatim izaberite **Kreiraj**.
6. Izaberite **Pošalji probni signal** na kartici injektora da pošaljete vrednost i proverite je na zemaljskoj stanici.

![Kartica Injektori sa porukom Još nema injektora, tipičnim primenama, prenosima HTTP, UDP i Serijski i dugmetom Dodaj injektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Kontroler leta → Injektori pre prvog injektora: tipične primene i tri načina prenosa.*

## Slanje podataka

**HTTP**

Posle kreiranja HTTP injektora, njegova kartica prikazuje **HTTP krajnja tačka**. URL ima oblik `http://<drone-ip>/api/inject/<token>` i ide preko uobičajenog porta veb-interfejsa. **Kopiraj URL** kopira ga.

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

Odgovor pokazuje šta se desilo: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token je jedina zaštita. Ako procuri, izaberite **Promeni token** i ažurirajte klijent.

**UDP**

Injektor podrazumevano sluša na **Port** `14600` i **Adresa za vezivanje** `0.0.0.0` (svi interfejsi). Koristite `127.0.0.1` ako pošiljalac radi na samom dronu.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Serijski**

Injektor čita redove koji se završavaju znakom za novi red iz **Putanja uređaja** (podrazumevano `/dev/ttyUSB0`) na **Brzina (baud)** (podrazumevano `115200`). Svaki red je jedan uzorak: `NAME=VALUE` za protokol Ključ=Vrednost, ili JSON objekat. Ako se uređaj iskopča, sam se ponovo povezuje.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **MAVLink nazivi imaju 10 znakova**
>
> Nazivi `NAMED_VALUE_FLOAT` ograničeni su na 10 znakova, uključujući prefiks. Neka prefiks bude kratak (do 8 znakova) i nazivi sažeti.

## Podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Naziv** | prazno | tekst | Oznaka samo u interfejsu. |
| **Vrsta ulaza** | **HTTP** | **HTTP**, **UDP**, **Serijski** | Posle kreiranja se ne menja. |
| **Uključeno** | Uključeno | Uključeno, isključeno | Isključeno čuva podešavanje, ali zaustavlja slušaoca. |
| **MAVLink sysid** | `1` | 1–255 | Isti broj kao kontroler leta grupiše vrednosti uz to vozilo. |
| **MAVLink compid** | `194` | 0–255 | 194 je uobičajeno za korisničke senzore tereta. |
| **Prefiks naziva** | prazno | do 8 ASCII znakova | Dodaje se ispred svakog naziva signala. |
| **Ograničenje brzine (Hz po signalu)** | `10` | uzoraka u sekundi | Višak uzoraka se odbacuje i broji kao **Ograničeno brzinom**. Štiti vezu od pošiljaoca koji je van kontrole. |
| **Protokol** (UDP, Serijski) | **Ključ=Vrednost (po redovima)** | **Ključ=Vrednost (po redovima)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Adresa za vezivanje** (UDP) | `0.0.0.0` | IP adresa | `127.0.0.1` prima samo lokalne pošiljaoce. |
| **Putanja uređaja** (Serijski) | `/dev/ttyUSB0` | putanja uređaja | Pokrenite `ls /dev/tty*` da ga nađete. |
| **Brzina (baud)** (Serijski) | `115200` |  | Mora da se poklapa sa pošiljaocem. |

Svaka kartica prikazuje brojače **Prihvaćeno**, **Ograničeno brzinom** i **Odbijeno**, pa vidite da li podaci stižu i da li su ispravni.

Injektori rade unutar servisa UAVcast-Pro i pokreću se pri uključivanju, pa vrednosti i dalje teku bez otvorenog veb-interfejsa.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/injectors/
