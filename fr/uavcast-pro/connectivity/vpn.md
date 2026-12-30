# VPN

> Placez votre drone et votre station au sol sur un même réseau privé avec votre propre réseau Tailscale ou ZeroTier, pour que la télémétrie et la vidéo passent par la 4G/LTE.

Sur 4G/LTE, le drone reçoit une adresse de l’opérateur mobile, et votre station au sol ne peut pas l’atteindre. Un VPN règle ce problème : le drone et la station au sol rejoignent le même réseau privé et y reçoivent des adresses fixes, où qu’ils se trouvent et quel que soit le réseau utilisé. Ouvrez **Réseau privé virtuel** dans la barre latérale.

UAVcast-Pro fait rejoindre le drone à votre propre tailnet **Tailscale** ou à votre réseau **ZeroTier**. Choisissez celui que vous utilisez déjà, ou celui qui est le plus simple à mettre en place pour votre équipe.

![Page Réseau privé virtuel avec VPN activé, Tailscale sélectionné, et Informations VPN affichant Non connecté](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Réseau privé virtuel avec Tailscale sélectionné sur un drone pas encore connecté.*

> **Fleet Manager ne fait plus tourner son propre VPN**
>
> Fleet Manager affiche vos drones sur la carte en direct et les pilote par la connexion chiffrée propre à chaque drone, sans VPN à configurer. Un VPN sur cette page sert uniquement à envoyer la télémétrie et la vidéo directement vers une station sol comme QGroundControl ou Mission Planner. Pour piloter un drone appairé depuis une station sol, voir [Connecter une station sol à Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).

## Lequel utiliser ?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Compte | Votre propre compte Tailscale | Votre propre réseau ZeroTier (géré par vous) |
| Mise en place sur le drone | Connexion par lien de navigateur ou clé d’authentification | Coller un ID de réseau |
| Stations sol | Rejoignent votre tailnet | Rejoignent votre réseau |
| Idéal pour | Équipes déjà sur Tailscale | Équipes déjà sur ZeroTier |

Par cette page, le drone ne peut être connecté qu’à un seul VPN à la fois.

> **UAVnet est en cours d’arrêt**
>
> UAVnet, le contrôleur ZeroTier hébergé par UAVmatrix sur uavnet.uavmatrix.com, est en cours d’arrêt. Si vos drones utilisent un réseau UAVnet, passez-les sur votre propre réseau Tailscale ou ZeroTier. Le bouton **Ouvrir le contrôleur UAVNet** de cette page ouvre UAVnet.

## Tailscale

UAVcast-Pro installe Tailscale. Choisissez comment le drone se connecte dans l’un des deux onglets.

**Connexion web**

1. Réglez **Activer le VPN** sur **Oui** et choisissez **Tailscale** dans **Services**.
2. Dans **Connexion web**, sélectionnez **Générer l'URL de connexion**, puis **Authentifier cet appareil**.
3. Connectez-vous à Tailscale dans le nouvel onglet et approuvez l’appareil.
4. De retour dans UAVcast-Pro, l’état passe à **Connecté** et affiche l’**Adresse IPv4**, le **Nom d'hôte** et le **Tailnet**.

**Clé d'authentification**

1. Dans la [console d’administration Tailscale](https://login.tailscale.com/admin/settings/keys), générez une clé d’authentification. Faites-la pré-approuver ; rendez-la réutilisable si vous configurez plusieurs drones.
2. Dans UAVcast-Pro, choisissez **Tailscale**, ouvrez **Clé d'authentification**, collez la clé (`tskey-auth-…`) et, si vous le souhaitez, réglez **Nom d'hôte (facultatif)**.
3. Sélectionnez **Se connecter avec la clé d'authentification**.

Utilisez cette méthode pour les drones sans navigateur à portée de main, ou pour configurer de nombreux drones de la même façon.

Installez Tailscale sur la station au sol, connectez-vous au même tailnet et utilisez son adresse IP Tailscale (`100.x.y.z`) comme destination dans Stations sol.

Une fois connecté, **Désactiver l'interface** coupe l’interface Tailscale sans déconnexion, **Activer l'interface** la rétablit, et **Déconnexion** retire l’appareil du tailnet.

## ZeroTier

Utilisez cette méthode si vous gérez votre propre réseau ZeroTier, par exemple dans ZeroTier Central ou sur votre propre contrôleur.

### Ajouter le drone au réseau

1. Dans UAVcast-Pro, allez dans **Réseau privé virtuel**.
2. Réglez **Activer le VPN** sur **Oui**.
3. Dans **Services**, choisissez **ZeroTier**.
4. Collez l’ID de votre réseau à 16 caractères dans **ID du réseau**, puis sélectionnez **Rejoindre le réseau**.
5. Si le réseau est privé, autorisez le drone dans votre contrôleur ZeroTier. Le panneau **Réseau ZeroTier** affiche alors **Connecté** et l’**IP de l’appareil**.

**ACCESS_DENIED** signifie que le membre n’est pas encore autorisé.

### Ajouter la station au sol au réseau

1. Installez [ZeroTier One](https://www.zerotier.com/download/) sur l’ordinateur de la station au sol.
2. Rejoignez le même ID de réseau : sous Windows et macOS, depuis l’icône ZeroTier de la barre des tâches ou de la barre de menus (**Join New Network**) ; sous Linux, avec `sudo zerotier-cli join <network-id>`.
3. Autorisez-la dans votre contrôleur et notez l’adresse IP qu’elle obtient.

Dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/), réglez **IP ou hôte de destination** sur l’IP **ZeroTier** de la station au sol. La télémétrie et la vidéo passent désormais par le VPN.

> **Passer du Wi-Fi à la 4G**
>
> ZeroTier et Tailscale suivent le meilleur réseau disponible. Vous pouvez démarrer sur le Wi-Fi au terrain : la liaison passe sur le modem quand le Wi-Fi sort de portée, sans que les adresses changent.

## Référence des réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Activer le VPN** | **Non** | **Oui**, **Non** |  |
| **Services** | **ZeroTier** | **ZeroTier**, **Tailscale** | Désactivé tant que le VPN n’est pas activé. |
| **ID du réseau** (ZeroTier) | vide | ID de réseau ZeroTier à 16 caractères | Depuis votre propre contrôleur ZeroTier. |
| **Clé d'authentification** (Tailscale) | vide | `tskey-auth-…` |  |
| **Nom d'hôte (facultatif)** (Tailscale) | nom d’hôte du système | texte | Nom affiché dans la console d’administration Tailscale. |

## Dépannage

| Symptôme | Vérification |
| --- | --- |
| ZeroTier affiche **ACCESS_DENIED** | Autorisez le membre dans votre contrôleur ZeroTier. |
| Connecté, mais pas de télémétrie à la station au sol | La destination utilise encore l’IP du réseau local. Utilisez l’IP VPN de la station au sol, et autorisez l’UDP 14550 et 5600 dans son pare-feu. |
| *Aucune information VPN disponible* | Le VPN est désactivé ou le service ne tourne pas. Vérifiez **Activer le VPN** et les **Journaux des actions**. |
| La connexion web Tailscale affiche *No Authentication URL* | Utilisez plutôt l’onglet **Clé d'authentification**. |

Les interfaces apparaissent sur la page [Réseaux](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/networks/) sous le nom `zt…` (ZeroTier) ou `tailscale0`, marquées **VPN**.

Vous êtes toujours bloqué ? Consultez [VPN connecté mais drone injoignable](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/
