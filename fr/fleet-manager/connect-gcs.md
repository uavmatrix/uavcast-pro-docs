# Connecter une station sol

> Reliez un ordinateur portable QGroundControl ou Mission Planner au VPN de votre organisation avec une seule commande Tailscale, et recevez la vidéo et la télémétrie des drones.

Une station sol (GCS) est l’ordinateur portable ou le PC sur lequel un pilote lance QGroundControl, Mission Planner ou un logiciel similaire. Pour recevoir la vidéo et la télémétrie d’un drone via Fleet Manager, la station sol rejoint le VPN privé de votre organisation. Ensuite, vous choisissez les drones qui diffusent vers elle grâce aux [affectations de flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/).

Cela prend environ cinq minutes par station sol.

## Avant de commencer

- **Rôle de propriétaire ou d’administrateur.** Les observateurs voient la page **Réseau**, mais pas la clé d’authentification ni la commande de connexion, et ne peuvent ni activer le VPN ni configurer les appareils. Ils voient *Demandez à un propriétaire ou à un administrateur de cette organisation de connecter un nouvel appareil au VPN.*
- **VPN activé** pour l’organisation. Si **Réseau** affiche **Activer le réseau VPN**, sélectionnez-le d’abord. Voir [Réseau et VPN](https://docs.uavmatrix.com/fr/fleet-manager/network/).
- **Droits d’administrateur sur l’ordinateur de la station sol**, pour installer Tailscale et exécuter une commande.
- Au moins un drone [appairé](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/) et rattaché au VPN.

> **Fleet Manager exécute son propre serveur VPN**
>
> Le réseau de l’organisation utilise le client Tailscale, mais le serveur de contrôle propre à Fleet Manager, et non un compte tailscale.com. Vous n’avez pas besoin de vous inscrire chez Tailscale. Si l’ordinateur est déjà sur un autre réseau Tailscale, la commande ci-dessous le fait basculer vers le réseau de votre organisation.

## Rattacher la station sol au VPN

1. **Installez Tailscale** sur la station sol depuis [tailscale.com/download](https://tailscale.com/download) (Windows, macOS ou Linux).

2. **Copiez la commande de connexion.** Dans Fleet Manager, ouvrez **Réseau**, restez sur l’onglet **Appareils** et repérez **Connecter un appareil**. Sous **Commande de connexion GCS**, copiez la commande. Elle ressemble à ceci :

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Carte Connecter un appareil avec l’avertissement réservé à l’ordinateur GCS et la commande tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Réseau → Appareils → Connecter un appareil, avec l’avertissement réservé à l’ordinateur GCS et le bouton de copie à côté de la commande (clé d’authentification floutée).*

   > **Uniquement pour la station sol**
   >
   > Ne collez pas cette commande dans UAVcast-Pro et ne l’exécutez pas sur le drone. Les drones rejoignent le VPN pendant l’appairage, ou avec **Envoyer au drone** sur la même page.

3. **Exécutez la commande en tant qu’administrateur.**

   - Windows : ouvrez **Terminal** ou **PowerShell** avec **Exécuter en tant qu’administrateur**, puis collez la commande.
   - macOS et Linux : collez-la dans un terminal, précédée de `sudo`.

   Quand la commande se termine sans erreur, l’ordinateur est sur le réseau. `tailscale status` liste les drones et les autres appareils qu’il voit.

4. **Trouvez l’ordinateur dans Appareils connectés.** Retournez dans Fleet Manager. L’ordinateur apparaît dans **Appareils connectés**, avec son nom d’hôte et une adresse `100.x.y.z`. Sélectionnez **Synchroniser** s’il n’apparaît pas au bout de quelques secondes. Un nouvel appareil a le type **Inconnu**, et une bannière indique combien d’appareils doivent être configurés.

5. **Déclarez-le comme station sol.** Dans la colonne **Type**, sélectionnez **Configurer**. Choisissez **Station de contrôle au sol (GCS)**, sélectionnez **Continuer**, puis **Terminer la configuration**.

   ![Assistant de configuration de l’appareil demandant « De quel type d’appareil s’agit-il ? » avec Station de contrôle au sol sélectionnée](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Fenêtre Configurer : « De quel type d’appareil s’agit-il ? » avec Station de contrôle au sol (GCS) sélectionnée pour un ordinateur portable nommé ops-laptop-03.*

L’ordinateur porte désormais le badge **GCS** et apparaît dans la liste **Station sol** lorsque vous ajoutez une affectation de flux.

> **Nommez les stations sol d’après la personne ou le poste**
>
> Utilisez **Renommer** dans le menu d’actions de l’appareil (le bouton **⋯**) pour lui donner un nom comme « Ordinateur portable de terrain – Équipe Nord ». Les listes d’affectations sont bien plus faciles à lire dans une grande flotte.

## Commencer à recevoir un drone

1. Allez dans **Réseau → Affectations des flux** et sélectionnez **Ajouter une affectation**.

2. Choisissez le **Drone** et la **Station sol**, puis sélectionnez **Créer l’affectation**. Le drone doit être en ligne.

3. Relevez les ports dans la colonne **Ports**, par exemple `5600 / 14550`.

4. Dans votre logiciel de station sol, écoutez sur ces ports :

   - **QGroundControl :** la télémétrie sur UDP 14550 se connecte automatiquement. Pour la vidéo, ouvrez **Application Settings → Video** (sous **General** dans les anciennes versions), réglez **Source** sur **UDP h.264 Video Stream** et le port UDP sur le port vidéo de l’affectation (**UDP URL** `0.0.0.0:<port>` dans les versions actuelles). Pour les drones suivants, ajoutez une liaison UDP sur le port de télémétrie de chaque affectation, sous **Application Settings → Comm Links**.
   - **Mission Planner :** choisissez **UDP** dans la liste déroulante de connexion, sélectionnez **Connect** et saisissez le port de télémétrie.

Plus de détails, y compris pour plusieurs drones sur une même station sol : [Affectations de flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/) et [Diffuser vers plusieurs stations sol](https://docs.uavmatrix.com/fr/guides/multiple-ground-stations/).

## La clé d’authentification

La commande contient une clé réutilisable pour le réseau de votre organisation. Elle est valide 90 jours et peut servir sur autant de stations sol que vous voulez. Les propriétaires et les administrateurs peuvent sélectionner le bouton d’actualisation dans **Connecter un appareil** pour créer une nouvelle clé. Les stations sol déjà rattachées restent connectées. Si la carte affiche **Aucune clé d’authentification valide disponible. Générez une nouvelle clé pour connecter des appareils.**, la clé a expiré. Créez-en une nouvelle.

## Retirer une station sol

Sur **Réseau → Appareils**, ouvrez le menu d’actions de l’appareil et sélectionnez **Retirer l’appareil**. Cela le retire du VPN et supprime ses affectations de flux. Pour le reconnecter plus tard, relancez la commande de connexion.

## Dépannage

- **La commande échoue ou expire :** vérifiez que l’ordinateur peut atteindre `https://vpn-connect.uavmatrix.com` et que la clé n’a pas expiré.
- **Station sol connectée, mais pas de télémétrie ni de vidéo :** vérifiez qu’il existe une affectation, que **Vidéo** et **Télémétrie** sont activées, et que le logiciel de la station sol écoute sur les ports de l’affectation. Le pare-feu Windows bloque souvent l’UDP entrant pour une nouvelle application. Voir [Pas de télémétrie dans la station sol](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/) et [Pas de vidéo dans la station sol](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/).
- **Impossible d’atteindre le drone par VPN :** voir [VPN connecté, mais drone inaccessible](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/
