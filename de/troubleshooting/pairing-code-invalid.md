# Kopplungscode ungültig oder abgelaufen

> Hilfe bei Ungültiger Kopplungscode, Dieser Kopplungscode ist abgelaufen oder Die Lizenz gehört keinem Mitglied dieser Organisation bei der Kopplung eines UAV mit Fleet Manager.

Sie haben den Code aus UAVcast-Pro im Assistenten **Gerät koppeln** von Fleet Manager eingegeben, und er wurde abgelehnt.

Die Kopplung läuft in dieser Richtung: **UAVcast-Pro zeigt den Code, Sie tippen ihn in Fleet Manager ein**. Der Code hat 8 Ziffern und ist 5 Minuten gültig.

![Fleet Manager, Assistent Gerät koppeln, mit der Fehlermeldung Dieser Kopplungscode ist abgelaufen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager lehnt einen Code ab: Der Fehler erscheint als Hinweis im Schritt Kopplungscode, hier Dieser Kopplungscode ist abgelaufen.*

| Fehler in Fleet Manager | Ursache | Abhilfe |
| --- | --- | --- |
| **Der Kopplungscode muss 8 Ziffern haben** / **Bitte geben Sie einen gültigen 8-stelligen Code ein** | Zu wenige Ziffern, oder Buchstaben | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/#check-1) |
| **Ungültiger Kopplungscode** | Ein Tippfehler oder ein Code, den es nie gab | [Prüfung 1](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/#check-1) |
| **Dieser Kopplungscode ist abgelaufen** | Mehr als 5 Minuten sind vergangen | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/#check-2) |
| **Dieser Kopplungscode wurde bereits verwendet** | Der Code wurde schon einmal benutzt | [Prüfung 2](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/#check-2) |
| **Die Lizenz gehört keinem Mitglied dieser Organisation** | Die Lizenz der Drohne gehört einem Konto außerhalb der Organisation | [Prüfung 3](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/#check-3) |
| **Ungültiger Lizenzschlüssel** / **Die Lizenz ist abgelaufen** / **Die Lizenz wurde erstattet** | Die Lizenz der Drohne ist im Shop nicht gültig | [Prüfung 4](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/#check-4) |
| **Dieses UAV ist bereits mit einer Organisation gekoppelt** | Mit einer anderen Organisation gekoppelt | [Prüfung 5](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/#check-5) |
| **Zu viele Versuche. Bitte warten Sie eine Minute und versuchen Sie es erneut.** | Begrenzung nach wiederholten Versuchen | Warten Sie eine Minute |

## Prüfung 1: Den aktuellen Code eingeben

1. Drücken Sie in UAVcast-Pro unter **Flottenverwaltung** auf **Mit Fleet Manager verbinden**.
2. Kopieren Sie die 8 Ziffern unter **Kopplungscode**.
3. Gehen Sie in Fleet Manager zu **Flotte → Gerät koppeln**, wählen Sie die Organisation und geben Sie den Code unter **Kopplungscode eingeben** ein.

## Prüfung 2: Einen neuen Code holen

Ein Code ist 5 Minuten gültig und funktioniert nur einmal. Erreicht **Läuft ab in** null, drücken Sie in UAVcast-Pro erneut auf **Mit Fleet Manager verbinden**, um einen neuen Code zu bekommen. Kann UAVcast-Pro gar keinen Code abrufen, zeigt es *Keine Verbindung zu Fleet Manager möglich. Bitte prüfen Sie Ihre Internetverbindung.* Beheben Sie dann zuerst das Internet der Drohne.

## Prüfung 3: Lizenz gehört jemandem außerhalb der Organisation

Fleet Manager nimmt nur eine Drohne an, deren UAVcast-Pro-Lizenz ein Mitglied der Organisation gekauft hat, in die Sie koppeln. Die Zuordnung erfolgt über die E-Mail-Adresse des Shop-Kontos, dem die Lizenz gehört.

Beheben Sie das auf eine dieser Arten:

- Laden Sie das Konto, das die Lizenz gekauft hat, in die Organisation ein (**Team**), und koppeln Sie danach erneut.
- Koppeln Sie in eine Organisation, in der der Lizenzinhaber Mitglied ist.
- Wurde die Lizenz mit einer anderen E-Mail-Adresse von Ihnen gekauft, bitten Sie **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, diese Adresse als Lizenz-E-Mail an Ihrem Fleet-Manager-Benutzer hinzuzufügen.

Siehe [Lizenzen in Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/licenses/).

## Prüfung 4: Lizenz nicht gültig

Öffnen Sie auf der Drohne **Anwendung → Lizenzverwaltung** und prüfen Sie den **Lizenzstatus**. Eine abgelaufene oder erstattete Lizenz muss auf [uavmatrix.com](https://uavmatrix.com/) verlängert werden. Hat UAVcast-Pro selbst keine aktive Lizenz, kann es keinen Code anfordern (*Keine gültige Lizenz gefunden. Aktivieren Sie zuerst Ihre Lizenz.*). Siehe [Lizenz lässt sich nicht aktivieren](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/).

## Prüfung 5: Schon woanders gekoppelt

Ein UAV gehört zu einer Organisation. Zum Verschieben entfernen Sie es zuerst aus der alten Organisation. Eine erneute Kopplung in dieselbe Organisation ist erlaubt und behält die Historie des UAV. Siehe [UAV entfernen oder übertragen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/).

## Immer noch abgelehnt?

Schicken Sie den genauen Fehlertext, den Hostnamen des UAV und den Namen der Organisation an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Siehe auch: [Fleet-Manager-Kopplung in UAVcast-Pro](https://docs.uavmatrix.com/de/uavcast-pro/fleet-pairing/) · [Erstes UAV koppeln](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/
