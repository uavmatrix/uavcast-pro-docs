# Questions fréquentes

> Réponses courtes sur le matériel UAVcast-Pro, les modems LTE, les stations sol, les ports, le fonctionnement hors ligne, la licence, les mises à jour, l’enregistrement et l’appairage avec Fleet Manager.

## Matériel et installation

### Ai-je besoin d’un modem LTE ?

Non. UAVcast-Pro fonctionne avec n’importe quelle connexion IP : 4G/LTE, Wi-Fi ou Ethernet. Le modem permet de voler au-delà de la portée du Wi-Fi. Beaucoup de pilotes testent sur Wi-Fi, puis basculent sur le modem avant le vol avec **Réseaux → Priorité réseau → Priorité au modem (mode extérieur)**.

### Quels ordinateurs peuvent faire tourner UAVcast-Pro ?

Toute carte ou tout PC Linux 64 bits en arm64 ou amd64, sous Raspberry Pi OS, Debian ou Ubuntu : Raspberry Pi Zero 2 W, 3, 4 et 5, NVIDIA Jetson, Orange Pi et mini-PC x86. Un Raspberry Pi 4 ou 5 est le choix confortable pour la vidéo. Voir [Matériel compatible](https://docs.uavmatrix.com/fr/reference/supported-hardware/).

### Quels contrôleurs de vol sont pris en charge ?

Tout contrôleur de vol qui parle MAVLink par USB ou par un port TELEM : ArduPilot (Copter, Plane, Rover, VTOL et les autres types de véhicules) et PX4, sur les cartes de la famille Pixhawk et Cube, Matek et similaires. La télémétrie, la vidéo et le routage vers les stations sol fonctionnent avec chacun d’eux. Les boutons de mode de vol de la Carte de vol et de Fleet Manager utilisent les noms de modes d’ArduPilot ; avec PX4, changez de mode depuis votre station sol.

### Puis-je me connecter par le port USB du contrôleur de vol ?

Oui, et c’est l’option la plus simple : branchez-le et laissez **Port** sur **Automatique**. Utilisez un câble court qui transporte les données. Voir [Pas de heartbeat MAVLink depuis le contrôleur de vol](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/) s’il n’est pas trouvé.

## Stations sol et réseau

### Quelles stations sol fonctionnent ?

Tout logiciel qui accepte MAVLink en UDP, dont QGroundControl, Mission Planner et MAVProxy. La vidéo est du H.264 en RTP/UDP, que QGroundControl et Mission Planner lisent directement. GStreamer et VLC fonctionnent aussi : voir [Stations sol et vidéo](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/).

### Plusieurs stations sol peuvent-elles suivre en même temps ?

Oui. Ajoutez une destination par ordinateur sous **Stations sol**, chacune avec ses propres interrupteurs vidéo et télémétrie. Utilisez **Lecture seule** pour les stations qui ne doivent que regarder. Voir [Diffuser vers plusieurs stations sol](https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/).

### Quels ports UAVcast-Pro utilise-t-il ?

Par défaut, la télémétrie va vers l’UDP **14550** et la vidéo vers l’UDP **5600** sur chaque station sol ; une seconde caméra utilise le port vidéo + 1, et l’audio le port vidéo + 2. L’interface web est sur le port **80**. La liste complète est dans [Ports et protocoles](https://docs.uavmatrix.com/fr/reference/ports-and-protocols/).

### Ai-je besoin d’une redirection de port sur mon routeur ?

Non. En 4G, placez le drone et la station sol sur le même VPN : le VPN de Fleet Manager (inclus avec votre licence), ou votre propre réseau Tailscale ou ZeroTier. Le drone envoie la télémétrie et la vidéo à l’adresse VPN de la station sol. Voir [Voler au-delà de la vue directe en 4G](https://docs.uavmatrix.com/fr/guides/bvlos-4g/).

### Puis-je encore me connecter en TCP 5760 ?

Non. Depuis la v6.5.0, le TCP 5760 est fermé : seules les stations que vous ajoutez reçoivent des données. Ajoutez votre ordinateur comme destination et utilisez l’UDP.

### Cela fonctionne-t-il sans internet ?

Oui. La liaison avec le contrôleur de vol, la télémétrie et la vidéo démarrent à la mise sous tension sans attendre internet, donc un réseau Wi-Fi local ou une liaison radio fonctionne. L’activation de la licence nécessite internet une fois. Ensuite, une vérification de licence échouée à cause d’une perte de connexion ne désactive pas l’appareil.

## Licence et compte

> Vous avez besoin d’une licence UAVcast-Pro pour activer le drone. Achetez-en une dans la boutique UAVmatrix.
>
> [Acheter UAVcast-Pro](https://uavmatrix.com/fr/checkout) · [Voir les offres et les tarifs](https://uavmatrix.com/fr/products)

### Ma licence ne s’active pas. Que faire ?

Voir [La licence UAVcast-Pro ne s’active pas](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/). Les causes habituelles sont une clé mal saisie, l’absence d’emplacement d’appareil libre, ou l’absence d’internet sur l’appareil.

### Que se passe-t-il quand ma licence expire ?

UAVcast-Pro est verrouillé : l’interface web n’ouvre que **Application**, et la télémétrie, la vidéo et les autres services s’arrêtent jusqu’au renouvellement. Renouvelez dans la boutique avant la date d’expiration, puis validez la clé sur le drone. Voir [Quand une licence expire](https://docs.uavmatrix.com/fr/get-started/license-activation/#when-a-license-expires).

### Fleet Manager est-il inclus avec ma licence ?

Oui. Fleet Manager, VPN compris, est inclus dans votre licence UAVcast-Pro, sans coût supplémentaire.

### J’ai remplacé la carte SD. Ai-je besoin d’une nouvelle licence ?

Non, mais l’appareil compte comme neuf et prend un emplacement. Désenregistrez l’ancienne entrée sous **Application → Gestion des licences → Appareils activés**.

### Fleet Manager est-il un produit séparé ?

Fleet Manager est le tableau de bord web d’UAVmatrix pour gérer de nombreux drones, sur [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Il est inclus avec votre licence UAVcast-Pro. Vous vous connectez avec votre compte uavmatrix.com, et chaque drone que vous appairez a besoin d’une licence UAVcast-Pro active, détenue par un membre de votre organisation. Voir [Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/).

### Comment appairer un drone avec Fleet Manager ?

Dans UAVcast-Pro, ouvrez **Gestion de flotte** et appuyez sur **Connecter à Fleet Manager**. Saisissez le code à 8 chiffres dans Fleet Manager sous **Flotte → Appairer un appareil**, dans les 5 minutes. Voir [Appairer votre premier drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/) et, en cas d’échec, [Code d’appairage Fleet Manager invalide ou expiré](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/).

## Mises à jour et données

### Comment mettre à jour UAVcast-Pro ?

Allez dans **Application → Mettre à jour l'application**, choisissez une version dans **Sélectionner la version à installer** et appuyez sur **Mettre à jour maintenant**. Si la carte affiche **Redémarrage en attente**, appuyez sur **Redémarrer maintenant**. Vous pouvez aussi relancer l’installateur.

### Puis-je importer les réglages de la v4 ou de la v5 ?

Non. La v6 utilise une nouvelle base de données : après une installation neuve, il faut tout reconfigurer. Au sein de la v6, utilisez **Application → Base de données → Sauvegarder la base de données** et **Restaurer la base de données** pour transférer les réglages d’une installation à l’autre.

### UAVcast-Pro peut-il enregistrer la vidéo ?

Oui, depuis la v6.5.1. Il enregistre les caméras 1 et 2 depuis la Carte de vol, ou automatiquement pendant que le drone est armé, avec un journal de télémétrie. Voir [Enregistrer des vols et les analyser](https://docs.uavmatrix.com/fr/guides/recording-flight-review/).

### Où UAVcast-Pro garde-t-il ses fichiers ?

Dans `/opt/uavcast-pro` : la base de données `uavcast.db`, `logs/`, `recordings/` et `missions/`. Voir [Services et fichiers](https://docs.uavmatrix.com/fr/reference/services-and-files/).

### J’ai oublié le mot de passe administrateur

L’interface web ne propose pas de réinitialisation du mot de passe. Un autre administrateur peut supprimer votre utilisateur sous **Utilisateurs**, puis le recréer. Si vous étiez le seul administrateur, la récupération n’est pas en libre-service : contactez **[support@uavmatrix.com](mailto:support@uavmatrix.com)** avec les détails listés dans [Mot de passe administrateur oublié](https://docs.uavmatrix.com/fr/uavcast-pro/users/#forgot-the-admin-password).

### Où obtenir de l’aide ?

Recueillez les journaux comme décrit dans [Recueillir les journaux pour le support](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) et écrivez à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, ou posez votre question sur le [Discord d’UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/fr/troubleshooting/faq/
