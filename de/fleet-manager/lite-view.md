# Lite-Ansicht

> Die Lite-Ansicht ist der Steuerbildschirm von Fleet Manager für das Smartphone: Flottenliste, Live-Akku, GPS und Höhe, Flugmodi sowie Starten, Pause und RTL für Missionen.

**Lite-Steuerung** ist eine für das Smartphone optimierte Version von Fleet Manager für den Einsatz vor Ort: große Schaltflächen, nur das Wesentliche und Live-Aktualisierung über das Mobilfunknetz Ihres Telefons.

## Lite-Ansicht öffnen

Melden Sie sich auf dem Smartphone bei Fleet Manager an, öffnen Sie das Menü und wählen Sie **Flotte → Lite-Ansicht**. Oder rufen Sie direkt `https://fleet-manager.uavmatrix.com/lite` auf. Legen Sie die Seite auf den Startbildschirm, dann öffnen Sie sie mit einem Tippen.

## Flottenliste

Die Liste zeigt jede Drohne mit Status und Akku (orange unter 40 %, rot unter 20 %), eine Anzeige **Live-Aktualisierung aktiv** und die Zahl **n online / n gesamt**. Tippen Sie auf eine Drohne, um ihren Steuerbildschirm zu öffnen.

![Flottenliste der Lite-Ansicht auf einem Smartphone mit mehreren Drohnen, Status und Akku](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Lite-Ansicht auf einem 390 × 844-Telefon: Flottenliste mit 33 online von 46 gesamt, Flugmodus und Akku je Drohne.*

## Drohnenbildschirm

- Banner für **Fahrzeug scharf** und **Failsafe aktiv**.
- Karten für **Akku**, **GPS**, **Höhe** und **Geschwindigkeit**.
- **Geräte-ID**, **Organisation**, **Position** und **Alle Details ansehen** (öffnet die vollständige UAV-Seite).

![Drohnenbildschirm der Lite-Ansicht mit Banner Fahrzeug scharf, Statuskarten und Steuerschaltflächen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Lite-Ansicht für eine scharfe Drohne im Modus AUTO: Banner Fahrzeug scharf, Karten für Akku, GPS, Höhe und Geschwindigkeit sowie die Steuerelemente für Modus und Mission.*

### Sicherheitsstatus

Die Lite-Ansicht zeigt **SCHARF** (*Motoren aktiv – Vorsicht*) oder **UNSCHARF** (*Annähern ist sicher*). Sie hat aber keine Schaltfläche zum Scharf- oder Unscharfschalten: **Aus Sicherheitsgründen sollte das Scharf- und Unscharfschalten über Ihre Bodenkontrollstation (QGC, Mission Planner) erfolgen.**

### Flugmodus (Eigentümer und Admin)

**Schnellzugriff** zeigt die Modi, die Sie für diesen Fahrzeugtyp am häufigsten nutzen. **Alle Modi** zeigt die vollständige Liste. Sichere Modi wechseln nach einer einfachen Bestätigung. Navigationsmodi und gefährliche Modi fragen **Zu *MODUS* wechseln?** mit einer strengeren Prüfung nach, wie im [Steuerungsfeld](https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-control/#flight-mode).

### Missionssteuerung (Eigentümer und Admin)

Für eine Mission, die bereits auf der Drohne liegt:

- **Starten** / **Fortsetzen**, **Pause**, **RTL** und **Stoppen**, jeweils mit Bestätigung. Rover nutzen HOLD statt LOITER zum Pausieren und Stoppen.
- **Zu Wegpunkt springen**: Wählen Sie die Nummer mit − und +, dann **Zu WP n springen**. **Aktuell bei Wegpunkt n** zeigt den Fortschritt.
- **Missionsdaten aktualisieren** lädt die Mission von der Drohne neu.

Hat die Drohne keine Mission, sehen Sie **Keine Mission geladen**. Laden Sie vorher eine Mission am Computer unter [Missionen](https://docs.uavmatrix.com/de/fleet-manager/missions/) hoch.

Source: https://docs.uavmatrix.com/de/fleet-manager/lite-view/
