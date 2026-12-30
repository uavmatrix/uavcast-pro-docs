# Simulator

> Porniți pilotul automat real ArduPilot sau PX4 cu un copter, avion, VTOL, rover sau submarin simulat pe propriul calculator din MavCraft GCS și testați misiunile înainte să zburați.

Panoul **Simulator** rulează codul real ArduPilot sau PX4 pe calculatorul dumneavoastră, cu un vehicul simulat. Folosiți-l ca să învățați și ca să testați o misiune sau o setare de siguranță înainte să zburați.

Faceți clic pe **Simulator** din bara de sus cât timp niciun vehicul nu este conectat, sau faceți clic dreapta pe harta vizualizării Zbor și alegeți **Simulează aici**.

## Pornirea unui vehicul simulat

![Panoul Simulator: punctul de start, ArduPilot sau PX4, tipurile de vehicule, modelul, firmware-ul, direcția, viteza simulatorului, numărul de vehicule și butonul Pornește și conectează-te](https://docs.uavmatrix.com/ro/img/mavcraft/settings/sim-drawer.webp)

1. **Punct de start:** trageți acul portocaliu de pe hartă până în locul unde ar trebui să pornească vehiculul.
2. Alegeți **ArduPilot** sau **PX4**, tipul de vehicul și **Model**.
3. Alegeți versiunea **Firmware**. **Stabil** este cea obișnuită.
4. Faceți clic pe **Pornește și conectează-te**.

Simulatorul se descarcă prima dată, câțiva MB. După aceea funcționează offline. Vehiculul se comportă apoi ca unul real: îl armați, schimbați modul, încărcați o misiune.

- **Viteză simulator** face timpul să treacă mai repede, de exemplu ca să testați o misiune lungă.
- **Vehicule** pornește un roi. Fiecare vehicul primește propriul ID, la 5 m distanță unul de altul.
- **Șterge parametrii** pornește de la setările implicite, în loc de cele de data trecută.
- **Rulează** listează vehiculele, cu **Repornește** și **Oprește**.

Ca să testați un plan, deschideți [Plan](https://docs.uavmatrix.com/ro/mavcraft/plan/) și alegeți **Zboară în simulator**. Planul este încărcat pentru dumneavoastră.

> **Windows și PX4**
>
> Pe Windows, PX4 rulează în WSL. Dacă nu îl aveți, rulați o dată, în PowerShell ca administrator, comanda de mai jos și reporniți Windows:
>
> ```powershell
> wsl --install
> ```

## Avansat

![Secțiunea Avansat: un câmp pentru o linie de comandă suplimentară, cu --rate 400 ca exemplu, și Folosește propriul meu build SITL](https://docs.uavmatrix.com/ro/img/mavcraft/settings/sim-advanced.webp)

- **Linie de comandă suplimentară:** opțiuni trimise simulatorului. Pentru PX4, scrieți parametrii ca `NAME=VALUE`.
- **Folosește propriul meu build SITL:** rulează un program pe care l-ați compilat singur. Aveți nevoie de asta pe macOS sau pentru un firmware pe care l-ați modificat.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# apoi alegeți build/sitl/bin/arducopter
```

Pentru o privire rapidă, fără nicio configurare, folosiți în schimb [demo-ul](https://docs.uavmatrix.com/ro/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/ro/mavcraft/simulator/
