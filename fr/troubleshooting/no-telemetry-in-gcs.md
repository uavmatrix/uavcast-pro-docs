# Pas de télémétrie dans QGroundControl ou Mission Planner

> Contrôleur de vol connecté dans UAVcast-Pro, mais QGroundControl ou Mission Planner attend toujours ? Vérifiez Activer la télémétrie, l’IP, l’UDP 14550 et le VPN.

UAVcast-Pro affiche le contrôleur de vol comme **Connecté**, mais QGroundControl indique *Waiting for vehicle connection* et Mission Planner expire avec *No heartbeat packets received*. Le drone entend le contrôleur de vol ; la télémétrie n’arrive simplement pas jusqu’à votre station sol.

Si UAVcast-Pro lui-même affiche **Pas de heartbeat**, réglez d’abord ce point : [Pas de heartbeat MAVLink depuis le contrôleur de vol](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/).

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Station sol sur Aucune configurée ou Pas d’envoi, au tableau de bord | Pas de destination, ou Activer la télémétrie est désactivé | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Le tableau de bord indique Envoi vers …, mais la GCS ne voit rien | Mauvaise IP, pare-feu, ou la GCS écoute sur un autre port | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Fonctionnait en Wi-Fi, mais rien en 4G | La destination est une IP locale et non l’IP du VPN | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Connexion en TCP 5760 utilisée avant, arrêtée après une mise à jour | Le TCP 5760 a été fermé en v6.5.0 | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/#check-4) |
| La télémétrie s’affiche, mais les commandes et les changements de mode ne font rien | Lecture seule est activée pour cette destination | [Contrôle 5](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Vérification 1 : la télémétrie est-elle envoyée ?

1. Ouvrez le **Tableau de bord** et lisez la ligne **Station sol** dans la carte d’état.

   - **Aucune configurée** : il n’y a aucune destination. Ajoutez-en une à l’étape 2.
   - **Pas d’envoi** : une destination existe, mais rien ne part.
   - **Envoi vers … · n paquets/s** : la télémétrie quitte le drone. Passez à la vérification 2.

2. Allez dans **Stations sol**. Appuyez sur **Ajouter une destination** si la liste est vide.

3. Sur la carte de votre ordinateur, activez **Activer le point de terminaison** et **Activer la télémétrie**. La vidéo et la télémétrie sont toutes deux désactivées sur une nouvelle destination.

4. Saisissez l’adresse IPv4 de l’ordinateur dans **IP ou hôte de destination**, et laissez **Port de télémétrie** à `14550`.

![Section télémétrie d’une destination avec Activer la télémétrie activé et Lecture seule désactivée](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Stations sol : une destination avec Activer la télémétrie activé.*

> **Les adresses invalides sont ignorées**
>
> UAVcast-Pro n’accepte que les adresses IPv4 comme `192.168.1.10`. Si vous essayez d’enregistrer un nom d’hôte, vous obtenez *Saisissez une adresse IPv4 valide, par exemple 192.168.1.10.* Une adresse absente ou invalide est laissée de côté par le routeur de télémétrie, et la **Vérification de la connexion** de la page **Contrôleur de vol** la signale.

## Vérification 2 : la station sol doit écouter

UAVcast-Pro envoie du MAVLink en UDP à l’adresse et au port que vous avez réglés. La station sol doit écouter sur ce port.

- **QGroundControl** écoute sur l’UDP 14550 par défaut. Si vous avez modifié le **Port de télémétrie**, ajoutez une liaison UDP sur le même port dans **Application Settings → Comm Links**.
- **Mission Planner** : choisissez **UDP** dans la liste de connexion en haut à droite, appuyez sur **Connect** et acceptez le port `14550`.
- Un seul programme peut écouter un port à la fois. Fermez MAVProxy, un second QGroundControl ou tout autre outil susceptible d’occuper le 14550.
- Autorisez l’UDP entrant 14550 dans le pare-feu. Les commandes sont dans [Pas de vidéo, vérification 3](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-3).

## Vérification 3 : utiliser l’adresse VPN en cellulaire

En 4G, le drone ne peut pas joindre une adresse locale comme `192.168.1.20`. Mettez l’adresse VPN de votre ordinateur (votre propre réseau Tailscale ou ZeroTier) dans **IP ou hôte de destination**.

Depuis l’ordinateur, faites un ping sur l’adresse VPN du drone. Si le ping échoue, le VPN est en cause : voir [VPN connecté, mais le drone est injoignable](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/).

## Vérification 4 : le TCP 5760 ne fonctionne plus

Depuis la v6.5.0, le routeur de télémétrie n’accepte plus les connexions TCP sur le port 5760 : seules les stations sol que vous ajoutez et activez reçoivent des données. Si vous connectiez Mission Planner en TCP 5760, ajoutez votre ordinateur comme destination et connectez-vous en UDP à la place.

## Vérification 5 : les commandes sont ignorées

Si la télémétrie s’affiche, mais que l’armement, les changements de mode ou les envois de missions ne font rien, vérifiez **Lecture seule** sur cette destination. Lecture seule bloque tout ce qui modifie le véhicule (commandes, changements de mode, écritures de paramètres et de missions) : la station sol ne peut donc qu’observer. Cela s’applique à partir d’UAVcast-Pro 6.5.3 ; sur les versions antérieures, Lecture seule ne bloque pas les écritures de paramètres. Certaines stations sol affichent des avertissements dans ce mode, car certaines de leurs requêtes restent sans réponse.

## Toujours rien ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Gestionnaire Mavlink** sélectionné, et envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Précisez quelle station sol vous utilisez et son adresse IP.

Voir aussi : [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) · [Ports et protocoles](https://docs.uavmatrix.com/fr/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/
