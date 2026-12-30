# Connecter une station sol

> Une fois appairé, Fleet Manager affiche votre drone sans VPN ni configuration. Pilotez-le depuis MavCraft par la liaison directe du drone, ou depuis QGroundControl ou Mission Planner par le VPN propre au drone.

Une fois qu’un drone est [appairé](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/), Fleet Manager l’affiche déjà sur la carte en direct, reçoit sa télémétrie et vous permet de le piloter, sans VPN ni configuration. Cette connexion passe par la liaison chiffrée propre au drone : pour la plupart des équipes, **il n’y a rien d’autre à faire ici**. Fleet Manager joue lui-même le rôle de station sol, dans le navigateur.

La suite de cette page ne vous concerne que si vous voulez aussi piloter le drone depuis un logiciel de station sol distinct, sur votre propre ordinateur.

> **Le VPN de Fleet Manager a été retiré**
>
> Fleet Manager ne fait plus tourner de VPN privé pour votre organisation. Les drones rejoignent Fleet Manager par leur propre connexion chiffrée, et une station sol se connecte soit par la liaison directe du drone, soit par le VPN propre au drone, comme décrit ci-dessous. Le réseau Tailscale ou ZeroTier propre à un drone, configuré dans UAVcast-Pro, fonctionne toujours.

## Piloter depuis MavCraft

[MavCraft](https://docs.uavmatrix.com/fr/mavcraft/) est l’application de pilotage de UAVmatrix pour Windows, macOS et Linux. Elle se connecte directement à un drone par sa **liaison directe** : pas de VPN, pas de redirection de port, et rien à ouvrir sur votre routeur.

1. **Copiez le Connect ID du drone.** Dans Fleet Manager, ouvrez **Connect GCS** dans la barre latérale. Chacun de vos drones affiche un **Connect ID**, le code qui identifie sa liaison directe. Copiez le Connect ID du drone que vous voulez piloter.
2. **Ajoutez la connexion dans MavCraft.** Dans MavCraft, ajoutez une connexion et collez le Connect ID. (Ouvrir la carte **Open in MavCraft** d’un drone dans Fleet Manager renseigne le Connect ID à votre place.)
3. **Approuvez la station sol sur le drone.** Ouvrez UAVcast-Pro, allez dans **Stations sol**, et sous **Liaison directe**, sélectionnez **Autoriser** pour la station sol en attente. Confirmez le code à 6 chiffres affiché par MavCraft.

MavCraft reçoit alors la vidéo et la télémétrie du drone par la liaison directe. Chaque station sol est approuvée drone par drone : une personne n’atteint jamais le drone d’un autre opérateur.

## Piloter depuis QGroundControl ou Mission Planner

QGroundControl et Mission Planner atteignent un drone par un réseau privé plutôt que par la liaison directe. Fleet Manager ne fournit plus ce réseau : utilisez donc le **VPN propre au drone** :

1. **Activez un VPN dans UAVcast-Pro.** Sur le drone, ouvrez UAVcast-Pro et activez **Tailscale** ou **ZeroTier** dans les réglages VPN. Voir [Joindre votre drone en 4G avec un VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/).

2. **Placez la station sol sur le même réseau.** Connectez l’ordinateur portable qui fait tourner QGroundControl ou Mission Planner au même tailnet Tailscale ou réseau ZeroTier, pour qu’il partage une adresse privée avec le drone.

3. **Envoyez-lui les flux.** Dans UAVcast-Pro, ouvrez **Stations sol** et ajoutez l’adresse VPN de l’ordinateur portable comme destination, avec ses ports de télémétrie et de vidéo. Voir [Stations sol et vidéo](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/).

4. **Connectez le logiciel de station sol.**

   - **QGroundControl :** la télémétrie sur l’UDP 14550 se connecte automatiquement. Pour la vidéo, ouvrez **Application Settings → Video**, réglez **Source** sur **UDP h.264 Video Stream** et le port UDP sur celui que vous avez défini dans UAVcast-Pro.
   - **Mission Planner :** choisissez **UDP** dans la liste de connexion, sélectionnez **Connect** et saisissez le port de télémétrie.

Pour plusieurs drones vers un même ordinateur portable, et la répartition des ports, voir [Diffuser vers plusieurs stations au sol](https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/
