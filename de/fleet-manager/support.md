# Support und FleetBot

> Hilfe direkt in Fleet Manager: den Assistenten FleetBot fragen, ein Support-Ticket mit Screenshot öffnen, dessen Status verfolgen und den Systemstatus prüfen.

Hilfe ist auf jeder Seite von Fleet Manager einen Klick entfernt: Der runde Support-Button unten rechts öffnet ein Panel mit zwei Tabs, **FleetBot** und **Ticket**.

## FleetBot fragen

**FleetBot** ist ein KI-Assistent, der die Seiten und Funktionen von Fleet Manager kennt. Fragen Sie ihn zum Beispiel: „Wie verbinde ich eine zweite Bodenstation?“. Er antwortet mit Links zur richtigen Seite.

![Support-Panel auf dem Tab FleetBot mit einer Frage und einer Antwort, die auf die Seite Netzwerk verlinkt](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Support-Panel, Tab FleetBot, beantwortet die Frage, wie man eine Stream-Bindung hinzufügt, mit einem Link zu Netzwerk → Stream-Bindungen.*

- Tippen Sie Ihre Frage in **FleetBot fragen...** und senden Sie sie ab.
- Ein Gespräch umfasst bis zu 20 Nachrichten mit je bis zu 2.000 Zeichen. Erreichen Sie das Limit, starten Sie ein neues Gespräch.
- FleetBot kann sich irren, besonders bei Zahlen. Wo er den Angaben in dieser Dokumentation widerspricht, gilt die Dokumentation.

> **Was FleetBot sieht**
>
> FleetBot erhält nur, was Sie im Chat eintippen, nicht die Daten Ihrer Drohnen. Nachrichten werden an Anthropics KI-Modell Claude gesendet, um die Antwort zu erzeugen. Fügen Sie keine Auth-Schlüssel, Passwörter oder Lizenzschlüssel ein.

## Ein Support-Ticket öffnen

1. Öffnen Sie das Support-Panel und wählen Sie den Tab **Ticket**.
2. Wählen Sie eine **Kategorie**: **Fehlerbericht**, **Funktionswunsch**, **Allgemeine Anfrage** oder **Frage**.
3. Geben Sie einen **Betreff** (5 bis 200 Zeichen) und eine **Nachricht** (20 bis 5.000 Zeichen) ein. Nennen Sie die Drohne, was Sie getan haben und was Sie erwartet haben.
4. Optional: Fügen Sie einen Screenshot hinzu. **Aufnehmen** erfasst den Bildschirm über Ihren Browser (Sie wählen das Fenster), **Hochladen** hängt eine Bilddatei bis 5 MB an.
5. Wählen Sie **Ticket absenden**.

![Support-Panel auf dem Tab Ticket mit Feldern für Kategorie, Betreff, Nachricht und Screenshot](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Tab Ticket, ausgefüllt als Fehlerbericht über eine Drohne, die bei KOPPLUNG hängt, mit Aufnehmen und Hochladen für einen optionalen Screenshot.*

Sie erhalten eine Ticketnummer wie `SUP-7KQ2XA`. Fleet Manager speichert außerdem die Seite, auf der Sie waren, und Ihren Browser, damit der Support das Problem nachstellen kann.

> **Fügen Sie bei Problemen an der Drohne Protokolle bei**
>
> Bei Problemen auf der Drohnenseite helfen Protokolle am meisten. Ein Ticket nimmt aber nur ein Bild an. Senden Sie deshalb das Protokollpaket von UAVcast-Pro (eine ZIP-Datei, siehe [Protokolle sammeln](https://docs.uavmatrix.com/de/troubleshooting/collect-logs/)) oder die Datei **Protokolle herunterladen** vom Tab **Protokolle** der Drohne per E-Mail an **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Nennen Sie in der Betreffzeile Ihre Ticketnummer (zum Beispiel `SUP-7KQ2XA`).

## Ihre Tickets verfolgen

**Einstellungen → Support** listet Ihre Tickets mit ihrem Status auf: **Offen**, **In Bearbeitung**, **Behoben** oder **Geschlossen**. Öffnen Sie ein Ticket, um die Details und den angehängten Screenshot zu sehen. Wählen Sie **Ticket schließen**, wenn Ihr Problem gelöst ist. Ein Ticket können Sie dort auch mit **Support-Ticket erstellen** anlegen.

## Support-Button ausblenden

Wählen Sie das Symbol zum Ausblenden (**Support-Symbol ausblenden**) im Kopf des Panels, oder schalten Sie das **Support-Chat-Symbol** unter **Einstellungen → Support** aus. Zum Einschalten gehen Sie an dieselbe Stelle. Tickets können Sie immer über **Einstellungen → Support** öffnen.

## Weitere Hilfe

- **Systemstatus:** **System → Status** zeigt aktive und frühere Störungen. Wenn viele Drohnen gleichzeitig offline gehen, prüfen Sie das zuerst. Siehe [Statusanzeigen und Benachrichtigungen](https://docs.uavmatrix.com/de/fleet-manager/alerts-and-status/#status-page).
- **E-Mail:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Community:** das [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/de/fleet-manager/support/
