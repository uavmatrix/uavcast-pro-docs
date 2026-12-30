# Vehicul, Ieșiri și Pre-zbor

> Armați, decolați, schimbați modul de zbor și verificați starea vehiculului în MavCraft GCS. Mutați servo-uri și relee, rulați funcțiile aux RC și configurați lista de verificare pre-zbor.

Cele trei file din marginea din dreapta țin de vehiculul din fața dumneavoastră.

## Acțiuni

![Secțiunea Acțiuni din panoul Vehicul: Glisează pentru armare, Armează și decolează 10 m, Armează și pornește misiunea, RTL, Aterizare, Altitudine de decolare 10 m și Viteza față de sol cu un buton Setează](https://docs.uavmatrix.com/ro/img/mavcraft/settings/vehicle-actions.webp)

- **Glisează pentru armare:** trageți mânerul până la capăt. Glisați din nou ca să dezarmați.
- **Armează și decolează:** armează și urcă la **Altitudinea de decolare** pe care o setați sub butoane.
- **Armează și pornește misiunea:** zboară misiunea care este pe vehicul.
- **RTL** revine la punctul de start. **Aterizează** îl face să aterizeze chiar acolo unde se află vehiculul.
- **Viteza față de sol:** schimbă viteza în zbor.

> **pericol**
>
> Motoarele pot porni imediat ce vehiculul este armat. Țineți oamenii departe de elice și scoateți elicele când faceți teste pe banc.

## Moduri de zbor

![Secțiunea Moduri de zbor cu un buton pentru fiecare mod, cum sunt Stabilize, Guided, Loiter și RTL](https://docs.uavmatrix.com/ro/img/mavcraft/settings/vehicle-modes.webp)

Apăsați un mod ca să treceți la el. Lista arată modurile pe care le are acest vehicul. Cât timp vehiculul este armat, MavCraft vă întreabă înainte să treacă la un mod care cere joystick-urile pilotului.

## Starea vehiculului

![Secțiunea Starea vehiculului: RC OK, varianța EKF 0.10, vibrații, încărcarea CPU și calitatea legăturii, cu valori bune în verde](https://docs.uavmatrix.com/ro/img/mavcraft/settings/vehicle-health.webp)

- **Varianța EKF:** cât de sigur este pilotul automat de poziția sa. Verde înseamnă bine. ArduPilot avertizează la 0.8.
- **Vibrații:** pe cele trei axe, în m/s². Rămâneți sub 30.
- **Încărcarea CPU** a controlerului de zbor.
- **Legătură:** mesaje pe secundă și câte s-au pierdut.

## Configurare și calibrare

![Secțiunea Configurare și calibrare cu butoane pentru fiecare pagină de configurare și Repornește vehiculul](https://docs.uavmatrix.com/ro/img/mavcraft/settings/vehicle-setup.webp)

Fiecare buton deschide o pagină din **Configurare**, cum sunt cadrul, busola, radioul și testul motoarelor. **Repornește vehiculul** repornește controlerul de zbor. Funcționează doar când vehiculul este dezarmat.

## Ieșiri

Fila **Ieșiri** mută servo-uri și comută relee manual, pentru un cleste, o lumină sau un declanșator de cameră.

> **avertisment**
>
> Ieșirile care acționează motoare sau suprafețe de comandă pot mișca vehiculul. MavCraft le ascunde până apăsați **+4 ieșiri pentru motoare**, și întreabă înainte să trimită ceva către ele sau cât timp vehiculul este armat. Scoateți elicele înainte să testați.

### Ieșiri servo

![Secțiunea Ieșiri servo: un rând pentru fiecare ieșire, cu butoanele Jos, Mijloc, Sus și Comută. Ieșirea 9 se numește Cleste, iar ieșirea 10 Lumini](https://docs.uavmatrix.com/ro/img/mavcraft/settings/outputs-servos.webp)

- **Jos**, **Mijloc** și **Sus** trimit valoarea PWM respectivă. **Comută** merge la Jos sau la Sus, care este mai departe.
- Faceți clic pe creion ca să **dați un nume ieșirii** și să setați valorile Jos și Sus. Pornesc de la 1100 și 1900 µs și se salvează pentru acest vehicul.
- ArduPilot lasă să mutați doar ieșirile nealocate, RC passthrough, cleste sau pulverizator. Celelalte sunt marcate **în uz**.

### Relee

![Secțiunea Relee cu un releu numit Reflector și butoanele Oprit, Pornit și Comută](https://docs.uavmatrix.com/ro/img/mavcraft/settings/outputs-relays.webp)

Un rând pentru fiecare releu configurat pe vehicul. Faceți clic pe creion ca să le dați nume.

Nu vedeți niciun releu în listă? Setați funcția și pinul unui releu în Parametri, de exemplu:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Funcții aux

![Secțiunea Funcții aux cu rânduri pentru Camera Trigger, Gripper, Fence Enable și Relay2 On/Off, fiecare cu Jos, Mijloc și Sus](https://docs.uavmatrix.com/ro/img/mavcraft/settings/outputs-aux.webp)

Rulează una dintre funcțiile aux RC ale ArduPilot fără un comutator pe emițător. Alegeți o funcție din listă, apoi faceți clic pe **Jos**, **Mijloc** sau **Sus**, ca și cum ați muta comutatorul. Faceți clic pe **+** ca să adăugați un rând. Rândurile se salvează pentru acest vehicul.

### Ieșiri PX4

![Secțiunea Actuatoare Offboard pe un vehicul PX4: Actuatorul 1 pe MAIN 5 și Actuatorul 2 pe MAIN 6, cu Jos, Mijloc și Sus](https://docs.uavmatrix.com/ro/img/mavcraft/settings/px4-actuators.webp)

Pe PX4 puteți muta ieșirile setate pe **Offboard Actuator Set 1** până la **6**. Setați mai întâi această funcție la **Configurare › Actuatoare**. **Ieșiri live** arată valoarea de pe fiecare ieșire chiar acum.

## Pre-zbor

Fila **Pre-zbor** arată lista dumneavoastră de verificare, cu o listă separată pentru copter, avioane, VTOL și rover. MavCraft alege lista care se potrivește vehiculului conectat. Contorul de sus arată câte puncte au trecut.

### Verificările pilotului automat

![Secțiunea Verificările pilotului automat: Nu se poate arma, cu Busola nu este calibrată în roșu și un link Repară](https://docs.uavmatrix.com/ro/img/mavcraft/settings/preflight-autopilot.webp)

Ce spune chiar pilotul automat despre armare. Dacă nu se poate arma, fiecare motiv este listat aici, iar **Repară** deschide pagina unde îl puteți rezolva.

### Verificări automate

![Secțiunea Automat: fix GPS, sateliți, baterie, EKF și alte verificări cu un punct verde, galben sau roșu, valoarea acum și limita](https://docs.uavmatrix.com/ro/img/mavcraft/settings/preflight-automatic.webp)

MavCraft le citește de pe vehicul. Verde înseamnă trecut, roșu înseamnă netrecut, iar galben înseamnă că nu există încă informații. Numărul gri din dreapta este limita. Faceți clic pe creionul din partea de sus a panoului ca să schimbați limitele sau ca să adăugați și să eliminați verificări.

### Verificări manuale

![Secțiunea Manual: o listă de casete de bifat, cum sunt Elicele fixate și nedeteriorate, și Bateria fixată](https://docs.uavmatrix.com/ro/img/mavcraft/settings/preflight-manual.webp)

Lucruri pe care le puteți vedea doar dumneavoastră. Bifați-le pe măsură ce ocoliți vehiculul. Bifele se șterg după fiecare zbor. Folosiți creionul ca să scrieți propriile elemente.

### Opțiuni

![Secțiunea Opțiuni cu Avertizează la armare pornit](https://docs.uavmatrix.com/ro/img/mavcraft/settings/preflight-options.webp)

**Avertizează la armare** vă întreabă mai întâi dacă glisați pentru armare cu elemente nebifate. Nu blochează niciodată armarea.

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/vehicle/
