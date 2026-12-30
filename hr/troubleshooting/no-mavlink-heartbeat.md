# Nema MAVLink heartbeata s kontrolera leta

> UAVcast-Pro prikazuje Nema heartbeata ili Čeka se uređaj? Provjerite USB kabel, TELEM ožičenje, SERIAL protokol i brzinu prijenosa, zatim koristite Automatsko otkrivanje.

Stranica **Kontroler leta → Veza** prikazuje **Nema heartbeata**, **Čeka se uređaj**, **Otkrivanje brzine (baud)** ili **Traženje**, a redak **Kontroler leta** na nadzornoj ploči nikad ne postane zelen. UAVcast-Pro još ne čuje kontroler leta.

Stranica ima uživo **Provjeru veze** koja svake sekunde testira svaki korak i objašnjava prvi problem koji pronađe. Pogledajte je prvo: obično je brža od ove stranice.

![Kartica Provjera veze s četiri retka: kontroler leta priključen, čitljivi podaci kontrolera leta, kontroler leta odgovara i šalje zemaljskoj stanici](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Provjera veze na radnoj vezi: sva četiri koraka prolaze. Kad veza ne radi, prvi neuspjeli korak označen je i objašnjen.*

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Čeka se uređaj, ili Kontroler leta priključen na USB: Nije otkriveno | Nema podatkovnog kabela ili ploča nije napajana | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signal na žici, ali nema čitljivih podataka | Kriva brzina prijenosa, zamijenjeni TX i RX ili port nije postavljen na MAVLink | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Čitljivi podaci pokazuju visok postotak oštećenih | Labava ili duga žica, nedostaje masa ili električni šum | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Port pokazuje da ga koristi drugi program | Nešto drugo drži serijski port | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Veza zaustavljena ili isključena | Veza je isključena | [Provjera 5](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Provjera 1: Vidi li se kontroler leta uopće?

**Preko USB-a:**

1. Provjerite je li kontroler leta napajan i ide li njegov USB kabel na pomoćno računalo.
2. Probajte drugi kabel. Mnogi USB kabeli samo pune i ne prenose podatke. Ako se ploča upali, ali **Kontroler leta priključen na USB** piše **Nije otkriveno**, kabel je obično krivac.
3. Pod **Vrsta veze** odaberite **USB** i ostavite **Port** na **Automatski**. Automatski pronalazi kontroler leta i prati ga ako se broj uređaja promijeni.

**Preko TELEM porta (UART / serijski):**

1. Pod **Vrsta veze** odaberite **UART / serijski**.
2. Provjerite ožičenje: kontroler leta **TX → RX** na pomoćnom računalu, **RX → TX** i **GND → GND**. Nedostajuća masa čest je uzrok.
3. Nikad ne napajajte Raspberry Pi preko TELEM porta. Napajajte ga zasebno.

> **Serijski port na uređaju Raspberry Pi**
>
> Instalacijski program omogućuje UART na Pi-ju i uklanja serijsku konzolu iz `cmdline.txt`. Na Pi 3, 4 ili Zero 2 W također isključuje Bluetooth kako bi cijeli UART bio slobodan. Ako ste nakon UAVcast-Pro ponovno instalirali OS, pokrenite instalacijski program ponovno.

## Provjera 2: Uskladite postavke porta na kontroleru leta

Na TELEM portu kontroler leta mora govoriti MAVLink brzinom na kojoj UAVcast-Pro sluša. USB veze ne koriste brzinu prijenosa.

1. Spojite kontroler leta na Mission Planner ili QGroundControl preko USB-a.
2. Otvorite punu listu parametara i pronađite serijski port na koji ste ožičili: `SERIAL1` za TELEM1, `SERIAL2` za TELEM2.
3. Postavite `SERIALx_PROTOCOL` na `2` (MAVLink2). Spremite parametre i ponovno pokrenite kontroler leta.
4. Zabilježite `SERIALx_BAUD`. U UAVcast-Pro ostavite **Brzina prijenosa** na **Automatski** ili odaberite istu vrijednost.

Uz **Automatski**, UAVcast-Pro isprobava brzine 57600, 115200, 921600, 1500000, 460800, 230400 i 500000 baud te pamti onu koja je radila. Dok traži, status prikazuje *Trying … baud (n of 7)*.

> **Neka UAVcast-Pro sam traži**
>
> Pritisnite **Automatsko otkrivanje**. Ono privremeno zaustavlja vezu, osluškuje sve portove i sve brzine, zatim sprema što pronađe. To može trajati do minutu. Ako javi **Kontroler leta nije pronađen**, otvorite **Prikaži što je isprobano** da vidite svaki port i brzinu koju je isprobao.

## Provjera 3: Oštećeni podaci

Ako **Čitljivi podaci kontrolera leta** pokazuju postotak *damaged*, bajtovi stižu, ali su oštećeni. To obično znači labavu ili predugu žicu, nedostajuću masu ili šum motora i kablova napajanja.

- Ponovno utaknite konektore i skratite kabel.
- Vodite signalne žice dalje od ESC-ova i baterijskih vodova.
- Probajte nižu vrijednost `SERIALx_BAUD`, na primjer 57600 ili 115200.

## Provjera 4: Port se koristi

Popis **Port** označava portove koje drži drugi program (*in use by …*). Zaustavite taj program, na primjer MAVProxy ili drugi usmjerivač koji ste sami pokrenuli, ili odaberite drugi port.

## Provjera 5: Je li veza uključena?

Na vrhu stranice **Veza uključena** mora biti uključeno. Ako status piše **Veza zaustavljena**, pritisnite **Spoji**. Postavke se primjenjuju odmah, bez ponovnog pokretanja.

## Još uvijek nema heartbeata?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **Mavlink upravitelj**. Uključena datoteka `diagnostics.txt` navodi serijske uređaje, tko ih drži te USB i događaje napajanja iz kernela, što podrška treba za probleme s vezom.

Kad kontroler leta pokaže **Povezano**, a zemaljska stanica i dalje čeka, idite na [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/).

Povezano: [Veza s kontrolerom leta](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/) · [Hardverski zahtjevi](https://docs.uavmatrix.com/hr/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/
