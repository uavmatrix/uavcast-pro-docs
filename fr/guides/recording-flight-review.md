# Enregistrer les vols et les analyser

> Enregistrez automatiquement la vidéo de la caméra et la télémétrie sur le drone à l’armement, stockez-les sur une clé USB ou un SSD, et rejouez vidéo, carte et données de vol sur une même chronologie.

Depuis v6.5.1, UAVcast-Pro enregistre directement sur le drone : la vidéo de la caméra et un journal de télémétrie, d’un simple clic sur la carte de vol ou automatiquement à chaque armement. L’enregistrement réutilise le flux déjà encodé : il ne consomme donc aucun processeur supplémentaire et n’interrompt jamais la vidéo en direct vers la station au sol. Ensuite, le lecteur d’analyse de vol affiche la vidéo, la trace sur la carte, la vue cockpit et les données de vol sur une même chronologie.

## 1. Choisir où stocker les enregistrements

1. Branchez une clé USB ou un SSD si vous voulez enregistrer dessus. Les enregistrements remplissent vite le stockage, et un SSD USB est plus robuste qu’une carte SD.
2. Ouvrez **Caméra → Enregistrements** et l’onglet **Paramètres**.
3. Sous **Emplacement de stockage**, choisissez le disque ou **Stockage interne**. Appuyez sur **Rechercher à nouveau les disques** si le lecteur a été branché après l’ouverture de la page. **Ou un autre dossier** permet de saisir un chemin et de valider avec **Utiliser ce dossier**.
4. Réglez **Espace libre à conserver** (par défaut 2 GB). L’enregistrement ne remplit jamais le disque au-delà de cette valeur.

![Onglet Paramètres des enregistrements avec l’emplacement de stockage, l’espace libre à conserver, la suppression des plus anciens enregistrements, la suppression des enregistrements plus anciens que et Enregistrer automatiquement à l’armement](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Caméra → Enregistrements → Paramètres, avec Stockage interne sélectionné et Enregistrer automatiquement à l’armement activé.*

## 2. Choisir quand enregistrer

| Réglage | Par défaut | Ce qu’il fait |
| --- | --- | --- |
| **Enregistrer automatiquement à l’armement** | Activé | Démarre quand les moteurs sont armés et s’arrête quand ils sont désarmés. Si la liaison tombe en vol, l’enregistrement continue. |
| **Enregistrer la caméra 1** / **Enregistrer la caméra 2** | Activé | La caméra 2 n’enregistre que lorsque le double flux est activé. |
| **Supprimer les plus anciens enregistrements quand l’espace manque** | Activé | Fonctionne comme une caméra embarquée : l’enregistrement ne s’arrête jamais faute de place. Désactivé, l’enregistrement s’arrête à la place. |
| **Supprimer les enregistrements plus anciens que** | 0 jour | 0 conserve les enregistrements jusqu’à ce que l’espace soit nécessaire. |
| **Durée des fichiers** | 1 min | Les enregistrements sont sauvegardés en segments de 1–30 minutes. Des segments plus courts perdent moins de données après une coupure de courant. |
| **Enregistrer la télémétrie** | **Pendant l’armement** | **Toujours lorsque connecté** enregistre aussi au sol, en ouvrant un nouveau fichier à chaque armement, à chaque désarmement et chaque heure. **Arrêt** n’enregistre que la vidéo. |

## 3. Enregistrer manuellement

Sur la **Carte de vol**, les boutons **Enregistrement** démarrent et arrêtent chaque caméra (**Enregistrer la caméra 1**, **Arrêter l’enregistrement de la caméra 1**) ainsi que le journal de télémétrie. Les utilisateurs en lecture seule peuvent regarder, mais ne peuvent pas lancer d’enregistrements.

## 4. Retrouver un vol

Ouvrez **Caméra → Enregistrements → Bibliothèque**. Chaque vol est listé avec sa vidéo, une miniature et sa télémétrie. Un enregistrement en cours affiche un badge **REC**.

![Bibliothèque des enregistrements avec une barre de stockage et deux vols enregistrés, chacun avec les badges CAM 1 et Télémétrie et un bouton Lecture](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Caméra → Enregistrements → Bibliothèque avec deux vols enregistrés, chacun avec la vidéo de la caméra et la télémétrie.*

Depuis la bibliothèque, vous pouvez :

- **Lecture** d’un vol dans le lecteur d’analyse de vol,
- **Télécharger** des extraits vidéo au format MP4,
- **Supprimer** un enregistrement : **Supprimer uniquement la vidéo**, ou **Supprimer la vidéo et la télémétrie**.

## 5. Analyser le vol

Le lecteur d’analyse de vol lit la vidéo à côté de la trace sur la carte, de la vue cockpit et des données de vol (**Altitude**, **Vitesse**, **Batterie**, **Satellites**, **Mode**) sur une même chronologie.

![Lecteur d’analyse de vol avec la zone vidéo, la carte, la vue cockpit et une chronologie avec les commandes de lecture](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Lecteur d’analyse de vol : vidéo, carte et vue cockpit au-dessus d’une même chronologie.*

- La chronologie marque les armements, les désarmements et les changements de mode de vol, pour vous permettre d’aller directement au moment important.
- Utilisez **Reculer de 10 secondes** et **Avancer de 10 secondes**, et **Vitesse de lecture** de 0.5× à 4×.
- Avec deux caméras, **Changer la disposition vidéo** alterne entre **Image dans l’image** et **Côte à côte** ; **Afficher cette caméra en grand** les intervertit.
- Si un enregistrement n’a pas de télémétrie, le lecteur affiche *Aucun journal de télémétrie pour cet enregistrement. La télémétrie est journalisée pendant que le drone est armé.*

## Bon à savoir

- Les enregistrements sont stockés sur le drone. Téléchargez ce que vous voulez garder avant que **Supprimer les plus anciens enregistrements quand l’espace manque** ne l’efface.
- La carte **Stockage** du tableau de bord et le résumé **Stockage des enregistrements** indiquent l’espace libre.
- L’enregistrement continue avec **Activer l’aperçu en direct ?** désactivé.
- Si le service d’enregistrement ne répond plus, la page affiche *Le service d’enregistrement ne répond pas.* Redémarrez le service caméra depuis **Caméra → Réglages de la caméra**, puis [collectez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) si cela se reproduit.

Source: https://docs.uavmatrix.com/fr/guides/recording-flight-review/
