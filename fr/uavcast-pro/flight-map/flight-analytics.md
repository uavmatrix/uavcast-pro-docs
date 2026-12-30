# Analyse de vol

> Tracez la télémétrie MAVLink en direct ou un fichier .tlog enregistré dans l’analyse de vol UAVcast-Pro. Choisissez jusqu’à 10 paramètres, comparez-les dans le temps et examinez un vol sur le drone.

L’analyse de vol trace les valeurs MAVLink dans le temps, soit en direct depuis le contrôleur de vol, soit à partir d’un fichier `.tlog` enregistré. Utilisez-la pour vérifier les vibrations, la chute de tension de la batterie, le maintien d’altitude ou les valeurs de signal, sans copier les journaux sur un PC. Ouvrez **Carte de vol → Analyse de vol**.

![Onglet Analyse de vol avec Aucun fichier de journal chargé, le bouton Ouvrir un fichier de journal, l’interrupteur En direct et le panneau Paramètres](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Analyse de vol avant le chargement d’un journal. Ouvrir un fichier de journal charge un .tlog.*

## Tracer la télémétrie en direct

1. Sélectionnez **En direct**. La liste des paramètres se remplit à mesure que les messages arrivent. Si elle reste sur *En attente des données MAVLink*, connectez d’abord le contrôleur de vol.
2. Recherchez dans **Paramètres** et cochez les valeurs à tracer. Vous pouvez en tracer jusqu’à **10** à la fois.
3. Activez **Accumuler les données** pour conserver chaque point (*Enregistrement de tous les points de données*). Désactivé, le graphique conserve une fenêtre glissante (*Last … points*).

## Analyser un journal enregistré

1. Sélectionnez **Ouvrir un fichier de journal**.
2. Dans **Choisir un fichier de journal**, sélectionnez un `.tlog` enregistré. Les journaux de télémétrie proviennent des [Enregistrements](https://docs.uavmatrix.com/fr/uavcast-pro/camera/recordings/) (par défaut un par vol armé).
3. Cochez les paramètres à tracer. La **Durée** et le nombre de **Paramètres** du fichier sont affichés en haut.

**Tout effacer** supprime tous les paramètres tracés.

## D’où viennent les journaux

La télémétrie est enregistrée sur le drone selon le réglage **Enregistrer la télémétrie** dans **Caméra → Enregistrements → Paramètres** : **Pendant l'armement** (par défaut), **Toujours lorsque connecté** ou **Arrêt**. Les mêmes fichiers `.tlog` s’ouvrent dans Mission Planner, MAVExplorer et UAV Log Viewer.

L’onglet latéral **Enregistrements** de la carte de vol liste les mêmes journaux de télémétrie avec **Messages**, **Alt max** et **Distance**, et vous permet de **Télécharger le .tlog**, de **Supprimer** ou de **Lecture** un journal. La lecture envoie la télémétrie enregistrée sur la carte comme si le drone volait.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/flight-analytics/
