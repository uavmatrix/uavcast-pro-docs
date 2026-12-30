# Historique des vols

> Rejouez le vol enregistré d’un drone sur la carte de Fleet Manager, lisez la durée, l’altitude et la vitesse maximales, enregistrez des vols nommés et réglez la conservation de la télémétrie.

Fleet Manager enregistre la télémétrie de chaque drone une fois par seconde tant qu’il est connecté : position, altitude, vitesse, cap, batterie, mode de vol, état d’armement et GPS. L’**historique des vols** rejoue cet enregistrement sur la carte.

## Ouvrir l’historique d’un drone

Sur la **Carte de la flotte**, sélectionnez le marqueur du drone puis **Historique** dans la fenêtre. Le panneau ***nom* - Historique des vols** s’ouvre en bas de la carte.

![Panneau de l’historique des vols sous la carte avec un sélecteur de session, les commandes de lecture, les statistiques et le tracé rejoué](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Historique des vols d’un drone d’inspection : le vol enregistré Inspection de pales de turbine sélectionné, lecture à 4x, et Durée, Alt. max, Vitesse max et Batterie moy.*

## Choisir une session

**Sélectionner une session de vol** liste :

1. Les **vols enregistrés** d’abord (avec une icône de signet), ceux que votre équipe a nommés.
2. Puis une entrée par **jour** avec de la télémétrie enregistrée, pour les 30 derniers jours.

Un jour regroupe toute la télémétrie de cette date : plusieurs vols le même jour apparaissent donc comme une seule session. Enregistrez la portion qui vous intéresse comme vol nommé pour la retrouver rapidement.

## Rejouer

- Lecture et pause, reculez ou avancez de 5 % de la session, ou allez au début ou à la fin. Faites glisser la frise chronologique pour naviguer.
- Vitesses : **0.5x**, **1x** (temps réel), **2x**, **4x**, **8x**, **10x** et **20x**.
- Clavier : **Espace** lecture/pause, **←** / **→** pas à pas, **Échap** fermer.

Sur la carte, un marqueur vert **Début** et un marqueur rouge **Fin** encadrent le vol. La partie déjà lue est tracée en cyan, le reste en pointillés gris, et une icône de drone étiquetée avec son altitude se déplace le long du tracé.

Le panneau de statistiques affiche **Durée**, **Alt. max**, **Vitesse max** et **Batterie moy.**, et **Position actuelle** affiche **Alt**, **Vitesse**, **Cap** et **Mode** au point de lecture.

## Enregistrer, renommer et supprimer des vols

Les propriétaires et les administrateurs peuvent enregistrer, renommer et supprimer des vols nommés. Les observateurs peuvent les rejouer.

- **Enregistrer et nommer ce vol** enregistre la plage horaire actuelle sous un nom (100 caractères maximum), par exemple « Relevé du champ A ». Deux vols enregistrés ne peuvent pas se chevaucher : **Une session enregistrée existe déjà pour cette plage horaire**.
- **Renommer le vol** change le nom.
- **Supprimer le vol enregistré** retire seulement le nom. **Supprimer le vol enregistré ?** explique que la télémétrie elle-même n’est pas supprimée.

## Durée de conservation de l’historique

Les propriétaires et les administrateurs règlent la conservation pour chaque organisation dans **Paramètres → Historique** (**Historique de télémétrie**) :

- **Conservation :** 7, 14, 30, 60 ou 90 jours, **6 mois** ou **1 an**. La valeur par défaut et le maximum est de 1 an.
- **Purger maintenant** supprime immédiatement les données plus anciennes que 7, 14, 30, 60 ou 90 jours (30 par défaut), après confirmation **Purger l’ancien historique**.
- **Supprimer l’historique du drone** (icône de corbeille par drone) ou **Tout sélectionner** → **Supprimer la sélection (n)** efface l’historique des drones choisis.
- Les cartes affichent **Stockage utilisé**, **Total des enregistrements** et **Conservation**.

Fleet Manager supprime les données au-delà de la période de conservation une fois par jour. Les données plus anciennes sont compressées après 7 jours, si bien qu’un an d’historique pour une grande flotte reste exploitable.

![Onglet Historique des paramètres avec le sélecteur de conservation, les options de purge et la liste d’historique par drone](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Paramètres → Historique d’une organisation de 46 drones : Stockage utilisé, Total des enregistrements, Conservation de 90 jours, et la liste par drone avec les boutons Supprimer.*

> **Pas d’exportation des journaux**
>
> Fleet Manager n’exporte pas l’historique des vols dans un fichier, et ne stocke ni vidéo ni journaux du contrôleur de vol (`.tlog`, DataFlash). Conservez-les depuis votre logiciel de station sol ou depuis la carte SD du contrôleur de vol. Pour les enregistrements vidéo sur le drone, voir [Enregistrements et analyse de vol](https://docs.uavmatrix.com/fr/guides/recording-flight-review/).

Retirer un drone supprime tout son historique, vols enregistrés compris. Voir [Réappairer, retirer ou transférer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/fr/fleet-manager/map/flight-history/
