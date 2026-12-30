# Alertes

> Choisissez les messages qui s’affichent dans MavCraft GCS, combien de temps ils restent et ce qui est annoncé à voix haute. Réglez les niveaux d’avertissement de batterie et de liaison, et créez vos propres règles d’avertissement.

L’onglet **Alertes** sur le bord droit règle la façon dont vous êtes prévenu des problèmes. Ces réglages concernent cet ordinateur. Ils ne changent pas ce que fait le véhicule. Pour cela, voir [Sécurité](https://docs.uavmatrix.com/fr/mavcraft/settings/safety/).

## Fenêtres

![La section Fenêtres : un sélecteur de position, la taille du texte, le niveau le plus bas pour les messages de l’application et pour les textes de l’autopilote, la durée de chaque niveau, et un bouton Afficher un message de test](https://docs.uavmatrix.com/fr/img/mavcraft/settings/alerts-popups.webp)

- **Position** et **Taille du texte :** où les fenêtres apparaissent et leur taille.
- **Les messages de l'application apparaissent à partir de :** le niveau le plus bas pour que les messages de MavCraft lui-même apparaissent.
- **Les textes de l'autopilote apparaissent à partir de :** la même chose pour les textes envoyés par le véhicule.
- **Reste affiché :** combien de temps chaque niveau reste à l’écran. **Jusqu’à fermeture** le garde affiché.
- **Afficher un message de test** vous montre le résultat.

Tout est toujours listé dans le panneau Messages, même quand cela ne s’affiche pas en fenêtre. Les alarmes de sécurité d’un véhicule armé s’affichent toujours.

## Panneau Messages

![La section Panneau Messages : Regrouper les répétitions activé, regrouper une répétition qui survient dans les 2 minutes, et colonne Actif maintenant activée](https://docs.uavmatrix.com/fr/img/mavcraft/settings/alerts-panel.webp)

- **Regrouper les répétitions :** le même texte, répété, ajoute à un compteur au lieu d’une nouvelle ligne.
- **Regrouper une répétition qui survient dans :** la durée à attendre avant qu’une répétition obtienne une nouvelle ligne.
- **Colonne Actif maintenant :** affiche les avertissements et les erreurs qui sont encore en cours.

## Mis en sourdine pour l’instant

![La section Mis en sourdine pour l’instant avec un message, GPS 1 : brouillage détecté, 15 minutes restantes, et un bouton Réactiver](https://docs.uavmatrix.com/fr/img/mavcraft/settings/alerts-silenced.webp)

Faites un clic droit sur une fenêtre ou une ligne du panneau Messages pour la mettre en sourdine, de 1 minute à 1 heure, ou pour **ce vol**. Elle reste listée dans Messages, mais ne s’affiche plus et n’est plus annoncée. Les messages mis en sourdine sont listés ici, avec un bouton pour les rétablir.

Pendant que le véhicule est armé, une alarme de sécurité peut être mise en sourdine pendant 5 minutes au maximum.

## Textes en sourdine

![La section Textes en sourdine avec un texte, EKF3 IMU0 is using GPS, un bouton Réactiver et Réinitialiser les réglages des messages](https://docs.uavmatrix.com/fr/img/mavcraft/settings/alerts-muted.webp)

Un texte en sourdine reste silencieux jusqu’à ce que vous le réactiviez. Mettez un texte en sourdine depuis sa ligne dans le panneau Messages. **Réinitialiser les réglages des messages** rétablit les valeurs par défaut.

## Voix

![La section Voix : Annoncer les alertes à voix haute activé, voix Ava anglais, volume, débit de parole, tonalités d’avertissement et un bouton Tester](https://docs.uavmatrix.com/fr/img/mavcraft/settings/alerts-voice.webp)

- **Annoncer les alertes à voix haute :** active ou désactive la voix.
- **Voix :** **Ava** est une voix anglaise enregistrée. Elle est fournie sous forme d’extension gratuite. **Par défaut du système** utilise la voix de votre ordinateur.
- **Enregistrer les nouveaux noms et textes :** la première fois qu’Ava a besoin d’un nouveau nom ou d’un nouveau texte, ces mots sont envoyés une fois à UAVmatrix pour être enregistrés, et l’enregistrement est conservé sur cet ordinateur. Le texte n’est pas stocké. Désactivez-le pour n’envoyer rien.
- **Tonalités d'avertissement :** une tonalité pour un avertissement, deux pour un avertissement critique.
- **Tester** joue un exemple.

## Annonces

![La section Annonces : un interrupteur pour les changements de mode, l’armement, les waypoints, la batterie, la liaison, le GPS, les messages de l’autopilote et le trafic, et les annonces d’altitude](https://docs.uavmatrix.com/fr/img/mavcraft/settings/alerts-announce.webp)

Choisissez ce qui est annoncé.

- **Annoncer les messages de :** le niveau de gravité qu’un message de l’autopilote doit atteindre pour être lu à voix haute.
- **Annonces d’altitude :** annonce l’altitude à chaque palier de mètres choisi. 0 désactive la fonction.
- **Relevé d’état :** annonce l’altitude, la vitesse et la batterie à chaque nombre de secondes choisi. 0 désactive la fonction.

Une batterie critique est toujours annoncée.

## Seuils d’avertissement

![La section Seuils d’avertissement : batterie faible 30 %, batterie critique 15 %, tensions, écart entre cellules, signal radio, perte de paquets, altitude et distance du départ](https://docs.uavmatrix.com/fr/img/mavcraft/settings/alerts-thresholds.webp)

Les niveaux où MavCraft vous avertit sur le HUD, dans la barre supérieure et à voix haute. 0 désactive un contrôle.

- Utilisez les deux niveaux de **tension** quand le pourcentage de batterie n’est pas calibré. Ils concernent le pack entier.
- **Alerte d’écart entre cellules** nécessite une batterie qui signale chaque cellule.
- **Altitude au-dessus du départ** et **Distance du départ** vous avertissent seulement. Elles n’arrêtent pas le véhicule. Pour cela, utilisez la [géofence](https://docs.uavmatrix.com/fr/mavcraft/settings/safety/#geofence).

## Règles d’avertissement

Créez vos propres avertissements sur n’importe quelle valeur envoyée par le véhicule.

![Une règle d’avertissement ouverte : valeur Courant, quand au-dessus de 45 A, pendant au moins 3 s, annoncer Courant élevé, gravité Avertissement, puis annoncer à voix haute, signal sonore et message, pour le véhicule actif, répéter toutes les 30 s](https://docs.uavmatrix.com/fr/img/mavcraft/settings/alerts-rule-open.webp)

1. Cliquez sur **Ajouter une règle**.
2. Choisissez la **Valeur**, par exemple **Courant**.
3. Dans **Quand**, choisissez au-dessus ou au-dessous, et tapez la limite. **Maintenant** affiche la valeur à cet instant.
4. **Pendant au moins** est la durée pendant laquelle elle doit persister. Quelques secondes évitent les fausses alertes.
5. Dans **Annoncer**, tapez ce que vous voulez entendre et voir.
6. Choisissez la **Gravité** et ce qui doit se passer : **Annoncer à voix haute**, **Signal sonore** ou **Message**.
7. Cliquez sur **Tester** pour l’essayer.

Quelques règles utiles :

| Règle | Valeur | Quand | Pendant au moins |
| --- | --- | --- | --- |
| Courant élevé | Courant | au-dessus de 45 A | 3 s |
| Proche de la limite de hauteur | Altitude | au-dessus de 110 m | 1 s |
| Peu de satellites | Satellites | au-dessous de 8 | 5 s |

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/messages-and-alerts/
