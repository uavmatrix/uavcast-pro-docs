# Dépannage Fleet Manager

> Résolvez les problèmes courants de Fleet Manager : erreurs d’appairage, drones bloqués sur APPAIRAGE ou hors ligne, réappairage requis, flux manquants et commandes échouées.

Partez de ce que vous voyez. Chaque ligne renvoie vers la solution, ci-dessous ou sur les pages communes de [dépannage](https://docs.uavmatrix.com/fr/troubleshooting/).

| Ce que vous voyez | Cause probable | Aller à |
| --- | --- | --- |
| **Code d’appairage non valide**, **Ce code d’appairage a expiré**, **Ce code d’appairage a déjà été utilisé** | Faute de frappe, code vieux de plus de 5 minutes, ou code déjà utilisé | [Code d’appairage non valide ou expiré](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/) |
| **La licence n’appartient à aucun membre de cette organisation** | Licence achetée avec une adresse e-mail qui n’est pas membre | [Licences achetées avec une autre adresse e-mail](https://docs.uavmatrix.com/fr/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Ce drone est déjà appairé à une organisation** | Le drone appartient encore à une autre organisation | [Déplacer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro affiche **Aucune licence valide trouvée** ou **Licence non valide ou inactive** | Licence non activée sur le drone, expirée ou remboursée | [La licence ne s’active pas](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/) |
| Pas de bouton **Appairer un appareil** | Vous êtes observateur | [Rôles et autorisations](https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/) |
| Drone bloqué sur **APPAIRAGE** | Le drone ne s’est pas encore connecté au broker | [Bloqué sur APPAIRAGE](https://docs.uavmatrix.com/fr/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drone **HORS LIGNE** | Pas d’Internet, port 8883 bloqué, ou UAVcast-Pro non lancé | [Drone hors ligne dans Fleet Manager](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/) |
| **Réappairage requis** | Ancien certificat de connexion | [Réappairer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **PAS DE MAVLINK** sur la carte | UAVcast-Pro ne reçoit aucune donnée du contrôleur de vol | [Pas de heartbeat MAVLink](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/) |
| Pas de télémétrie ni de vidéo à la station sol | Pare-feu, mauvais port, ou flux désactivé | [Aucun flux dans la station sol](https://docs.uavmatrix.com/fr/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| La station sol est sur le VPN mais n’atteint pas le drone | Drone absent du VPN, mauvaise adresse, ou UDP bloqué | [VPN connecté, mais drone inaccessible](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/) |
| Les commandes ne fonctionnent pas, **Mise à jour d’UAVcast requise** | Drone hors ligne, rôle d’observateur, ou UAVcast-Pro ancien | [Les commandes échouent](https://docs.uavmatrix.com/fr/fleet-manager/troubleshooting/#commands-fail) |
| **Délai de la requête dépassé. UAVcast est peut-être injoignable.** lors de l’ouverture d’UAVcast-Pro à distance | Liaison lente à travers le proxy | [Le proxy est lent ou incomplet](https://docs.uavmatrix.com/fr/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| L’e-mail d’invitation n’est jamais arrivé | Filtre anti-spam, ou mauvaise adresse | [Invitation non reçue](https://docs.uavmatrix.com/fr/fleet-manager/troubleshooting/#invitation-not-received) |

## Bloqué sur APPAIRAGE

**APPAIRAGE** signifie que Fleet Manager a accepté le code et attend le premier heartbeat du drone via MQTT.

1. Regardez la page **Gestion de flotte** de UAVcast-Pro. Si elle indique encore **En attente de la confirmation de l'appairage par le Manager...**, le drone n’a pas récupéré son certificat. Vérifiez qu’il a accès à Internet.

2. Vérifiez que le TCP 8883 sortant est ouvert depuis le drone :

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Si vous avez saisi un **ancien** code du même drone (par exemple après avoir sélectionné deux fois **Connecter à Fleet Manager**), UAVcast-Pro n’attend pas ce code. Sélectionnez **Se déconnecter de la flotte** si l’option est proposée, obtenez un nouveau code et appairez à nouveau dans la même organisation. Le drone garde son enregistrement.

Le drone dispose de 15 minutes après l’expiration du code pour récupérer son certificat. Ensuite, appairez-le à nouveau.

## Aucun flux dans la station sol

1. Dans UAVcast-Pro, sur le drone, ouvrez **Stations sol** et vérifiez que la destination de la station sol a **Vidéo** et **Télémétrie** activées, puis notez ses ports.
2. Vérifiez que le logiciel de la station sol écoute exactement sur ces ports. Les valeurs par défaut sont 5600 pour la vidéo et 14550 pour la télémétrie ; un second drone sur le même ordinateur a besoin de ses propres ports.
3. Autorisez l’UDP entrant sur ces ports dans le pare-feu de l’ordinateur. Sous Windows, autorisez QGroundControl ou Mission Planner sur les réseaux **Privé** et **Public**.
4. Si vous vous connectez par votre propre VPN, exécutez `tailscale status` (ou vérifiez ZeroTier) sur l’ordinateur et confirmez que le drone y figure.

Plus de détails : [Pas de télémétrie dans la station sol](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/) et [Pas de vidéo dans la station sol](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/).

## Les commandes échouent

- Le drone doit être **EN LIGNE**.
- Seuls les propriétaires et les administrateurs peuvent envoyer des commandes. Les observateurs ne voient pas les boutons de commande, et le serveur rejette leurs commandes.
- L’armement, le désarmement et la calibration avant vol nécessitent UAVcast-Pro 6.3.0_rc13 ou plus récent. [Mettez à jour UAVcast-Pro](https://docs.uavmatrix.com/fr/get-started/updating/).
- Le contrôleur de vol peut refuser une commande, par exemple un armement alors que les contrôles de pré-armement échouent. Lisez son message dans la fenêtre contextuelle de la carte ou dans l’onglet **Journaux**.

## Le proxy est lent ou incomplet

**Ouvrir via proxy** transmet chaque requête de page par la liaison du drone, avec 30 secondes par requête, et ne prend pas en charge les fonctions en direct (WebSocket). Sur une liaison mobile faible, attendez la fin du chargement de la page. Voir [Ouvrir UAVcast-Pro à distance](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-uavcast/).

## Invitation non reçue

Demandez à la personne de vérifier ses courriers indésirables. Dans **Équipe**, vérifiez l’e-mail sous **Invitations en attente**. Si l’adresse est fausse, sélectionnez **Révoquer** pour annuler l’invitation, puis invitez à nouveau. Les invitations expirent au bout de 7 jours.

## Toujours bloqué ?

Ouvrez un ticket depuis le bouton d’assistance avec une capture d’écran, ou écrivez à [support@uavmatrix.com](mailto:support@uavmatrix.com). Indiquez le nom du drone et son ID d’appareil (sur sa page du drone). Envoyez l’archive des journaux UAVcast-Pro (un fichier ZIP) à [support@uavmatrix.com](mailto:support@uavmatrix.com) avec votre numéro de ticket, car les tickets n’acceptent que des images. Voir [Assistance](https://docs.uavmatrix.com/fr/fleet-manager/support/) et [Collecter les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/fr/fleet-manager/troubleshooting/
