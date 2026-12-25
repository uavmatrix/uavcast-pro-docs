# Diffuser vers plusieurs stations au sol

> Envoyez la télémétrie et la vidéo en direct d’un drone vers plusieurs stations QGroundControl ou Mission Planner avec UAVcast-Pro, avec des observateurs en lecture seule.

Un drone, plusieurs écrans : un pilote sur Mission Planner, un opérateur de charge utile sur QGroundControl, un superviseur qui suit depuis le bureau. UAVcast-Pro envoie la télémétrie et la vidéo à chaque destination ajoutée, chacune avec ses propres interrupteurs.

## Fonctionnement

Chaque entrée sous **Stations sol** correspond à une destination : une adresse IPv4, plus un port de télémétrie et un port vidéo. UAVcast-Pro envoie :

- la télémétrie MAVLink en UDP vers **Port de télémétrie** (par défaut 14550), lorsque l’option **Activer la télémétrie** est activée,
- la vidéo H.264 en RTP/UDP vers **Port vidéo** (par défaut 5600), lorsque l’option **Activer la vidéo** est activée,
- rien du tout lorsque l’option **Activer le point de terminaison** est désactivée.

Les commandes de chaque destination atteignent le contrôleur de vol, sauf si cette destination est en **Lecture seule**.

## 1. Ajouter une destination par station

1. Ouvrez **Stations sol** et appuyez une fois sur **Ajouter une destination** pour chaque station.
2. Donnez à chacune un **Nom** que vous reconnaîtrez facilement, par exemple *Pilote – Mission Planner* et *Charge utile – QGC*.
3. Saisissez l’adresse IPv4 de chaque ordinateur dans **IP ou hôte de destination**. Sur la 4G, utilisez les adresses VPN.
4. Activez **Activer la télémétrie** et **Activer la vidéo** là où elles sont utiles. Une station qui n’a besoin que de la télémétrie économise de la bande passante en laissant la vidéo désactivée.

![Page Stations sol avec deux cartes de destination et le bouton Ajouter une destination](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Stations sol avec deux cartes de destination. Ajouter une destination crée une carte par station.*

## 2. Mettre les observateurs en lecture seule

Pour toute personne qui doit observer sans jamais piloter, activez **Lecture seule** sur sa destination. La station reçoit toujours la télémétrie en direct, mais elle ne peut rien modifier sur le véhicule : les commandes, les changements de mode, l’armement, l’écriture des paramètres, l’envoi de missions et les surcharges RC venant de cette station sont bloqués. Cela s’applique à partir d’UAVcast-Pro 6.5.3 ; sur les versions antérieures, la lecture seule ne bloque pas l’écriture des paramètres. Le logiciel de la station au sol peut afficher des avertissements dans ce mode, car certaines de ses requêtes (comme le téléchargement des paramètres ou de la mission) restent sans réponse.

> **Deux pilotes, un seul drone**
>
> Sans la lecture seule, chaque station peut piloter le drone. Convenez de qui pilote, et mettez toutes les autres stations en lecture seule.

## 3. Deux stations sur un même ordinateur

Deux programmes sur un même ordinateur ne peuvent pas écouter le même port. Ajoutez deux destinations avec la même IP et des ports différents, par exemple :

| Destination | Port de télémétrie | Port vidéo |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Configurez ensuite le second programme pour écouter sur ces ports (dans QGroundControl, ajoutez une liaison de communication UDP sur 14551 et réglez le port UDP vidéo sur 5603).

Espacez les ports vidéo de **3 en 3** (5600, 5603, 5606 …). Chaque destination utilise son port vidéo, plus le port vidéo + 1 pour la seconde caméra en [double flux](https://docs.uavmatrix.com/fr/guides/dual-camera-rc-switching/), et le port vidéo + 2 pour l’[audio](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/). Des ports plus rapprochés entrent en conflit dès que vous activez le double flux ou l’audio.

## 4. Surveiller la liaison montante

Chaque destination vidéo reçoit sa propre copie du flux. Trois destinations vidéo à 1500 kbps nécessitent environ 4.5 Mbit/s de liaison montante depuis le drone. En 4G, n’envoyez la vidéo qu’aux stations qui en ont besoin, ou baissez le débit dans **Caméra → Réglages de la caméra**. **Tableau de bord → Trafic réseau** indique ce que le modem envoie réellement.

## 5. Vérifier que chaque station reçoit des données

Sur le **Tableau de bord**, la ligne **Station sol** affiche *Envoi vers n · x paquets/s*. La **Vérification de la connexion** sous **Contrôleur de vol → Connexion** liste chaque sortie de station au sol, ainsi que toute destination écartée parce que son adresse n’est pas valide.

## Avec Fleet Manager

Dans Fleet Manager, les stations au sol rejoignent le VPN de l’organisation, et vous les reliez aux drones avec les **Affectations des flux** sur la page **Réseau**. Chaque drone supplémentaire rattaché à la même station au sol reçoit son propre bloc de ports. Voir [Affectations des flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/).

Source: https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/
