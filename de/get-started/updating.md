# UAVcast-Pro auf die neueste Version aktualisieren

> UAVcast-Pro über die Weboberfläche oder die Kommandozeile aktualisieren, eine ältere Version installieren und was mit Einstellungen, Server-Port und Aufnahmen passiert.

Sie aktualisieren UAVcast-Pro in der Weboberfläche unter **Anwendung → Anwendung aktualisieren** oder indem Sie das Installationsprogramm per SSH erneut ausführen. Beide Wege behalten Ihre Einstellungen, Benutzer, Lizenz und Aufnahmen. Die Drohne braucht Internetzugang, und Sie müssen nach dem Update neu starten.

> **Nie vor einem Flug aktualisieren**
>
> Ein Update beendet alle Dienste von UAVcast-Pro, einschließlich Telemetrie und Video, und erfordert einen Neustart. Aktualisieren Sie am Boden, bei unscharf geschalteten Motoren.

## Über die Weboberfläche aktualisieren

1. Gehen Sie zu **Anwendung**. Die Karte **Anwendung aktualisieren** zeigt **Aktuelle Version** und **Neueste Version**. Ein grünes Banner *Neue Version … verfügbar* erscheint, wenn es eine neuere Version gibt.
2. Lassen Sie **Version für das Update auswählen** auf der neuesten Version oder wählen Sie eine andere.
3. Wählen Sie **Auf … aktualisieren** (oder **Jetzt aktualisieren**). **Fortschritt** zeigt die Schritte für Download und Installation. Das dauert einige Minuten, auf einem Pi Zero 2 W oder Pi 3 länger.
4. Erscheint das Banner **Neustart ausstehend**, wählen Sie **Jetzt neu starten**. Die Drohne startet neu.
5. Öffnen Sie die Weboberfläche erneut und prüfen Sie **Aktuelle Version**.

![Karte Anwendung aktualisieren mit aktueller und neuester Version, einem Banner für eine neue Version und der Schaltfläche Aktualisieren](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Anwendung → Anwendung aktualisieren, wenn eine neuere Version verfügbar ist.*

## Über die Kommandozeile aktualisieren

Führen Sie das Installationsprogramm erneut aus. Es ersetzt die Programmdateien und behält die Datenbank:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Um eine bestimmte Version zu installieren, listen Sie zuerst die Versionen auf (ohne Root-Rechte). Installieren Sie dann eine davon mit `-b`:

```bash
# Verfügbare Versionen für dieses Gerät auflisten
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Eine bestimmte Version installieren
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Zu einer älteren Version zurückkehren

Wählen Sie die ältere Version unter **Version für das Update auswählen** und aktualisieren Sie wie gewohnt. Alternativ nutzen Sie `-b` in der Kommandozeile. Einstellungen aus einer neueren Version gibt es in der älteren möglicherweise nicht.

## Was ein Update behält und ersetzt

| Bleibt erhalten | Wird ersetzt |
| --- | --- |
| Einstellungsdatenbank (`/opt/uavcast-pro/uavcast.db`): Bodenstationen, Kamera, Modem, VPN, Benutzer, Lizenz | Programmdateien in `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Aufnahmen und Telemetrieprotokolle | systemd-Dienstdateien |
| Mitgliedschaft bei ZeroTier und Tailscale | Systempakete, von denen UAVcast-Pro abhängt (aktualisiert durch apt) |

Ab UAVcast-Pro 6.5.3 bleibt ein auf der Seite Anwendung gesetzter eigener **Serverport** beim Update erhalten. Ältere Versionen setzen ihn auf 80 zurück. Öffnen Sie nach einem Update von einer dieser Versionen die Weboberfläche auf Port 80 und speichern Sie Ihren Port erneut.

## Änderungen nachlesen

Jede Version ist mit ihren Änderungen im [Änderungsprotokoll](https://docs.uavmatrix.com/de/reference/changelog/) aufgeführt. Lesen Sie es, bevor Sie eine Drohne aktualisieren, die im Einsatz fliegt.

Source: https://docs.uavmatrix.com/de/get-started/updating/
