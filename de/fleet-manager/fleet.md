# Flotte

> Die Seite Flotte zeigt jede UAV Ihrer Organisation mit Live-Status, Akkustand und letzter Meldung. Hier koppeln Sie Drohnen und öffnen die Steuerung.

**Flotte** (Seitenleiste **Flottenverwaltung → Flotte**) listet jede UAV in der ausgewählten Organisation. Die Liste aktualisiert sich live, daher können Sie sie neben der [Karte](https://docs.uavmatrix.com/de/fleet-manager/map/) auf einem Wandbildschirm offen lassen.

![Seite Flotte mit einem Raster aus UAV-Karten, die Online- und Offline-Status, Akkustand und Zuletzt gesehen zeigen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Seite Flotte mit UAVs (46): ONLINE-Karten mit Akkustand und abgeblendete OFFLINE-Karten mit Zeitangaben bei Zuletzt gesehen.*

## UAV-Karten

Der Kopfbereich zeigt **UAVs (n)**. Jede Karte zeigt:

- **Name** und ein Statusabzeichen: **ONLINE**, **OFFLINE** oder **KOPPLUNG**.
- **Akku** in Prozent. Er wird unter 50 % gelb und unter 20 % rot.
- **Zuletzt gesehen** als relative Zeit. Offline-Karten sind abgeblendet.
- **Erneut koppeln**, wenn die Drohne noch einmal gekoppelt werden muss (siehe [Drohne erneut koppeln](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Eine Drohne gilt als offline, wenn 20 Sekunden lang keine Nachricht von UAVcast-Pro eingeht. UAVcast-Pro sendet alle 5 Sekunden einen Heartbeat.

Zwei Schaltflächen auf jeder Karte:

- **Betrieb** öffnet das [UAV-Steuerpult](https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-control/): Flugmodi, scharf und unscharf schalten, Missionen.
- **Details** öffnet die [UAV-Seite](https://docs.uavmatrix.com/de/fleet-manager/fleet/uav-details/): Live-Telemetrie, Terminal, Protokolle, Systemaktionen, umbenennen und entfernen.

## Schaltflächen auf der Seite

- **Gerät koppeln** startet den [Kopplungsassistenten](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/). Nur Eigentümer und Admins.
- **Aktualisieren** lädt die Liste neu.
- **Brauchen Sie mehr Geräte?** → **Tarife ansehen** öffnet den UAVmatrix-Shop, in dem Sie weitere UAVcast-Pro-Lizenzen kaufen. Siehe [Lizenzen](https://docs.uavmatrix.com/de/fleet-manager/licenses/).

## Banner zum erneuten Koppeln

Wenn eine oder mehrere Drohnen ein älteres Verbindungszertifikat verwenden, zeigt ein Banner oben **n UAV(s) müssen erneut gekoppelt werden**. Koppeln Sie jede aufgelistete Drohne einmal erneut; sie behält ihren Namen und ihren Verlauf. Siehe [Drohne erneut koppeln](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Seite Flotte mit Banner zum erneuten Koppeln und Abzeichen Erneut koppeln auf zwei Karten](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Seite Flotte mit dem Banner 2 UAVs must be re-paired und dem Abzeichen Erneut koppeln auf den beiden betroffenen Karten.*

## Tipps für große Flotten

- **Benennen Sie Drohnen für die Karte.** Namen erscheinen auf den Kartenbeschriftungen und in den Bindungslisten. Eine Kennung wie ein Kennzeichen oder eine Rolle („Inspektion-07“) ist besser als der Standard-Hostname. Benennen Sie auf der UAV-Seite um.
- **Geben Sie jeder Drohne eine eigene Farbe.** Der Fleet Manager weist automatisch Farben aus einer 24-Farben-Palette zu. Legen Sie im Steuerpult eine feste Farbe fest (**Kartenfarbe ändern**) für Drohnen, die Ihr Team auf einen Blick erkennen soll.
- **Nutzen Sie Organisationen, um Kunden zu trennen.** Drohnen gehören genau einer Organisation an. Wenn Sie für mehrere Kunden arbeiten, die jeweils nur ihre eigenen Drohnen sehen sollen, legen Sie für jeden Kunden eine Organisation an.

Source: https://docs.uavmatrix.com/de/fleet-manager/fleet/
