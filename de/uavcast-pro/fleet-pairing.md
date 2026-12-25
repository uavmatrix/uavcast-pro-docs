# Mit Fleet Manager koppeln

> Eine Drohne mit UAVcast-Pro mit UAVmatrix Fleet Manager verbinden: Kopplungscode auf der Drohne holen, im Fleet Manager eingeben, Verbindung prüfen, umbenennen oder entkoppeln.

Die Kopplung verbindet eine Drohne mit UAVcast-Pro mit Ihrer Organisation im [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/), dem Cloud-Dashboard für Ihre Flotte. Nach der Kopplung hält die Drohne eine zertifikatgeschützte, verschlüsselte Verbindung zum Fleet Manager. Nach einem Neustart oder einem Netzwechsel verbindet sie sich selbstständig neu. Die Kopplung beginnen Sie auf der Drohne und schließen sie im Fleet Manager ab. Sie dauert etwa zwei Minuten.

## Bevor Sie beginnen

- UAVcast-Pro mit einer **aktivierten Lizenz** auf der Drohne. Ohne Lizenz wird die Kopplung abgelehnt (*Keine gültige Lizenz gefunden. Aktivieren Sie zuerst Ihre Lizenz.*).
- Ein **Administrator**-Benutzer in UAVcast-Pro. **Flottenverwaltung** ist für Benutzer mit Nur-Lesen-Rechten ausgeblendet.
- Ein Fleet-Manager-Konto mit der Rolle **Eigentümer** oder **Administrator** in der Organisation. Die Lizenz der Drohne muss einem Mitglied dieser Organisation gehören.
- Internet auf der Drohne, mit erlaubtem ausgehendem TCP **8883** (MQTT über TLS) und HTTPS (443).

## Drohne koppeln

1. Gehen Sie auf der Weboberfläche der Drohne zu **Verwaltung → Flottenverwaltung**.
2. Wählen Sie **Mit Fleet Manager verbinden**. Die Drohne fordert beim Fleet Manager einen Code an und zeigt einen **Kopplungscode** mit dem Countdown **Läuft ab in** sowie *Warten darauf, dass der Manager die Kopplung bestätigt ...*.
3. Melden Sie sich in einem anderen Tab unter [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) an und gehen Sie zu **Flotte → Gerät koppeln**.
4. Geben Sie den Code von der Drohne ein und prüfen Sie, ob die Gerätedaten (Hostname, Architektur, UAVcast-Pro-Version) zur Drohne vor Ihnen passen.
5. Schließen Sie die Schritte im Fleet Manager ab (Auswahl des VPN und Name).
6. Auf der Drohne wechselt die Seite zu **Flottenverbindung** mit dem Status **Verbunden**.

![Karte Mit Fleet Manager verbinden mit der Schaltfläche Mit Fleet Manager verbinden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Verwaltung → Flottenverwaltung auf einer Drohne, die noch nicht gekoppelt ist. Ein Klick auf Mit Fleet Manager verbinden ersetzt diese Karte durch den 8-stelligen Kopplungscode mit dem Countdown Läuft ab in.*

> **Der Code ist 5 Minuten gültig**
>
> Läuft er ab, bevor Sie ihn eingeben, wählen Sie **Mit Fleet Manager verbinden** erneut für einen neuen Code.

Die Seite im Fleet Manager, einschließlich Organisationen, VPN und dem Umgang mit der Drohne, sobald sie in der Flotte ist, beschreibt [Die erste Drohne zum Fleet Manager hinzufügen](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/).

## Nach der Kopplung

Die Karte **Flottenverbindung** zeigt:

| Feld | Bedeutung |
| --- | --- |
| **Verbunden** / **Getrennt** | Ob die Drohne gerade mit dem Fleet Manager kommuniziert. |
| **Gerätename** | Der Name, der im Fleet Manager angezeigt wird. Sie können ihn hier oder im Fleet Manager ändern. *Verwaltet vom Fleet Manager* bedeutet, dass der Name dort festgelegt wird. |
| **Hostname**, **Geräte-ID** | Woran der Fleet Manager diese Drohne erkennt. |
| **Manager-URL** | Die Fleet-Manager-Instanz, mit der die Drohne gekoppelt ist. |
| **Zuletzt verbunden** | Wann die Drohne zuletzt den Fleet Manager erreicht hat. |

Der Fleet Manager erhält von der Drohne Live-Telemetrie (Position, Akku, GPS, Flugzustand), den Systemstatus von UAVcast-Pro und die Fernsteuerung der Dienste. Bodenstations-Ziele, die der Fleet Manager über Stream-Bindungen anlegt, erscheinen unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/) mit einem Wolkensymbol.

Um die Drohne später ins VPN Ihrer Organisation aufzunehmen, nutzen Sie den Reiter **Fleet Manager** unter [Virtuelles privates Netzwerk](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/).

## Entkoppeln

1. Gehen Sie zu **Verwaltung → Flottenverwaltung**.
2. Wählen Sie **Von Fleet trennen** und bestätigen Sie.

Dies entfernt die Kopplung und die Zertifikate der Drohne. Um die Drohne wieder im Fleet Manager zu nutzen, koppeln Sie sie mit einem neuen Code erneut. Entfernen Sie die Drohne außerdem im Fleet Manager aus Ihrer Flotte, damit sie dort nicht als offline gelistet bleibt.

## Fehlerbehebung

| Symptom | Prüfen |
| --- | --- |
| *Keine gültige Lizenz gefunden. Aktivieren Sie zuerst Ihre Lizenz.* | Aktivieren Sie die Lizenz unter **Anwendung**. Siehe [Lizenzierung und Aktivierung](https://docs.uavmatrix.com/de/get-started/license-activation/). |
| Der Fleet Manager meldet, dass die Lizenz keinem Mitglied der Organisation gehört | Die Lizenz wurde mit einer E-Mail-Adresse gekauft, die kein Mitglied ist. Fügen Sie diese Adresse im Fleet Manager hinzu (siehe [Lizenzen](https://docs.uavmatrix.com/de/fleet-manager/licenses/)) oder laden Sie das Konto in die Organisation ein. |
| Code abgelaufen | Wählen Sie **Mit Fleet Manager verbinden** erneut. |
| Gekoppelt, aber der Status bleibt **Getrennt** | Die Drohne erreicht den Fleet Manager nicht auf TCP 8883. Manche Netze blockieren diesen Port. Prüfen Sie die Internetverbindung und die Firewall der Drohne. |

Weitere Hilfe: [Kopplungscode ungültig](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/) und [Drohne im Fleet Manager offline](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/
