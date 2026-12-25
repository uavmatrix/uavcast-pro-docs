# Application, Journaux et Aide

> Changez le thème, la langue et les unités de MavCraft GCS, gérez les extensions et les mises à jour, retrouvez et rejouez les journaux de vol, et envoyez les diagnostics au support.

Ces panneaux se trouvent dans la **barre gauche**. Ils concernent MavCraft lui-même, et non un véhicule en particulier.

## Apparence

![La section Apparence : thème Sombre ou Clair, taille de l’interface de 80 à 150, langue, et Écran d’accueil activé](https://docs.uavmatrix.com/fr/img/mavcraft/settings/app-appearance.webp)

- **Thème :** sombre, ou clair pour la lumière vive du jour.
- **Taille de l'interface :** agrandit ou réduit tout. **Ctrl +**, **Ctrl −** et **Ctrl 0** font la même chose.
- **Langue :** MavCraft parle 36 langues. Le changement est immédiat.
- **Écran d’accueil :** affiché dans la vue Vol quand aucun drone n’est connecté, avec vos drones et ce sur quoi vous avez travaillé en dernier.

## Unités

![La section Unités : les systèmes Métrique, Impérial et Aviation, et un choix pour la distance, l’altitude, la vitesse, la vitesse ascensionnelle et la température](https://docs.uavmatrix.com/fr/img/mavcraft/settings/app-units.webp)

Choisissez un **Système**, ou réglez chaque unité vous-même. **Aviation** utilise les pieds pour l’altitude, les nœuds et les pieds par minute, et les mètres pour la distance.

Les unités ne changent que ce que vous voyez. Les paramètres du véhicule gardent leurs propres unités.

## Extensions

![La section Extensions : Toutes les extensions désactivées, réglé sur Désactivé, et un bouton Ouvrir Extensions](https://docs.uavmatrix.com/fr/img/mavcraft/settings/app-plugins.webp)

**Toutes les extensions désactivées** arrête toutes les extensions d’un coup. Utilisez-le pour savoir si une extension cause un problème. **Ouvrir Extensions** affiche la liste des extensions que vous pouvez installer. Voir [Extensions](https://docs.uavmatrix.com/fr/mavcraft/plugins/).

### Limites des extensions qui volent

![La section Limites des extensions qui volent : altitude maximale 120 m, distance maximale du départ 500 m, vitesse maximale 15 m/s, batterie minimale 25 %, inclinaison maximale 60° et tâche la plus longue 30 minutes](https://docs.uavmatrix.com/fr/img/mavcraft/settings/app-limits.webp)

Aucune extension qui pilote un drone ne peut sortir de ces limites, et cela inclut les agents IA. Vous choisissez aussi, pour chaque drone et pour chaque extension, si elle peut voler ou non. Voir [Contrôle par agent](https://docs.uavmatrix.com/fr/mavcraft/plugins/agent-control/).

## Mises à jour

- **Rechercher les mises à jour** cherche une nouvelle version au démarrage de l’application, puis toutes les quelques heures. Rien n’est téléchargé ni installé tant que vous ne le choisissez pas.
- **Canal :** **Stable** est pour tout le monde. **Bêta** reçoit les nouveautés plus tôt.
- **Rechercher maintenant** cherche tout de suite.

Une mise à jour n’est jamais installée pendant qu’un véhicule est armé.

## Fichiers ouverts

MavCraft ouvre les journaux de télémétrie (`.tlog`), les journaux de vol (`.bin`, `.ulg`) et les missions (`.plan`, `.waypoints`) quand vous double-cliquez dessus. Pour en faire l’application par défaut :

**Windows**

Faites un clic droit sur un journal et choisissez **Ouvrir avec › Choisir une autre application**. Sélectionnez MavCraft GCS et cochez **Toujours**.

**macOS**

Sélectionnez un journal dans le Finder et appuyez sur **⌘I**. Sous **Ouvrir avec**, choisissez MavCraft GCS, puis cliquez sur **Tout modifier**.

**Linux**

Faites un clic droit sur un journal et choisissez **Ouvrir avec**. Choisissez MavCraft GCS et définissez-le par défaut. Cela nécessite le paquet `.deb` ou `.rpm`.

## Journaux

Le panneau **Journaux** enregistre chaque vol et permet de le rejouer.

### Enregistrement

![La section Enregistrement : journal de télémétrie Toujours, le dossier, enregistrer le journal après chaque vol activé, supprimer les anciens journaux sur Jamais et enregistrer le journal CSV désactivé](https://docs.uavmatrix.com/fr/img/mavcraft/settings/logs-recording.webp)

- **Journal de télémétrie :** **Toujours** enregistre tout dès que vous vous connectez. **Seulement armé** ne garde que les sessions où le véhicule était armé.
- **Dossier :** l’endroit où les journaux sont enregistrés. L’icône de dossier l’ouvre.
- **Enregistrer le journal après chaque vol :** crée un fichier par vol.
- **Supprimer les anciens journaux :** supprime les journaux de télémétrie plus anciens que cette durée. Les journaux téléchargés depuis le véhicule sont conservés.
- **Enregistrer le journal CSV :** écrit aussi un fichier que vous pouvez ouvrir dans un tableur.
- **Ajouter un signet :** marque cet instant dans le journal. Appuyez sur **B** en vol.

### Journal des opérations

![La section Journal des opérations, encore vide : les commandes, les changements de mode, les écritures de paramètres et les signets apparaissent ici](https://docs.uavmatrix.com/fr/img/mavcraft/settings/logs-operator.webp)

La liste de ce que vous avez fait : commandes, changements de mode, paramètres modifiés et signets, avec l’heure et la réponse du véhicule.

### Fichiers journaux

![La section Journaux avec le bouton Ouvrir un journal pour le rejouer](https://docs.uavmatrix.com/fr/img/mavcraft/settings/logs-files.webp)

Vos journaux, les plus récents en premier. **Rejouer** rejoue le vol sur la carte et le HUD. **Exporter** l’enregistre en CSV, en KML pour Google Earth, ou en GPX.

## Aide

Le panneau **Aide** affiche le numéro de version, les liens et les raccourcis clavier, et vous aide quand quelque chose ne va pas.

### Diagnostics

![La section Diagnostics : Télécharger les diagnostics, Copier les diagnostics, Ouvrir la page des problèmes, Journalisation détaillée désactivée, et le journal de l’application avec un bouton Afficher](https://docs.uavmatrix.com/fr/img/mavcraft/settings/help-diagnostics.webp)

Si quelque chose ne fonctionne pas :

1. Activez **Journalisation détaillée**.
2. Reproduisez le problème.
3. Cliquez sur **Télécharger les diagnostics** et envoyez le fichier au support, ou joignez-le à un ticket sur GitHub.

Les clés, jetons et mots de passe sont retirés du fichier. Rien n’est envoyé automatiquement. Cochez **Inclure le journal de vol le plus récent** seulement si vous voulez partager les lieux où vous avez volé.

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/app/
