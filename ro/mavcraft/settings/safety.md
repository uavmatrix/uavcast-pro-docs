# Siguranță

> Setați ce face vehiculul ArduPilot sau PX4 la baterie scăzută, la pierderea radioului sau a stației la sol, plus altitudinea de revenire, viteza de aterizare și geofence-ul, în MavCraft GCS.

Fila **Siguranță** din marginea din dreapta stabilește ce face vehiculul de la sine când ceva merge prost. Aceste setări sunt parametri de pe vehicul, deci continuă să funcționeze când MavCraft este închis.

O valoare se trimite vehiculului când o schimbați. Vedeți doar secțiunile și setările pe care le are vehiculul. Imaginile de aici arată un copter ArduPilot. **Arată toți parametrii** deschide lista completă în Parametri.

> **Testați înainte să vă bazați pe ea**
>
> După o schimbare, verificați-o la sol, cu elicele demontate, sau zburați mai întâi în [simulator](https://docs.uavmatrix.com/ro/mavcraft/simulator/).

## Baterie

![Secțiunea Baterie: tensiune scăzută 14 V cu acțiunea RTL, tensiune critică 13.2 V cu acțiunea Aterizare, capacitate scăzută oprită și capacitate 5200 mAh](https://docs.uavmatrix.com/ro/img/mavcraft/settings/safety-battery.webp)

Există două niveluri. **Scăzut** ar trebui să lase suficientă energie ca să zburați acasă. **Critic** este ultima șansă de a ateriza.

- **Tensiune scăzută** și **Acțiune la nivel scăzut:** de obicei **RTL**.
- **Tensiune critică** și **Acțiune critică:** de obicei **Aterizare**.
- **Capacitate scăzută:** se consideră și scăzut când rămân mai puțin de atâția mAh. 0 o oprește.
- **Capacitate:** dimensiunea bateriei în mAh.

Un început obișnuit pentru LiPo este 3.5 V pe celulă pentru scăzut și 3.3 V pentru critic. Pentru 4 celule, asta înseamnă 14.0 V și 13.2 V. Verificați fișa tehnică a bateriei dumneavoastră.

Pe PX4, nivelurile sunt în procente: **Scăzut**, **Critic** și **Prag de urgență**.

## Radio

![Secțiunea Radio: Acțiune radio RTL și PWM radio 975 µs](https://docs.uavmatrix.com/ro/img/mavcraft/settings/safety-radio.webp)

Ce face vehiculul când semnalul emițătorului se pierde.

- **Acțiune radio:** de obicei **RTL**.
- **PWM radio:** semnalul se consideră pierdut când accelerația este sub această valoare. Setați-o cu cel puțin 10 µs sub cea mai mică accelerație și peste ce trimite receptorul când a pierdut emițătorul.

Pe PX4, **Timeout pierdere radio** este cât trebuie să lipsească semnalul.

## Legătura cu stația la sol

![Secțiunea Legătura cu stația la sol: Acțiune GCS RTL și Timeout GCS 5 secunde](https://docs.uavmatrix.com/ro/img/mavcraft/settings/safety-gcs.webp)

Ce face vehiculul când nu mai aude MavCraft.

- **Acțiune GCS:** ce să facă. Porniți asta când zburați fără emițător, de exemplu prin 4G.
- **Timeout GCS:** câte secunde să aștepte. O rețea mobilă poate avea scurte întreruperi, deci 5 secunde sau mai mult evită alarmele false.

> **notă**
>
> Cu asta pornit, închiderea MavCraft sau a legăturii lui în zbor declanșează și acțiunea.

## EKF

![Secțiunea EKF: Acțiune EKF Aterizare și prag EKF 0.8](https://docs.uavmatrix.com/ro/img/mavcraft/settings/safety-ekf.webp)

EKF calculează unde este vehiculul. Când nu mai este sigur, de exemplu cu GPS slab sau cu o busolă perturbată, pornește această acțiune. Lăsați pragul la 0.8, dacă nu știți de ce îl schimbați.

## Revenire

![Secțiunea Revenire: altitudine de revenire 30 m, viteză de revenire 0, orbitare deasupra punctului de start 5 secunde și viteză de aterizare 0.5 m/s](https://docs.uavmatrix.com/ro/img/mavcraft/settings/safety-return.webp)

- **Altitudine de revenire:** vehiculul urcă la această înălțime înainte să zboare spre punctul de start. Setați-o mai sus decât orice copac, catarg și clădire din jurul dumneavoastră.
- **Viteza de revenire:** 0 folosește viteza normală a vehiculului.
- **Orbitare deasupra punctului de start:** cât timp așteaptă deasupra punctului de start înainte să aterizeze.
- **Viteza de aterizare:** viteza pentru ultima parte a aterizării.

## Geofence

![Secțiunea Geofence: Geofence pornit, altitudine maximă 100 m, rază 300 m și acțiune geofence RTL sau Aterizare](https://docs.uavmatrix.com/ro/img/mavcraft/settings/safety-fence.webp)

O limită la care vehiculul întoarce.

- **Geofence:** pornit sau oprit.
- **Altitudine maximă** și **Rază:** măsurate de la punctul de start.
- **Acțiune geofence:** ce se întâmplă când ajunge acolo.

Ca să desenați pe hartă zone în care vehiculul să rămână și zone pe care să le evite, folosiți fila **Geofence** din [Plan](https://docs.uavmatrix.com/ro/mavcraft/plan/).

## Offboard (PX4)

![Secțiunea Offboard pe un vehicul PX4: Acțiune la pierderea Offboard, modul Poziție](https://docs.uavmatrix.com/ro/img/mavcraft/settings/px4-offboard.webp)

Ce face un vehicul PX4 când un computer companion, care îl zboară în modul Offboard, nu mai trimite nimic.

## Alți piloți automați

Unele controlere de zbor se raportează ca ArduPilot sau PX4, dar folosesc propriile nume de parametri. MavCraft atunci listează parametrii care par legați de siguranță. Citiți manualul controlerului de zbor înainte să-i schimbați.

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/safety/
