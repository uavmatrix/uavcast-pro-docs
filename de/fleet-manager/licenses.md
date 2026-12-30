# Lizenzen und Plätze

> Wie UAVcast-Pro-Lizenzen und Geräteplätze bestimmen, welche Drohnen Sie in Fleet Manager koppeln können, und wie Sie Lizenzen nutzen, die mit einer anderen E-Mail-Adresse gekauft wurden.

Fleet Manager ist in Ihrer UAVcast-Pro-Lizenz enthalten. Es hat kein eigenes Abonnement, keine Plätze und keine Tarife. Was Sie koppeln können, entscheiden Ihre UAVcast-Pro-Lizenzen aus dem [UAVmatrix Store](https://uavmatrix.com/):

- **Drohnen:** Jede gekoppelte Drohne läuft mit UAVcast-Pro und einer aktivierten Lizenz. Jede Aktivierung belegt einen der **Geräteplätze** der Lizenz im Store („2 von 5 Geräteplätzen belegt“). Brauchen Sie mehr Drohnen? Dann kaufen Sie mehr Lizenzen oder Plätze. **Flotte → Brauchen Sie mehr Geräte? → Tarife ansehen** führt Sie zum Store.
- **Teammitglieder:** kostenlos. Fleet Manager begrenzt die Zahl der Personen nicht, die Sie einladen, und Mitglieder brauchen keine eigene Lizenz.

> Fleet Manager ist in einer UAVcast-Pro-Lizenz enthalten. Jede Drohne, die Sie koppeln, braucht eine.
>
> [UAVcast-Pro kaufen](https://uavmatrix.com/de/checkout) · [Tarife und Preise ansehen](https://uavmatrix.com/de/products)

## Was Fleet Manager beim Koppeln prüft

Wenn Sie einen Kopplungscode eingeben, sucht Fleet Manager die Lizenz, die auf dieser Drohne aktiviert ist, und prüft:

1. die Lizenz existiert und ist aktiv, nicht abgelaufen und nicht erstattet, und
2. ihre **E-Mail des Inhabers** (das Store-Konto, das sie gekauft hat) gehört einem **Mitglied der Organisation**, in die Sie koppeln, in einer beliebigen Rolle.

Sind beide Punkte erfüllt, wird die Drohne gekoppelt. Fleet Manager prüft erneut, wenn Sie die Drohne erneut koppeln.

| Meldung im Kopplungsassistenten | Bedeutung |
| --- | --- |
| **Die Lizenz gehört keinem Mitglied dieser Organisation** | Die Lizenz gehört einem Store-Konto, dessen E-Mail-Adresse hier kein Mitglied ist. |
| **Die Lizenz ist abgelaufen** | Das Ablaufdatum der Lizenz ist vorbei. |
| **Die Lizenz wurde erstattet** | Die Lizenz wurde zurückgegeben. |
| **Ungültiger Lizenzschlüssel** | Der Store kennt die Lizenz auf der Drohne nicht. Prüfen Sie die Aktivierung in UAVcast-Pro. |

Die Lizenz wird auch einen Schritt früher geprüft, wenn UAVcast-Pro einen Kopplungscode anfordert. Zeigt UAVcast-Pro statt eines Codes **Ungültige oder inaktive Lizenz**, ist die Lizenz abgelaufen, erstattet oder keinem Store-Konto zugeordnet.

Bei Aktivierungsproblemen auf der Drohne selbst siehe [Lizenz aktivieren](https://docs.uavmatrix.com/de/get-started/license-activation/) und [Lizenz lässt sich nicht aktivieren](https://docs.uavmatrix.com/de/troubleshooting/license-activation-failed/).

## Wer die Lizenzen besitzen sollte

Fleet Manager ordnet über die E-Mail-Adresse zu. Planen Sie also, wer kauft:

- **Am einfachsten:** Der Eigentümer der Organisation kauft alle Lizenzen mit der E-Mail-Adresse, mit der er sich bei Fleet Manager anmeldet.
- **Mehrere Käufer:** Die Lizenzen jedes Mitglieds zählen, auch die von Betrachtern. Ein einkaufender Kollege kann Betrachter sein.
- **Kundeneigene Drohnen:** Hat ein Kunde die Lizenzen gekauft, laden Sie dessen Store-E-Mail-Adresse in Ihre Organisation ein. Betrachter genügt.

## Lizenzen, die mit einer anderen E-Mail-Adresse gekauft wurden

Ein typischer Fall: Die Lizenzen wurden mit `purchasing@company.com` gekauft, der Pilot meldet sich bei Fleet Manager aber als `anna@company.com` an. Das Koppeln schlägt dann mit **Die Lizenz gehört keinem Mitglied dieser Organisation** fehl.

Sie haben zwei Möglichkeiten, das zu beheben:

1. **Laden Sie die kaufende E-Mail-Adresse** in die Organisation ein. Dieses Konto muss sich einmal anmelden, um die Einladung anzunehmen.
2. **Bitten Sie den UAVmatrix-Support, eine Lizenz-E-Mail-Adresse** zu Ihrem Konto hinzuzufügen. Der Support kann eine oder mehrere zusätzliche E-Mail-Adressen zu einem Fleet-Manager-Benutzer hinzufügen. Lizenzen, deren Inhaber eine dieser Adressen ist, zählen dann beim Koppeln als Lizenzen dieses Benutzers, und zwar in jeder Organisation, der er angehört.

Für die Anfrage öffnen Sie ein Ticket über das Support-Symbol (Kategorie **Allgemeine Anfrage**) oder schreiben Sie an [support@uavmatrix.com](mailto:support@uavmatrix.com), und zwar von der Adresse, mit der Sie sich anmelden. Nennen Sie dabei die anderen E-Mail-Adressen, mit denen die Lizenzen gekauft wurden. Siehe [Support](https://docs.uavmatrix.com/de/fleet-manager/support/).

Gut zu wissen:

- E-Mail-Adressen werden ohne Unterscheidung von Groß- und Kleinschreibung verglichen.
- Jede zusätzliche E-Mail-Adresse kann nur zu einem Fleet-Manager-Benutzer gehören.
- Nur der UAVmatrix-Support kann diese E-Mail-Adressen hinzufügen oder entfernen. In Ihren eigenen Einstellungen erscheinen sie nicht.
- Die Lizenzen bleiben im ursprünglichen Store-Konto. Es ändert sich nur, wer beim Koppeln als Inhaber zählt.

## Lizenzen zwischen Drohnen verschieben

Eine Lizenz wird pro Gerät in UAVcast-Pro aktiviert, nicht in Fleet Manager. Um sie zu verschieben, geben Sie den Geräteplatz in UAVcast-Pro oder im Store frei, aktivieren Sie die Lizenz auf der neuen Drohne und [koppeln Sie die neue Drohne](https://docs.uavmatrix.com/de/fleet-manager/pair-uav/). Siehe [Begleitcomputer ersetzen](https://docs.uavmatrix.com/de/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/de/fleet-manager/licenses/
