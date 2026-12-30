# Injektoriai

> Naudokite UAVcast-Pro injektorius, kad į MAVLink srautą per HTTP, UDP ar nuoseklųjį ryšį įkeltumėte jutiklių rodmenis iš skriptų, Arduino ar LTE modemo, kad QGC ir Mission Planner juos matytų.

Injektorius perduoda duomenis iš už UAVcast-Pro ribų, pavyzdžiui, Python skripto, Arduino ar tinkle esančio jutiklio, į MAVLink srautą kaip `NAMED_VALUE_FLOAT` (arba `NAMED_VALUE_INT`) pranešimus. Kiekviena prijungta antžeminė stotis gauna reikšmes kaip įprastą telemetriją: Mission Planner jas rodo skirtuke **Būsena**, o QGroundControl – MAVLink inspektoriuje. Jos taip pat automatiškai atsiranda [Duomenų srautų](https://docs.uavmatrix.com/lt/uavcast-pro/data-streams/) skydeliuose. Atidarykite **Skrydžio valdiklis → Injektoriai**.

Tipiniai naudojimo atvejai: radiacijos, dujų ar orų jutikliai borto kompiuteryje, LTE signalo reikšmės (RSRP, SINR) ryšio stebėjimui arba jūsų pačių skriptų apskaičiuotos reikšmės.

## Pasirinkite perdavimo būdą

| Tipas | Kaip ateina duomenys | Geriausiai tinka |
| --- | --- | --- |
| **HTTP** | Siunčia POST su JSON į unikalų URL su paslaptiniu žetonu | Lengviausia. Tinka viskam, kas gali siųsti HTTP užklausą. |
| **UDP** | Paketai į drono prievadą kaip `NAME=VALUE` eilutės arba JSON | Mažiausios papildomos išlaidos, patikimi vietiniai tinklai. Autentifikacijos nėra. |
| **Nuoseklusis** | Eilutės, nuskaitytos iš `/dev/tty*` įrenginio | Laidais prijungti jutikliai, pavyzdžiui, Arduino per USB. |

Tipo po injektoriaus sukūrimo pakeisti nebegalima.

## Sukurkite injektorių

1. Eikite į **Skrydžio valdiklis → Injektoriai** ir pasirinkite **Pridėti injektorių**.
2. Įveskite **Pavadinimas** (rodomas tik sąsajoje) ir pasirinkite **Įvesties tipas**.
3. Palikite **MAVLink sysid** reikšmę `1`, kad reikšmės priklausytų tam pačiam aparatui kaip skrydžio valdiklis, ir **MAVLink compid** reikšmę `194` (naudingoji apkrova), nebent jums reikia kitaip.
4. Pasirinktinai nustatykite **Pavadinimo priešdėlis**, pavyzdžiui, `BAL_`, kad `RAD1` būtų siunčiamas kaip `BAL_RAD1`.
5. UDP ar Nuoseklaus atveju užpildykite klausytojo nustatymus. Tada pasirinkite **Sukurti**.
6. Injektoriaus kortelėje pasirinkite **Siųsti bandomąjį signalą**, kad išsiųstumėte reikšmę ir patikrintumėte ją antžeminėje stotyje.

![Injektorių skirtukas: injektorių dar nėra, tipiniai naudojimo atvejai, perdavimo būdai HTTP, UDP ir Nuoseklusis bei mygtukas Pridėti injektorių](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Skrydžio valdiklis → Injektoriai prieš pirmą injektorių: tipiniai naudojimo atvejai ir trys perdavimo būdai.*

## Siųskite duomenis

**HTTP**

Sukūrę HTTP injektorių, jo kortelėje rodomas **HTTP galinis taškas**. URL turi formą `http://<drone-ip>/api/inject/<token>` ir eina per įprastą žiniatinklio sąsajos prievadą. **Kopijuoti URL** nukopijuoja jį.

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

Atsakyme suskaičiuojama, kas nutiko: `{"accepted":2,"rateLimited":0,"rejected":0}`. Apsaugą užtikrina tik žetonas. Jei jis nutekėjo, pasirinkite **Keisti žetoną** ir atnaujinkite savo klientą.

**UDP**

Pagal numatytuosius nustatymus injektorius klauso **Prievadas** `14600` ir **Susiejimo adresas** `0.0.0.0` (visos sąsajos). Naudokite `127.0.0.1`, jei siuntėjas veikia pačiame drone.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Nuoseklusis**

Injektorius nuskaito eilutes, baigiamas naujos eilutės simboliu, iš **Įrenginio kelias** (numatytasis `/dev/ttyUSB0`) su **Perdavimo sparta** (numatytoji `115200`). Kiekviena eilutė yra vienas mėginys: `NAME=VALUE` Key=Value protokolui arba JSON objektas. Jei įrenginys atjungiamas, jis pats prisijungia iš naujo.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **MAVLink pavadinimai turi 10 simbolių**
>
> `NAMED_VALUE_FLOAT` pavadinimai yra riboti iki 10 simbolių, įskaitant priešdėlį. Laikykite priešdėlį trumpą (iki 8 simbolių) ir pavadinimus glaustus.

## Nustatymų aprašas

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Pavadinimas** | tuščia | tekstas | Etiketė tik sąsajoje. |
| **Įvesties tipas** | **HTTP** | **HTTP**, **UDP**, **Nuoseklusis** | Po sukūrimo nekeičiama. |
| **Įjungta** | Įjungta | Įjungta, išjungta | Išjungus konfigūracija išlaikoma, bet klausytojas sustabdomas. |
| **MAVLink sysid** | `1` | 1–255 | Kaip ir skrydžio valdiklis, grupuoja reikšmes su tuo aparatu. |
| **MAVLink compid** | `194` | 0–255 | 194 dažnai naudojama naudingosios apkrovos jutikliams. |
| **Pavadinimo priešdėlis** | tuščia | iki 8 ASCII simbolių | Pridedamas prieš kiekvieno signalo pavadinimą. |
| **Dažnio riba (Hz vienam signalui)** | `10` | mėginiai per sekundę | Papildomi mėginiai atmetami ir suskaičiuojami kaip **Ribojama dažnio**. Apsaugo ryšį nuo nekontroliuojamo siuntėjo. |
| **Protokolas** (UDP, Nuoseklusis) | **Key=Value (eilutėmis)** | **Key=Value (eilutėmis)**, **JSON** (`{name, value}`) |  |
| **Prievadas** (UDP) | `14600` | 1–65535 |  |
| **Susiejimo adresas** (UDP) | `0.0.0.0` | IP adresas | `127.0.0.1` priima tik vietinius siuntėjus. |
| **Įrenginio kelias** (Nuoseklusis) | `/dev/ttyUSB0` | įrenginio kelias | Paleiskite `ls /dev/tty*`, kad jį surastumėte. |
| **Perdavimo sparta** (Nuoseklusis) | `115200` |  | Turi sutapti su siuntėju. |

Kiekvienoje kortelėje rodomi skaitikliai **Priimta**, **Atmesta** ir **Ribojama dažnio**, kad matytumėte, ar duomenys ateina ir ar jie galiojantys.

Injektoriai veikia UAVcast-Pro paslaugose ir paleidžiami kartu su įrenginiu, todėl reikšmės teka ir tada, kai žiniatinklio sąsaja neatidaryta.

Source: https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/injectors/
