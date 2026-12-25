# Sécurité et confidentialité

> Comment Fleet Manager sécurise les drones avec des certificats TLS propres à chacun, isole les organisations sur des VPN WireGuard privés, applique les rôles et stocke les données.

Cette page s’adresse aux personnes qui doivent valider Fleet Manager : responsables de la sécurité, de l’informatique et des opérations.

## Connexion des drones

- **Certificats client par drone.** Lors de l’appairage, Fleet Manager remet à chaque drone son propre certificat client TLS. Le drone l’utilise pour se connecter au broker MQTT de Fleet Manager sur le port **8883**, le seul écouteur public du broker. Il n’y a aucun mot de passe partagé.
- **Chaque drone n’utilise que ses propres topics.** L’identité du certificat est l’ID d’appareil du drone, et le broker ne laisse un drone publier et s’abonner que sous ses propres topics. Un drone compromis ne peut ni lire ni commander un autre drone.
- **Connexion sortante uniquement.** Les drones se connectent vers l’extérieur, vers Fleet Manager. Vous n’ouvrez aucun port entrant sur le drone ni sur son réseau.
- **Fenêtre d’appairage courte.** Les codes d’appairage sont composés de 8 chiffres aléatoires, valides 5 minutes et utilisables une seule fois. Les vérifications de code sont limitées (10 vérifications et 5 tentatives d’appairage par utilisateur et par minute). Le certificat et la clé VPN du drone ne sont remis que jusqu’à la première connexion du drone, et au plus tard 15 minutes après l’expiration du code.
- **Mises à niveau des certificats.** Lorsque Fleet Manager renforce le schéma des certificats, les anciens drones sont signalés **Réappairage requis** au lieu d’être acceptés sans avertissement.

## VPN privé par organisation

- Chaque organisation dispose de son propre réseau sur le serveur VPN de Fleet Manager (`vpn-connect.uavmatrix.com`), un serveur de contrôle auto-hébergé et compatible Tailscale. Le trafic entre appareils est chiffré de bout en bout avec WireGuard. Les appareils d’une organisation ne voient pas ceux d’une autre : le serveur VPN applique une règle d’accès distincte pour chaque organisation. Si Fleet Manager ne peut pas confirmer cet isolement, il masque la clé d’authentification (*L’isolement du VPN n’a pas pu être vérifié, la clé d’authentification est donc masquée.*) au lieu de fournir une clé.
- Rejoindre le réseau nécessite une clé d’authentification que seuls les propriétaires et les administrateurs peuvent créer. Les clés expirent au bout de 90 jours. Les drones reçoivent la clé automatiquement lors de l’appairage ou de **Envoyer au drone**, et seulement avec l’accord d’un propriétaire ou d’un administrateur.
- Retirer un appareil dans **Réseau** le retire du serveur VPN.

## Contrôle d’accès

- La connexion passe par votre compte UAVmatrix. Fleet Manager ne stocke aucun mot de passe.
- Trois rôles par organisation (Propriétaire, Administrateur, Observateur), appliqués sur le serveur pour chaque action. Voir [Rôles et autorisations](https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/).
- Le terminal SSH et l’accès à distance à UAVcast-Pro sont réservés aux propriétaires et aux administrateurs.
- Les liens d’invitation sont chiffrés, ne peuvent servir qu’une fois et expirent au bout de 7 jours.
- UAVmatrix peut suspendre les comptes ou organisations qui enfreignent les conditions. Les utilisateurs concernés voient **Compte suspendu** ou **Organisation suspendue**, avec le motif et un contact du support.

## Données stockées par Fleet Manager

| Donnée | Conservée |
| --- | --- |
| Télémétrie (position, altitude, vitesse, cap, batterie, mode, état d’armement, GPS, état des services), une fois par seconde | Selon le réglage de conservation de l’organisation : de 7 jours à 1 an (1 an par défaut). Compressée après 7 jours. Supprimée lorsque le drone est retiré. |
| Noms des vols enregistrés et plages horaires | Jusqu’à leur suppression, ou jusqu’au retrait du drone |
| Commandes envoyées aux drones, avec leur auteur | Jusqu’au retrait du drone |
| Journal d’activité (qui a appairé, retiré, invité, changé des rôles) | Conservé lorsque des drones ou des membres sont retirés |
| Missions | Jusqu’à leur suppression, ou jusqu’à la suppression de l’organisation |
| Tickets d’assistance et leurs captures d’écran | Conservés pour l’assistance |

Fleet Manager ne stocke pas la vidéo. La vidéo et le MAVLink vers les stations sol transitent par le VPN entre vos appareils, et Fleet Manager ne les enregistre pas.

Le terminal et le proxy distant vers UAVcast-Pro passent par la connexion chiffrée de Fleet Manager vers le drone ; leur contenu n’est pas stocké.

Le trafic VPN passe directement entre vos appareils lorsque les réseaux le permettent. Dans le cas contraire (par exemple derrière un NAT strict ou un opérateur mobile), il passe par les serveurs relais publics de Tailscale (DERP). Dans tous les cas, le trafic reste chiffré de bout en bout avec WireGuard ; UAVmatrix n’exploite aucun relais.

## Tiers

- **Cartes :** les tuiles de carte viennent d’Esri ; la couche des espaces aériens vient d’OpenAIP, via Fleet Manager.
- **FleetBot :** les messages du chat sont envoyés à Anthropic pour générer les réponses. Rien d’autre de votre organisation n’est envoyé. Voir [Assistance et FleetBot](https://docs.uavmatrix.com/fr/fleet-manager/support/#ask-fleetbot).
- **Analyse d’usage et rapports d’erreurs :** Fleet Manager utilise PostHog pour les statistiques d’usage, comme les pages ouvertes et les boutons utilisés, et pour signaler les erreurs de l’application.

Source: https://docs.uavmatrix.com/fr/fleet-manager/security/
