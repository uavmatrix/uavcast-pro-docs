# Dynamisches DNS

> Halten Sie einen Hostnamen auf die wechselnde öffentliche IP-Adresse Ihrer Drohne gerichtet, mit dem Dynamic DNS von UAVcast-Pro (No-IP, DynDNS, DuckDNS oder eine generische URL), und erfahren Sie, wann ein VPN die bessere Wahl ist.

Dynamisches DNS hält einen Hostnamen, zum Beispiel `mydrone.ddns.net`, auf die aktuelle öffentliche IP-Adresse der Drohne gerichtet. UAVcast-Pro prüft die öffentliche IP alle 5 Minuten und aktualisiert Ihren DNS-Anbieter, wenn sie sich ändert. Öffnen Sie in der Seitenleiste **Dynamisches DNS**.

> **Bei den meisten Mobilfunkverbindungen brauchen Sie stattdessen ein VPN**
>
> Dynamisches DNS hilft nur, wenn die öffentliche IP der Drohne eingehende Verbindungen annehmen kann. Die meisten Mobilfunkbetreiber setzen SIM-Karten hinter ein Carrier-Grade-NAT. Die öffentliche IP gehört dann dem Betreiber und nicht Ihrer Drohne. Verwenden Sie ein [VPN](https://docs.uavmatrix.com/de/uavcast-pro/connectivity/vpn/), außer Ihre SIM hat eine öffentliche IP-Adresse (oft „statisch“ oder „M2M“).

Dynamisches DNS ändert nicht, wohin UAVcast-Pro Telemetrie und Video sendet: Diese gehen immer an die IP-Adressen unter [Bodenstationen](https://docs.uavmatrix.com/de/uavcast-pro/ground-stations/). Es dient dazu, die Weboberfläche der Drohne oder SSH von außen zu erreichen.

## Dynamisches DNS einrichten

1. Legen Sie bei Ihrem DNS-Anbieter (No-IP, DynDNS oder DuckDNS) einen Hostnamen an.
2. Öffnen Sie in UAVcast-Pro **Dynamisches DNS**. Stellen Sie **Dynamisches DNS aktivieren?** auf **Ja**.
3. Wählen Sie Ihr **DNS-System**.
4. Geben Sie Ihren Kontonamen ein (das Feld heißt **Dynamic-DNS-Konfiguration**), Ihr **Passwort** und den Hostnamen unter **Alias**. Bei DuckDNS tragen Sie Ihren Token im Feld für den Benutzernamen ein und irgendetwas in **Passwort** ein (das Formular verlangt es, DuckDNS ignoriert es). Die Felder speichern sich, sobald Sie sie verlassen.
5. Wählen Sie **Verbinden**, um den Updater zu starten. Er sendet die aktuelle IP sofort und prüft danach alle 5 Minuten. **Trennen** beendet ihn.

![DNS-Manager mit Dynamisches DNS aktivieren auf Nein, leeren Feldern für Benutzername, Passwort und Alias und DNS-System noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*DNS-Manager vor dem Aktivieren.*

## Einstellungen im Überblick

| Einstellung | Standard | Werte | Hinweise |
| --- | --- | --- | --- |
| **Dynamisches DNS aktivieren?** | **Nein** | **Ja**, **Nein** |  |
| **DNS-System** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **generisch** |  |
| **DNS-URL** | leer | URL zum Aktualisieren | Nur für **generisch**. Die DynDNS-kompatible Aktualisierungs-URL des Anbieters. |
| **Dynamic-DNS-Konfiguration** (Benutzername) | leer |  | Ihr Benutzername beim DNS-Anbieter oder bei DuckDNS Ihr Token. Das Feld ist in der Oberfläche ungewöhnlich benannt, es ist aber der Benutzername. |
| **Passwort** | leer |  | Ihr Passwort beim DNS-Anbieter. Das Formular verlangt es; bei DuckDNS wird es ignoriert. |
| **Alias** | leer | Hostname | Der Hostname, der aktualisiert wird, zum Beispiel `mydrone.ddns.net`. |
| Aktualisierungsintervall | 5 Minuten | fest |  |

Die Zeile **Dynamisches DNS** auf dem [Dashboard](https://docs.uavmatrix.com/de/uavcast-pro/dashboard/) zeigt, ob der Updater läuft. Die **Aktionsprotokolle** zeigen jede Aktualisierung und die Antwort des Anbieters.

Source: https://docs.uavmatrix.com/de/uavcast-pro/connectivity/dynamic-dns/
