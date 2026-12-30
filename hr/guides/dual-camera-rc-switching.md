# Dvije kamere: prebacivanje RC kanalom ili dvostruki tok

> Spojite dvije kamere na UAVcast-Pro i prebacujte se između njih s RC predajnika ili šaljite oba toka istodobno s dvostrukim tokom. Postavke, portovi i procesor.

UAVcast-Pro radi s dvije kamere, na primjer prednjom i kamerom za gledanje prema dolje ili kamerom sa zumom. Birate između dva načina rada:

|  | **Prebacivanje** (zadano) | **Dvostruki tok** |
| --- | --- | --- |
| Što dobiva zemaljska stanica | Jedan video tok, koji prikazuje kameru 1 ili kameru 2 | Dva video toka istodobno |
| Kako birate | Oznake kamera u web sučelju ili RC kanal | Obje su uvijek uživo |
| Portovi | **Video port** | Kamera 1 na **Video port**, kamera 2 na **Video port (kamera 2)** (zadano: Video port + 1) |
| Procesor i propusnost | Jedno kodiranje | Dva kodiranja, otprilike dvostruko više na uplinku |

## Dodavanje druge kamere

1. Spojite obje kamere. Dvije CSI kamere na Pi 5, CSI i USB kamera ili dvije USB kamere, sve to radi.
2. Otvorite **Kamera → Postavke kamere**. Mjesta za kamere prikazuju **KAMERA 1** i **KAMERA 2**.
3. Kliknite **Dodaj kameru** na drugom mjestu i odaberite kameru.
4. U načinu prebacivanja koristi se **Koristit će se razlučivost i FPS kamere 1**. Ako kamera 2 podržava razlučivost kamere 1, uključite **Prilagodi razlučivosti kamere 1**; inače kamera 2 koristi vlastitu razlučivost i skalira se da odgovara.

Ako kamere nema na popisu, pogledajte [Kamera nije pronađena](https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/).

## 2a. Prebacivanje kamera s predajnika

1. Pod **Prebacivanje kamera RC kanalom** uključite **Omogući prebacivanje kamera RC kanalom**.
2. U **RC kanal** odaberite slobodan kanal. Zadani je kanal 7.
3. Dvopoložajni prekidač na predajniku dodijelite tom kanalu.
4. Pomaknite prekidač i pratite **Trenutni PWM**: ispod 1500 µs odabire kameru 1, iznad 1500 µs odabire kameru 2.

![Upravljačka ploča kamere s Omogući kameru postavljeno na Da, KAMERA 1 popunjena i prazno mjesto Dodaj kameru](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Upravljačka ploča kamere s jednom kamerom. Panel Prebacivanje kamera RC kanalom pojavljuje se ispod tek kad se doda KAMERA 2 i kad je dvostruki tok isključen.*

Dok je prebacivanje RC kanalom uključeno, oznake kamera u web sučelju ne prebacuju kamere. Isključite prebacivanje RC kanalom ako ponovno želite ručno birati kamere.

## 2b. Istodobno slanje obaju kamera

1. Uključite **Dvostruki tok**. Oznaka pokazuje **Oba uživo**.
2. Svaka kamera sada ima vlastitu razlučivost, FPS i bitrate pod **Postavke po kameri**.
3. Otvorite **Zemaljske stanice**. Svako odredište sada pokazuje **Video port (kamera 2)**. Ostavite ga praznim da koristi **Video port** + 1 (5601), ili unesite port.
4. Na zemaljskoj stanici primajte drugi tok na tom portu, na primjer s drugim izvorom videa u QGroundControlu ili GStreamer prozorom: pogledajte [Videa u zemaljskoj stanici](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/#set-up-the-receiving-side) za QGroundControl, Mission Planner i GStreamer na svim operativnim sustavima.

> **Pazite na procesor**
>
> UAVcast-Pro kodira video softverski. Uz dva toka pratite **Opterećenje sustava**. Kad piše **CPU je blizu granice**, smanjite razlučivost ili bitrate jednog toka ili isključite drugi tok. Za dvostruki tok preporučuje se Raspberry Pi 4 ili 5.

**Karta leta** prikazuje jedan prozor videa za svaki aktivni tok. Možete ih sakriti kao kartice na dnu karte.

## Planiranje portova

Uz uključen dvostruki tok, svako odredište koristi dva video porta, a zvuk (ako je uključeno **Šalji zvuk zemaljskim stanicama**) koristi video port + 2. Ako dodajete više odredišta na istom računalu, razmaknite video portove barem za tri, na primjer 5600 i 5610.

## Snimanje obiju kamera

Pod **Kamera → Snimke → Postavke**, **Snimaj kameru 2** radi samo uz uključen dvostruki tok. Pogledajte [Snimanje letova i pregled](https://docs.uavmatrix.com/hr/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/hr/guides/dual-camera-rc-switching/
