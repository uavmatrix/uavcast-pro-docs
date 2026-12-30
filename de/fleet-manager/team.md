# Ihr Team einladen

> Laden Sie Piloten, Bediener und Kunden per E-Mail in Ihre Organisation im Fleet Manager ein, ändern Sie Rollen, widerrufen Sie Einladungen und übertragen Sie die Eigentümerschaft.

Jede Person meldet sich mit ihrem eigenen UAVmatrix-Konto an und erhält eine Rolle in Ihrer Organisation: **Admin** oder **Betrachter** (es gibt genau einen **Eigentümer**). Der Fleet Manager begrenzt die Zahl der Mitglieder nicht, und Mitglieder verbrauchen keine Lizenzen. Genau dazu, was jede Rolle darf, siehe [Rollen und Berechtigungen](https://docs.uavmatrix.com/de/fleet-manager/team/roles-and-permissions/).

Alles davon geschieht unter **Team** (Seitentitel **Teamverwaltung**). Eigentümer und Admins können Mitglieder verwalten. Betrachter sehen nur die Mitgliederliste.

![Seite Teamverwaltung mit allen Mitgliedern der Organisation, ihren Rollen und ausstehenden Einladungen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Teamverwaltung eines Betreibers mit 13 Mitgliedern: ein Eigentümer, vier Admins und acht Betrachter.*

## Mitglied einladen

1. Wählen Sie auf der Seite **Team** die Schaltfläche **Mitglied einladen**.
2. Geben Sie im Dialog **Teammitglied einladen** die **E-Mail-Adresse** der Person ein, wählen Sie die **Organisation** (falls Sie mehr als eine verwalten) und die **Rolle**: **Admin** oder **Betrachter**.
3. Wählen Sie **Einladung senden**.

![Dialog Teammitglied einladen mit Feldern für E-Mail, Organisation und Rolle](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dialog Teammitglied einladen mit der Rolle Betrachter für einen Kundenkontakt.*

Der Fleet Manager schickt einen Einladungslink per E-Mail. Die Einladung steht unter **Ausstehende Einladungen**, bis sie angenommen wird, und läuft nach **7 Tagen** ab. An eine E-Mail-Adresse mit einer offenen Einladung können Sie keine zweite senden: Widerrufen Sie zuerst die alte.

> **Laden Sie mit der E-Mail-Adresse ein, mit der die Lizenzen gekauft wurden**
>
> Besitzt diese Person UAVcast-Pro-Lizenzen für Drohnen, die Sie koppeln möchten, laden Sie sie mit derselben E-Mail-Adresse ein, die sie im UAVmatrix-Shop benutzt hat. Der Fleet Manager ordnet Lizenzinhaber anhand der E-Mail-Adresse den Mitgliedern zu. Siehe [Lizenzen](https://docs.uavmatrix.com/de/fleet-manager/licenses/).

## Einladung annehmen

Die eingeladene Person öffnet den Link aus der E-Mail. Die Einladungsseite zeigt die Organisation, **Einladung gesendet an** und **Ihre Rolle** mit einer kurzen Beschreibung dazu.

- Bereits angemeldet: Wählen Sie **Einladung annehmen**.
- Nicht angemeldet: Wählen Sie **Anmelden** unter **Melden Sie sich an, um diese Einladung anzunehmen**. Neue Nutzer wählen **Konto erstellen**. Das öffnet die Registrierung bei UAVmatrix mit bereits eingetragener E-Mail-Adresse, danach kehren sie zur Einladung zurück.

![Einladungsseite mit Name der Organisation, eingeladener E-Mail-Adresse, Beschreibung der Rolle und Schaltfläche Einladung annehmen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Einladungsseite, so wie der Eingeladene sie sieht: Ihre Rolle Betrachter, nur Lesezugriff auf Drohnen und Flottendaten, und die Schaltfläche Einladung annehmen.*

Zeigt die Seite **Einladung abgelaufen**, **Einladung bereits verwendet** oder **Bereits Mitglied**, bitten Sie einen Eigentümer oder Admin um eine neue Einladung oder melden Sie sich einfach an.

## Rolle eines Mitglieds ändern

Öffnen Sie das Menü neben einem Mitglied und wählen Sie **Rolle ändern → Admin** oder **Betrachter**. Die Änderung gilt sofort; die Person muss die Seite unter Umständen neu laden, um sie zu sehen. Admins können die Rolle anderer Admins ändern. Die Rolle des Eigentümers kann niemand ändern. Übertragen Sie stattdessen die [Eigentümerschaft](https://docs.uavmatrix.com/de/fleet-manager/team/#transfer-ownership).

![Menü eines Mitglieds mit Rolle ändern, Eigentümerschaft übertragen und Mitglied entfernen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Mitgliedermenü, vom Eigentümer geöffnet, mit Rolle ändern, Eigentümerschaft übertragen und Mitglied entfernen.*

## Mitglied entfernen oder Einladung widerrufen

- **Mitglied entfernen:** Öffnen Sie das Menü des Mitglieds und wählen Sie **Mitglied entfernen**. Der Zugriff endet sofort. Der Eigentümer kann nicht entfernt werden.
- **Einladung widerrufen:** Wählen Sie unter **Ausstehende Einladungen** **Widerrufen**. Der Link funktioniert dann nicht mehr.

> **Kein Bestätigungsschritt**
>
> **Mitglied entfernen** und **Eigentümerschaft übertragen** wirken sofort, sobald Sie sie wählen. Prüfen Sie den Namen, bevor Sie klicken.

Ein entferntes Mitglied verändert die Drohnen nicht. Besitzt diese Person jedoch die Lizenzen für Drohnen, die Sie später koppeln möchten, schlägt die Kopplung fehl, bis sie wieder Mitglied ist.

## Eigentümerschaft übertragen

Nur der Eigentümer kann das. Öffnen Sie das Menü des Mitglieds, das die Rolle übernehmen soll, und wählen Sie **Eigentümerschaft übertragen**. Dieses Mitglied wird **Eigentümer**, und Sie werden **Admin**.

Nutzen Sie das, wenn die Person, die die Organisation eingerichtet hat, ausscheidet, oder bevor Sie Ihr UAVmatrix-Konto löschen: Der Fleet Manager löscht kein Konto, dem noch eine Organisation gehört.

## Zusammenarbeit mit Kunden und Partnern

Eine Person kann Mitglied in beliebig vielen Organisationen sein, mit einer anderen Rolle in jeder. Typische Einrichtungen:

- **Dienstleister:** Ihre Mitarbeiter sind Admins in Ihrer Organisation. Jeder Kunde erhält die Rolle Betrachter, damit er seine Flüge live auf der Karte verfolgen kann.
- **Subunternehmer:** Ein Partner lädt Ihren Piloten als Admin in dessen Organisation ein. Ihr Pilot wechselt zwischen beiden mit dem Organisationsumschalter.

Source: https://docs.uavmatrix.com/de/fleet-manager/team/
