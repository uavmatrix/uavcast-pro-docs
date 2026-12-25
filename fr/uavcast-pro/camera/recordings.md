# Enregistrements et revue de vol

> Enregistrez la vidéo de la caméra et le journal de télémétrie MAVLink sur le drone avec UAVcast-Pro, automatiquement à l’armement, sur carte SD ou SSD USB, et revoyez les vols avec la vidéo, la carte et les données.

UAVcast-Pro enregistre chaque vol directement sur le drone : la vidéo de la caméra et un journal de télémétrie MAVLink (`.tlog`). L’enregistrement utilise le flux déjà encodé : il ne coûte donc aucun CPU supplémentaire et n’interrompt jamais la vidéo en direct vers votre station sol. Comme les fichiers sont écrits sur le drone, vous obtenez une vidéo en pleine qualité même quand la liaison 4G coupe. Les enregistrements démarrent automatiquement à l’armement, ou manuellement depuis la carte de vol. Nécessite la version 6.5.1 ou une version ultérieure.

Ouvrez **Caméra → Enregistrements**. Il comporte deux onglets : **Bibliothèque** et **Paramètres**.

![Bibliothèque des enregistrements avec une barre de stockage et deux vols enregistrés, avec leur durée et les badges CAM 1 et Télémétrie](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Caméra → Enregistrements → Bibliothèque avec deux vols enregistrés.*

## Enregistrer automatiquement à l’armement

Cette option est activée par défaut. L’enregistrement démarre à l’armement des moteurs et s’arrête à leur désarmement. Si la liaison coupe en vol, l’enregistrement continue.

Avant de vous y fier :

- Vérifiez l’espace libre dans **Stockage des enregistrements** sur la carte de vol ou dans **Paramètres**.
- L’enregistrement n’a pas besoin de **Activer l'aperçu en direct ?**. Avec l’enregistrement activé, la caméra garde une copie du flux dans le serveur média intégré, même quand l’aperçu est désactivé.

## Enregistrer manuellement

La barre du haut de la carte de vol contient un groupe **Enregistrement** : **CAM 1** (et **CAM 2** avec le double flux) pour démarrer et arrêter la vidéo, et **Télémétrie** pour démarrer et arrêter un journal de télémétrie. Un point rouge indique ce qui enregistre. Les utilisateurs en lecture seule ne peuvent pas démarrer d’enregistrements.

## Réglages de stockage

Ouvrez **Caméra → Enregistrements → Paramètres**.

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Emplacement de stockage** | **Stockage interne** | Stockage interne, un disque ou SSD USB détecté, **Ou un autre dossier** | Branchez un disque et sélectionnez **Rechercher à nouveau les disques** pour le voir. Le stockage interne se trouve dans `/opt/uavcast-pro/recordings/video`. |
| **Espace libre à conserver** | `2` Go | 0,5–1000 Go | L’enregistrement ne remplit jamais le disque au-delà de cette valeur. Le système a besoin de place aussi. |
| **Supprimer les plus anciens enregistrements quand l'espace manque** | Activé | Activé, désactivé | Comme une caméra de bord : l’enregistrement ne s’arrête jamais faute de place. Désactivé : l’enregistrement s’arrête à la place. |
| **Supprimer les enregistrements plus anciens que** | `0` jour | 0–3650 jours | `0` conserve les enregistrements jusqu’à ce que la place soit nécessaire. |
| **Enregistrer automatiquement à l'armement** | Activé | Activé, désactivé |  |
| **Enregistrer la caméra 1** | Activé | Activé, désactivé | S’applique à l’enregistrement automatique. |
| **Enregistrer la caméra 2** | Activé | Activé, désactivé | Seulement quand le double flux est activé. |
| **Durée des fichiers** | `1` min | 1–30 min | La vidéo est enregistrée par morceaux de cette durée. Des morceaux courts perdent moins de données en cas de coupure de courant. |
| **Enregistrer la télémétrie** | **Pendant l'armement** | **Pendant l'armement**, **Toujours lorsque connecté**, **Arrêt** | Le `.tlog` affiché à côté de la vidéo. **Toujours** enregistre aussi au sol et démarre un nouveau fichier à chaque armement, à chaque désarmement et chaque heure. |

![Réglages des enregistrements avec Stockage interne sélectionné, 2 Go à conserver, suppression des plus anciens enregistrements et enregistrement automatique à l’armement activés](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Stockage interne sélectionné, avec enregistrement automatique à l’armement.*

> **Enregistrer sur un SSD USB**
>
> Un SSD USB 3 est plus rapide et bien plus durable qu’une carte microSD pour une vidéo continue. Branchez-le, sélectionnez **Rechercher à nouveau les disques**, puis choisissez-le sous **Emplacement de stockage**.

## Fichiers et formats

- La vidéo est écrite en segments MP4 fragmentés, qui restent lisibles si le courant coupe en plein vol. Les téléchargements sont au format MP4.
- La télémétrie est un `.tlog` MAVLink standard, lisible dans Mission Planner, MAVExplorer, UAV Log Viewer et [l’analyse de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/flight-analytics/).
- Un enregistrement de la bibliothèque correspond à un seul clip tant que ses fichiers se suivent sans interruption de plus de 15 secondes.

## Revoir un vol

Sélectionnez **Lecture** sur un enregistrement pour ouvrir la **Revue de vol** : la vidéo, la trace sur la carte, la vue cockpit et les données de vol sur une même chronologie.

- La chronologie marque **Armé**, **Désarmé** et les changements de mode de vol.
- **Reculer de 10 secondes**, **Lecture** / **Pause**, **Avancer de 10 secondes** et **Vitesse de lecture** (de 0,5× à 4×).
- Avec deux caméras, **Changer la disposition vidéo** bascule entre **Image dans l'image** et **Côte à côte** ; **Afficher cette caméra en grand** les permute.
- Le panneau de données affiche **Altitude**, **Vitesse**, **Batterie**, **Satellites** et **Mode** à l’instant courant.
- **Télécharger** enregistre le clip au format MP4.

![Lecteur de revue de vol avec la zone vidéo, la trace sur la carte, la vue cockpit et une chronologie avec les commandes de lecture](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Revue de vol : vidéo, carte, cockpit et télémétrie sur une même chronologie.*

Si le lecteur indique *Aucun journal de télémétrie pour cet enregistrement*, la télémétrie n’enregistrait pas à ce moment-là (par défaut, elle n’enregistre que pendant l’armement).

## Supprimer des enregistrements

Sélectionnez **Supprimer** sur un enregistrement. S’il a un journal de télémétrie, choisissez **Supprimer uniquement la vidéo** ou **Supprimer la vidéo et la télémétrie**. La suppression est définitive. Un enregistrement encore en cours doit d’abord être arrêté.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/
