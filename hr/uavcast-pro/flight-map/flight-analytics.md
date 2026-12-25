# Analiza leta

> Iscrtajte MAVLink telemetriju uživo ili snimljenu .tlog datoteku u UAVcast-Pro Analizi leta. Odaberite do 10 parametara, usporedite ih kroz vrijeme i pregledajte let na dronu.

Analiza leta iscrtava MAVLink vrijednosti kroz vrijeme, bilo uživo s kontrolera leta ili iz snimljene `.tlog` datoteke. Koristite je za provjeru vibracija, pada napona baterije, držanja visine ili vrijednosti signala bez kopiranja zapisa na računalo. Otvorite **Karta leta → Analiza leta**.

![Kartica Analiza leta prije učitavanja zapisa, s porukom Nije učitana datoteka zapisa, gumbom Otvori datoteku zapisa, prekidačem Uživo i panelom Parametri](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Analiza leta prije učitavanja zapisa. Gumb Otvori datoteku zapisa učitava .tlog.*

## Iscrtavanje telemetrije uživo

1. Odaberite **Uživo**. Popis parametara se puni kako stižu poruke. Ako ostaje na *Čeka se MAVLink podatak*, prvo spojite kontroler leta.
2. Pretražite panel **Parametri** i označite vrijednosti za iscrtavanje. Možete iscrtati do **10** odjednom.
3. Uključite **Akumuliraj podatke** da zadržite svaku točku (*Pohranjuju se sve točke podataka*). Ako je isključeno, graf zadržava pomični prozor (*Zadnjih … točaka*).

## Analiza snimljenog zapisa

1. Odaberite **Otvori datoteku zapisa**.
2. Pod **Odaberi datoteku zapisa** odaberite snimljenu `.tlog` datoteku. Zapisi telemetrije dolaze iz [Snimki](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/) (prema zadanim postavkama jedan po armiranom letu).
3. Označite parametre za iscrtavanje. **Trajanje** i broj **Parametara** u datoteci prikazani su na vrhu.

**Poništi sve** uklanja sve iscrtane parametre.

## Odakle dolaze zapisi

Telemetrija se bilježi na dronu prema postavci **Snimaj telemetriju** pod **Kamera → Snimke → Postavke**: **Dok je armirano** (zadano), **Uvijek dok je spojeno** ili **Isključeno**. Iste `.tlog` datoteke otvaraju se u programima Mission Planner, MAVExplorer i UAV Log Viewer.

Bočna kartica **Snimke** na Karti leta prikazuje iste zapise telemetrije s **Poruke**, **Maks. visina** i **Udaljenost**, a omogućuje **Preuzmi .tlog**, **Izbriši** ili **Reproduciraj** zapis. Reprodukcija prenosi snimljenu telemetriju na kartu kao da dron leti.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/flight-map/flight-analytics/
