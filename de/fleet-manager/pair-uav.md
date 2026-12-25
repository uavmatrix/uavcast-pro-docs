# Erste Drohne hinzufügen

> Koppeln Sie eine UAVcast-Pro-Drohne mit dem 8-stelligen Kopplungscode, wählen Sie den VPN-Zugang und sehen Sie die Drohne live auf der Flottenkarte.

Die Kopplung verbindet eine Drohne mit UAVcast-Pro mit Ihrer Organisation. Danach hält die Drohne eine zertifikatgesicherte Verbindung zu Fleet Manager und verbindet sich nach einem Neustart oder einem Netzwerkwechsel selbstständig neu. Jede Drohne koppeln Sie einmal. Das dauert etwa zwei Minuten.

Sie arbeiten mit zwei Browser-Tabs: der Weboberfläche von UAVcast-Pro auf der Drohne und Fleet Manager. Lassen Sie beide geöffnet.

## Bevor Sie beginnen

- **UAVcast-Pro installiert, mit aktivierter Lizenz.** UAVcast-Pro startet die Kopplung nicht ohne Lizenz und zeigt dann **Keine gültige Lizenz gefunden. Bitte aktivieren Sie zuerst Ihre Lizenz.** Siehe [Lizenz aktivieren](https://docs.uavmatrix.com/de/get-started/license-activation/).
- **Die Lizenz gehört einem Mitglied Ihrer Organisation.** Fleet Manager vergleicht die E-Mail-Adresse des Lizenzinhabers im UAVmatrix Store mit den E-Mail-Adressen Ihrer Mitglieder. Siehe [Lizenzen](https://docs.uavmatrix.com/de/fleet-manager/licenses/).
- **Rolle Eigentümer oder Admin** in der Organisation. Betrachter sehen **Gerät koppeln** nicht. Siehe [Rollen und Berechtigungen](https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/).
- **Internet auf der Drohne** über Ethernet, WLAN oder ein Mobilfunkmodem, mit ausgehendem HTTPS (TCP 443) und offenem TCP **8883**. Port 8883 trägt die verschlüsselte MQTT-Verbindung zu Fleet Manager.
- **Eine aktuelle Version von UAVcast-Pro 6.** Die Kopplung beginnt unter **Verwaltung → Flottenverwaltung** in UAVcast-Pro. Scharf- und Unscharfschalten sowie die Kalibrierung vor dem Flug aus Fleet Manager brauchen UAVcast-Pro 6.3.0_rc13 oder neuer. Fleet Manager kennzeichnet ältere Drohnen mit einem Versionsabzeichen.

## Die Drohne koppeln

1. **Holen Sie sich einen Kopplungscode in UAVcast-Pro.** Öffnen Sie die Weboberfläche der Drohne. Wählen Sie in der Seitenleiste unter **Verwaltung** die Option **Flottenverwaltung** und dann **Mit Fleet Manager verbinden**. UAVcast-Pro zeigt einen 8-stelligen **Kopplungscode**, einen Countdown **Läuft ab in** und **Warten darauf, dass der Manager die Kopplung bestätigt ...**

   ![UAVcast-Pro-Karte Mit Fleet Manager verbinden mit der Schaltfläche Mit Fleet Manager verbinden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Flottenverwaltung vor der Kopplung. Nach einem Klick auf Mit Fleet Manager verbinden erscheinen der 8-stellige Code, der Countdown Läuft ab in und Warten darauf, dass der Manager die Kopplung bestätigt ...*

   > **Der Code ist 5 Minuten gültig**
   >
   > Läuft der Countdown ab, bevor Sie den Code eingeben, wählen Sie **Mit Fleet Manager verbinden** erneut. Tippen Sie immer den Code ein, der jetzt auf dem Bildschirm steht. UAVcast-Pro wartet nur auf den neuesten Code.

2. **Öffnen Sie Gerät koppeln in Fleet Manager.** Gehen Sie zu **Flotte** und wählen Sie **Gerät koppeln**. Der Assistent **UAV koppeln** öffnet sich.

3. **Wählen Sie die Organisation.** Wählen Sie im Schritt **Organisation** die Organisation, zu der diese Drohne gehören soll, und wählen Sie **Weiter**. Die Liste zeigt nur Organisationen, in denen Sie Eigentümer oder Admin sind. Haben Sie nur eine, wählt Fleet Manager sie automatisch und überspringt diesen Schritt.

4. **Geben Sie den Code ein.** Tippen Sie im Schritt **Kopplungscode** die 8 Ziffern ein und wählen Sie **Weiter**. Fleet Manager prüft den Code und geht zu **Gerät bestätigen** weiter.

   ![Assistent UAV koppeln im Schritt Kopplungscode mit eingegebenen 8 Ziffern](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flotte → Gerät koppeln, Schritt Kopplungscode. Der Fortschrittsbalken zeigt Organisation abgeschlossen.*

5. **Bestätigen Sie das Gerät.** Prüfen Sie die Angaben, die UAVcast-Pro gesendet hat: **Name**, **Hostname**, **Betriebssystem**, **Architektur** und **UAVcast-Version**. Vergewissern Sie sich, dass sie zu der Drohne vor Ihnen passen, und wählen Sie dann **Kopplung abschließen**. Ist für Ihre Organisation das VPN aktiviert, heißt die Schaltfläche **Weiter**, und der nächste Schritt ist das VPN.

   ![Schritt Gerät bestätigen mit Name, Hostname, Betriebssystem, Architektur und UAVcast-Version](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Schritt Gerät bestätigen: Prüfen Sie, ob Name, Hostname, Betriebssystem, Architektur und UAVcast-Version zu der Drohne vor Ihnen passen.*

6. **Wählen Sie den VPN-Zugang (nur wenn das VPN aktiviert ist).** Der Schritt **VPN-Verbindung** erscheint, wenn für die Organisation das [VPN aktiviert](https://docs.uavmatrix.com/de/fleet-manager/network/) ist. Mit eingeschaltetem VPN erhalten Bodenstationen in Ihrem Netzwerk Video und Telemetrie dieser Drohne direkt, über 4G, WLAN oder Satellit, ohne Portweiterleitung.

   - **VPN für dieses UAV aktivieren** ist standardmäßig angehakt. UAVcast-Pro tritt dem VPN Ihrer Organisation direkt nach der Kopplung bei.
   - Ist die Drohne schon in einem Tailscale-Netzwerk, zeigt Fleet Manager **Bestehende VPN-Verbindung erkannt** mit Server und IP dieses Netzwerks. Das Kästchen wechselt zu **Bestehendes VPN durch das Fleet Manager Netzwerk ersetzen** und ist nicht angehakt. Haken Sie es nur an, wenn die Drohne ihr bisheriges Netzwerk verlassen soll.

   Wählen Sie **Kopplung abschließen**.

   ![Schritt VPN-Verbindung mit angehaktem Kästchen VPN für dieses UAV aktivieren](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Schritt VPN-Verbindung mit den drei aufgelisteten Vorteilen und angehaktem Kästchen VPN für dieses UAV aktivieren.*

   > **Das Ersetzen eines VPN kann Ihre SSH-Sitzung beenden**
   >
   > Ersetzen Sie eine bestehende Tailscale-Verbindung, während Ihre aktuelle SSH- oder Browsersitzung zur Drohne darüber läuft, bricht diese Sitzung ab. Verbinden Sie sich vor dem Weitermachen über das lokale Netzwerk mit der Drohne. Danach können Sie auch die neue VPN-Adresse nutzen.

7. **Benennen Sie die Drohne.** **Kopplung abgeschlossen!** erscheint mit dem Feld **UAV-Name**. Geben Sie einen Namen ein, den Ihr Team auf der Karte wiedererkennt, etwa die Kennung des Fluggeräts oder „Survey-14“, und wählen Sie **Speichern**. Der Name wird mit UAVcast-Pro synchronisiert, sobald die Drohne online ist. Wählen Sie **UAV ansehen**, um ihre Seite zu öffnen.

   ![Bildschirm Kopplung abgeschlossen mit Feld UAV-Name und Schaltfläche UAV ansehen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Kopplung abgeschlossen! mit dem Feld UAV-Name, das auf die Kennung des Fluggeräts gesetzt ist.*

Währenddessen fragt UAVcast-Pro alle 5 Sekunden bei Fleet Manager nach und erhält das Zertifikat der Drohne und die Verbindungseinstellungen (und den VPN-Schlüssel, falls Sie VPN gewählt haben). Seine Seite Flottenverwaltung wechselt zu **Verbunden**.

## Verbindung prüfen

Die Drohne erscheint unter **Flotte** und auf der **Flottenkarte** innerhalb weniger Sekunden. Ihr Abzeichen zeigt:

| Abzeichen | Bedeutung |
| --- | --- |
| **KOPPLUNG** | Fleet Manager hat das Zertifikat ausgestellt und wartet auf den ersten Heartbeat der Drohne. |
| **ONLINE** | Die Drohne ist verbunden. UAVcast-Pro sendet alle 5 Sekunden einen Heartbeat. |
| **OFFLINE** | Seit 20 Sekunden kam nichts an. Die Karte zeigt, wann die Drohne zuletzt gesehen wurde. |

Wenn das Abzeichen auf **KOPPLUNG** bleibt oder auf **OFFLINE** wechselt, prüfen Sie auf der Drohne, ob sie Fleet Manager auf Port 8883 erreicht:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Eine Zeile, die mit `succeeded!` endet, bedeutet, dass der Port offen ist. Jede andere Ausgabe deutet auf eine Firewall oder einen Mobilfunkanbieter hin, der den Port blockiert. Siehe [Drohne offline in Fleet Manager](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/).

## Video und Telemetrie an eine Bodenstation senden

Die Kopplung startet keine Streams. Um von QGroundControl oder Mission Planner aus zu fliegen, [verbinden Sie eine Bodenstation](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/) mit dem VPN und legen eine [Stream-Bindung](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/) an. Fleet Manager gibt jeder Bindung einen eigenen Block an Ports (Video, Platz für Kamera 2 und Audio sowie Telemetrie). So können mehrere Drohnen gleichzeitig an eine Bodenstation streamen. Die erste Drohne nutzt die Standardports 5600 und 14550. Die übrigen Ports lesen Sie in der Spalte **Ports** der Bindung ab.

## Wenn die Kopplung fehlschlägt

| Meldung | Ursache und Lösung |
| --- | --- |
| **Ungültiger Kopplungscode** | Den Code gibt es nicht. Prüfen Sie die Ziffern oder holen Sie in UAVcast-Pro einen neuen Code. |
| **Dieser Kopplungscode ist abgelaufen** | Mehr als 5 Minuten sind vergangen. Wählen Sie in UAVcast-Pro erneut **Mit Fleet Manager verbinden**. |
| **Dieser Kopplungscode wurde bereits verwendet** | Der Code wurde schon eingelöst, von Ihnen oder einem Kollegen. Prüfen Sie unter **Flotte**, ob die Drohne schon da ist, bevor Sie erneut koppeln. |
| **Die Lizenz gehört keinem Mitglied dieser Organisation** | Die Lizenz auf der Drohne gehört zu einer E-Mail-Adresse, die kein Mitglied ist. Laden Sie diese Person ein oder bitten Sie den Support, die E-Mail-Adresse Ihrem Konto hinzuzufügen. Siehe [Lizenzen](https://docs.uavmatrix.com/de/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Die Lizenz ist abgelaufen** / **Die Lizenz wurde erstattet** | Die Lizenz auf der Drohne ist nicht mehr aktiv. Verlängern Sie sie oder aktivieren Sie in UAVcast-Pro eine andere Lizenz. |
| **Dieses UAV ist bereits mit einer Organisation gekoppelt** | Die Drohne gehört zu einer anderen Organisation. Dort muss sie zuerst entfernt werden. Siehe [Drohne entfernen oder übertragen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/). |
| **Zu viele Versuche. Bitte warten Sie eine Minute und versuchen Sie es erneut.** | Mehr als 10 Codeprüfungen oder 5 Kopplungsversuche in einer Minute. Warten Sie eine Minute. |

Weitere Ursachen und Prüfungen: [Kopplungscode ungültig oder abgelaufen](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/).

## Dieselbe Drohne erneut koppeln

Koppeln Sie eine Drohne erneut in dieselbe Organisation, bleiben ihr Name, der Telemetrieverlauf und die Stream-Bindungen erhalten. Nur das Zertifikat wird erneuert. Das brauchen Sie, nachdem Sie in UAVcast-Pro **Von Fleet trennen** gewählt haben, oder wenn Fleet Manager **Erneut koppeln** anzeigt. Siehe [Drohne erneut koppeln](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/de/fleet-manager/pair-uav/
