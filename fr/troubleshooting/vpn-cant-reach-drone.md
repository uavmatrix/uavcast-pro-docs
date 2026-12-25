# VPN connecté, mais le drone est injoignable

> Le VPN Fleet Manager, Tailscale ou ZeroTier indique connecté, mais le ping vers le drone échoue ? Vérifiez l’autorisation, le réseau ou tailnet, l’internet et l’IP de la station sol.

Le drone et votre ordinateur indiquent tous deux être sur le VPN, mais le `ping` vers l’adresse VPN du drone expire, l’interface web ne s’ouvre pas via le VPN, ou la télémétrie et la vidéo n’arrivent pas.

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Le réseau ZeroTier affiche ACCESS_DENIED, ou aucune adresse IP | Le drone n’est pas autorisé sur le réseau | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Le drone va bien, mais l’ordinateur n’obtient aucune adresse ou une mauvaise | L’ordinateur a rejoint un autre réseau ou tailnet | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale fonctionnait depuis des semaines, puis s’est arrêté | La clé de l’appareil a expiré | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/#check-3) |
| Le VPN du drone ne se connecte jamais sur le terrain | Le drone n’a pas d’internet via le modem | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Le ping fonctionne, mais pas de télémétrie ni de vidéo | La destination de la station sol utilise la mauvaise IP | [Contrôle 5](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Vérification 1 : autoriser le drone sur le réseau

**ZeroTier :**

1. Dans UAVcast-Pro, ouvrez **Réseau privé virtuel**. Vérifiez que **Activer le VPN** est sur **Oui**, que **Services** est sur **ZeroTier**, et que **ID du réseau** est celui de votre contrôleur ZeroTier.
2. Regardez votre réseau sous **Réseaux connectés**. Si son badge de statut indique **ACCESS_DENIED**, le drone a rejoint le réseau sans être autorisé.
3. Dans votre contrôleur ZeroTier, ouvrez le réseau et autorisez le membre portant l’identifiant de nœud du drone.
4. Revenez dans UAVcast-Pro et attendez que le réseau affiche le statut `OK` et une adresse IP. C’est l’adresse à utiliser depuis l’ordinateur portable.

Sur un réseau ZeroTier privé, chaque appareil qui rejoint (drone, ordinateur portable, tablette) doit être autorisé une fois dans le contrôleur avant d’obtenir une adresse. (Les réseaux UAVnet sont aussi privés ; UAVnet est en cours d’abandon, passez donc au VPN Fleet Manager.)

**Tailscale :** le drone affiche **Connecté** avec une **Adresse IPv4** (100.x.y.z) quand il est connecté. S’il indique **Non connecté**, utilisez **Connexion web → Générer l'URL de connexion**, ou l’onglet **Clé d'authentification** avec une clé de votre console d’administration Tailscale.

## Vérification 2 : mettre l’ordinateur sur le même réseau

Les deux extrémités doivent être sur le même réseau ZeroTier ou le même tailnet.

- **ZeroTier** : sur l’ordinateur, rejoignez le même ID de réseau, et autorisez aussi l’ordinateur dans votre contrôleur. Sous Windows, vérifiez l’icône ZeroTier dans la zone de notification ; sous Linux, exécutez `sudo zerotier-cli listnetworks`. Le statut doit être `OK`.
- **Tailscale** : un client Tailscale ne se trouve que dans un seul tailnet à la fois. Sur l’ordinateur, exécutez `tailscale status`. Le drone doit figurer dans la liste. Sinon, l’ordinateur est connecté à un autre compte ou à un autre tailnet.
- **VPN Fleet Manager** : si le drone a été appairé avec Fleet Manager et VPN, il se trouve sur le réseau de votre organisation, et non sur votre Tailscale personnel. Connectez l’ordinateur avec la commande que Fleet Manager fournit sous **Réseau** (`tailscale up --login-server=… --authkey=…`), et exécutez-la **sur l’ordinateur, jamais sur le drone**. Voir [Connecter une station sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).

> **Appairer peut remplacer le VPN du drone**
>
> Quand vous appairez un drone dans Fleet Manager avec **Remplacer le VPN existant par le réseau Fleet Manager**, le drone quitte son réseau Tailscale actuel et rejoint celui de l’organisation. Les ordinateurs portables de l’ancien tailnet ne peuvent plus l’atteindre.

## Vérification 3 : clé Tailscale expirée

Les clés des appareils Tailscale expirent. Quand la clé du drone expire, il quitte le tailnet jusqu’à ce qu’il se reconnecte. Le champ **Expiration**, sur la page **Réseau privé virtuel**, affiche la date. Dans la console d’administration Tailscale, vous pouvez désactiver l’expiration de la clé du drone, pour qu’il ne quitte pas le réseau au milieu d’un projet.

## Vérification 4 : le drone a d’abord besoin d’internet

Le VPN passe par la connexion internet propre au drone. Si le modem n’a pas d’internet, le VPN s’affiche comme déconnecté, ou n’obtient jamais d’adresse. Corrigez d’abord la connexion : [Modem 4G connecté, mais pas d’accès à internet](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/).

## Vérification 5 : joignable, mais sans données

Si `ping <drone-vpn-ip>` fonctionne :

- **Interface web** : ouvrez `http://<drone-vpn-ip>/`. L’aperçu en direct nécessite aussi que le port 8889 soit accessible par le VPN.
- **Télémétrie et vidéo** : elles sont envoyées *depuis* le drone *vers* l’adresse indiquée dans **Stations sol → IP ou hôte de destination**. Il doit s’agir de l’adresse VPN de l’ordinateur portable, et non de celle du drone, ni de l’adresse Wi-Fi de l’ordinateur. Voir ensuite [Pas de télémétrie dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/) ou [Pas de vidéo dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/).
- **Lent, mais fonctionnel** : Tailscale affiche le **Relais** utilisé. Une connexion relayée fonctionne, mais ajoute du délai. Certains réseaux cellulaires n’autorisent pas les connexions directes, donc un relais peut être le mieux possible avec cet opérateur.

## Toujours injoignable ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Gestionnaire VPN** sélectionné, et envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, avec la sortie de `zerotier-cli listnetworks` ou de `tailscale status` depuis le drone et depuis l’ordinateur portable.

Voir aussi : [Réglages du VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/) · [Réseau Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/network/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/
