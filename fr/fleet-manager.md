# Fleet Manager

> UAVmatrix Fleet Manager affiche chaque drone UAVcast-Pro sur une seule carte en direct, avec pilotage à distance, missions, connexions aux stations sol et rôles d’équipe.

UAVmatrix Fleet Manager est une application web, accessible sur [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/), pour piloter de nombreux drones depuis un seul endroit. Chaque drone qui fait tourner UAVcast-Pro peut être appairé à votre organisation. Ensuite, vous le voyez sur une carte en direct, vous ouvrez son terminal, vous envoyez des commandes, vous chargez des missions et vous dirigez sa vidéo et sa télémétrie vers les stations sol de vos pilotes.

![Tableau de bord de Fleet Manager avec les cartes de statistiques, la liste État des drones et l’Activité récente](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Tableau de bord : cartes de statistiques, liste État des drones et Activité récente de plusieurs membres de l’équipe.*

## Ce que vous pouvez faire

[Ajouter votre premier droneAppairez un drone UAVcast-Pro avec un code à 8 chiffres en deux minutes environ.](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/)[Suivre la flotte en directTous les drones sur une seule carte, avec anneaux d’état, une trace de 5 minutes et le mode de suivi.](https://docs.uavmatrix.com/fr/fleet-manager/map/)[Piloter les drones à distanceModes de vol, armement et désarmement, missions et calibration avant vol depuis le navigateur.](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-control/)[Connecter une station solPilotez depuis MavCraft par la liaison directe du drone, ou depuis QGroundControl ou Mission Planner via votre propre VPN.](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/)[Inviter votre équipeRôles Propriétaire, Administrateur et Observateur, par organisation.](https://docs.uavmatrix.com/fr/fleet-manager/team/)[Planifier des missionsTracez des waypoints, enregistrez les missions de l’organisation et envoyez-les à n’importe quel drone.](https://docs.uavmatrix.com/fr/fleet-manager/missions/)

## Fonctionnement

Fleet Manager ne communique jamais directement avec le contrôleur de vol. C’est UAVcast-Pro, sur l’ordinateur compagnon du drone, qui s’en charge, et il garde une seule connexion chiffrée vers Fleet Manager :

1. **Appairage.** UAVcast-Pro demande à Fleet Manager un code d’appairage. Vous saisissez le code dans Fleet Manager. Fleet Manager remet ensuite au drone son propre certificat client.
2. **Canal de contrôle.** Le drone se connecte au broker MQTT de Fleet Manager en TLS, sur le port **8883**, avec ce certificat. La télémétrie, les heartbeats, les commandes, les sessions de terminal et l’accès à distance à l’interface web d’UAVcast-Pro passent tous par cette connexion. Elle fonctionne à travers le NAT et les réseaux mobiles, car le drone se connecte toujours vers l’extérieur.
3. **Logiciel de station sol (facultatif).** Pour piloter aussi le drone depuis un logiciel sur votre propre ordinateur, MavCraft se connecte par la liaison directe du drone, et QGroundControl ou Mission Planner par le VPN propre au drone. Fleet Manager n’a besoin d’aucun de ces éléments pour afficher et piloter le drone. Voir [Connecter une station sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).

## Concepts

| Terme | Signification dans Fleet Manager |
| --- | --- |
| **Organisation** | Votre entreprise ou votre équipe. Les drones, les missions et les membres appartiennent à une seule organisation. Chaque utilisateur peut posséder une organisation et être membre d’autant d’autres qu’il le souhaite. |
| **Drone** | Un drone (ou un rover, un bateau ou un autre véhicule) qui fait tourner UAVcast-Pro, appairé à une seule organisation à la fois. Fleet Manager l’identifie grâce à un ID d’appareil que UAVcast-Pro dérive du numéro de série du processeur et du disque de démarrage de l’ordinateur compagnon. Il garde donc son identité après un redémarrage ou un changement de réseau. |
| **Appairage** | Liaison d’un drone à une organisation au moyen d’un code à 8 chiffres affiché par UAVcast-Pro. Le code est valide pendant 5 minutes. |
| **Station sol (GCS)** | Un ordinateur portable ou un PC qui fait tourner MavCraft, QGroundControl, Mission Planner ou un logiciel similaire, et qui reçoit la vidéo et la télémétrie d’un drone. Voir [Connecter une station sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/). |
| **Connect ID** | Le code qui identifie la liaison directe d’un drone. Collez-le dans MavCraft pour piloter le drone sans VPN. |
| **Rôles** | **Propriétaire**, **Administrateur** ou **Observateur**, défini par organisation. Les observateurs peuvent consulter ; les administrateurs et le propriétaire peuvent appairer, piloter et configurer. Voir [Rôles et autorisations](https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/). |
| **Licences et emplacements** | Chaque drone appairé a besoin d’une licence UAVcast-Pro active, appartenant à un membre de l’organisation. Les membres de l’équipe ne consomment pas d’emplacements. Voir [Licences](https://docs.uavmatrix.com/fr/fleet-manager/licenses/). |
| **État et alertes** | Indicateurs en ligne, hors ligne, PAS DE MAVLINK et GPS sur la carte et dans la liste de la flotte, ainsi que les annonces système. Voir [Indicateurs d’état et notifications](https://docs.uavmatrix.com/fr/fleet-manager/alerts-and-status/). |

## Ce qu’il vous faut

Fleet Manager est inclus dans votre licence UAVcast-Pro : pas d’abonnement séparé, ni d’emplacement supplémentaire.

> Fleet Manager est inclus avec une licence UAVcast-Pro. Chaque drone que vous appairez en a besoin d’une.
>
> [Acheter UAVcast-Pro](https://uavmatrix.com/fr/checkout) · [Voir les offres et les tarifs](https://uavmatrix.com/fr/products)

- Un compte UAVmatrix (le même que celui que vous utilisez sur [uavmatrix.com](https://uavmatrix.com/) pour acheter des licences).
- Au moins un ordinateur compagnon avec UAVcast-Pro installé et sa licence activée. Voir [Installation](https://docs.uavmatrix.com/fr/get-started/installation/) et [Activer votre licence](https://docs.uavmatrix.com/fr/get-started/license-activation/).
- Une connexion Internet sur le drone, avec le HTTPS sortant (443) et le TCP **8883** ouverts.

## Pour commencer

1. [Configurer votre organisation](https://docs.uavmatrix.com/fr/fleet-manager/set-up-organization/)
2. [Ajouter votre premier drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/)
3. [Connecter une station sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/)
4. [Inviter votre équipe](https://docs.uavmatrix.com/fr/fleet-manager/team/)

Source: https://docs.uavmatrix.com/fr/fleet-manager/
