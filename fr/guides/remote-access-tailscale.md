# Accès à distance avec Tailscale

> Atteignez votre drone en LTE avec Tailscale et UAVcast-Pro, sans redirection de port : connexion par URL ou clé d’authentification, ordinateur ajouté comme GCS, et désactivation de l’expiration des clés.

Tailscale est un VPN basé sur WireGuard. Si votre équipe l’utilise déjà, c’est le moyen le plus rapide d’atteindre un drone en 4G : le drone et votre ordinateur portable rejoignent le même tailnet et communiquent entre eux via leurs adresses `100.x.y.z`.

Vous n’avez pas de tailnet ? Le VPN Fleet Manager, inclus dans votre licence, fait la même chose sans compte Tailscale : voir [Vol hors vue en 4G](https://docs.uavmatrix.com/fr/guides/bvlos-4g/) et [Intégrer une flotte de drones](https://docs.uavmatrix.com/fr/guides/fleet-onboarding/).

**Il vous faut :** UAVcast-Pro avec une connexion internet sur le drone (Wi-Fi ou modem), un compte Tailscale et le client Tailscale sur votre ordinateur portable.

## 1. Connecter le drone à Tailscale

1. Dans UAVcast-Pro, ouvrez **Réseau privé virtuel**.

2. Réglez **Activer le VPN** sur **Oui** et **Services** sur **Tailscale**.

3. Choisissez comment vous connecter :

   - **Connexion web** : appuyez sur **Générer l’URL de connexion**, puis sur **Authentifier cet appareil**, et connectez-vous avec votre compte Tailscale dans la page qui s’ouvre.
   - **Clé d’authentification** : créez une clé d’authentification dans la console d’administration Tailscale, collez-la dans **Clé d’authentification**, réglez si besoin **Nom d’hôte (facultatif)**, puis appuyez sur **Se connecter avec la clé d’authentification**. Utilisez cette méthode lorsque vous configurez des drones pour quelqu’un d’autre, ou plusieurs à la fois.

4. Attendez **Connecté**. Notez l’**Adresse IPv4** (100.x.y.z).

![Page Réseau privé virtuel avec Activer le VPN sur Oui, Services sur Tailscale, les onglets Fleet Manager, Connexion web et Clé d’authentification, et Informations VPN indiquant Non connecté](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Réseau privé virtuel avec Services sur Tailscale, avant la connexion du drone (Non connecté). Après la connexion, Informations VPN affiche les détails de la connexion.*

> **Désactivez l’expiration des clés pour les drones**
>
> Les clés des appareils Tailscale expirent : un drone dont la clé a expiré quitte le tailnet jusqu’à ce que quelqu’un le reconnecte. Le champ **Expiration** indique la date. Dans la console d’administration Tailscale, désactivez l’expiration des clés pour les drones que vous déployez.

## 2. Placer l’ordinateur portable sur le même tailnet

Installez Tailscale sur l’ordinateur portable et connectez-vous avec le même compte ou tailnet. Exécutez `tailscale status` : le drone doit figurer dans la liste. Ensuite :

```bash
ping <drone tailscale ip>
```

Ouvrez l’interface web du drone à l’adresse `http://<drone tailscale ip>/`.

## 3. Envoyer la télémétrie et la vidéo à l’ordinateur portable

1. Dans UAVcast-Pro, allez dans **Stations sol** et appuyez sur **Ajouter une destination**.
2. Dans **IP ou hôte de destination**, saisissez l’adresse Tailscale IPv4 de l’**ordinateur portable** (exécutez `tailscale ip -4` sur l’ordinateur portable).
3. Activez **Activer la télémétrie** et **Activer la vidéo**.
4. Autorisez l’UDP entrant 14550 et 5600 dans le pare-feu de l’ordinateur portable. Windows traite souvent l’adaptateur Tailscale comme un réseau public.

Ouvrez QGroundControl ou Mission Planner. La télémétrie arrive sur l’UDP 14550 et la vidéo sur l’UDP 5600.

## 4. Vérifier la qualité de la connexion

Le champ **Relais** sur la page **Réseau privé virtuel** indique si le trafic passe par un relais Tailscale. Un chemin relayé fonctionne, mais ajoute du délai. Certains opérateurs mobiles n’autorisent pas les connexions directes : testez donc avec l’opérateur avec lequel vous volez.

## Dépannage

- Impossible de faire un ping vers le drone : [VPN connecté mais drone injoignable](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/)
- Le ping fonctionne, pas de télémétrie : [Pas de télémétrie dans la station au sol](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/)
- Si le drone est appairé plus tard avec Fleet Manager et que vous choisissez **Remplacer le VPN existant par le réseau Fleet Manager**, il quitte votre tailnet et rejoint le réseau de l’organisation.

Source: https://docs.uavmatrix.com/fr/guides/remote-access-tailscale/
