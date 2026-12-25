# Eine Drohnenflotte mit Fleet Manager einrichten

> Lizenzen planen, dann 20 und mehr UAVcast-Pro-Drohnen benennen, koppeln und mit UAVmatrix Fleet Manager verbinden, mit Teamrollen, dem VPN der Organisation und Stream-Bindungen.

Diese Anleitung führt Sie durch die Aufnahme einer Flotte von zum Beispiel 20 Drohnen in [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/de/fleet-manager/) in einem Durchgang: Lizenzen, Benennung, Kopplung, das VPN der Organisation und die Verbindung der Bodenstationen mit den Drohnen. Sie setzt voraus, dass auf jeder Drohne bereits UAVcast-Pro mit angeschlossenem Flugcontroller und Internetzugang läuft.

## 1. Die Lizenzen planen

Zwei Regeln entscheiden, ob eine Drohne gekoppelt werden kann:

- **Jede Drohne braucht eine aktive UAVcast-Pro-Lizenz** auf dem Gerät. Eine Lizenz kann mehrere Drohnen abdecken: Ihre Anzahl **Erlaubte Geräte** gibt die Zahl der Plätze an. Für 20 Drohnen brauchen Sie insgesamt 20 Plätze, verteilt auf eine oder mehrere Lizenzen.
- **Die Lizenz muss einem Mitglied der Organisation gehören**, in die Sie koppeln. Fleet Manager gleicht die E-Mail-Adresse des Store-Kontos, mit dem die Lizenz gekauft wurde, mit den E-Mail-Adressen der Mitglieder ab. Wurden die Lizenzen über ein anderes Konto gekauft, laden Sie dieses Konto in die Organisation ein oder bitten Sie den Support, die Kauf-E-Mail-Adresse Ihrem Benutzer zuzuordnen.

Prüfen Sie das vor dem Kopplungstag: Eine Drohne, deren Lizenz einer Person außerhalb der Organisation gehört, wird mit **Die Lizenz gehört keinem Mitglied dieser Organisation** abgelehnt.

## 2. Organisation und Team einrichten

1. Melden Sie sich unter [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) mit Ihrem uavmatrix.com-Konto an und legen Sie die Organisation an. Siehe [Organisation einrichten](https://docs.uavmatrix.com/de/fleet-manager/set-up-organization/).
2. Laden Sie unter **Team** Ihre Leute ein. Eigentümer und Admins können Drohnen koppeln, steuern und entfernen; Betrachter können nur zusehen. Siehe [Rollen und Berechtigungen](https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/).
3. Verteilen Sie die Kopplungsarbeit auf zwei oder drei Admins, wenn Sie viele Drohnen haben. Jeder Benutzer kann 5 Kopplungen pro Minute abschließen. Das Limit verhindert Raten per Brute-Force und bremst auch, wenn eine Person 20 Drohnen hintereinander koppelt.

## 3. Jede Drohne vor der Kopplung benennen

Der Name, den eine Drohne in UAVcast-Pro hat, wird ihr Name in Fleet Manager. Legen Sie ein Schema fest, zum Beispiel `SURVEY-01` … `SURVEY-20`, und beschriften Sie die Rahmen entsprechend.

Öffnen Sie auf jeder Drohne UAVcast-Pro → **Flottenverwaltung** und tragen Sie den **Gerätenamen** ein. Ohne Namen erscheint die Drohne mit ihrem Hostnamen. Sie können sie später in Fleet Manager umbenennen.

## 4. Jede Drohne koppeln

Wiederholen Sie das für jede Drohne. Mit zwei nebeneinander geöffneten Browserfenstern (UAVcast-Pro der Drohne und Fleet Manager) dauert jede etwa eine Minute.

1. Öffnen Sie in UAVcast-Pro die **Flottenverwaltung** und drücken Sie **Mit Fleet Manager verbinden**. Ein 8-stelliger **Kopplungscode** erscheint. Er läuft nach 5 Minuten ab.
2. Gehen Sie in Fleet Manager zu **Flotte → Gerät koppeln**.
3. Wählen Sie **Organisation auswählen** und dann **Kopplungscode eingeben**.
4. **Gerät bestätigen**: Prüfen Sie Name, Hostname, Architektur und UAVcast-Version, damit Sie wirklich die Drohne koppeln, die Sie meinen.
5. **VPN-Verbindung**: Setzen Sie den Haken bei **VPN für dieses UAV aktivieren**, wenn Bodenstationen die Drohne über das VPN der Organisation erreichen sollen. Nutzt die Drohne bereits Tailscale, verschiebt **Bestehendes VPN durch das Fleet Manager Netzwerk ersetzen** sie in das Netzwerk der Organisation.
6. **Kopplung abschließen**. In UAVcast-Pro wechselt **Flottenverbindung** zu **Verbunden**.

![Kopplungsassistent von Fleet Manager im Schritt Gerät bestätigen mit UAV-Name, Hostname, Architektur und UAVcast-Version](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flotte → Gerät koppeln, Schritt Gerät bestätigen.*

Fehler und ihre Bedeutung: [Kopplungscode ungültig oder abgelaufen](https://docs.uavmatrix.com/de/troubleshooting/pairing-code-invalid/). Den vollständigen Assistenten beschreibt [Erste UAV koppeln](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/).

## 5. Die Flotte prüfen

Öffnen Sie **Flotte**. Jede Drohne sollte als online aufgeführt sein. Auf der **Flottenkarte** erscheint jede Drohne an ihrer GPS-Position, sobald der Flugcontroller einen Fix hat. Eine Drohne, die **Offline** zeigt, hat seit 20 Sekunden nichts gemeldet: siehe [Drohne offline in Fleet Manager](https://docs.uavmatrix.com/de/troubleshooting/drone-offline-fleet-manager/).

## 6. Die Bodenstationen verbinden

1. Gehen Sie zu **Netzwerk** und drücken Sie **VPN-Netzwerk aktivieren**, falls das VPN der Organisation noch nicht aktiv ist.
2. Drücken Sie **Gerät verbinden**, wählen Sie **Bodenkontrollstation (GCS)** und kopieren Sie den **GCS-Verbindungsbefehl**. Führen Sie ihn in einem Terminal **auf dem Laptop der Bodenstation** aus, auf dem Tailscale installiert ist. Fügen Sie ihn nicht in UAVcast-Pro ein.
3. Der Laptop erscheint unter **Bodenstationen**, sobald er verbunden ist.
4. Drücken Sie unter **Stream-Bindungen** **Stream-Bindung hinzufügen** und verknüpfen Sie jede Drohne mit der Bodenstation, die sie empfangen soll. Die Drohne muss online sein, denn Fleet Manager sendet das Ziel an sie.
5. Jede Bindung bekommt einen eigenen Portblock auf dieser Bodenstation: Die erste Drohne nutzt die Standardwerte 5600 (Video) und 14550 (Telemetrie), jede weitere Drohne bekommt den nächsten freien Block. Richten Sie die Bodenstations-Software mit den Ports ein, die bei jeder Bindung angezeigt werden.

![Netzwerkseite von Fleet Manager mit Stream-Bindungen, die mehrere Drohnen mit einer Bodenstation verbinden, mit automatisch zugewiesenen Ports](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Netzwerk → Stream-Bindungen: Jede Bindung zeigt ihre Bodenstation und ihre Video- und Telemetrie-Ports.*

Details: [Bodenstation verbinden](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/) und [Stream-Bindungen](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/).

> **Doppelstream und Audio**
>
> Jede Bindung bekommt auf der Bodenstation einen eigenen Portblock mit Platz für die zweite Kamera der Drohne und das Audio nach ihrem Videoport. So können sich mehrere Drohnen eine Bodenstation teilen.

## 7. Im Alltag

- **Erneut koppeln**: Wenn Fleet Manager dieses Kennzeichen zeigt, koppeln Sie die Drohne einmal in UAVcast-Pro neu. Sie behält ihren Namen und ihre Historie. Siehe [Drohne entfernen oder übergeben](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/).
- **Beim Austausch der SD-Karte oder des Boards einer Drohne** wird nichts automatisch frei: Entkoppeln Sie das alte Gerät unter **Anwendung → Lizenzverwaltung → Aktivierte Geräte** auf einer beliebigen Drohne, die dieselbe Lizenz nutzt, und koppeln Sie dann das neue.
- **Fernarbeit an einer Drohne**: Die Seite mit den UAV-Details in Fleet Manager hat ein Terminal, Logs und Aktionen wie einen Neustart. Siehe [UAV-Details](https://docs.uavmatrix.com/de/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/de/guides/fleet-onboarding/
