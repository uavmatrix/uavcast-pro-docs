# Fernsteuerung

> Flugmodi ändern, Drohnen scharf und unscharf schalten, Missionen ausführen und eine Preflight-Kalibrierung starten – im UAV-Steuerpult des Fleet Manager, mit Sicherheitsprüfungen.

Das **UAV-Steuerpult** sendet Befehle über UAVcast-Pro an den Flugcontroller, und zwar über die verschlüsselte Verbindung des Fleet Manager. Es funktioniert über jede Internetverbindung der Drohne, auch über 4G, und braucht kein VPN.

Öffnen Sie es über **Betrieb** auf einer [Flotte](https://docs.uavmatrix.com/de/fleet-manager/fleet/)-Karte oder über **Steuerung** im Popup einer Drohne auf der [Flottenkarte](https://docs.uavmatrix.com/de/fleet-manager/map/). Auf der Karte hat das Steuerpult außerdem die Reiter **Terminal** und **Protokolle**.

![UAV-Steuerpult mit den Spalten Flugmodus, Mission und Aktionen für einen scharfen Quadrocopter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*UAV-Steuerpult für einen scharfen Quadrocopter im Modus LOITER: Flugmodus mit den Schaltflächen RTL, Kreisen und Loiter, Mission mit der ausgewählten Vermessung mit 18 Wegpunkten und Aktionen mit Scharfschalten und Entwaffnen.*

Nur **Eigentümer** und **Admins** können Befehle senden. Siehe [Rollen und Berechtigungen](https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/).

> **Befehle aus der Ferne bewegen echte Fluggeräte**
>
> Ein Befehl aus dem Fleet Manager wirkt auf das Fluggerät, als hätte eine Bodenstation ihn gesendet. Lassen Sie bei jedem Flug einen Piloten mit Bodenstation oder Funkfernsteuerung das Fluggerät führen, beachten Sie die örtlichen Regeln für Fernflug und BVLOS-Betrieb, und betrachten Sie den Fleet Manager als Werkzeug zur Überwachung und Einsatzsteuerung, nicht als Ihre einzige Verbindung.

## Kopfbereich

Der Kopfbereich zeigt den Status der Drohne, die Markierungen **SCHARF** und **FAILSAFE**, ein Badge **GCS-Failsafe**, die Farbauswahl für die Karte (**Kartenfarbe ändern**, mit **Auf automatisch zurücksetzen**) und einen **Details**-Link zur [UAV-Seite](https://docs.uavmatrix.com/de/fleet-manager/fleet/uav-details/).

Ist der GCS-Failsafe des Flugcontrollers aus, warnt das Steuerpult: **GCS-Failsafe nicht aktiviert. Ohne GCS-Failsafe kehrt das Fluggerät nicht zum Startpunkt zurück, wenn es die Verbindung zur Bodenstation verliert.** Richten Sie den Failsafe in Ihrer Bodenstationssoftware ein (ArduPilot-Parameter `FS_GCS_ENABLE`), bevor Sie außerhalb der Sichtweite fliegen.

## Flugmodus

Wählen Sie einen Modus aus dem Auswahlmenü oder nutzen Sie die Schnellschaltflächen **RTL**, **Kreisen** und **Loiter** (bei Rovern **Halten**). Jeder Moduswechsel verlangt eine Bestätigung. Je gefährlicher der Modus, desto strenger die Prüfung:

| Bestätigung | Modi |
| --- | --- |
| Einfache Abfrage **Auf *MODUS* wechseln?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Bestätigung mit einer Beschreibung, was der Modus macht | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Modusnamen eingeben, um zu bestätigen | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialog zur Bestätigung des Moduswechsels, der auffordert, LAND einzugeben](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Bestätigung für LAND: Dieser Modus muss zur Bestätigung eingegeben werden.*

Die Modusliste stammt von ArduPilot (Copter, Plane, Rover und Sub). Bei einem PX4-Flugcontroller wechseln Sie die Modi in Ihrer Bodenstation.

## Mission

Startet [Missionen](https://docs.uavmatrix.com/de/fleet-manager/missions/), die in Ihrer Organisation gespeichert sind:

- **Mission auswählen** wählt eine gespeicherte Mission aus. Der Zähler zeigt den aktuellen und den gesamten Wegpunkt, zum Beispiel `3/18`, oder **Keine**.
- **Starten** liest zuerst die Mission auf der Drohne aus und vergleicht sie mit der ausgewählten. Weichen beide ab, bietet **Mission nicht auf der Drohne geladen** die Option **Hochladen & starten** an.
- **Stoppen**, **Lesen** (holt die Mission von der Drohne) und **Leeren**.

Jede Aktion verlangt eine Bestätigung.

## Aktionen

- **Scharfschalten** und **Entwaffnen**. Der Dialog zum Scharfschalten sagt: **Das UAV wird scharf geschaltet. Stellen Sie vor dem Scharfschalten sicher, dass sich keine Personen im Bereich der Propeller befinden.** Haken Sie **Scharfschalten erzwingen (Vorab-Prüfungen umgehen)** nur auf dem Prüfstand an: Damit überspringen Sie die Prüfungen, die einen unsicheren Start verhindern.
- **Aktion auswählen... → Preflight-Kalibrierung** kalibriert das Gyroskop und richtet den Beschleunigungssensor aus. Halten Sie das Fluggerät vollständig still auf einer ebenen Fläche und wählen Sie dann **Kalibrierung starten**.

![Dialog zum Scharfschalten mit Propellerwarnung und Kontrollkästchen Scharfschalten erzwingen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialog zum Scharfschalten mit der Propellerwarnung. Das Kästchen Scharfschalten erzwingen (Vorab-Prüfungen umgehen) ist nicht angehakt.*

Für Scharfschalten, unscharf schalten und Preflight-Kalibrierung braucht die Drohne UAVcast-Pro **6.3.0_rc13** oder neuer. Bei älteren Versionen zeigt das Steuerpult **UAVcast-Upgrade erforderlich**. Siehe [Aktualisieren](https://docs.uavmatrix.com/de/get-started/updating/).

## Wenn ein Befehl nicht ausgeführt wird

- Die Drohne muss online sein. Befehle an eine offline Drohne schlagen fehl.
- Der Fleet Manager wartet, bis die Drohne jeden Befehl bestätigt. Lehnt der Flugcontroller ab, etwa beim Scharfschalten mit fehlgeschlagenen Vorab-Prüfungen, erscheint der Fehler im Steuerpult und in den Statusmeldungen der Drohne.
- Meldungen des Flugcontrollers (Fehler bei den Vorab-Prüfungen, Moduswechsel) erscheinen im Popup der Drohne auf der Karte und im Reiter [Protokolle](https://docs.uavmatrix.com/de/fleet-manager/fleet/uav-details/#logs).

Für Smartphone-Bildschirme lesen Sie [Lite-Ansicht](https://docs.uavmatrix.com/de/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-control/
