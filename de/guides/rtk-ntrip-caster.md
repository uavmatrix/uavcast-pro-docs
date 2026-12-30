# RTK-GPS über 4G mit einem NTRIP-Caster

> RTCM3-Korrekturen von einem NTRIP-Caster über LTE mit UAVcast-Pro an den Flugcontroller senden, für RTK Fixed, ohne Basisstation vor Ort.

UAVcast-Pro kann RTCM3-Korrekturen von einem NTRIP-Caster über die eigene Internetverbindung der Drohne abrufen und an den Flugcontroller weiterleiten. Sie erhalten RTK-Float- oder RTK-Fixed-Positionierung, ohne eine Basisstation oder ein separates Funkgerät mitzuführen. Jeder gängige NTRIP-v1- oder v2-Caster funktioniert.

```text
NTRIP-Caster ──RTCM3 über TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► Flugcontroller ──► RTK-GPS
      ▲                                    │
      └──────── GGA-Position (VRS) ────────┘
```

**Sie brauchen:**

- Ein RTK-fähiges GPS am Flugcontroller, zum Beispiel ein u-blox-F9P-Modul, Here3+ oder Septentrio Mosaic. Standard-Navigationsmodule M8N/M10 können kein RTK.
- UAVcast-Pro mit dem verbundenen Flugcontroller (**Verbunden**) und Internet auf der Drohne.
- Ein Caster-Konto: ein nationales CORS-Netz, ein kommerzieller Dienst (Trimble, Hexagon, Topcon …) oder der kostenlose Community-Caster rtk2go.com.

## 1. Den Caster eintragen

1. Öffnen Sie **Flugcontroller → NTRIP / RTK**.
2. Tragen Sie **Caster-Host** und **Port** ein (meist `2101`).
3. Aktivieren Sie **TLS (HTTPS) verwenden** nur, wenn Ihr Anbieter es verlangt. Kommerzielle Caster tun das oft, öffentliche selten.
4. Tragen Sie **Benutzername** und **Passwort** ein. Für rtk2go.com verwenden Sie Ihre E-Mail-Adresse als Benutzernamen und lassen das Passwort leer.
5. Drücken Sie **Verbindung testen**. Warten Sie auf **Der Caster hat die Zugangsdaten akzeptiert.**

## 2. Einen Mountpoint wählen

1. Drücken Sie **Mountpoints durchsuchen**. UAVcast-Pro lädt die Liste des Casters.
2. Wählen Sie den Mountpoint, der Ihrem Flugort am nächsten liegt. Die Liste zeigt **Format**, **GNSS**, **Land**, **Standort** und ob eine Position nötig ist (**NMEA**: **Erforderlich**).
3. Wählen Sie **Auswählen**. Der Name landet unter **Mountpoint**.

![Caster-Karte mit NTRIP-Client aktivieren, Caster-Host, Port 2101, Feld Mountpoint, Schaltfläche Mountpoints durchsuchen und TLS verwenden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Die Karte Caster. Mountpoints durchsuchen, neben dem Feld Mountpoint, öffnet die Liste der Mountpoints.*

## 3. Ihre Position senden (VRS und Caster mit nächstem Mountpoint)

VRS- und Caster mit nächstem Mountpoint erstellen Korrekturen für Ihren Standort. Deshalb brauchen sie Ihre Position als NMEA-GGA-Satz.

1. Lassen Sie **GGA upstream senden** eingeschaltet (Standard) und stellen Sie **Sendeintervall (Sekunden)** auf 10.
2. Lassen Sie **Positionsquelle** auf **Live-Position vom Flugcontroller**.
3. Tragen Sie außerdem unter der manuellen Position **Breite**, **Länge** und **Höhe (m)** ein. UAVcast-Pro nutzt sie, bis der Flugcontroller einen GPS-Fix hat.

Bei einer einzelnen festen Basis schadet GGA nicht, Sie können es aber abschalten.

## 4. Den Stream starten

Schalten Sie **NTRIP-Client aktivieren** ein. Innerhalb weniger Sekunden sollte das Statusfeld Folgendes zeigen:

1. **Status**: **Streamt Korrekturen**, mit **Antwort des Casters** wie `ICY 200 OK`.
2. **Weitergeleitete RTCM-Nachrichten** steigen, und **Letzter RTCM-Frame** steht auf *gerade eben*.
3. **Letzte Nachrichtentypen** mit Ihren Satellitensystemen, zum Beispiel 1005, 1077, 1087, 1097.
4. Das RTK-Kennzeichen wechselt unter freiem Himmel von **3D-Fix** zu **RTK float** und dann zu **RTK fixed**.

![Reiter NTRIP / RTK mit dem Statusfeld, das Deaktiviert und Zähler auf null zeigt, und der Karte GPS-Qualität mit Kein Fix](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Das Statusfeld und die Karte GPS-Qualität, hier vor dem Einrichten eines Casters (Deaktiviert, kein GPS-Fix). Sobald Korrekturen fließen, sind dies die Felder, auf die Sie achten.*

Die Karte **GPS-Qualität** zeigt die vom Empfänger gemeldete Genauigkeit und eine gemessene **Positionsstabilität (1σ)**, die nicht auf der eigenen Schätzung des Empfängers beruht. Das Dashboard zeigt den Zustand unter **RTK-Korrekturen** und den Fix-Typ unter **GPS**.

## Voreinstellungen

```text
Caster-Host   rtk2go.com
Port          2101
TLS           aus
Benutzername  you@example.com
Passwort      (leer)
Mountpoint    der nächste aus Mountpoints durchsuchen
```

```text
Caster-Host   Host-Name des Anbieters
Port          2101 (manchmal 2102 oder 443)
TLS           wie vom Anbieter vorgegeben
Benutzername  Konto beim Anbieter
Passwort      Passwort beim Anbieter
Mountpoint    der VRS-Mountpoint des Anbieters
GGA upstream  ein, 10 s, Live-Position vom Flugcontroller
```

## Gut zu wissen

- Die Korrekturen laufen über dieselbe MAVLink-Verbindung wie die Telemetrie, daher muss die Verbindung zum Flugcontroller stehen.
- Nach einem kurzen Internetabbruch setzen sich die Korrekturen innerhalb von Sekunden fort. Schweigt der Caster, verbindet sich UAVcast-Pro selbstständig neu.
- Die Genauigkeit sinkt mit der Entfernung zur Basisstation. Wählen Sie den nächsten Mountpoint oder einen VRS-Dienst.

## Fehlerbehebung

Hängt es bei **Verbindet**, gibt es eine `401`-Antwort, keine RTCM-Daten oder keinen RTK-Fix: [RTK-Korrekturen kommen nicht an](https://docs.uavmatrix.com/de/troubleshooting/rtk-corrections-not-arriving/). Alle Einstellungen auf dieser Seite beschreibt [NTRIP / RTK](https://docs.uavmatrix.com/de/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/de/guides/rtk-ntrip-caster/
