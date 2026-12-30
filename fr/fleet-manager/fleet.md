# Flotte

> La page Flotte liste chaque drone de votre organisation, avec son état en direct, sa batterie et sa dernière activité.

**Flotte** (barre latérale **Gestion de flotte → Flotte**) liste tous les drones de l’organisation sélectionnée. Elle se met à jour en direct : vous pouvez la laisser ouverte sur un écran mural, à côté de la [carte](https://docs.uavmatrix.com/fr/fleet-manager/map/).

![Page Flotte avec une grille de cartes de drones affichant l’état en ligne et hors ligne, la batterie et la dernière activité](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Page Flotte avec 46 drones : cartes EN LIGNE avec les niveaux de batterie, et cartes HORS LIGNE estompées avec l’heure de la Dernière activité.*

## Cartes des drones

L’en-tête affiche **Drones (n)**. Chaque carte affiche :

- **Nom** et un badge d’état : **EN LIGNE**, **HORS LIGNE** ou **APPAIRAGE**.
- **Batterie** en pourcentage. Elle passe en jaune en dessous de 50 % et en rouge en dessous de 20 %.
- **Dernière activité**, sous forme de temps relatif. Les cartes hors ligne sont estompées.
- **Réappairage requis**, lorsque le drone doit être appairé une nouvelle fois (voir [Réappairer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Un drone est considéré comme hors ligne après **20 secondes** sans message d’UAVcast-Pro, qui envoie un heartbeat toutes les 5 secondes.

Deux boutons sur chaque carte :

- **Opérations** ouvre le [panneau de contrôle](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-control/) : modes de vol, armement et désarmement, missions.
- **Détails** ouvre la [page du drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/uav-details/) : télémétrie en direct, terminal, journaux, actions système, renommage et retrait.

## Boutons de la page

- **Appairer un appareil** lance l’[assistant d’appairage](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/). Réservé aux propriétaires et aux administrateurs.
- **Actualiser** recharge la liste.
- **Besoin de plus d’appareils ?** → **Voir les offres** ouvre la boutique UAVmatrix, où vous achetez d’autres licences UAVcast-Pro. Voir [Licences](https://docs.uavmatrix.com/fr/fleet-manager/licenses/).

## Bannière de réappairage

Lorsqu’un ou plusieurs drones utilisent un ancien certificat de connexion, une bannière en haut de la page indique **n drone(s) à réappairer**. Réappairez chaque drone signalé une seule fois : il garde son nom et son historique. Voir [Réappairer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Page Flotte avec une bannière de réappairage et des badges Réappairage requis sur deux cartes](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Page Flotte avec la bannière « 2 drones à réappairer » et le badge Réappairage requis sur les deux cartes concernées.*

## Conseils pour les grandes flottes

- **Nommez vos drones pour la carte.** Les noms apparaissent sur les étiquettes de la carte et dans les listes d’affectations. Un numéro d’immatriculation ou un rôle (« Inspection-07 ») vaut mieux que le nom d’hôte par défaut. Renommez-les depuis la page du drone.
- **Donnez à chaque drone sa propre couleur.** Fleet Manager attribue automatiquement les couleurs d’une palette de 24 couleurs. Définissez une couleur fixe dans le panneau de contrôle (**Changer la couleur sur la carte**) pour les drones que votre équipe doit reconnaître d’un coup d’œil.
- **Utilisez des organisations pour séparer vos clients.** Un drone appartient à une seule organisation. Si vous travaillez pour plusieurs clients qui ne doivent voir que leurs drones, créez une organisation pour chacun d’eux.

Source: https://docs.uavmatrix.com/fr/fleet-manager/fleet/
