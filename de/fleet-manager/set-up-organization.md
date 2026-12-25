# Organisation einrichten

> Melden Sie sich mit Ihrem UAVmatrix-Konto bei Fleet Manager an, erstellen Sie die Organisation für Drohnen und Team und wechseln, benennen oder löschen Sie sie.

Alles in Fleet Manager gehört zu einer Organisation: Drohnen, Missionen, das VPN-Netzwerk, Stream-Bindungen und Teammitglieder. Erstellen Sie eine, bevor Sie Ihre erste Drohne koppeln.

## Anmelden

Fleet Manager hat kein eigenes Passwort. Sie melden sich mit Ihrem UAVmatrix-Konto an, demselben, mit dem Sie auf [uavmatrix.com](https://uavmatrix.com/) UAVcast-Pro-Lizenzen kaufen und verwalten.

1. Öffnen Sie [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) und wählen Sie **Anmelden** (oder **Loslegen**).
2. Melden Sie sich auf der UAVmatrix-Seite an, die sich öffnet. Haben Sie noch kein Konto, erstellen Sie es dort.
3. Sie kehren zum **Dashboard** von Fleet Manager zurück.

> **Melden Sie sich mit der E-Mail-Adresse an, die Ihre Lizenzen besitzt**
>
> Fleet Manager akzeptiert eine Drohne nur, wenn ihre UAVcast-Pro-Lizenz einem Mitglied der Organisation gehört. Der Abgleich erfolgt über die E-Mail-Adresse. Wenn Sie sich mit dem Konto anmelden, mit dem Sie die Lizenzen gekauft haben, sparen Sie sich später eine Supportanfrage. Siehe [Lizenzen](https://docs.uavmatrix.com/de/fleet-manager/licenses/).

Profildaten (Name, E-Mail-Adresse, Passwort) verwalten Sie in Ihrem UAVmatrix-Konto, nicht in Fleet Manager. **Einstellungen → Profil** verlinkt dorthin.

## Organisation erstellen

1. Öffnen Sie den Organisationswechsler oben in der Seitenleiste und wählen Sie **Organisation erstellen**. Haben Sie noch keine Organisation, zeigen Seiten wie **Flotte** und **Netzwerk** außerdem **Noch keine Organisation** mit einer Schaltfläche **Organisation erstellen**.
2. Geben Sie einen **Name der Organisation** (2 bis 50 Zeichen) ein, zum Beispiel Ihren Firmennamen oder „Survey Operations Nord“. Optional fügen Sie eine **Beschreibung (optional)** hinzu.
3. Wählen Sie **Erstellen**.

![Dialog Organisation erstellen mit den Feldern Name der Organisation und Beschreibung](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialog Organisation erstellen, ausgefüllt mit einem Firmennamen wie Nordic Aerial Survey AS.*

Sie werden **Eigentümer** der Organisation. Fleet Manager richtet im Hintergrund außerdem ein privates VPN-Netzwerk für die Organisation ein. Es bleibt aus, bis Sie das [VPN aktivieren](https://docs.uavmatrix.com/de/fleet-manager/network/).

> **Eine Organisation pro Eigentümer**
>
> Jeder Benutzer kann eine Organisation erstellen und besitzen. Versuchen Sie, eine zweite zu erstellen, antwortet Fleet Manager mit **Sie besitzen bereits eine Organisation**. Sie können aber in beliebig vielen anderen Organisationen Admin oder Betrachter sein, zum Beispiel bei einem Kunden oder Partner.

## Zwischen Organisationen wechseln

Gehören Sie zu mehr als einer Organisation, listet der Wechsler oben in der Seitenleiste sie unter **Organisationen** auf. Ihre Wahl bestimmt, was **Flotte**, **Flottenkarte**, **Missionen**, **Netzwerk** und das Dashboard zeigen. Fleet Manager merkt sich Ihre Wahl in diesem Browser.

![Geöffneter Organisationswechsler in der Seitenleiste mit zwei Organisationen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Geöffneter Organisationswechsler mit den Organisationen Nordwind Aerial Services und Nordwind R&D Sandbox.*

## Organisation umbenennen oder löschen

Gehen Sie zu **Einstellungen → Organisationen**. Der Tab listet die Organisationen auf, in denen Sie Eigentümer oder Admin sind.

- **Umbenennen oder Beschreibung ändern:** Eigentümer oder Admin. Bearbeiten Sie **Name** oder **Beschreibung** und wählen Sie **Änderungen speichern**.
- **Löschen:** nur Eigentümer. Wählen Sie **Organisation löschen** und bestätigen Sie. Damit werden alle Drohnen, deren Telemetrieverlauf, Missionen, Stream-Bindungen und Teammitgliedschaften entfernt. Das lässt sich nicht rückgängig machen.

![Tab Organisationen in den Einstellungen mit Name, Beschreibung und Schaltfläche Organisation löschen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Einstellungen → Organisationen für den Eigentümer, mit Änderungen speichern und Organisation löschen.*

> **Entkoppeln Sie die Drohnen, bevor Sie eine Organisation löschen**
>
> Das Löschen der Organisation teilt das den Drohnen nicht mit. Sie versuchen weiterhin, sich zu verbinden, bis Sie auf jeder einzelnen **Von Fleet trennen** in UAVcast-Pro wählen. Entfernen Sie die Drohnen deshalb zuerst auf ihrer UAV-Seite (siehe [Drohne entfernen oder übertragen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/)). So entkoppelt Fleet Manager sie für Sie.

Wollen Sie die Organisation stattdessen an jemand anderen übergeben, [übertragen Sie die Eigentümerschaft](https://docs.uavmatrix.com/de/fleet-manager/team/#transfer-ownership).

## Nächste Schritte

- [Erste Drohne hinzufügen](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/)
- [Team einladen](https://docs.uavmatrix.com/de/fleet-manager/team/)

Source: https://docs.uavmatrix.com/de/fleet-manager/set-up-organization/
