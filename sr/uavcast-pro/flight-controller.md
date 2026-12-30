# Povežite kontroler leta

> Povežite Pixhawk ili bilo koji drugi ArduPilot ili PX4 kontroler leta sa UAVcast-Pro preko USB-a ili UART-a, uz automatsko otkrivanje porta i brzine (baud) i proveru veze uživo.

UAVcast-Pro čita MAVLink sa vašeg kontrolera leta (ArduPilot, PX4 ili bilo koji drugi MAVLink autopilot) preko USB-a ili UART-a (TELEM port) i prosleđuje ga svakoj zemaljskoj stanici koju dodate. Sa **Port** i **Brzina (baud)** na **Automatski**, što je podrazumevano, program sam nalazi kontroler leta, pamti šta je radilo i ponovo se povezuje posle ponovnog pokretanja, otkaza USB-a ili kasnog uključivanja napajanja. Nalazi se pod **Kontroler leta → Veza**.

![Stranica Kontroler leta → Veza sa stanjem Povezano, proverom veze sa četiri uspešna koraka i panelom MAVLink inspektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Kontroler leta → Veza sa USB vezom na Pixhawk.*

## Povežite preko USB-a

1. Priključite USB port kontrolera leta na prateći računar kablom za prenos podataka.
2. Idite na **Kontroler leta → Veza** i izaberite **USB** pod **Tip veze**.
3. Ostavite **Port** na **Automatski**. USB veze ne koriste brzinu (baud).
4. Ako panel stanja kaže **Veza zaustavljena**, izaberite **Poveži**.

Za nekoliko sekundi stanje postaje **POVEZANO** sa tipom vozila i ID-jem sistema, na primer *Connected to Quadrotor (system 1) on ArduPilot fmuv2 (ttyACM0)*.

## Povežite preko TELEM porta (UART)

1. Povežite TELEM port na prateći računar: **TX → RX**, **RX → TX** i **GND → GND**. Ne povezujte 5 V ako obe ploče imaju sopstveno napajanje.
2. Na kontroleru leta postavite port na MAVLink 2: za TELEM2 to je `SERIAL2_PROTOCOL = 2`. Zapamtite `SERIAL2_BAUD`.
3. U UAVcast-Pro izaberite **UART / serijski** pod **Tip veze**.
4. Ostavite **Port** i **Brzina (baud)** na **Automatski**, ili izaberite port (na Raspberry Pi-ju GPIO UART je obeležen kao **preporučeno**) i brzinu koja odgovara `SERIALx_BAUD`.
5. Izaberite **Poveži** ako je veza zaustavljena.

Promene važe odmah. Ništa ne morate da ponovo pokrenete.

> **Automatska brzina (baud)**
>
> U automatskom režimu UAVcast-Pro proba brzine 57600, 115200, 921600, 1500000, 460800, 230400 i 500000 bauda, počevši od poslednje brzine koja je radila. Ako heartbeat-ovi prestanu 20 sekundi dok podaci i dalje stižu (na primer posle promene `SERIALx_BAUD`), ponovo pretražuje.

## Podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Veza uključena** | Uključeno | Uključeno, isključeno | Isključeno oslobađa serijski port i zaustavlja telemetriju ka svim zemaljskim stanicama. |
| **Tip veze** | **USB** | **USB**, **UART / serijski** | Određuje koje portove **Automatski** pretražuje. |
| **Port** | **Automatski** | **Automatski**, pronađeni port, **Prilagođena putanja…** | Automatski bira stabilnu putanju `/dev/serial/by-id/…` i prati uređaj ako mu se broj promeni. Prilagođena putanja prihvata bilo koji uređaj, na primer `/dev/ttyAMA0`. Portovi koje koristi drugi program prikazuju *in use by …*. |
| **Brzina (baud)** | **Automatski** | **Automatski** ili fiksna brzina | Za USB se zanemaruje. Kad je fiksna, mora da se poklapa sa `SERIALx_BAUD`. |

## Čitanje panela stanja

| Stanje | Značenje |
| --- | --- |
| **Povezano** | Heartbeat-ovi stižu. **Povezano već**, **Poslednji heartbeat** i **Automatska ponovna povezivanja** pokazuju stanje veze. |
| **Čeka se uređaj** | Port ne postoji. Kontroler leta je iskopčan, nema napajanja ili se još pokreće. |
| **Traži se brzina (baud)** | Proba brzine (*Trying 115200 baud (2 of 7)*). |
| **Nema heartbeat-a** | Port je otvoren, ali ne stiže ispravan MAVLink: pogrešna brzina (baud), zamenjeni TX i RX ili port nije podešen na MAVLink. |
| **Ponovo se povezuje** | Veza je pala i sama se vraća. |
| **Traženje** | **Automatsko otkrivanje** pretražuje svaki port i svaku brzinu. Ovo može da potraje do minut. |
| **Isključeno** / **Zaustavljeno** | Veza je isključena ili zaustavljena. Izaberite **Poveži**. |

### Provera veze

Kartica **Provera veze**, koja se osvežava svake sekunde, prati podatke od žice do zemaljske stanice. Prvi red koji nije zelen je problem:

1. **Kontroler leta je priključen** (USB) ili **Serijski port je dostupan** (UART). *Nije otkriveno* obično znači kabl samo za punjenje ili da nema napajanja.
2. **Signal na žici**: bajtovi stižu na port.
3. **Čitljivi podaci kontrolera leta**: bajtovi se dekodiraju kao MAVLink. *% damaged* ukazuje na labavu ili dugu žicu, nedostatak mase ili šum od kablova za napajanje.
4. **Kontroler leta odgovara**: heartbeat-ovi sa vozila.
5. **Šalje se zemaljskoj stanici**: paketi u sekundi ka svakom uključenom odredištu, ili *Nijedna zemaljska stanica nije podešena*.

### Automatsko otkrivanje

**Automatsko otkrivanje** pauzira vezu, osluškuje svaki serijski port na svakoj brzini (baud), čuva port i brzinu koje nađe i pokreće vezu sa njima. Koristite ga kad ne znate koji port ili brzinu kontroler leta koristi. **Prikaži šta je probano** prikazuje svaki pokušaj.

## Panel MAVLink inspektor

Desna kolona prikazuje stanje vozila uživo: vezu, **Informacije o GCS failsafe-u**, **Informacije o vozilu** (tip, kontroler, režim leta, armovano), **Stanje baterije**, **Informacije o GPS-u** i podatke o letu. Ako panel prikazuje **Upozorenje - failsafe isključen**, kontroler leta nema GCS failsafe. Uključite ga (`FS_GCS_ENABLE` na ArduPilot-u) pre leta preko mobilne veze.

## Bezbednost: nema otvorenog telemetrijskog porta

UAVcast-Pro ne prihvata dolazne telemetrijske veze. TCP server na portu 5760 koji mavlink-router obično otvara je isključen, pa telemetriju dobijaju samo zemaljske stanice koje dodate na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/), i to samo dok je **Uključi telemetriju** uključeno.

> **Dolazite sa starije verzije**
>
> Ranije verzije su podrazumevano koristile `/dev/ttyACM0` na 57600 bauda i prihvatale TCP veze na portu 5760. Od v6.4.3 svi uređaji pređu na **Automatski** jednom, sa starim portom i brzinom koji se prvi probaju. Od v6.5.0 je TCP 5760 zatvoren: dodajte svoj PC kao zemaljsku stanicu i povežite se preko UDP-a.

## Povezano

- [NTRIP / RTK korekcije](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektori: slanje sopstvenih podataka senzora u MAVLink](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/injectors/)
- [Zemaljske stanice](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/)
- [Rešavanje problema: nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/
