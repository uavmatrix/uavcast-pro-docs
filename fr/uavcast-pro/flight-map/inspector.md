# Inspecteur MAVLink

> Utilisez l’inspecteur MAVLink d’UAVcast-Pro pour voir chaque message du contrôleur de vol avec son débit, son System ID et son ID de composant, et déboguer la télémétrie et les injecteurs.

L’inspecteur liste chaque message MAVLink reçu par UAVcast-Pro, groupé par véhicule, avec son débit et ses dernières valeurs de champs. Utilisez-le pour vérifier que le contrôleur de vol envoie ce que vous attendez, pour trouver le nom exact d’un champ de message, ou pour confirmer qu’un [injecteur](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/injectors/) produit des messages `NAMED_VALUE_FLOAT`. Ouvrez **Carte de vol → Inspecteur**.

![Inspecteur MAVLink avec l’état de la connexion et la liste des messages du système 1 affichant les noms des messages, les débits en Hz et les compteurs](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Carte de vol → Inspecteur avec les messages du contrôleur de vol (système 1) et ATTITUDE déployé.*

## Ce que vous voyez

**État de la connexion MAVLink** en haut : **Connexion**, **Véhicule**, **Satellites GPS**, **Messages au total** et **System ID**.

**Inspecteur de messages** en dessous : un groupe par véhicule (*Véhicule (System ID: 1)*), et dans chaque groupe une ligne par message avec :

- le nom du message,
- **COMP** : l’ID du composant qui l’a envoyé (1 = autopilote, 194 = la valeur par défaut des injecteurs),
- le débit en **Hz** et le nombre de messages reçus.

Ouvrez un message pour voir ses champs et leurs valeurs actuelles.

## Vérifications courantes

| Question | Ce qu’il faut chercher |
| --- | --- |
| Le GPS envoie-t-il des données ? | `GPS_RAW_INT` à 2 à 10 Hz, et `GPS_RTK` si vous utilisez le [RTK](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/ntrip-rtk/). |
| Pourquoi la télémétrie est-elle lente dans la station au sol ? | Débits faibles sur `ATTITUDE`, `VFR_HUD` ou `GLOBAL_POSITION_INT`. Augmentez les débits de flux `SRx_` sur le port MAVLink du contrôleur de vol. |
| Mon injecteur fonctionne-t-il ? | `NAMED_VALUE_FLOAT` sous COMP 194 (ou l’ID de composant que vous avez réglé). |

Si la liste affiche *En attente de messages...*, la liaison avec le contrôleur de vol n’est pas établie. Voir [Contrôleur de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/inspector/
