# Indicateurs d’état et notifications

> Ce que signifient les indicateurs de Fleet Manager (hors ligne, PAS DE MAVLINK, GPS, failsafe et batterie), ainsi que les annonces système, la page d’état et les alertes.

Fleet Manager affiche les problèmes là où vous regardez déjà : sur la carte, dans la liste de la flotte et sur la page de chaque drone. Cette page liste chaque indicateur et ce qu’il faut faire.

## Indicateurs des drones

| Indicateur | Emplacement | Signification | Premier point à vérifier |
| --- | --- | --- | --- |
| **HORS LIGNE**, repère gris avec un pictogramme d’horloge | Flotte, carte, page du drone | Aucune donnée reçue de UAVcast-Pro depuis 20 secondes | La liaison Internet du drone et le port 8883. Voir [Drone hors ligne dans Fleet Manager](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/). |
| **PAS DE MAVLINK**, anneau orange avec un **!** | Carte | UAVcast-Pro est en ligne, mais n’a reçu aucune donnée du contrôleur de vol depuis 10 secondes | L’alimentation et le câble du contrôleur de vol. Voir [Pas de heartbeat MAVLink](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/). |
| Anneau rouge en pointillés, **PAS DE GPS** | Carte | Aucun satellite ou aucune position | Antenne avec une vue dégagée du ciel, câble GPS. |
| Anneau jaune en pointillés, **GPS FAIBLE** | Carte | Moins de 6 satellites ou une position 2D seulement | Attendez davantage de satellites avant le vol. |
| Batterie en jaune / rouge | Cartes de la flotte | Moins de 50 % / moins de 20 % | Prévoyez l’atterrissage. |
| **ARMÉ** | Page du drone, panneau de contrôle, fenêtre contextuelle de la carte | Moteurs armés | Considérez l’aéronef comme sous tension. |
| **FAILSAFE** | Page du drone, panneau de contrôle | Le contrôleur de vol est en failsafe | Les messages du contrôleur de vol, affichés dans la fenêtre contextuelle de la carte et dans **Journaux**. |
| **Sécurité GCS** / **Sécurité GCS non activée** | Page du drone, panneau de contrôle | Failsafe de la station sol déclenché, ou non configuré | Réglez `FS_GCS_ENABLE` avant les vols BVLOS. |
| **Réappairage requis** | Flotte, page du drone | Le drone utilise un ancien certificat de connexion | [Réappairer le drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signal** faible | Fenêtre contextuelle de la carte | Aller-retour vers le drone supérieur à 600 ms, ou trois pings sans réponse | Couverture mobile, ou liaison saturée. |

Les indicateurs se mettent à jour en direct tant que la page est ouverte. Fleet Manager vérifie toutes les 5 secondes si des drones sont hors ligne.

![Gros plan de la carte avec des repères hors ligne, PAS DE MAVLINK et GPS faible](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Gros plan de quatre repères : un drone en bon état, un drone HORS LIGNE avec un pictogramme d’horloge, un drone PAS DE MAVLINK avec un anneau orange et un drone GPS FAIBLE avec un anneau jaune en pointillés.*

## Journal d’activité

Les modifications apportées par votre équipe (appairage, retrait de drones, affectations de flux, invitations, changements de rôle, VPN) sont enregistrées sous **Activité récente** sur le [Tableau de bord](https://docs.uavmatrix.com/fr/fleet-manager/dashboard/), avec leur auteur.

## Annonces système

Lorsque UAVmatrix prévoit une maintenance ou qu’un incident survient, une bannière apparaît en haut de chaque page : bleue pour une information, orange pour un avertissement, rouge pour une alerte critique. Si vous la fermez, elle reste masquée jusqu’à ce que vous ouvriez Fleet Manager dans une nouvelle session de navigateur.

## Page d’état

**Système → État** (page **État du système**) indique si Fleet Manager fonctionne normalement : **Tous les systèmes sont opérationnels**, ou **Nous rencontrons des problèmes** avec les **Incidents en cours**. Les **Incidents passés** listent les derniers incidents résolus, avec leur **Résolution**. Consultez cette page en premier lorsque de nombreux drones passent hors ligne en même temps.

![Page État du système avec Tous les systèmes sont opérationnels et la liste des incidents passés](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*État du système affichant Tous les systèmes sont opérationnels et deux Incidents passés marqués Résolu.*

## Alertes par e-mail et webhook

Fleet Manager n’envoie pas encore d’alertes par e-mail, par SMS ni par webhook pour les événements liés aux drones (par exemple une batterie faible ou un drone qui passe hors ligne). Gardez la carte ou la liste de la flotte affichée dans la salle de contrôle, et comptez sur les failsafes du contrôleur de vol pour la batterie et la perte de liaison.

Source: https://docs.uavmatrix.com/fr/fleet-manager/alerts-and-status/
