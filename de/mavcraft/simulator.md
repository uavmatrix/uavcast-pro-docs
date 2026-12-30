# Simulator

> Starten Sie den echten ArduPilot- oder PX4-Autopiloten mit einem simulierten Copter, Flugzeug, VTOL, Rover oder U-Boot auf Ihrem eigenen Computer in MavCraft GCS und testen Sie Missionen, bevor Sie fliegen.

Die Seitenleiste **Simulator** führt den echten ArduPilot- oder PX4-Code auf Ihrem Computer mit einem simulierten Fluggerät aus. Nutzen Sie sie zum Lernen und um eine Mission oder eine Sicherheitseinstellung zu testen, bevor Sie fliegen.

Klicken Sie in der Kopfleiste auf **Simulator**, solange kein Fahrzeug verbunden ist, oder klicken Sie mit der rechten Maustaste auf die Karte der Ansicht Fliegen und wählen Sie **Hier simulieren**.

## Ein simuliertes Fluggerät starten

![Die Seitenleiste Simulator: die Home-Position, ArduPilot oder PX4, die Fahrzeugtypen, das Modell, die Firmware, der Kurs, die Simulationsgeschwindigkeit, die Anzahl der Fahrzeuge und die Schaltfläche Starten und verbinden](https://docs.uavmatrix.com/de/img/mavcraft/settings/sim-drawer.webp)

1. **Home:** Ziehen Sie den orangefarbenen Pin auf der Karte an die Stelle, an der das Fluggerät starten soll.
2. Wählen Sie **ArduPilot** oder **PX4**, den Fahrzeugtyp und das **Modell**.
3. Wählen Sie die Version der **Firmware**. **Stabil** ist die übliche.
4. Klicken Sie auf **Starten und verbinden**.

Der Simulator wird beim ersten Mal heruntergeladen, einige MB. Danach funktioniert er offline. Das Fluggerät verhält sich dann wie ein echtes: Schalten Sie es scharf, wechseln Sie den Modus und laden Sie eine Mission hoch.

- **Sim-Geschwindigkeit** lässt die Zeit schneller laufen, etwa um eine lange Mission zu testen.
- **Fahrzeuge** startet einen Schwarm. Jedes Fahrzeug bekommt seine eigene ID, jeweils 5 m voneinander entfernt.
- **Parameter löschen** startet mit den Standardeinstellungen statt mit denen vom letzten Mal.
- **Läuft** listet die Fahrzeuge auf, mit **Neu starten** und **Stopp**.

Um einen Plan zu testen, öffnen Sie [Planen](https://docs.uavmatrix.com/de/mavcraft/plan/) und wählen Sie **Im Simulator fliegen**. Der Plan wird für Sie hochgeladen.

> **Windows und PX4**
>
> Unter Windows läuft PX4 in WSL. Wenn Sie WSL nicht haben, führen Sie diesen Befehl einmal in PowerShell als Administrator aus und starten Sie Windows neu:
>
> ```powershell
> wsl --install
> ```

## Erweitert

![Der Abschnitt Erweitert: ein Feld für eine zusätzliche Befehlszeile mit --rate 400 als Beispiel und die Option Eigenen SITL-Build verwenden](https://docs.uavmatrix.com/de/img/mavcraft/settings/sim-advanced.webp)

- **Zusätzliche Befehlszeile:** Optionen, die an den Simulator weitergegeben werden. Bei PX4 tragen Sie Parameter als `NAME=VALUE` ein.
- **Eigenen SITL-Build verwenden:** startet ein Programm, das Sie selbst gebaut haben. Sie brauchen das unter macOS oder für eine Firmware, die Sie verändert haben.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# dann build/sitl/bin/arducopter auswählen
```

Für einen schnellen Blick ohne jede Einrichtung nutzen Sie stattdessen die [Demo](https://docs.uavmatrix.com/de/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/de/mavcraft/simulator/
