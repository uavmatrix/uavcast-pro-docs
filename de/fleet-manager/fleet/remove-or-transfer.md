# Drohne erneut koppeln, entfernen oder übertragen

> Koppeln Sie eine Drohne erneut, wenn Fleet Manager es verlangt, entfernen Sie sie aus Ihrer Organisation, verschieben Sie sie in eine andere oder tauschen Sie ihren Begleitcomputer aus.

Eine Drohne gehört jeweils zu einer Organisation. Diese Seite behandelt die drei Aufgaben für eine vorhandene Drohne: erneut koppeln, entfernen und in eine andere Organisation verschieben.

## Drohne erneut koppeln

Beim erneuten Koppeln wird das Verbindungszertifikat der Drohne erneuert. Die Drohne behält ihren Eintrag im Fleet Manager: Name, Telemetrieverlauf, gespeicherte Flüge und Stream-Bindungen bleiben erhalten.

Sie brauchen es, wenn:

- der Fleet Manager bei der Drohne **Erneut koppeln** anzeigt oder das Banner **Dieses UAV muss erneut gekoppelt werden** auf ihrer Seite erscheint. Der Fleet Manager ist auf ein neueres, strengeres Zertifikat umgestiegen, und diese Drohne hat noch ein altes.
- jemand in UAVcast-Pro **Von Fleet trennen** gewählt hat.

![UAV-Seite mit dem Banner Dieses UAV muss erneut gekoppelt werden](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*UAV-Seite mit dem Banner Dieses UAV muss erneut gekoppelt werden, das die Schritte Von Fleet trennen und Mit Fleet Manager verbinden erklärt.*

1. Öffnen Sie in der UAVcast-Pro-Oberfläche der Drohne die **Flottenverwaltung** und wählen Sie **Von Fleet trennen**. Bestätigen Sie **Von Fleet trennen?** Zeigt die Seite bereits **Mit Fleet Manager verbinden**, überspringen Sie diesen Schritt.
2. Wählen Sie **Mit Fleet Manager verbinden**, um einen neuen 8-stelligen Code zu erhalten.
3. Gehen Sie im Fleet Manager zu **Flotte → Gerät koppeln**, wählen Sie **dieselbe Organisation** und geben Sie den Code ein. Folgen Sie dem Assistenten wie unter [Ihre erste Drohne hinzufügen](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/).

Entfernen Sie die Drohne nicht vorher im Fleet Manager. Beim Entfernen wird ihr Verlauf gelöscht, beim erneuten Koppeln bleibt er erhalten.

## Drohne entfernen

Das nutzen Sie, wenn eine Drohne ausgemustert, verkauft wird oder in eine andere Organisation wechselt. Nur Eigentümer und Admins.

1. Öffnen Sie die [UAV-Seite](https://docs.uavmatrix.com/de/fleet-manager/fleet/uav-details/) der Drohne und wählen Sie **Entfernen**.
2. Bestätigen Sie **UAV löschen**.

Ist die Drohne online, teilt der Fleet Manager UAVcast-Pro zuerst mit, die Kopplung aufzuheben, und wartet bis zu 5 Sekunden auf eine Antwort. Danach zeigt UAVcast-Pro wieder **Mit Fleet Manager verbinden** an und verlässt das VPN der Organisation.

Ist die Drohne offline oder antwortet sie nicht, fragt **UAVcast antwortet nicht**, ob Sie fortfahren möchten. **Trotzdem löschen** entfernt sie nur aus dem Fleet Manager. Wählen Sie danach selbst in UAVcast-Pro **Von Fleet trennen**, sobald Sie die Drohne wieder erreichen. Bis dahin hält sie sich noch für gekoppelt.

![Bestätigungsdialog UAV löschen mit der Warnung, dass Telemetrie und Befehlsverlauf entfernt werden](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialog UAV löschen für ein ausgemustertes Fluggerät. Er warnt, dass alle Telemetriedaten und der Befehlsverlauf dauerhaft entfernt werden.*

### Was beim Entfernen gelöscht wird

| Gelöscht | Erhalten |
| --- | --- |
| Der Eintrag der Drohne und ihr Name | Einträge unter **Letzte Aktivitäten** |
| Sämtliche gespeicherte Telemetrie und der gesamte Flugverlauf, einschließlich gespeicherter Flüge | Gespeicherte Missionen (sie gehören zur Organisation) |
| Befehlsverlauf und Stream-Bindungen | Die UAVcast-Pro-Lizenz, sie bleibt auf der Drohne aktiviert |
| Das VPN-Gerät der Drohne |  |

> **Das lässt sich nicht rückgängig machen**
>
> Vor dem Entfernen einer Drohne gibt es keinen Export des Flugverlaufs. Wenn Sie die Daten brauchen, sehen Sie sich vorher im [Flugverlauf](https://docs.uavmatrix.com/de/fleet-manager/map/flight-history/) an, was Sie benötigen, und sichern Sie es.

## Eine Drohne in eine andere Organisation verschieben

Der Fleet Manager hat keine Schaltfläche „übertragen“ für eine einzelne Drohne, weil der Verlauf bei der Organisation bleibt, die ihn aufgezeichnet hat. So verschieben Sie eine Drohne:

1. [Entfernen Sie die Drohne](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/#remove-a-drone) in der aktuellen Organisation. Ihr Verlauf dort wird dabei gelöscht.
2. Stellen Sie sicher, dass die UAVcast-Pro-Lizenz der Drohne einem Mitglied der neuen Organisation gehört. Siehe [Lizenzen](https://docs.uavmatrix.com/de/fleet-manager/licenses/).
3. [Koppeln Sie die Drohne](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/) in der neuen Organisation.

Versuchen Sie, eine Drohne zu koppeln, die noch zu einer anderen Organisation gehört, bricht der Fleet Manager mit **Dieses UAV ist bereits mit einer Organisation gekoppelt** ab. Nur ein Eigentümer oder Admin dieser Organisation kann sie freigeben.

Um eine **ganze Flotte** mit ihrem Verlauf zu übergeben (zum Beispiel bei einem Firmenverkauf), behalten Sie die Organisation und [übertragen die Eigentümerschaft](https://docs.uavmatrix.com/de/fleet-manager/team/#transfer-ownership) an den neuen Eigentümer.

## Begleitcomputer austauschen

Der Fleet Manager erkennt eine Drohne an einer Geräte-ID, die UAVcast-Pro aus der CPU-Seriennummer des Begleitcomputers und seinem Startdatenträger (SD-Karte oder SSD) berechnet. Ein neuer Begleitcomputer oder eine neue SD-Karte bzw. SSD im selben Gerät erscheint als **neue** Drohne. Installieren Sie UAVcast-Pro auf demselben Board und Datenträger neu, bleibt die Geräte-ID gleich.

1. Entfernen Sie die alte Drohne im Fleet Manager (oder behalten Sie sie, solange Sie ihren Verlauf noch brauchen).
2. Installieren Sie UAVcast-Pro auf dem neuen Computer und aktivieren Sie die Lizenz. Siehe [Lizenz aktivieren](https://docs.uavmatrix.com/de/get-started/license-activation/).
3. Koppeln Sie ihn als neue Drohne und legen Sie ihre Stream-Bindungen neu an.

Source: https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/
