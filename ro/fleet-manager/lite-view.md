# Vizualizarea simplificată

> Vizualizarea simplificată este ecranul de control pentru telefon din Fleet Manager: lista flotei, bateria, GPS-ul și altitudinea în timp real, modurile de zbor și pornirea, pauza și RTL-ul misiunii.

**Control simplificat** este o versiune a Fleet Manager potrivită pentru telefon, folosită pe teren: butoane mari, doar esențialul și actualizări în timp real prin datele mobile.

## Deschiderea vizualizării simplificate

Pe telefon, conectați-vă în Fleet Manager, deschideți meniul și selectați **Flotă → Vizualizare simplificată**. Puteți merge direct și la `https://fleet-manager.uavmatrix.com/lite`. Adăugați pagina pe ecranul principal pentru acces dintr-o atingere.

## Lista flotei

Lista arată fiecare dronă cu starea și bateria (portocaliu sub 40 %, roșu sub 20 %), indicatorul **Actualizări live active** și numărul **n online / n în total**. Atingeți o dronă ca să deschideți ecranul ei de control.

![Lista flotei din vizualizarea simplificată pe un telefon, cu mai multe drone, stare și baterie](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Vizualizarea simplificată pe un telefon de 390 × 844: lista flotei cu 33 online / 46 în total, modul de zbor și bateria fiecărei drone.*

## Ecranul dronei

- Bannere pentru **Vehicul armat** și **Failsafe activ**.
- Carduri pentru **Baterie**, **GPS**, **Altitudine** și **Viteză**.
- **ID dispozitiv**, **Organizație**, **Poziție** și **Vezi toate detaliile** (deschide pagina completă a dronei).

![Ecranul dronei în vizualizarea simplificată, cu bannerul de armare, cardurile de stare și butoanele de control](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Vizualizarea simplificată pentru o dronă armată în AUTO: bannerul Vehicul armat, cardurile Baterie, GPS, Altitudine și Viteză, și comenzile pentru mod și misiune.*

### Starea de siguranță

Vizualizarea simplificată arată **ARMAT** (*Motoare active - fiți atenți*) sau **DEZARMAT** (*Vă puteți apropia în siguranță*), dar nu are buton de armare sau dezarmare: **Din motive de siguranță, armarea/dezarmarea trebuie efectuată din stația de control de la sol (QGC, Mission Planner).**

### Modul de zbor (Proprietar și Administrator)

**Acces rapid** arată modurile folosite cel mai des pentru tipul vehiculului, iar **Toate modurile** lista completă. Modurile sigure se schimbă după o confirmare simplă; modurile de navigație și cele periculoase cer **Treceți la *MOD*?** cu o verificare mai strictă, ca în [panoul de control](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-control/#flight-mode).

### Controlul misiunii (Proprietar și Administrator)

Pentru o misiune deja încărcată pe dronă:

- **Pornește** / **Reia**, **Pauză**, **RTL** și **Oprește**, fiecare cu confirmare. Roverele folosesc HOLD în loc de LOITER pentru a pune pe pauză și a opri.
- **Salt la un punct de traseu**: alegeți numărul cu − și +, apoi **Salt la WP n**. **În prezent la punctul de traseu n** arată progresul.
- **Reîncarcă datele misiunii** reîncarcă misiunea de pe dronă.

Dacă drona nu are misiune, apare **Nicio misiune încărcată**. Mai întâi încărcați una din [Misiuni](https://docs.uavmatrix.com/ro/fleet-manager/missions/), de pe calculator.

Source: https://docs.uavmatrix.com/ro/fleet-manager/lite-view/
