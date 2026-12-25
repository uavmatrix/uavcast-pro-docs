# VPN

> Placez votre drone et votre station au sol sur un même réseau privé avec le VPN Fleet Manager, ou votre propre réseau Tailscale ou ZeroTier, pour que la télémétrie et la vidéo passent par la 4G/LTE.

Sur 4G/LTE, le drone reçoit une adresse de l’opérateur mobile, et votre station au sol ne peut pas l’atteindre. Un VPN règle ce problème : le drone et la station au sol rejoignent le même réseau privé et y reçoivent des adresses fixes, où qu’ils se trouvent et quel que soit le réseau utilisé. Ouvrez **Réseau privé virtuel** dans la barre latérale.

Le plus rapide est le **VPN Fleet Manager**, inclus avec votre licence UAVcast-Pro. Si vous utilisez déjà votre propre tailnet Tailscale ou réseau ZeroTier, UAVcast-Pro peut plutôt rejoindre celui-ci.

![Page Réseau privé virtuel avec VPN activé, Tailscale sélectionné, l’onglet Fleet Manager, et Informations VPN affichant Non connecté](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Réseau privé virtuel avec Tailscale sélectionné sur un drone pas encore associé ni connecté.*

## Lequel utiliser ?

|  | VPN Fleet Manager | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Compte | Votre organisation Fleet Manager (inclus avec votre licence) | Votre propre compte Tailscale | Votre propre réseau ZeroTier (géré par vous) |
| Mise en place sur le drone | Un clic pendant ou après l’association | Connexion par lien de navigateur ou clé d’authentification | Coller un ID de réseau |
| Stations sol | Ajoutées depuis la page **Réseau** de Fleet Manager, flux configurés avec les liaisons de flux | Rejoignent votre tailnet | Rejoignent votre réseau |
| Idéal pour | La plupart des opérateurs, et toutes les flottes | Équipes déjà sur Tailscale | Équipes déjà sur ZeroTier |

Par cette page, le drone ne peut être connecté qu’à un seul VPN à la fois.

> **UAVnet est en cours d’arrêt**
>
> UAVnet, le contrôleur ZeroTier hébergé par UAVmatrix sur uavnet.uavmatrix.com, est en cours d’arrêt au profit de Fleet Manager. Si vos drones utilisent un réseau UAVnet, passez-les sur le VPN Fleet Manager. Le bouton **Ouvrir le contrôleur UAVNet** de cette page ouvre UAVnet.

## VPN Fleet Manager

Le VPN Fleet Manager est le réseau privé de votre organisation, géré par Fleet Manager sur le client Tailscale. Vous n’avez pas besoin de compte Tailscale.

1. Dans Fleet Manager, ouvrez **Réseau** et sélectionnez **Activer le réseau VPN** si ce n’est pas encore le cas. Voir [Réseau et VPN](https://docs.uavmatrix.com/fr/fleet-manager/network/).
2. [Associez le drone](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/) et laissez cochée l’option **Activer le VPN pour ce drone** dans l’assistant d’association. Un drone déjà associé rejoint le réseau depuis l’onglet **Fleet Manager** de cette page (voir ci-dessous), ou avec **Envoyer au drone** sur la page **Réseau** de Fleet Manager.
3. Ajoutez chaque station au sol au réseau depuis la page **Réseau** de Fleet Manager : [Connecter une station au sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).
4. Envoyez les flux vers elle avec une [liaison de flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/). Fleet Manager ajoute la destination pour vous sur la page [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) du drone.

La configuration pas à pas d’un vol via 4G est décrite dans [Voler hors vue (BVLOS) via 4G](https://docs.uavmatrix.com/fr/guides/bvlos-4g/).

## Tailscale

Utilisez cette section pour votre propre tailnet, ou pour le VPN Fleet Manager sur un drone déjà associé. UAVcast-Pro installe Tailscale. Choisissez comment le drone se connecte dans l’un des trois onglets.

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

**Fleet Manager**

Si le drone est [associé à Fleet Manager](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/) et que votre organisation a activé le VPN, sélectionnez **Se connecter au VPN Fleet Manager**. La connexion peut prendre jusqu’à 30 secondes. L’état affiche alors **Connecté à Fleet Manager**.

Pas encore associé ? L’onglet affiche **Non associé à Fleet Manager** et propose **Aller à l'association Fleet Manager**.

Installez Tailscale sur la station au sol, connectez-vous au même tailnet et utilisez son adresse IP Tailscale (`100.x.y.z`) comme destination dans Stations sol.

Une fois connecté, **Désactiver l'interface** coupe l’interface Tailscale sans déconnexion, **Activer l'interface** la rétablit, et **Déconnexion** retire l’appareil du tailnet.

> **Le VPN Fleet Manager remplace votre propre connexion Tailscale**
>
> Le VPN Fleet Manager fonctionne sur Tailscale, avec le serveur de connexion propre à Fleet Manager. S’y connecter déconnecte le drone de votre propre tailnet. Si votre session SSH passe par ce tailnet, elle est coupée. Effectuez cette opération depuis le réseau local.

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
