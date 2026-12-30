# Questions fréquentes sur Fleet Manager

> Réponses aux questions courantes sur Fleet Manager : limite de drones, licences, VPN, stations sol, ArduPilot et PX4, conservation des données et déplacement des drones.

### De quoi ai-je besoin pour utiliser Fleet Manager ?

Un compte UAVmatrix, et des drones équipés d’UAVcast-Pro avec une licence activée. La licence de chaque drone doit appartenir à un membre de votre organisation. Voir [Licences et emplacements](https://docs.uavmatrix.com/fr/fleet-manager/licenses/).

### Fleet Manager coûte-t-il plus cher ?

Non. Fleet Manager est inclus dans votre licence UAVcast-Pro. Il n’y a pas d’abonnement séparé, et les membres de l’équipe sont gratuits.

### Combien de drones puis-je gérer ?

Fleet Manager ne fixe aucune limite. Chaque drone nécessite sa propre activation de licence UAVcast-Pro : le nombre de drones dépend donc des licences et des emplacements d’appareil que vous possédez.

### Les membres de l’équipe ont-ils besoin d’une licence ?

Non. Invitez autant d’administrateurs et d’observateurs que vous le souhaitez. Voir [Inviter votre équipe](https://docs.uavmatrix.com/fr/fleet-manager/team/).

### Quels sont les rôles ?

**Propriétaire**, **Administrateur** et **Observateur**. Il n’existe pas de rôle « Membre ». Voir [Rôles et autorisations](https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/).

### D’où vient le code d’appairage ?

Du drone. Dans UAVcast-Pro, ouvrez **Gestion de flotte → Connecter à Fleet Manager**. Il affiche un code à 8 chiffres valide pendant 5 minutes. Saisissez-le dans Fleet Manager sous **Flotte → Appairer un appareil**. Voir [Ajouter votre premier drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/).

### Fleet Manager fonctionne-t-il en 4G/LTE ?

Oui. Le drone se connecte vers l’extérieur à Fleet Manager sur le port TCP 8883. Il fonctionne donc derrière le NAT de l’opérateur mobile, sans adresse IP publique. L’opérateur ne doit pas bloquer le port 8883.

### Ai-je besoin d’un VPN ?

Non. Fleet Manager n’exploite plus son propre VPN. Il affiche, cartographie et pilote les drones via leur connexion chiffrée, sans rien à configurer. Pour piloter depuis MavCraft, connectez-vous via la liaison directe du drone, qui ne nécessite pas de VPN. Seuls QGroundControl et Mission Planner ont besoin d’un réseau vers le drone ; pour cela, utilisez le VPN Tailscale ou ZeroTier propre au drone. Voir [Connecter une station sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).

### Une station sol peut-elle recevoir plusieurs drones ?

Oui. Dans MavCraft, connectez chaque drone par son Connect ID. Pour QGroundControl ou Mission Planner via votre propre VPN, ajoutez une destination dans UAVcast-Pro pour chaque drone, avec ses propres ports. Voir [Diffuser vers plusieurs stations au sol](https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/).

### Puis-je utiliser mon propre réseau ZeroTier ou Tailscale ?

Oui. Configurez Tailscale ou ZeroTier dans UAVcast-Pro : Fleet Manager n’y touche pas. L’appairage ne comporte plus d’étape VPN, et Fleet Manager n’exploite plus son propre VPN ; votre propre réseau est donc ce qui permet à QGroundControl ou Mission Planner d’atteindre le drone.

### Fonctionne-t-il avec ArduPilot et PX4 ?

Fleet Manager fonctionne avec tout contrôleur de vol MAVLink auquel UAVcast-Pro se connecte, ArduPilot ou PX4 : la carte en direct, la télémétrie, l’état et le terminal sont identiques. Les commandes de mode de vol utilisent les modes d’ArduPilot pour Copter, Plane, Rover et Sub, et la liste des commandes de mission suit la nomenclature d’ArduPilot. Sur PX4, changez les modes et planifiez les missions depuis votre station sol.

### Puis-je piloter un drone uniquement depuis Fleet Manager ?

Fleet Manager peut changer les modes, armer le drone et démarrer, mettre en pause ou arrêter des missions. Il n’est pas conçu pour un pilotage manuel au manche. Gardez toujours un pilote aux commandes depuis une station sol ou une radiocommande, et respectez la réglementation locale.

### Combien de temps l’historique de vol est-il conservé ?

Un an au maximum par défaut. Les propriétaires et les administrateurs peuvent le réduire à 7, 14, 30, 60 ou 90 jours, ou à 6 mois. Voir [Historique de vol](https://docs.uavmatrix.com/fr/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Puis-je exporter les journaux de vol ?

Pas pour le moment. Fleet Manager rejoue les vols sur la carte, mais n’exporte pas de fichiers et ne conserve ni `.tlog`, ni DataFlash, ni vidéo.

### Fleet Manager envoie-t-il des alertes par e-mail ?

Pas encore. L’état est affiché en direct sur la carte, dans la liste de la flotte et sur les pages des drones. Voir [Indicateurs d’état et notifications](https://docs.uavmatrix.com/fr/fleet-manager/alerts-and-status/).

### Que se passe-t-il quand un drone perd sa connexion ?

Après 20 secondes sans données, il apparaît **HORS LIGNE**, puis il se reconnecte automatiquement lorsque sa liaison revient. Ce sont les failsafes du contrôleur de vol qui décident de ce que fait l’aéronef ; Fleet Manager n’envoie aucune commande en cas de perte de connexion.

### Comment déplacer un drone vers une autre organisation ?

Retirez-le de l’organisation actuelle (cela supprime son historique là-bas), puis appairez-le dans la nouvelle. Voir [Retirer ou transférer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/).

### J’ai acheté des licences avec une autre adresse e-mail. Que faire ?

Invitez cette adresse dans l’organisation, ou demandez au support de l’ajouter comme adresse e-mail de licence supplémentaire sur votre compte. Voir [Licences achetées avec une autre adresse e-mail](https://docs.uavmatrix.com/fr/fleet-manager/licenses/#licenses-bought-with-another-email).

### Existe-t-il une application mobile ?

Il existe une [vue allégée](https://docs.uavmatrix.com/fr/fleet-manager/lite-view/) adaptée aux téléphones, dans le navigateur.

### Mes données sont-elles en sécurité ?

Chaque drone possède son propre certificat client TLS, communique avec Fleet Manager via sa propre connexion chiffrée, et les rôles sont contrôlés côté serveur. Voir [Sécurité et confidentialité](https://docs.uavmatrix.com/fr/fleet-manager/security/).

Source: https://docs.uavmatrix.com/fr/fleet-manager/faq/
