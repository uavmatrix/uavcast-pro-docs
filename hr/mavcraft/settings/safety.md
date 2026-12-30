# Sigurnost

> Postavite što vaše vozilo ArduPilot ili PX4 radi pri maloj bateriji, izgubljenom radiju ili izgubljenoj zemaljskoj stanici, te visinu povratka, brzinu slijetanja i geoogradu u MavCraft GCS-u.

Kartica **Sigurnost** na desnom rubu određuje što vozilo radi samo od sebe kad nešto krene po zlu. Ove postavke su parametri na vozilu, pa rade i kad je MavCraft zatvoren.

Vrijednost se šalje vozilu čim je promijenite. Vidite samo odjeljke i postavke koje vaše vozilo ima. Slike ovdje prikazuju ArduPilot multikopter. **Prikaži sve parametre** otvara punu listu u Parametrima.

> **Provjerite prije nego mu vjerujete**
>
> Nakon promjene provjerite na tlu, s uklonjenim propelerima, ili prvo letite u [simulatoru](https://docs.uavmatrix.com/hr/mavcraft/simulator/).

## Baterija

![Odjeljak Baterija: nizak napon 14 V s radnjom RTL, kritični napon 13,2 V s radnjom Slijetanje, mali kapacitet isključen i kapacitet 5200 mAh](https://docs.uavmatrix.com/hr/img/mavcraft/settings/safety-battery.webp)

Postoje dvije razine. **Nisko** treba ostaviti dovoljno snage da se vrati na početni položaj. **Kritično** je zadnja prilika za slijetanje.

- **Nizak napon** i **Radnja za nisku razinu:** obično **RTL**.
- **Kritični napon** i **Kritična radnja:** obično **Slijetanje**.
- **Mali kapacitet:** smatra se niskim i kad je preostalo manje od ovoliko mAh. 0 to isključuje.
- **Kapacitet:** veličina baterije u mAh.

Uobičajeni početak za LiPo je 3,5 V po ćeliji za nisko i 3,3 V za kritično. Za 4 ćelije to je 14,0 V i 13,2 V. Provjerite podatkovni list vaše baterije.

Na PX4 razine su u postocima: **Nisko**, **Kritično** i **Prag za nuždu**.

## Radio

![Odjeljak Radio: Radnja radija RTL i Radio PWM 975 µs](https://docs.uavmatrix.com/hr/img/mavcraft/settings/safety-radio.webp)

Što vozilo radi kad se izgubi signal predajnika.

- **Radnja radija:** obično **RTL**.
- **Radio PWM:** signal se smatra izgubljenim kad je gas ispod ove vrijednosti. Postavite je najmanje 10 µs ispod najnižeg gasa i iznad onoga što prijemnik šalje kad je izgubio predajnik.

Na PX4, **Vremensko ograničenje gubitka radija** je koliko dugo signal mora biti izgubljen.

## GCS veza

![Odjeljak GCS veza: radnja GCS-a RTL i vremensko ograničenje GCS-a 5 sekundi](https://docs.uavmatrix.com/hr/img/mavcraft/settings/safety-gcs.webp)

Što vozilo radi kad više ne čuje MavCraft.

- **Radnja GCS-a:** što učiniti. Uključite ovo kad letite bez predajnika, na primjer preko 4G-a.
- **Vremensko ograničenje GCS-a:** koliko sekundi čekati. Mobilna mreža može imati kratke prekide, pa 5 sekundi ili više sprječava lažne alarme.

> **napomena**
>
> Kad je ovo uključeno, zatvaranje MavCraft-a ili prekid njegove veze u letu također pokreće radnju.

## EKF

![Odjeljak EKF: radnja EKF-a Slijetanje i prag EKF-a 0,8](https://docs.uavmatrix.com/hr/img/mavcraft/settings/safety-ekf.webp)

EKF određuje gdje je vozilo. Kad nije više siguran, na primjer uz loš GPS ili poremećen kompas, pokreće se ova radnja. Prag ostavite na 0,8, osim ako znate zašto ga mijenjate.

## Povratak

![Odjeljak Povratak: visina povratka 30 m, brzina povratka 0, kruženje na početnom položaju 5 sekundi i brzina slijetanja 0,5 m/s](https://docs.uavmatrix.com/hr/img/mavcraft/settings/safety-return.webp)

- **Visina povratka:** vozilo se penje na ovu visinu prije leta do početnog položaja. Postavite je višu od svakog drveta, jarbola i zgrade oko vas.
- **Brzina povratka:** 0 koristi uobičajenu brzinu vozila.
- **Kruženje na početnom položaju:** koliko dugo čeka iznad početnog položaja prije slijetanja.
- **Brzina slijetanja:** brzina za zadnji dio slijetanja.

## Geoograda

![Odjeljak Geoograda: Geoograda uključena, maksimalna visina 100 m, polumjer 300 m i radnja geoograde RTL ili Slijetanje](https://docs.uavmatrix.com/hr/img/mavcraft/settings/safety-fence.webp)

Granica pri kojoj vozilo okreće natrag.

- **Geoograda:** uključena ili isključena.
- **Maksimalna visina** i **Polumjer:** mjereno od početnog položaja.
- **Radnja geoograde:** što se dogodi kad vozilo dođe do nje.

Za crtanje područja u kojima vozilo mora ostati i područja u koja ne smije ući, na karti koristite karticu **Geoograda** u [Planu](https://docs.uavmatrix.com/hr/mavcraft/plan/).

## Offboard (PX4)

![Odjeljak Offboard na PX4 vozilu: radnja pri gubitku Offboarda, način Position](https://docs.uavmatrix.com/hr/img/mavcraft/settings/px4-offboard.webp)

Što PX4 vozilo radi kad pomoćno računalo koje ga leti u Offboard načinu prestane javljati.

## Ostali autopiloti

Neki kontroleri leta predstavljaju se kao ArduPilot ili PX4, ali koriste vlastite nazive parametara. MavCraft tada navodi parametre koji izgledaju vezano uz sigurnost. Prije nego što ih promijenite, pročitajte priručnik kontrolera leta.

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/safety/
