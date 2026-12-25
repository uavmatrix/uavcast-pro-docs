# Spajanje kontrolera leta

> Spojite Pixhawk ili bilo koji drugi ArduPilot ili PX4 kontroler leta na UAVcast-Pro preko USB-a ili UART-a, uz automatsko otkrivanje porta i brzine te provjeru veze uživo.

UAVcast-Pro čita MAVLink s vašeg kontrolera leta (ArduPilot, PX4 ili bilo koji drugi MAVLink autopilot) preko USB-a ili UART-a (TELEM port) i prosljeđuje ga svakoj zemaljskoj stanici koju dodate. Kad su **Port** i **Brzina prijenosa** na **Automatski** (zadano), sam pronalazi kontroler leta, pamti što je radilo i ponovno se povezuje nakon ponovnog pokretanja, USB smetnje ili kasnog uključivanja napajanja. Nalazi se pod **Kontroler leta → Veza**.

![Stranica Veza kontrolera leta s prikazom Povezano, provjerom veze s četiri prošla koraka i MAVLink Inspectorom](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Kontroler leta → Veza s USB vezom na Pixhawk.*

## Spajanje preko USB-a

1. Priključite USB port kontrolera leta na pomoćno računalo kabelom koji prenosi podatke.
2. Idite na **Kontroler leta → Veza** i odaberite **USB** pod **Vrsta veze**.
3. Ostavite **Port** na **Automatski**. USB veze ne koriste brzinu prijenosa.
4. Ako u statusnom panelu piše **Veza zaustavljena**, odaberite **Spoji**.

Unutar nekoliko sekundi status pokazuje **POVEZANO**, s vrstom vozila i ID-om sustava, na primjer *Povezano s Quadrotor (system 1) na ArduPilot fmuv2 (ttyACM0)*.

## Spajanje preko TELEM porta (UART)

1. Spojite TELEM port: **TX → RX** (TX kontrolera leta na RX pomoćnog računala), **RX → TX** i **GND → GND**. Ne spajajte 5 V ako obje ploče imaju vlastito napajanje.
2. Na kontroleru leta postavite port na MAVLink 2: za TELEM2 to je `SERIAL2_PROTOCOL = 2`. Zapišite `SERIAL2_BAUD`.
3. U UAVcast-Pro odaberite **UART / serijski** pod **Vrsta veze**.
4. Ostavite **Port** i **Brzina prijenosa** na **Automatski** ili odaberite port (na Raspberry Pi GPIO UART je označen kao **preporučeno**) i brzinu prijenosa koja odgovara `SERIALx_BAUD`.
5. Odaberite **Spoji** ako je veza zaustavljena.

Promjene se primjenjuju odmah. Ništa ne morate ponovno pokretati.

> **Automatska brzina prijenosa**
>
> U automatskom načinu UAVcast-Pro isprobava 57600, 115200, 921600, 1500000, 460800, 230400 i 500000 baud, počevši od zadnje brzine koja je radila. Ako heartbeati prestanu na 20 sekundi dok podaci i dalje stižu (na primjer nakon promjene `SERIALx_BAUD`), ponovno pretražuje.

## Referenca postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Veza uključena** | Uključeno | Uključeno, isključeno | Isključeno oslobađa serijski port i zaustavlja telemetriju prema svim zemaljskim stanicama. |
| **Vrsta veze** | **USB** | **USB**, **UART / serijski** | Određuje koje portove **Automatski** traži. |
| **Port** | **Automatski** | **Automatski**, otkriveni port, **Prilagođena putanja…** | Automatski prednost daje stabilnoj putanji `/dev/serial/by-id/…` i prati uređaj ako mu se broj promijeni. Prilagođena putanja prihvaća bilo koji uređaj, na primjer `/dev/ttyAMA0`. Portovi koje koristi drugi program prikazuju *u uporabi od …*. |
| **Brzina prijenosa** | **Automatski** | **Automatski** ili fiksna brzina | Zanemaruje se za USB. Mora odgovarati `SERIALx_BAUD` ako je fiksna. |

## Čitanje statusnog panela

| Stanje | Značenje |
| --- | --- |
| **Povezano** | Stižu heartbeati. **Povezan već**, **Zadnji heartbeat** i **Automatska ponovna povezivanja** pokazuju zdravlje veze. |
| **Čeka se uređaj** | Port ne postoji. Kontroler leta je isključen, bez napajanja ili se još pokreće. |
| **Otkrivanje brzine (baud)** | Isprobavaju se brzine (*Isprobavam 115200 baud (2 od 7)*). |
| **Nema heartbeata** | Port je otvoren, ali ne stiže valjani MAVLink: kriva brzina prijenosa, zamijenjeni TX/RX ili port nije postavljen na MAVLink. |
| **Ponovno povezivanje** | Veza je pala i sama se vraća. |
| **Traženje** | **Automatsko otkrivanje** pretražuje svaki port i svaku brzinu. To može potrajati do minute. |
| **Isključeno** / **Zaustavljeno** | Veza je isključena ili zaustavljena. Odaberite **Spoji**. |

### Provjera veze

Kartica **Provjera veze**, koja se ažurira svake sekunde, prati podatke od žice do zemaljske stanice. Prvi redak koji nije zelen predstavlja problem:

1. **Kontroler leta priključen na USB** (ili **Serijski port dostupan** za UART). *Nije otkriveno* obično znači USB kabel samo za punjenje ili bez napajanja.
2. **Signal na vodiču**: bajtovi stižu na port.
3. **Čitljivi podaci kontrolera leta**: bajtovi se dekodiraju kao MAVLink. *% oštećeno* ukazuje na labavu ili predugu žicu, nedostatak uzemljenja ili smetnje od kabela za napajanje.
4. **Kontroler leta odgovara**: heartbeati s vozila.
5. **Slanje zemaljskoj stanici**: paketi u sekundi za svako omogućeno odredište, ili *Nije postavljena zemaljska stanica*.

### Automatsko otkrivanje

**Automatsko otkrivanje** zaustavlja vezu, sluša svaki serijski port na svakoj brzini, sprema port i brzinu koje pronađe i pokreće vezu s njima. Koristite ga kad ne znate koji port ili brzinu prijenosa kontroler leta koristi. **Prikaži što je isprobano** popisuje svaki pokušaj.

## Panel MAVLink Inspector

Desni stupac prikazuje živo stanje vozila: vezu, **GCS failsafe informacije**, **Informacije o vozilu** (vrsta, kontroler, način leta, armirano), **Stanje baterije**, **GPS informacije** i podatke o letu. Ako panel prikazuje **Upozorenje - GCS failsafe isključen**, kontroler leta nema GCS failsafe. Omogućite ga (`FS_GCS_ENABLE` na ArduPilotu) prije leta preko mobilne veze.

## Sigurnost: nema otvorenog telemetrijskog porta

UAVcast-Pro ne prihvaća dolazne telemetrijske veze. TCP poslužitelj na portu 5760, koji mavlink-router inače otvara, isključen je, pa telemetriju dobivaju samo zemaljske stanice koje dodate na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) i to samo dok je **Omogući telemetriju** uključeno.

> **Dolazak sa starije verzije**
>
> Ranije verzije zadano su koristile `/dev/ttyACM0` na 57600 baud i prihvaćale TCP veze na portu 5760. Od v6.4.3 svaki se uređaj jednom prebacuje na **Automatski**, uz to da se prvo isproba stari port i brzina. Od v6.5.0 TCP 5760 je zatvoren: dodajte svoje računalo kao zemaljsku stanicu i povežite se preko UDP-a.

## Povezano

- [NTRIP / RTK korekcije](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektori: slanje vlastitih podataka senzora u MAVLink](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/injectors/)
- [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/)
- [Rješavanje problema: nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/
