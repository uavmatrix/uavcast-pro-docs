# Réseau et VPN

> Activez le VPN WireGuard privé de votre organisation dans Fleet Manager, connectez drones et ordinateurs des stations au sol, et gérez la table des appareils.

Chaque organisation peut disposer de son propre VPN privé : un réseau maillé WireGuard entre vos drones et vos stations au sol, géré par Fleet Manager. Chaque appareil y reçoit une adresse fixe `100.x.y.z` et peut joindre les autres directement, qu’il soit en 4G, en Wi-Fi ou par satellite, sans redirection de port ni adresse IP publique.

Fleet Manager utilise ce réseau pour acheminer les [affectations de flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/) : vidéo et MAVLink, depuis un drone jusqu’aux ordinateurs sur lesquels les pilotes lancent QGroundControl ou Mission Planner.

Tout cela se trouve dans **Réseau** (barre latérale **Gestion de flotte → Réseau**).

## Quand ai-je besoin du VPN ?

Le VPN est **facultatif** : Fleet Manager affiche, cartographie et commande les drones sans lui, par la connexion chiffrée propre au drone. Activez-le si vous voulez que les flux atteignent les stations au sol.

| VPN recommandé | VPN non nécessaire |
| --- | --- |
| Drone et station au sol sur des réseaux différents (4G, sites distants) | Drone et station au sol sur le même Wi-Fi local |
| Vous voulez diffuser la vidéo et la télémétrie directement | Vous utilisez une liaison de télémétrie USB ou série directe |
| Vous avez besoin de liaisons chiffrées entre sites | Vous faites des essais dans un environnement contrôlé |
| Vous opérez sur plusieurs sites |  |

## Activer le VPN

Réservé aux propriétaires et aux administrateurs.

1. Ouvrez **Réseau**. Si le VPN est désactivé, la page affiche **Activer le réseau VPN** avec ce qu’il apporte : connexions sécurisées basées sur WireGuard, diffusion de la vidéo et de la télémétrie à faible latence, et fonctionnement sur n’importe quel réseau.
2. Sélectionnez **Activer le réseau VPN**.

![Page Réseau avec la carte Activer le réseau VPN pour une organisation sans VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Page Réseau avant l’activation du VPN, avec les trois avantages et le bouton Activer le réseau VPN.*

Une fois le VPN activé, la page affiche quatre compteurs (**Total des appareils**, **En ligne**, **Drones**, **Stations sol**) et trois onglets : **Appareils**, **Affectations des flux** et **Paramètres**.

![Page Réseau, onglet Appareils, avec les compteurs d’état et le tableau des appareils connectés](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Réseau → Appareils pour un grand opérateur : Total des appareils 51, En ligne 39, Drones 44, Stations sol 7, et le tableau Appareils connectés.*

## Mettre les drones sur le VPN

Les drones n’ont jamais besoin d’une commande manuelle. Il y a deux façons de procéder :

- **Pendant l’appairage.** Si le VPN est activé avant l’appairage, l’étape **Connexion VPN** de l’assistant connecte le drone. Voir [Ajouter votre premier drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/).
- **Envoyer au drone.** Pour les drones appairés avant l’activation du VPN, la carte **Envoyer au drone** de l’onglet **Appareils** liste chaque drone qui n’est pas sur votre réseau. Sélectionnez **Connecter** à côté d’un drone pour lui envoyer les réglages VPN. Le drone doit être en ligne.

Si un drone est déjà sur un autre réseau Tailscale, il porte un badge **VPN existant**. **Connecter** demande alors une confirmation (**Connexion VPN existante détectée**), et **Remplacer et connecter** le déplace vers le réseau de votre organisation.

Le drone apparaît dans **Appareils connectés** avec le type **UAV** et son adresse VPN, et sa page reçoit un bouton **Ouvrir via VPN**.

## Mettre les stations au sol sur le VPN

Les stations au sol rejoignent le réseau avec une seule commande Tailscale depuis **Connecter un appareil**. Suivez [Connecter une station au sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/).

## Appareils connectés

Le tableau liste chaque appareil du réseau :

| Colonne | Affiche |
| --- | --- |
| **État** | En ligne ou hors ligne sur le VPN |
| **Appareil** | Nom et nom d’hôte |
| **Type** | **UAV**, **GCS** ou **Inconnu**. Les appareils inconnus ont un bouton **Configurer**. |
| **Adresse IP** | L’adresse VPN de l’appareil (`100.x.y.z`) |
| **Dernier contact** | Dernière présence de l’appareil sur le réseau |

Sélectionnez **Synchroniser** pour actualiser la liste depuis le serveur VPN. Le menu d’actions de chaque ligne propose :

- **Renommer** : un nom lisible, par exemple « Ordinateur de terrain – Équipe Nord ».
- **Changer le type** : basculez entre **UAV**, **GCS** et **Inconnu**. Pour un UAV, choisissez quel drone appairé il représente.
- **Retirer l’appareil** : retire l’appareil du réseau. Pour un drone, Fleet Manager lui demande de quitter le VPN, et ses affectations de flux sont supprimées.

### Configurer un appareil inconnu

Les nouvelles stations au sol apparaissent comme **Inconnu**, et une bannière compte les appareils à configurer. Sélectionnez **Configurer** et répondez à **De quel type d’appareil s’agit-il ?**

- **Station de contrôle au sol (GCS)** : un ordinateur qui fait tourner QGroundControl, Mission Planner ou un logiciel similaire. Il assure la **réception** de la vidéo et de la télémétrie et devient disponible pour les affectations de flux.
- **Drone / UAV** : un drone équipé d’UAVcast-Pro. Choisissez quel drone appairé c’est, pour pouvoir gérer sa diffusion.

Sélectionnez **Continuer**, puis **Terminer la configuration**.

## Onglet Paramètres

**Zone de danger → Supprimer le réseau** supprime définitivement le réseau VPN, tous les appareils connectés, toutes les clés d’authentification et toutes les affectations de flux. Les appareils quittent le réseau, et il faudrait reconnecter chaque station au sol et chaque drone.

Supprimer le réseau désactive aussi le VPN pour l’organisation, et les drones en ligne reçoivent l’instruction de quitter le VPN. La page Réseau affiche alors de nouveau **Activer le réseau VPN**, ce qui crée un réseau neuf et vide. Il n’existe pas d’interrupteur séparé pour désactiver le VPN : **Supprimer le réseau** est la seule façon de le faire.

## Exigences réseau

| Appareil | Flux sortant nécessaire |
| --- | --- |
| Drone (connexion à Fleet Manager) | HTTPS (TCP 443) vers `fleet-manager.uavmatrix.com`, TCP 8883 pour MQTT sur TLS |
| Drone et station au sol (VPN) | HTTPS (TCP 443) vers `vpn-connect.uavmatrix.com`, ainsi que UDP pour WireGuard. Tailscale utilise UDP 41641 par défaut. |

La plupart des réseaux mobiles et de bureau l’autorisent. Si les appareils rejoignent le VPN mais ne peuvent pas se joindre, voir [VPN connecté mais drone injoignable](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/).

Lorsque deux appareils ne peuvent pas se joindre directement en UDP, leur trafic passe par les serveurs relais publics DERP de Tailscale, en HTTPS (TCP 443). Il reste chiffré de bout en bout, mais le relais ajoute un délai : autorisez donc l’UDP sortant chaque fois que c’est possible.

Source: https://docs.uavmatrix.com/fr/fleet-manager/network/
