# Affectations des flux

> Acheminez la vidéo et le MAVLink de n’importe quel drone vers n’importe quelle station au sol par VPN, comprenez l’attribution des ports UDP par Fleet Manager, et configurez QGC et Mission Planner.

Une affectation de flux indique à un drone d’envoyer sa vidéo et sa télémétrie vers une station au sol, par le VPN de votre organisation. Un drone peut diffuser vers plusieurs stations au sol, et une station au sol peut recevoir plusieurs drones. Fleet Manager choisit les ports pour que les flux ne se chevauchent jamais.

## Avant de commencer

- [VPN activé](https://docs.uavmatrix.com/fr/fleet-manager/network/#enable-vpn) et drone sur le VPN (type **UAV** dans **Appareils connectés**).
- La station au sol [connectée et configurée comme **GCS**](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).
- Rôle **propriétaire** ou **administrateur**.
- Le drone **en ligne**. Fleet Manager envoie aussitôt les nouvelles destinations à UAVcast-Pro et attend sa confirmation.

## Ajouter une affectation

1. Allez dans **Réseau → Affectations des flux** et sélectionnez **Ajouter une affectation**.
2. Dans **Ajouter une affectation de flux**, choisissez le **Drone** et la **Station sol**.
3. Sélectionnez **Créer l’affectation**.

![Boîte Ajouter une affectation de flux avec les sélecteurs de drone et de station sol et une note sur les ports automatiques](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Boîte Ajouter une affectation de flux avec un drone et une station sol sélectionnés, et la note indiquant que les ports sont attribués automatiquement.*

L’affectation apparaît dans le tableau avec **Vidéo** et **Télémétrie** activées et ses **Ports** (vidéo / télémétrie). UAVcast-Pro commence l’envoi en quelques secondes.

Si le drone ne confirme pas dans les 15 secondes, Fleet Manager annule l’affectation avec **Échec de l’envoi de la configuration au drone : il est peut-être hors ligne**. Vérifiez que le drone est en ligne, puis réessayez.

## Comment les ports sont attribués

Les ports sont comptés **par station au sol**. Chaque affectation reçoit son propre bloc de ports UDP sur cette station, afin que les drones ne se chevauchent jamais :

- un port **Vidéo** pour la caméra 1, suivi de l’espace nécessaire pour la **caméra 2** (double flux) et l’**Audio**, que UAVcast-Pro envoie sur les ports suivant le port vidéo ;
- un port **Télémétrie** pour le MAVLink.

La première affectation sur une station au sol utilise les valeurs par défaut, vidéo **5600** et télémétrie **14550**. Les affectations suivantes reçoivent le prochain bloc libre.

Quelques conséquences à connaître :

- **Chaque station au sol démarre aux valeurs par défaut.** Un même drone peut avoir des ports différents sur deux ordinateurs, selon ce que reçoit chacun d’eux.
- **Les ports libérés sont réutilisés.** Retirer une affectation libère son bloc pour la prochaine nouvelle affectation vers cet ordinateur.
- **Les ports ne suivent pas le drone.** Retirer puis rajouter une affectation peut lui donner d’autres ports. Lisez toujours la colonne **Ports** avant de configurer le logiciel de station au sol.
- Les ports sont attribués par Fleet Manager et ne peuvent pas être modifiés dans l’application.
- Un **Port vidéo (caméra 2)** réglé à la main sur le drone est conservé lorsque Fleet Manager met à jour ses destinations, uniquement depuis UAVcast-Pro 6.5.3. Sur les versions antérieures, la mise à jour suivante l’efface.

## Configurer le logiciel de station au sol

Utilisez les ports indiqués dans la colonne **Ports** de l’affectation. Le flux arrive depuis l’adresse VPN du drone.

**QGroundControl**

- **Télémétrie :** QGroundControl écoute l’UDP 14550 par défaut, donc le premier drone se connecte tout seul. Pour d’autres drones, ouvrez **Application Settings → Comm Links**, ajoutez une liaison de type **UDP** avec le port de télémétrie de l’affectation, puis connectez-la.
- **Vidéo :** dans **Application Settings → Video** (sous **General** dans les anciennes versions), réglez **Source** sur **UDP h.264 Video Stream** et le port UDP sur le port vidéo de l’affectation (**UDP URL** `0.0.0.0:<port>` dans les versions actuelles). QGroundControl n’affiche qu’une vidéo à la fois ; pour suivre plusieurs drones, lancez une seconde instance ou utilisez un lecteur vidéo pour les autres.

**Mission Planner**

- **Télémétrie :** dans la liste déroulante de connexion en haut à droite, choisissez **UDP**, sélectionnez **Connect** et saisissez le port de télémétrie de l’affectation. Pour plusieurs drones, connectez-vous une fois par port ; Mission Planner liste chaque véhicule par son identifiant système.
- **Vidéo :** faites un clic droit sur le HUD, choisissez **Video → Set GStreamer Source** et saisissez un pipeline qui écoute le port vidéo de l’affectation. Voir [Mission Planner](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/mission-planner/) pour le pipeline exact.

> **Donnez à chaque drone son propre identifiant système MAVLink**
>
> Lorsqu’une station au sol reçoit plusieurs drones, chaque contrôleur de vol a besoin d’un `SYSID_THISMAV` (ArduPilot) ou d’un `MAV_SYS_ID` (PX4) unique. Sinon, la station au sol les confond.

Pour en savoir plus sur la gestion de plusieurs véhicules depuis une station : [Diffuser vers plusieurs stations au sol](https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/).

## Mettre en pause ou retirer une affectation

- Désactivez **Vidéo** ou **Télémétrie** dans le tableau pour arrêter ce flux sans perdre l’affectation ni ses ports. Faites-le pendant que le drone est en ligne, pour qu’il prenne la modification en compte.
- Sélectionnez l’icône de corbeille pour retirer l’affectation. Les ports sont alors libres pour la prochaine affectation vers cette station au sol.

Utilisez la zone de recherche et le filtre **État de la vidéo** (**Toutes les vidéos**, **Vidéo activée**, **Vidéo désactivée**) pour trouver les affectations dans une grande flotte.

![Tableau Affectations des flux listant les drones, les stations sol, les interrupteurs Vidéo et Télémétrie et les ports](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Onglet Affectations des flux : chaque affectation indique son drone, sa station sol, ses interrupteurs Vidéo et Télémétrie et ses ports.*

## Affectations sur la page du drone

La [page du drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/uav-details/#connected-ground-stations) liste ses stations au sol sous **Stations sol connectées**, avec les mêmes interrupteurs et **Pause** / **Reprendre**. **Ajouter une GCS** y crée une affectation de la même façon que **Ajouter une affectation** ici, avec les prochains ports libres sur cette station au sol.

## Aucun flux n’arrive ?

Voir [Aucune télémétrie dans la station au sol](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/) et [Aucune vidéo dans la station au sol](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/). Les causes habituelles sont un pare-feu sur l’ordinateur qui bloque l’UDP entrant, un logiciel de station au sol qui écoute le mauvais port, ou un flux désactivé dans l’affectation.

Source: https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/
