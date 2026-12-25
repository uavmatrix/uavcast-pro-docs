# Bodenstation verbinden

> Verbinden Sie einen QGroundControl- oder Mission-Planner-Laptop mit einem Tailscale-Befehl mit dem VPN Ihrer Organisation und empfangen Sie Video und Telemetrie der Drohne.

Eine Bodenstation (GCS) ist der Laptop oder PC, auf dem der Pilot QGroundControl, Mission Planner oder eine ähnliche Software ausführt. Damit Sie Video und Telemetrie einer Drohne über Fleet Manager empfangen, tritt die Bodenstation dem privaten VPN Ihrer Organisation bei. Danach legen Sie mit [Stream-Bindungen](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/) fest, welche Drohnen an sie streamen.

Das dauert etwa fünf Minuten pro Bodenstation.

## Bevor Sie beginnen

- **Rolle Eigentümer oder Admin.** Betrachter sehen die Seite **Netzwerk**, aber nicht den Auth-Schlüssel oder den Verbindungsbefehl, und können das VPN nicht aktivieren oder Geräte konfigurieren. Sie sehen den Hinweis *Bitten Sie einen Eigentümer oder Admin dieser Organisation, ein neues Gerät mit dem VPN zu verbinden.*
- **VPN aktiviert** für die Organisation. Wenn **Netzwerk** den Eintrag **VPN-Netzwerk aktivieren** zeigt, wählen Sie ihn zuerst aus. Siehe [Netzwerk und VPN](https://docs.uavmatrix.com/de/fleet-manager/network/).
- **Admin-Rechte auf dem Rechner der Bodenstation**, um Tailscale zu installieren und einen Befehl auszuführen.
- Mindestens eine Drohne [gekoppelt](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/) und mit dem VPN verbunden.

> **Fleet Manager betreibt seinen eigenen VPN-Server**
>
> Das Netzwerk der Organisation nutzt den Tailscale-Client, aber den Kontrollserver von Fleet Manager und kein Konto bei tailscale.com. Sie müssen sich nicht bei Tailscale anmelden. Ist der Rechner bereits in einem anderen Tailscale-Netzwerk, verschiebt ihn der Befehl unten in das Netzwerk Ihrer Organisation.

## Bodenstation mit dem VPN verbinden

1. **Tailscale installieren** auf der Bodenstation von [tailscale.com/download](https://tailscale.com/download) (Windows, macOS oder Linux).

2. **Kopieren Sie den Verbindungsbefehl.** Öffnen Sie in Fleet Manager die Seite **Netzwerk**, bleiben Sie auf dem Tab **Geräte** und suchen Sie **Gerät verbinden**. Kopieren Sie unter **GCS-Verbindungsbefehl** den Befehl. So sieht er aus:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Karte Gerät verbinden mit dem Hinweis Nur für GCS-Computer und dem Befehl tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Netzwerk → Geräte → Gerät verbinden, mit dem Hinweis „Nur für GCS-Computer“ und der Kopierschaltfläche neben dem Befehl (Auth-Schlüssel unkenntlich gemacht).*

   > **Nur für die Bodenstation**
   >
   > Fügen Sie diesen Befehl nicht in UAVcast-Pro ein und führen Sie ihn nicht auf der Drohne aus. Drohnen treten dem VPN beim Koppeln bei oder mit **An Drohne senden** auf derselben Seite.

3. **Führen Sie den Befehl als Administrator aus.**

   - Windows: Öffnen Sie **Terminal** oder **PowerShell** mit **Als Administrator ausführen** und fügen Sie den Befehl ein.
   - macOS und Linux: Fügen Sie den Befehl in ein Terminal ein, mit vorangestelltem `sudo`.

   Wenn der Befehl ohne Fehler zurückkehrt, ist der Rechner im Netzwerk. `tailscale status` listet die Drohnen und anderen Geräte auf, die er sehen kann.

4. **Finden Sie den Rechner unter Verbundene Geräte.** Zurück in Fleet Manager erscheint der Rechner unter **Verbundene Geräte** mit seinem Hostnamen und einer Adresse `100.x.y.z`. Wählen Sie **Synchronisieren**, wenn er nicht innerhalb weniger Sekunden erscheint. Ein neues Gerät hat den Typ **Unbekannt**, und ein Banner nennt, wie viele Geräte noch konfiguriert werden müssen.

5. **Markieren Sie es als Bodenstation.** Wählen Sie in der Spalte **Typ** die Option **Konfigurieren**. Wählen Sie **Bodenkontrollstation (GCS)**, dann **Weiter** und zuletzt **Einrichtung abschließen**.

   ![Einrichtungsassistent mit der Frage, welcher Gerätetyp das ist, und ausgewählter Bodenkontrollstation](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialog Konfigurieren mit der Frage „Welcher Gerätetyp ist das?“ und ausgewählter Bodenkontrollstation (GCS) für einen Laptop mit dem Namen ops-laptop-03.*

Die Bodenstation trägt jetzt das Abzeichen **GCS** und erscheint in der Liste **Bodenstation**, wenn Sie eine Stream-Bindung hinzufügen.

> **Benennen Sie Bodenstationen nach Person oder Position**
>
> Nutzen Sie **Umbenennen** im Aktionsmenü des Geräts (die Schaltfläche **⋯**), um ihm einen Namen wie „Feldlaptop – Team Nord“ zu geben. Bei einer großen Flotte sind die Bindungslisten damit viel übersichtlicher.

## Den Empfang einer Drohne starten

1. Öffnen Sie **Netzwerk → Stream-Bindungen** und wählen Sie **Bindung hinzufügen**.

2. Wählen Sie die **Drohne** und die **Bodenstation** aus und wählen Sie dann **Bindung erstellen**. Die Drohne muss online sein.

3. Lesen Sie die Ports in der Spalte **Ports** ab, zum Beispiel `5600 / 14550`.

4. Ihre Software auf der Bodenstation muss auf diesen Ports empfangen:

   - **QGroundControl:** Telemetrie auf UDP 14550 verbindet sich automatisch. Für Video öffnen Sie **Anwendungseinstellungen → Video** (in älteren Versionen unter **General**), stellen Sie **Source** auf **UDP h.264 Video Stream** und den UDP-Port auf den Videoport der Bindung ein (**UDP URL** `0.0.0.0:<port>` in aktuellen Versionen). Für weitere Drohnen fügen Sie unter **Anwendungseinstellungen → Comm Links** für jeden Telemetrie-Port einer Bindung eine UDP-Verbindung hinzu.
   - **Mission Planner:** Wählen Sie in der Auswahlliste für die Verbindung **UDP**, klicken Sie auf **Connect** und geben Sie den Telemetrie-Port ein.

Mehr dazu, auch mit vielen Drohnen an einer Bodenstation: [Stream-Bindungen](https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/) und [Stream an mehrere Bodenstationen](https://docs.uavmatrix.com/de/guides/multiple-ground-stations/).

## Der Auth-Schlüssel

Der Befehl enthält einen wiederverwendbaren Schlüssel für das Netzwerk Ihrer Organisation. Er ist 90 Tage gültig und kann auf beliebig vielen Bodenstationen verwendet werden. Eigentümer und Admins können die Schaltfläche zum Aktualisieren in **Gerät verbinden** wählen, um einen neuen Schlüssel zu erzeugen. Bodenstationen, die bereits beigetreten sind, bleiben verbunden. Zeigt die Karte **Kein gültiger Auth-Schlüssel verfügbar. Erzeugen Sie einen neuen Schlüssel, um Geräte zu verbinden.**, ist der Schlüssel abgelaufen. Erzeugen Sie dann einen neuen.

## Eine Bodenstation entfernen

Öffnen Sie unter **Netzwerk → Geräte** das Aktionsmenü des Geräts und wählen Sie **Gerät entfernen**. Damit wird es aus dem VPN entfernt und seine Stream-Bindungen werden gelöscht. Um es später wieder zu verbinden, führen Sie den Verbindungsbefehl erneut aus.

## Fehlerbehebung

- **Befehl schlägt fehl oder läuft ins Zeitlimit:** Prüfen Sie, ob der Rechner `https://vpn-connect.uavmatrix.com` erreichen kann und ob der Schlüssel abgelaufen ist.
- **Bodenstation verbunden, aber keine Telemetrie oder kein Video:** Prüfen Sie, ob eine Bindung existiert, ob **Video** und **Telemetrie** eingeschaltet sind und ob die Software der Bodenstation auf den Ports der Bindung empfängt. Die Windows-Firewall blockiert eingehende UDP-Verbindungen für neue Apps oft. Siehe [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/) und [Kein Video in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/).
- **Drohne über das VPN nicht erreichbar:** Siehe [VPN verbunden, aber Drohne nicht erreichbar](https://docs.uavmatrix.com/de/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/
