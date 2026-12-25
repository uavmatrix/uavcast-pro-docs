# Rollen und Berechtigungen

> Die genaue Berechtigungsmatrix für die Rollen Eigentümer, Admin und Betrachter im Fleet Manager: Kopplung, Flugbefehle, Terminal, Missionen, VPN und Team.

Der Fleet Manager kennt drei Rollen, die je Organisation festgelegt werden. Eine Person kann in einer Organisation Admin und in einer anderen Betrachter sein.

| Rolle | Kurz gesagt |
| --- | --- |
| **Eigentümer** | Alles, was ein Admin darf, dazu das Löschen der Organisation und die Übertragung der Eigentümerschaft. Genau einer pro Organisation: die Person, die sie angelegt hat, oder diejenige, auf die die Eigentümerschaft übertragen wurde. |
| **Admin** | Betreibt die Flotte: koppelt und entfernt Drohnen, sendet Befehle, öffnet das Terminal, plant Missionen und lädt sie hoch, verwaltet das VPN und die Stream-Bindungen sowie das Team. |
| **Betrachter** | Nur Lesezugriff. Sieht Dashboard, Flotte, Live-Karte, Flugverlauf, Missionen, Netzwerk und Team, kann aber nichts ändern oder befehlen. |

Neue Mitglieder werden als Admin oder Betrachter eingeladen. Die Rolle des Eigentümers wechselt nur über [Eigentümerschaft übertragen](https://docs.uavmatrix.com/de/fleet-manager/team/#transfer-ownership) den Inhaber.

## Berechtigungsmatrix

Die Matrix ergibt sich aus den Berechtigungsregeln, die der Fleet Manager auf dem Server durchsetzt. Eine ausgeblendete Schaltfläche ist also nie die einzige Hürde.

| Aktion | Eigentümer | Admin | Betrachter |
| --- | --- | --- | --- |
| **Flotte und Drohnen** |  |  |  |
| Dashboard, Flottenliste, UAV-Seiten und Live-Karte ansehen | ✓ | ✓ | ✓ |
| Wiedergabe des Flugverlaufs ansehen | ✓ | ✓ | ✓ |
| Benannte Flüge speichern, umbenennen und löschen | ✓ | ✓ | – |
| Eine Drohne koppeln (**Gerät koppeln**) | ✓ | ✓ | – |
| Eine Drohne umbenennen, ihre Kartenfarbe ändern | ✓ | ✓ | – |
| Eine Drohne entfernen | ✓ | ✓ | – |
| **Befehle** |  |  |  |
| Flugmodus, RTL, Loiter, Kreisen ändern | ✓ | ✓ | – |
| Scharfschalten, unscharf schalten, Scharfschalten erzwingen | ✓ | ✓ | – |
| Preflight-Kalibrierung | ✓ | ✓ | – |
| Missionen auf einer Drohne starten, stoppen und lesen | ✓ | ✓ | – |
| Begleitcomputer neu starten oder herunterfahren | ✓ | ✓ | – |
| SSH-**Terminal** auf der UAV-Seite | ✓ | ✓ | – |
| **Über Proxy öffnen** (UAVcast-Pro-Weboberfläche über den Fleet Manager) | ✓ | ✓ | – |
| **Missionen** |  |  |  |
| Gespeicherte Missionen ansehen | ✓ | ✓ | ✓ |
| Missionen anlegen, bearbeiten und löschen | ✓ | ✓ | – |
| **Auf Drohne hochladen** | ✓ | ✓ | – |
| **Netzwerk und VPN** |  |  |  |
| Seite Netzwerk, Geräte und Stream-Bindungen ansehen | ✓ | ✓ | ✓ |
| VPN-Auth-Schlüssel und den **GCS-Verbindungsbefehl** sehen | ✓ | ✓ | – |
| VPN aktivieren, Auth-Schlüssel erzeugen, **An Drohne senden** | ✓ | ✓ | – |
| VPN-Geräte umbenennen, ihren Typ ändern oder entfernen | ✓ | ✓ | – |
| Stream-Bindungen hinzufügen, pausieren oder entfernen | ✓ | ✓ | – |
| VPN-Netzwerk löschen | ✓ | ✓ | – |
| **Team** |  |  |  |
| Mitglieder und Rollen ansehen | ✓ | ✓ | ✓ |
| Mitglieder einladen (als Admin oder Betrachter) | ✓ | ✓ | – |
| Rolle eines Mitglieds ändern (außer die des Eigentümers) | ✓ | ✓ | – |
| Mitglieder entfernen (außer den Eigentümer), Einladungen widerrufen | ✓ | ✓ | – |
| Eigentümerschaft übertragen | ✓ | – | – |
| **Organisation und Einstellungen** |  |  |  |
| Organisation umbenennen, ihre Beschreibung bearbeiten | ✓ | ✓ | – |
| Aufbewahrung der Telemetrie ändern, Verlauf bereinigen oder löschen | ✓ | ✓ | – |
| Organisation löschen | ✓ | – | – |
| **Alle** |  |  |  |
| FleetBot nutzen, eigene Support-Tickets anlegen und schließen | ✓ | ✓ | ✓ |
| Eigenes Profil bearbeiten (im UAVmatrix-Konto) | ✓ | ✓ | ✓ |

> **Admins können andere Admins verwalten**
>
> Ein Admin kann neue Admins einladen, einen anderen Admin zum Betrachter herabstufen und andere Admins entfernen. Vergeben Sie die Rolle Admin nur an Personen, denen Sie die ganze Flotte anvertrauen würden. Der Eigentümer ist das einzige Mitglied, das ein Admin nicht ändern kann.

> **Was Betrachter sehen**
>
> Betrachter sehen dieselben Seiten ohne die Bedienelemente. Das Steuerpult zeigt einem Betrachter den Live-Status und die Protokolle, aber keine Schaltflächen für Flugmodus, Missionen oder Scharfschalten und keinen Reiter Terminal. Auf **Netzwerk** sehen Betrachter den VPN-Auth-Schlüssel nicht: *Nur Eigentümer und Admins können den VPN-Auth-Schlüssel sehen.* Außerdem prüft der Fleet Manager jeden Befehl auf dem Server, sodass ein Betrachter auch auf anderem Weg keinen Befehl senden kann.

## Rollen für eine Firmenflotte wählen

| Person | Empfohlene Rolle |
| --- | --- |
| Flotten- oder Betriebsleiter | Eigentümer (eine Person) |
| Piloten, Techniker und die Person, die neue Fluggeräte koppelt | Admin |
| Kunden, die ihren Auftrag live verfolgen, Geschäftsführung, Prüfer | Betrachter |
| Auftragnehmer, die Ihre Drohnen fliegen müssen | Admin, nach Ende des Auftrags entfernen |

## Keine Rolle: Superadmin

UAVmatrix-Mitarbeiter haben eine eigene Support-Rolle über alle Organisationen hinweg. Sie dient Support-Aufgaben, etwa dem Hinzufügen zusätzlicher E-Mail-Adressen für Lizenzen zu einem Konto (siehe [Lizenzen, die mit einer anderen E-Mail gekauft wurden](https://docs.uavmatrix.com/de/fleet-manager/licenses/#licenses-bought-with-another-email)). Sie ist kein Teil Ihrer Organisation und lässt sich nicht zuweisen.

Source: https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/
