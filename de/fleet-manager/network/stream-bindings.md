# Stream-Bindungen

> Leiten Sie Video und MAVLink von jeder Drohne zu jeder Bodenstation über das VPN. Der Fleet Manager vergibt die UDP-Ports, dazu die Einrichtung für QGC und Mission Planner.

Eine Stream-Bindung weist eine Drohne an, ihr Video und ihre Telemetrie über das VPN Ihrer Organisation an eine Bodenstation zu senden. Eine Drohne kann an mehrere Bodenstationen streamen, und eine Bodenstation kann mehrere Drohnen empfangen. Der Fleet Manager wählt die Ports, damit sich Streams nie überschneiden.

## Bevor Sie beginnen

- [VPN aktiviert](https://docs.uavmatrix.com/de/fleet-manager/network/#enable-vpn) und die Drohne im VPN (Typ **UAV** unter **Verbundene Geräte**).
- Die Bodenstation ist [verbunden und als **GCS** eingerichtet](https://docs.uavmatrix.com/de/fleet-manager/connect-gcs/).
- Rolle **Eigentümer** oder **Admin**.
- Die Drohne ist **online**. Der Fleet Manager sendet die neuen Ziele sofort an UAVcast-Pro und wartet auf dessen Bestätigung.

## Bindung hinzufügen

1. Gehen Sie zu **Netzwerk → Stream-Bindungen** und wählen Sie **Bindung hinzufügen**.
2. Wählen Sie im Dialog **Stream-Bindung hinzufügen** die **Drohne** und die **Bodenstation** aus.
3. Wählen Sie **Bindung erstellen**.

![Dialog Stream-Bindung hinzufügen mit Auswahlfeldern für Drohne und Bodenstation und einem Hinweis zu automatischen Ports](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialog Stream-Bindung hinzufügen mit ausgewählter Drohne und Bodenstation sowie dem Hinweis, dass die Ports automatisch vergeben werden.*

Die Bindung erscheint in der Tabelle mit eingeschaltetem **Video** und **Telemetrie** und ihren **Ports** (Video / Telemetrie). UAVcast-Pro beginnt innerhalb weniger Sekunden zu senden.

Bestätigt die Drohne nicht innerhalb von 15 Sekunden, bricht der Fleet Manager die Bindung mit **Konfiguration konnte nicht an die Drohne gesendet werden – sie ist möglicherweise offline** ab. Prüfen Sie, ob die Drohne online ist, und versuchen Sie es erneut.

## Wie Ports vergeben werden

Ports werden **pro Bodenstation** gezählt. Jede Bindung bekommt ihren eigenen Block von UDP-Ports auf dieser Bodenstation, sodass sich Drohnen nie überschneiden:

- ein **Video**-Port für Kamera 1, gefolgt von Platz für **Kamera 2** (Dual-Stream) und **Audio**, das UAVcast-Pro an die nächsten Ports nach dem Video-Port sendet;
- ein **Telemetrie**-Port für MAVLink.

Die erste Bindung auf einer Bodenstation nutzt die Standardwerte, Video **5600** und Telemetrie **14550**. Spätere Bindungen erhalten den nächsten freien Block.

Einige Folgen sollten Sie kennen:

- **Jede Bodenstation beginnt bei den Standardwerten.** Dieselbe Drohne kann auf zwei Laptops unterschiedliche Ports haben, je nachdem, was der jeweilige Laptop sonst empfängt.
- **Freie Ports werden wiederverwendet.** Wenn Sie eine Bindung entfernen, wird ihr Block für die nächste neue Bindung zu diesem Laptop frei.
- **Ports folgen der Drohne nicht.** Wenn Sie eine Bindung entfernen und neu anlegen, können andere Ports entstehen. Lesen Sie immer die Spalte **Ports**, bevor Sie die Software der Bodenstation einrichten.
- Die Ports vergibt der Fleet Manager. In der App lassen sie sich nicht ändern.
- Ein von Hand auf der Drohne gesetzter **Videoport (Kamera 2)** bleibt erhalten, wenn der Fleet Manager die Ziele nur von UAVcast-Pro 6.5.3 aktualisiert. Bei älteren Versionen löscht die nächste Aktualisierung ihn.

## Software der Bodenstation einrichten

Verwenden Sie die Ports aus der Spalte **Ports** der Bindung. Der Stream kommt von der VPN-Adresse der Drohne.

**QGroundControl**

- **Telemetrie:** QGroundControl hört standardmäßig auf UDP 14550, daher verbindet sich die erste Drohne von selbst. Für weitere Drohnen öffnen Sie **Application Settings → Comm Links**, legen eine Verbindung vom Typ **UDP** mit dem Telemetrie-Port der Bindung an und verbinden diese.
- **Video:** Stellen Sie unter **Application Settings → Video** (in älteren Versionen unter **General**) **Source** auf **UDP h.264 Video Stream** und den UDP-Port auf den Video-Port der Bindung (**UDP URL** `0.0.0.0:<port>` in aktuellen Versionen). QGroundControl zeigt jeweils ein Video. Um mehrere Drohnen zu sehen, starten Sie eine zweite Instanz oder nutzen für die anderen einen Videoplayer.

**Mission Planner**

- **Telemetrie:** Wählen Sie im Verbindungsmenü oben rechts **UDP**, klicken Sie auf **Connect** und geben Sie den Telemetrie-Port der Bindung ein. Für mehrere Drohnen verbinden Sie je Port einmal; Mission Planner listet jedes Fahrzeug nach seiner System-ID auf.
- **Video:** Klicken Sie mit der rechten Maustaste auf das HUD, wählen Sie **Video → Set GStreamer Source** und geben Sie eine Pipeline ein, die auf dem Video-Port der Bindung lauscht. Die genaue Pipeline finden Sie unter [Mission Planner](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/mission-planner/).

> **Geben Sie jeder Drohne eine eigene MAVLink-System-ID**
>
> Empfängt eine Bodenstation mehrere Drohnen, braucht jeder Flugcontroller eine eindeutige `SYSID_THISMAV` (ArduPilot) oder `MAV_SYS_ID` (PX4). Sonst verwechselt die Bodenstation sie.

Mehr dazu, wie Sie viele Fahrzeuge von einer Station aus betreiben: [Streamen an mehrere Bodenstationen](https://docs.uavmatrix.com/de/guides/multiple-ground-stations/).

## Bindung pausieren oder entfernen

- Schalten Sie **Video** oder **Telemetrie** in der Tabelle aus, um diesen Stream zu stoppen, ohne die Bindung oder ihre Ports zu verlieren. Tun Sie das, solange die Drohne online ist, damit sie die Änderung erhält.
- Wählen Sie das Papierkorb-Symbol, um die Bindung zu entfernen. Die Ports werden für die nächste Bindung zu dieser Bodenstation frei.

Suchen Sie mit dem Suchfeld und dem Filter **Videostatus** (**Alle Videos**, **Video an**, **Video aus**) nach Bindungen in einer großen Flotte.

![Tabelle Stream-Bindungen mit Drohnen, Bodenstationen, Schaltern für Video und Telemetrie und den Ports](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Reiter Stream-Bindungen: Jede Bindung zeigt ihre Drohne, ihre Bodenstation, die Schalter Video und Telemetrie und ihre Ports.*

## Bindungen auf der UAV-Seite

Auf der [UAV-Seite](https://docs.uavmatrix.com/de/fleet-manager/fleet/uav-details/#connected-ground-stations) jeder Drohne sind ihre Bodenstationen unter **Verbundene Bodenstationen** aufgelistet, mit denselben Schaltern und **Pause** / **Fortsetzen**. **GCS hinzufügen** erstellt dort eine Bindung auf die gleiche Weise wie **Bindung hinzufügen** hier, mit den nächsten freien Ports auf dieser Bodenstation.

## Kommt kein Stream an?

Siehe [Keine Telemetrie in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-telemetry-in-gcs/) und [Kein Video in der Bodenstation](https://docs.uavmatrix.com/de/troubleshooting/no-video-in-gcs/). Häufige Ursachen sind eine Firewall auf dem Laptop, die eingehendes UDP blockiert, die Bodenstationssoftware, die auf dem falschen Port lauscht, oder ein in der Bindung ausgeschalteter Stream.

Source: https://docs.uavmatrix.com/de/fleet-manager/network/stream-bindings/
