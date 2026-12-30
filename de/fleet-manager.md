# Fleet Manager

> UAVmatrix Fleet Manager zeigt jede Drohne mit UAVcast-Pro auf einer Live-Karte, mit Fernsteuerung, Missionen, Verbindungen zu Bodenstationen und Teamrollen.

UAVmatrix Fleet Manager ist eine Web-App unter [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/), mit der Sie viele Drohnen von einem Ort aus betreiben. Jede Drohne mit UAVcast-Pro lässt sich Ihrer Organisation zuordnen. Danach sehen Sie sie auf einer Live-Karte, öffnen ihr Terminal, senden Befehle, laden Missionen hoch und leiten ihr Video und ihre Telemetrie an die Bodenstationen Ihrer Piloten weiter.

![Fleet-Manager-Dashboard mit Kennzahlenkarten, Liste des UAV-Status und Letzten Aktivitäten](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Dashboard: Kennzahlenkarten, die Liste UAV-Status und Letzte Aktivitäten von mehreren Teammitgliedern.*

## Was Sie damit tun können

[Erste Drohne hinzufügenKoppeln Sie eine UAVcast-Pro-Drohne mit einem 8-stelligen Code in etwa zwei Minuten.](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/)[Flotte live verfolgenJede Drohne auf einer Karte, mit Statusringen, einer 5-Minuten-Spur und Verfolgungsmodus.](https://docs.uavmatrix.com/de/fleet-manager/map/)[Drohnen fernsteuernFlugmodi, scharf und unscharf schalten, Missionen und Kalibrierung vor dem Flug, direkt im Browser.](https://docs.uavmatrix.com/de/fleet-manager/fleet/remote-control/)[Bodenstation verbindenMit MavCraft über den direkten Link der Drohne fliegen oder mit QGroundControl oder Mission Planner über Ihr eigenes VPN.](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/)[Team einladenRollen Eigentümer, Admin und Betrachter je Organisation.](https://docs.uavmatrix.com/de/fleet-manager/team/)[Missionen planenWegpunkte zeichnen, Missionen für die Organisation speichern und auf jede Drohne hochladen.](https://docs.uavmatrix.com/de/fleet-manager/missions/)

## So greifen die Teile ineinander

Fleet Manager spricht nie direkt mit dem Flugcontroller. Das übernimmt UAVcast-Pro auf dem Begleitcomputer der Drohne. Dieser hält eine verschlüsselte Verbindung zu Fleet Manager:

1. **Kopplung.** UAVcast-Pro fordert bei Fleet Manager einen Kopplungscode an. Sie tippen den Code in Fleet Manager ein. Fleet Manager gibt der Drohne danach ihr eigenes Client-Zertifikat.
2. **Steuerkanal.** Die Drohne verbindet sich über TLS auf Port **8883** mit dem MQTT-Broker von Fleet Manager und weist sich mit diesem Zertifikat aus. Telemetrie, Heartbeats, Befehle, Terminalsitzungen und der Fernzugriff auf die Weboberfläche von UAVcast-Pro laufen alle über diese Verbindung. Sie funktioniert auch durch NAT und Mobilfunknetze, weil die Drohne immer nach außen verbindet.
3. **Bodenkontrollsoftware (optional).** Um die Drohne zusätzlich aus Software auf Ihrem eigenen Computer zu fliegen, verbindet sich MavCraft über den direkten Link der Drohne und QGroundControl oder Mission Planner über das eigene VPN der Drohne. Fleet Manager braucht dafür nichts, um die Drohne anzuzeigen und zu steuern. Siehe [Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).

## Begriffe

| Begriff | Bedeutung in Fleet Manager |
| --- | --- |
| **Organisation** | Ihr Unternehmen oder Team. Drohnen, Missionen und die Mitglieder gehören zu einer Organisation. Jeder Benutzer kann eine Organisation besitzen und Mitglied beliebig vieler weiterer sein. |
| **UAV** | Eine Drohne (oder ein Rover, Boot oder anderes Fahrzeug) mit UAVcast-Pro, die jeweils einer Organisation zugeordnet ist. Fleet Manager erkennt sie an einer Geräte-ID, die UAVcast-Pro aus der CPU-Seriennummer und dem Bootdatenträger des Begleitcomputers ableitet. So behält sie ihre Identität nach Neustarts und Netzwerkwechseln. |
| **Kopplung** | Verknüpft ein UAV mit einer Organisation über einen 8-stelligen Code, den UAVcast-Pro anzeigt. Der Code ist 5 Minuten gültig. |
| **Bodenstation (GCS)** | Ein Laptop oder PC mit MavCraft, QGroundControl, Mission Planner oder ähnlicher Software, der Video und Telemetrie einer Drohne empfängt. Siehe [Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/). |
| **Connect ID** | Der Code, der den direkten Link einer Drohne kennzeichnet. Fügen Sie ihn in MavCraft ein, um die Drohne ohne VPN zu fliegen. |
| **Rollen** | **Eigentümer**, **Admin** oder **Betrachter**, je Organisation. Betrachter können zusehen. Admins und der Eigentümer können koppeln, steuern und konfigurieren. Siehe [Rollen und Berechtigungen](https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/). |
| **Lizenzen und Plätze** | Jede gekoppelte Drohne braucht eine aktive UAVcast-Pro-Lizenz, die einem Mitglied der Organisation gehört. Teammitglieder verbrauchen keine Plätze. Siehe [Lizenzen](https://docs.uavmatrix.com/de/fleet-manager/licenses/). |
| **Status und Warnungen** | Online-, Offline-, Kein-MAVLink- und GPS-Warnungen auf Karte und Flottenliste sowie Systemmeldungen. Siehe [Statusanzeigen und Benachrichtigungen](https://docs.uavmatrix.com/de/fleet-manager/alerts-and-status/). |

## Was Sie brauchen

Fleet Manager ist in Ihrer UAVcast-Pro-Lizenz enthalten. Es gibt kein separates Abonnement und keine zusätzlichen Plätze.

> Fleet Manager ist in einer UAVcast-Pro-Lizenz enthalten. Jede Drohne, die Sie koppeln, braucht eine.
>
> [UAVcast-Pro kaufen](https://uavmatrix.com/de/checkout) · [Tarife und Preise ansehen](https://uavmatrix.com/de/products)

- Ein UAVmatrix-Konto, dasselbe, mit dem Sie auf [uavmatrix.com](https://uavmatrix.com/) Lizenzen kaufen.
- Mindestens ein Begleitcomputer mit installiertem UAVcast-Pro und aktivierter Lizenz. Siehe [Installation](https://docs.uavmatrix.com/de/get-started/installation/) und [Lizenz aktivieren](https://docs.uavmatrix.com/de/get-started/license-activation/).
- Internetverbindung auf der Drohne mit ausgehendem HTTPS (443) und offenem TCP **8883**.

## Erste Schritte

1. [Organisation einrichten](https://docs.uavmatrix.com/de/fleet-manager/set-up-organization/)
2. [Erste Drohne hinzufügen](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/)
3. [Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/)
4. [Team einladen](https://docs.uavmatrix.com/de/fleet-manager/team/)

Source: https://docs.uavmatrix.com/de/fleet-manager/
