# Netzwerk und VPN

> Aktivieren Sie das private WireGuard-VPN Ihrer Organisation im Fleet Manager, verbinden Sie Drohnen und Bodenstationen und verwalten Sie die Geräteliste.

Jede Organisation kann ein eigenes privates VPN haben: ein WireGuard-Mesh-Netzwerk zwischen Ihren Drohnen und Bodenstationen, betrieben vom Fleet Manager. Darin erhält jedes Gerät eine feste `100.x.y.z`-Adresse und kann die anderen direkt erreichen, ob es nun über 4G, WLAN oder Satellit verbunden ist, ohne Portweiterleitung oder öffentliche IP-Adressen.

Der Fleet Manager nutzt dieses Netzwerk, um [Stream-Bindungen](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/) zu leiten: Video und MAVLink von einer Drohne zu den Laptops, auf denen Piloten QGroundControl oder Mission Planner betreiben.

Alles davon finden Sie unter **Netzwerk** (Seitenleiste **Flottenverwaltung → Netzwerk**).

## Wann brauche ich ein VPN?

Das VPN ist **optional**: Der Fleet Manager zeigt, verwaltet und steuert Drohnen auch ohne VPN, über die eigene verschlüsselte Verbindung der Drohne. Schalten Sie es ein, wenn Streams Bodenstationen erreichen sollen.

| VPN empfohlen | VPN nicht nötig |
| --- | --- |
| Drohne und Bodenstation in verschiedenen Netzen (4G, abgelegene Standorte) | Drohne und Bodenstation im selben lokalen WLAN |
| Sie möchten Video und Telemetrie direkt streamen | Sie nutzen eine direkte USB- oder serielle Telemetrieverbindung |
| Sie brauchen verschlüsselte Verbindungen zwischen Standorten | Sie testen in einer kontrollierten Umgebung |
| Sie arbeiten an mehreren Standorten |  |

## VPN aktivieren

Nur Eigentümer und Admins.

1. Öffnen Sie **Netzwerk**. Ist das VPN aus, zeigt die Seite **VPN-Netzwerk aktivieren** mit den Vorteilen: sichere, auf WireGuard basierende Verbindungen, latenzarmes Streaming von Video und Telemetrie sowie Betrieb in jedem Netzwerk.
2. Wählen Sie **VPN-Netzwerk aktivieren**.

![Seite Netzwerk ohne VPN mit der Karte VPN-Netzwerk aktivieren](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Seite Netzwerk, bevor das VPN aktiviert ist: mit den drei Vorteilen und der Schaltfläche VPN-Netzwerk aktivieren.*

Ist das VPN eingeschaltet, zeigt die Seite vier Zähler (**Geräte gesamt**, **Online**, **UAVs**, **Bodenstationen**) und drei Reiter: **Geräte**, **Stream-Bindungen** und **Einstellungen**.

![Seite Netzwerk, Reiter Geräte mit Statuszählern und einer Tabelle verbundener Geräte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Netzwerk → Geräte bei einem großen Betreiber: Geräte gesamt 51, Online 39, UAVs 44, Bodenstationen 7, und die Tabelle Verbundene Geräte.*

## Drohnen ins VPN bringen

Drohnen brauchen nie einen manuellen Befehl. Es gibt zwei Wege:

- **Bei der Kopplung.** Ist das VPN aktiviert, bevor Sie koppeln, tritt die Drohne im Schritt **VPN-Verbindung** des Assistenten bei. Siehe [Ihre erste Drohne hinzufügen](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/).
- **An Drohne senden.** Für Drohnen, die vor dem Aktivieren des VPN gekoppelt wurden, listet die Karte **An Drohne senden** auf dem Reiter **Geräte** jede Drohne, die nicht in Ihrem Netzwerk ist. Wählen Sie neben einer Drohne **Verbinden**, um ihr die VPN-Einstellungen zu senden. Die Drohne muss online sein.

Ist eine Drohne bereits in einem anderen Tailscale-Netzwerk, trägt sie das Abzeichen **Bestehendes VPN**. **Verbinden** fragt dann nach einer Bestätigung (**Bestehende VPN-Verbindung erkannt**), und **Ersetzen & verbinden** verschiebt sie in das Netzwerk Ihrer Organisation.

Die Drohne erscheint unter **Verbundene Geräte** mit dem Typ **UAV** und ihrer VPN-Adresse, und die UAV-Seite erhält die Schaltfläche **Über VPN öffnen**.

## Bodenstationen ins VPN bringen

Bodenstationen treten mit einem einzigen Tailscale-Befehl bei, den Sie unter **Gerät verbinden** finden. Folgen Sie [Eine Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).

## Verbundene Geräte

Die Tabelle listet jedes Gerät im Netzwerk:

| Spalte | Zeigt |
| --- | --- |
| **Status** | Online oder offline im VPN |
| **Gerät** | Name und Hostname |
| **Typ** | **UAV**, **GCS** oder **Unbekannt**. Unbekannte Geräte haben eine Schaltfläche **Konfigurieren**. |
| **IP-Adresse** | Die VPN-Adresse des Geräts (`100.x.y.z`) |
| **Letzte Meldung** | Wann das Gerät zuletzt im Netzwerk gesehen wurde |

Wählen Sie **Synchronisieren**, um die Liste vom VPN-Server neu zu laden. Das Aktionsmenü jeder Zeile enthält:

- **Umbenennen**: ein lesbarer Name, zum Beispiel „Feld-Laptop – Team Nord“.
- **Typ ändern**: Wechseln Sie zwischen **UAV**, **GCS** und **Unbekannt**. Bei einem UAV wählen Sie, welche gekoppelte Drohne es ist.
- **Gerät entfernen**: nimmt das Gerät aus dem Netzwerk. Bei einer Drohne teilt der Fleet Manager ihr mit, das VPN zu verlassen, und ihre Stream-Bindungen werden entfernt.

### Unbekanntes Gerät konfigurieren

Neue Bodenstationen erscheinen als **Unbekannt**, und ein Banner zählt die Geräte, die eine Konfiguration brauchen. Wählen Sie **Konfigurieren** und beantworten Sie die Frage **Um welche Art von Gerät handelt es sich?**

- **Bodenkontrollstation (GCS):** ein Computer mit QGroundControl, Mission Planner oder ähnlicher Software. Er **empfängt** Video und Telemetrie und steht für Stream-Bindungen zur Verfügung.
- **Drohne / UAV:** eine Drohne mit UAVcast-Pro. Wählen Sie, welche gekoppelte Drohne es ist, damit Sie ihr Streaming verwalten können.

Wählen Sie **Weiter** und dann **Einrichtung abschließen**.

## Reiter Einstellungen

**Gefahrenbereich → Netzwerk löschen** löscht das VPN-Netzwerk dauerhaft, alle verbundenen Geräte, alle Auth-Schlüssel und alle Stream-Bindungen. Die Geräte fallen aus dem Netzwerk, und Sie müssten jede Bodenstation und jede Drohne neu verbinden.

Das Löschen des Netzwerks schaltet auch das VPN für die Organisation aus, und den online befindlichen UAVs wird mitgeteilt, das VPN zu verlassen. Die Seite Netzwerk zeigt danach wieder **VPN-Netzwerk aktivieren** an, was ein neues, leeres Netzwerk anlegt. Es gibt keinen eigenen Schalter, um das VPN auszuschalten: Dafür ist **Netzwerk löschen** da.

## Netzwerkanforderungen

| Gerät | Braucht ausgehend |
| --- | --- |
| Drohne (Verbindung zum Fleet Manager) | HTTPS (TCP 443) zu `fleet-manager.uavmatrix.com`, TCP 8883 für MQTT über TLS |
| Drohne und Bodenstation (VPN) | HTTPS (TCP 443) zu `vpn-connect.uavmatrix.com`, außerdem UDP für WireGuard. Tailscale nutzt standardmäßig UDP 41641. |

Die meisten Mobilfunk- und Büronetze lassen das zu. Wenn Geräte dem VPN beitreten, sich aber nicht gegenseitig erreichen, lesen Sie [VPN verbunden, aber Drohne nicht erreichbar](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/).

Können sich zwei Geräte nicht direkt über UDP erreichen, läuft ihr Datenverkehr über die öffentlichen DERP-Relay-Server von Tailscale per HTTPS (TCP 443). Er bleibt Ende-zu-Ende-verschlüsselt, aber das Relay verursacht Verzögerung. Erlauben Sie daher ausgehendes UDP, wo immer es geht.

Source: https://docs.uavmatrix.com/de/fleet-manager/network/
