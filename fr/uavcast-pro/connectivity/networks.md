# Réseaux

> Voyez toutes les interfaces réseau du drone et choisissez si le Wi-Fi ou le modem 4G/LTE transporte le trafic, pour que la liaison reste sur le réseau mobile quand vous sortez de la portée du Wi-Fi.

La page Réseaux affiche toutes les interfaces réseau du drone (Ethernet, Wi-Fi, modem, VPN) ainsi que celle qui sert de route par défaut. C’est aussi là que vous choisissez si le Wi-Fi ou le modem cellulaire est prioritaire lorsque les deux sont connectés. Ouvrez **Réseaux** dans la barre latérale.

![Page Réseaux avec les cartes de synthèse, Priorité réseau réglée sur Auto et le tableau des interfaces listant eth0 et wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Réseaux avec Auto (par défaut du système) actif et le Wi-Fi comme route par défaut.*

## Choisir la priorité réseau

Lorsque le Wi-Fi et le modem sont tous les deux connectés, Linux envoie le trafic par celui qui a la métrique de route la plus basse. **Priorité réseau** règle ces métriques à votre place :

| Option | À utiliser quand | Effet |
| --- | --- | --- |
| **Priorité au WiFi (mode intérieur)** | Sur l’établi ou à la maison, pour économiser les données mobiles. | Métrique Wi-Fi 100, métrique modem 600. |
| **Priorité au modem (mode extérieur)** | Avant chaque vol via le réseau mobile. | Métrique modem 100, métrique Wi-Fi 600. |
| **Auto (par défaut du système)** | Vous ne voulez pas que UAVcast-Pro modifie quoi que ce soit. | Les métriques propres à NetworkManager. |

> **Passez en priorité modem avant le décollage**
>
> Si le drone décolle en priorité Wi-Fi, la liaison reste sur le Wi-Fi jusqu’à ce que celui-ci soit perdu, puis elle doit basculer sur le modem en vol. Cela provoque une coupure de la télémétrie et de la vidéo. Sélectionnez **Priorité au modem (mode extérieur)** au sol.

Le changement s’applique aux connexions actives sans les redémarrer (*Application des modifications…*).

> **Connexions modifiées**
>
> La métrique Wi-Fi est réglée sur la connexion NetworkManager nommée `preconfigured`, c’est-à-dire le nom que Raspberry Pi Imager donne au Wi-Fi que vous saisissez lors de la gravure. Un Wi-Fi configuré autrement conserve sa propre métrique, et l’Ethernet n’est jamais modifié.

## Informations sur les interfaces

Les cartes de synthèse affichent **Interfaces actives**, **Passerelle par défaut** (et l’interface qu’elle emprunte) et **Nombre total d’interfaces**. **Interfaces réseau** liste chaque interface avec son **Nom**, son **Adresse IP**, sa **Passerelle**, son **État** (**Active**, **Inactive**, **VPN**), sa **Vitesse**, son **Type** et celle qui est **Par défaut**.

Noms d’interfaces courants :

| Nom | Ce que c’est |
| --- | --- |
| `eth0`, `end0` | Ethernet filaire |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Modem traditionnel |
| `usb0`, `eth1` | Modem HiLink |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/networks/
