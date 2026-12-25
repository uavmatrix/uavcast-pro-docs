# Bezbednost

> Podesite šta vaše vozilo ArduPilot ili PX4 radi kad nestane baterija, izgubi se radio ili stanica na zemlji, plus visina povratka, brzina sletanja i geoograda, u MavCraft GCS-u.

Kartica **Bezbednost** na desnoj ivici određuje šta vozilo radi samo od sebe kad nešto krene naopako. Ova podešavanja su parametri na vozilu, pa rade i kad je MavCraft zatvoren.

Vrednost se šalje vozilu kad je promenite. Vidite samo odeljke i podešavanja koja vaše vozilo ima. Slike ovde prikazuju ArduPilot kopter. **Prikaži sve parametre** otvara punu listu u Parametrima.

> **Proverite pre nego što mu verujete**
>
> Posle promene proverite na zemlji, sa skinutim propelerima, ili prvo poletite u [simulatoru](https://docs.uavmatrix.com/sr/mavcraft/simulator/).

## Baterija

![Odeljak Baterija: nizak napon 14 V sa radnjom RTL, kritičan napon 13,2 V sa radnjom Sleti, mali kapacitet isključen i kapacitet 5200 mAh](https://docs.uavmatrix.com/sr/img/mavcraft/settings/safety-battery.webp)

Postoje dva nivoa. **Nisko** treba da ostavi dovoljno energije za let kući. **Kritično** je poslednja prilika da sletite.

- **Nizak napon** i **Radnja pri niskom nivou:** obično **RTL**.
- **Kritičan napon** i **Kritična radnja:** obično **Sleti**.
- **Mali kapacitet:** važi kao nizak i kad je ostalo manje od ovoliko mAh. 0 ga isključuje.
- **Kapacitet:** veličina baterije u mAh.

Uobičajen početak za LiPo je 3,5 V po ćeliji za nizak i 3,3 V za kritičan nivo. Za 4 ćelije to je 14,0 V i 13,2 V. Proverite tehnički list baterije.

Na PX4 nivoi su u procentima: **Nisko**, **Kritično** i **Hitni prag**.

## Radio

![Odeljak Radio: Radnja radija RTL i Radio PWM 975 µs](https://docs.uavmatrix.com/sr/img/mavcraft/settings/safety-radio.webp)

Šta vozilo radi kad se izgubi signal predajnika.

- **Radnja radija:** obično **RTL**.
- **Radio PWM:** signal se računa kao izgubljen kad je gas ispod ove vrednosti. Postavite je najmanje 10 µs ispod najnižeg gasa, a iznad onoga što prijemnik šalje kad izgubi predajnik.

Na PX4, **Vreme čekanja na gubitak radija** je koliko dugo signal mora da nestane.

## Veza sa GCS-om

![Odeljak Veza sa GCS-om: GCS radnja RTL i GCS vreme čekanja 5 sekundi](https://docs.uavmatrix.com/sr/img/mavcraft/settings/safety-gcs.webp)

Šta vozilo radi kad više ne čuje MavCraft.

- **GCS radnja:** šta da radi. Uključite ovo kad letite bez predajnika, na primer preko 4G.
- **GCS vreme čekanja:** koliko sekundi da čeka. Mobilna mreža može imati kratke prekide, pa 5 sekundi ili više sprečava lažne uzbune.

> **napomena**
>
> Kad je ovo uključeno, zatvaranje MavCraft-a ili njegove veze u letu takođe pokreće radnju.

## EKF

![Odeljak EKF: EKF radnja Sleti i EKF prag 0,8](https://docs.uavmatrix.com/sr/img/mavcraft/settings/safety-ekf.webp)

EKF određuje gde se vozilo nalazi. Kad nije siguran, na primer zbog loših GPS podataka ili poremećenog kompasa, ova radnja se pokreće. Držite prag na 0,8, osim ako znate zašto ga menjate.

## Povratak

![Odeljak Povratak: visina povratka 30 m, brzina povratka 0, kruženje kod početnog položaja 5 sekundi i brzina sletanja 0,5 m/s](https://docs.uavmatrix.com/sr/img/mavcraft/settings/safety-return.webp)

- **Visina povratka:** vozilo se penje na ovu visinu pre nego što poleti kući. Postavite je iznad svakog drveta, jarbola i zgrade oko vas.
- **Brzina povratka:** 0 koristi normalnu brzinu vozila.
- **Kruženje kod početnog položaja:** koliko dugo čeka iznad početnog položaja pre nego što sleti.
- **Brzina sletanja:** brzina za poslednji deo sletanja.

## Geoograda

![Odeljak Geoograda: Geoograda uključena, maks. visina 100 m, poluprečnik 300 m i radnja geoograde RTL ili Sleti](https://docs.uavmatrix.com/sr/img/mavcraft/settings/safety-fence.webp)

Granica pri kojoj vozilo okreće nazad.

- **Geoograda:** uključena ili isključena.
- **Maks. visina** i **Poluprečnik:** mere se od početnog položaja.
- **Radnja geoograde:** šta se dešava kad vozilo do nje dođe.

Da biste na mapi nacrtali zone u kojima sme i ne sme da se bude, koristite karticu **Geoograda** u [Planu](https://docs.uavmatrix.com/sr/mavcraft/plan/).

## Offboard (PX4)

![Odeljak Offboard na PX4 vozilu: radnja pri gubitku Offboard veze, režim Position](https://docs.uavmatrix.com/sr/img/mavcraft/settings/px4-offboard.webp)

Šta PX4 vozilo radi kad računar u pratnji, koji ga leti u Offboard režimu, utihne.

## Ostali autopiloti

Neki kontroleri leta se predstavljaju kao ArduPilot ili PX4, ali koriste sopstvena imena parametara. MavCraft tada prikazuje parametre koji izgledaju kao bezbednosni. Pročitajte priručnik kontrolera leta pre nego što ih menjate.

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/safety/
