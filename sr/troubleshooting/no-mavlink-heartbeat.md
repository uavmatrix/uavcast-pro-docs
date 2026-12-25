# Nema MAVLink heartbeat-a od kontrolera leta

> UAVcast-Pro prikazuje Nema heartbeat-a ili Čeka se uređaj? Proverite USB kabl, TELEM ožičenje, SERIAL protokol i brzinu (baud), pa koristite Automatsko otkrivanje.

Stranica **Kontroler leta → Veza** prikazuje **Nema heartbeat-a**, **Čeka se uređaj**, **Traži se brzina (baud)** ili **Traženje**, a red **Kontroler leta** na kontrolnoj tabli nikad ne postane zelen. UAVcast-Pro još ne čuje kontroler leta.

Stranica ima **Provera veze** uživo, koja svake sekunde proverava svaki korak i objašnjava prvi problem koji nađe. Prvo je pročitajte: obično je brža od ove stranice.

![Kartica Provera veze sa četiri reda: kontroler leta je priključen, čitljivi podaci kontrolera leta, kontroler leta odgovara i šalje zemaljskoj stanici](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Provera veze na radućoj vezi: sva četiri koraka su prošla. Kad veza ne radi, prvi neuspešan korak je označen i objašnjen.*

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Čeka se uređaj, ili Kontroler leta je priključen: Nije otkriveno | Nema kabla za podatke, ili ploča nema napajanje | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signal na žici, ali nema čitljivih podataka | Pogrešna brzina (baud), zamenjeni TX/RX ili port nije podešen na MAVLink | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Čitljivi podaci pokazuju visok procenat oštećenja | Labav ili dug kabl, nedostaje masa ili električni šum | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Port je prikazan kao zauzet od drugog programa | Neki drugi program drži serijski port | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Isključeno ili Veza zaustavljena | Veza je isključena | [Provera 5](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Provera 1: Da li se kontroler leta uopšte vidi?

**Preko USB-a:**

1. Proverite da je kontroler leta napajan i da njegov USB kabl ide do prateći računar.
2. Probajte drugi kabl. Mnogi USB kablovi služe samo za punjenje i ne prenose podatke. Ako ploča svetli, ali **Kontroler leta je priključen** piše **Nije otkriveno**, kabl je obično uzrok.
3. Pod **Tip veze** izaberite **USB**, a **Port** ostavite na **Automatski**. Automatski pronalazi kontroler leta i prati ga ako se broj uređaja promeni.

**Preko TELEM porta (UART / serijski):**

1. Pod **Tip veze** izaberite **UART / serijski**.
2. Proverite ožičenje: kontroler leta **TX → RX** na prateći računar, **RX → TX** i **GND → GND**. Nedostajuća žica za masu je čest uzrok.
3. Nikad ne napajajte Raspberry Pi preko TELEM porta. Napajajte ga odvojeno.

> **Serijski port Raspberry Pi-ja**
>
> Instalater uključuje UART na Pi-ju i uklanja serijsku konzolu iz `cmdline.txt`. Na Pi 3, 4 ili Zero 2 W isključuje i Bluetooth, da ceo UART ostane slobodan. Ako ste posle programa UAVcast-Pro ponovo instalirali OS, ponovo pokrenite instalater.

## Provera 2: Uskladite podešavanja porta na kontroleru leta

Na TELEM portu kontroler leta mora da govori MAVLink brzinom na kojoj UAVcast-Pro sluša. USB veze ne koriste brzinu (baud).

1. Povežite kontroler leta sa Mission Planner-om ili QGroundControl-om preko USB-a.
2. Otvorite punu listu parametara i nađite serijski port na koji ste povezali: `SERIAL1` za TELEM1, `SERIAL2` za TELEM2.
3. Postavite `SERIALx_PROTOCOL` na `2` (MAVLink2). Upišite parametre i ponovo pokrenite kontroler leta.
4. Zabeležite `SERIALx_BAUD`. U UAVcast-Pro ostavite **Brzina (baud)** na **Automatski** ili izaberite istu vrednost.

Sa **Automatski**, UAVcast-Pro proba brzine 57600, 115200, 921600, 1500000, 460800, 230400 i 500000 bauda, i pamti onu koja je radila. Status prikazuje *Trying … baud (n of 7)* dok traži.

> **Neka UAVcast-Pro sam traži**
>
> Pritisnite **Automatsko otkrivanje**. Ono pauzira vezu, sluša na svakom portu i brzini, pa čuva ono što pronađe. Ovo može da potraje do minut. Ako javi **Kontroler leta nije pronađen**, otvorite **Prikaži šta je probano** da vidite svaki port i brzinu koji su provereni.

## Provera 3: Oštećeni podaci

Ako **Čitljivi podaci kontrolera leta** prikazuje procenat *oštećenja*, bajtovi stižu, ali su oštećeni. To obično znači labav ili dug kabl, nedostajuću žicu za masu ili šum od motora i kablova za napajanje.

- Ponovo postavite konektore i skratite kabl.
- Vodite signalne žice dalje od ESC-a i kablova baterije.
- Probajte manji `SERIALx_BAUD`, na primer 57600 ili 115200.

## Provera 4: Port je zauzet

Lista **Port** označava portove koje drži drugi program (*zauzeo …*). Zaustavite taj program, na primer MAVProxy ili drugi ruter koji ste sami pokrenuli, ili izaberite drugi port.

## Provera 5: Da li je veza uključena?

Na vrhu stranice **Veza uključena** mora biti uključena. Ako status kaže **Veza zaustavljena**, pritisnite **Poveži**. Podešavanja se primenjuju odmah, bez ponovnog pokretanja.

## Još uvek nema heartbeat-a?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **Mavlink menadžer**. Fajl `diagnostics.txt` u arhivi navodi serijske uređaje, ko ih koristi i događaje USB-a i napajanja iz kernela, a to podršci treba za probleme sa vezom.

Kad kontroler leta prikaže **Povezano**, a zemaljska stanica i dalje čeka, idite na [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/).

Srodno: [Veza sa kontrolerom leta](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/) · [Zahtevi za hardver](https://docs.uavmatrix.com/sr/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/
