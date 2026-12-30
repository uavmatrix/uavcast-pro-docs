# Analitika leta

> Iscrtajte MAVLink telemetriju uživo ili snimljenu .tlog datoteku u Analitici leta u UAVcast-Pro. Izaberite do 10 parametara, uporedite ih kroz vreme i pregledajte let na dronu.

Analitika leta crta MAVLink vrednosti kroz vreme, bilo uživo sa kontrolera leta ili iz snimljene `.tlog` datoteke. Koristite je da proverite vibracije, pad napona baterije, održavanje visine ili vrednosti signala bez kopiranja zapisa na računar. Otvorite **Mapa leta → Analitika leta**.

![Kartica Analitika leta sa porukom Nije učitana datoteka zapisa, dugmetom Otvori datoteku zapisa, prekidačem Uživo i panelom Parametri](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Analitika leta pre učitavanja zapisa. Otvori datoteku zapisa učitava .tlog.*

## Iscrtavanje telemetrije uživo

1. Izaberite **Uživo**. Lista parametara se puni kako stižu poruke. Ako ostane na *Čeka se MAVLink podatak*, prvo povežite kontroler leta.
2. Pretražite **Parametri** i štiklirajte vrednosti koje želite da iscrtate. Možete odjednom da iscrtate do **10**.
3. Uključite **Sakupljaj podatke** da sačuvate svaku tačku (*Čuvaju se sve tačke podataka*). Kada je isključeno, grafikon prikazuje klizni prozor (*Poslednjih … tačaka*).

## Analiza snimljenog zapisa

1. Izaberite **Otvori datoteku zapisa**.
2. U **Izaberi datoteku zapisa** izaberite snimljenu `.tlog` datoteku. Zapisi telemetrije dolaze sa stranice [Snimci](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/) (podrazumevano jedan za svaki armovan let).
3. Štiklirajte parametre za iscrtavanje. Na vrhu se prikazuju **Trajanje** i broj **Parametara** u datoteci.

**Obriši sve** uklanja sve iscrtane parametre.

## Odakle dolaze zapisi

Telemetrija se na dronu zapisuje prema podešavanju **Snimaj telemetriju** na **Kamera → Snimci → Podešavanja**: **Dok je armovano** (podrazumevano), **Uvek dok je povezano** ili **Isključeno**. Iste `.tlog` datoteke otvaraju se u Mission Planner-u, MAVExplorer-u i UAV Log Viewer-u.

Bočna kartica **Snimci** na mapi leta prikazuje iste zapise telemetrije sa **Poruke**, **Maks. visina** i **Rastojanje**, i omogućava vam da **Preuzmi .tlog**, **Obriši** ili **Pusti** zapis. Reprodukcija šalje snimljenu telemetriju na mapu kao da dron leti.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/flight-map/flight-analytics/
