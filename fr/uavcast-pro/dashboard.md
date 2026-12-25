# Tableau de bord

> Consultez le tableau de bord d’UAVcast-Pro pour vérifier le contrôleur de vol, le GPS, la batterie, la liaison avec la station sol, le modem, le VPN, le RTK, la vidéo, l’alimentation, la température et le bridage du Raspberry Pi.

Le tableau de bord est la check-list de pré-vol de l’ordinateur compagnon. Une carte d’état indique si le contrôleur de vol, le GPS, la batterie, la liaison avec la station sol, le modem, le VPN, le RTK, la vidéo et l’alimentation sont en bon état, avec un résumé comme *Tous les systèmes sont normaux* ou *2 problèmes*. En dessous, vous trouvez les informations système, le trafic réseau, la mémoire et le stockage. Ouvrez **Tableau de bord** dans la barre latérale.

![Tableau de bord d'UAVcast-Pro avec la carte d'état affichant 2 problèmes, les informations système avec la température et le graphique du trafic réseau](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Tableau de bord sur un banc d’essai : deux problèmes (pas de fix GPS, VPN non connecté), informations système et trafic réseau.*

## Carte d’état

La carte comporte trois groupes. Chaque ligne a un voyant coloré : vert pour bon, orange pour avertissement, rouge pour problème.

| Ligne | Exemples de valeurs | Que faire si ce n’est pas vert |
| --- | --- | --- |
| **Contrôleur de vol** | *Armé*, *Désarmé*, *Liaison arrêtée*, *Connexion en cours...* | Voir [Contrôleur de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/). |
| **GPS** | *Fix 3D · 14 satellites*, *RTK fixed*, *Pas de fix*, *Pas de GPS* | Attendez un fix en extérieur, ou vérifiez le câblage du GPS. |
| **Batterie** | tension et pourcentage | Chargez-la, ou vérifiez la configuration du moniteur de batterie du contrôleur de vol. |
| **Station sol** | *Envoi vers 2 · 16 paquets/s*, *Pas d'envoi*, *1 configurée · en attente du contrôleur de vol*, *Aucune configurée* | Voir [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/). |
| **Réseau mobile** | opérateur et signal, *Aucun modem détecté* | Voir [Modem cellulaire](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Connecté*, *Non connecté*, *Désactivé* | Voir [VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/). |
| **Corrections RTK** | *Connexion en cours...*, *Erreur - vérifiez les réglages*, *Désactivé* | Voir [NTRIP / RTK](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Vidéo** | *En service*, *Arrêté*, *Désactivé* | Voir [Caméra](https://docs.uavmatrix.com/fr/uavcast-pro/camera/). |
| **DNS dynamique** | *En service*, *Désactivé* | Voir [DNS dynamique](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/dynamic-dns/). |
| **Alimentation** | *Stable*, *Tension trop basse - utilisez une alimentation plus puissante*, *Ralenti (chaleur ou alimentation)*, *La tension a chuté depuis le démarrage* | Voir [Alimentation](https://docs.uavmatrix.com/fr/uavcast-pro/dashboard/#power-and-temperature). |

*Échec du service - redémarrage en cours* sur une ligne signifie que le service a planté et qu’il redémarre automatiquement. Si le message persiste, téléchargez les journaux depuis **Application → Journalisation**.

## Alimentation et température

Sur un Raspberry Pi, **Informations système** affiche **Alimentation**, le **Bridage du CPU** et la **Température** :

- **Tension trop basse - utilisez une alimentation plus puissante** : le Pi est actuellement en sous-tension. Cela provoque des réinitialisations USB, et le modem ou le contrôleur de vol peut alors décrocher. Corrigez l’alimentation avant de voler.
- **La tension a chuté depuis le démarrage** : c’est arrivé à un moment depuis le démarrage. Souvent causé par les pics d’émission du modem.
- **Ralenti (chaleur ou alimentation)** : le CPU est bridé. L’encodage vidéo en souffre en premier. Ajoutez un dissipateur ou une ventilation, ou corrigez l’alimentation.

La barre de température devient rouge à mesure que le Pi approche de son seuil de bridage.

## Autres cartes

| Carte | Affiche |
| --- | --- |
| **Informations système** | **Système d’exploitation**, **Matériel** (CPU et cœurs), **Durée d’activité**, **Alimentation** et **Température**. |
| **Trafic réseau** | Totaux et débits reçus et émis par interface. Choisissez entre les **50 derniers** et les **1000 derniers** échantillons. Pratique pour vérifier la consommation vidéo du modem. |
| **Utilisation de la mémoire** | **Total**, **Utilisé** et **Libre**. Les données sont collectées toutes les 10 secondes. |
| **Stockage** | **Total**, **Utilisé** et **Libre** par partition. |

Les graphiques ont besoin de quelques minutes de données après le démarrage avant d’afficher quoi que ce soit.

## Visite guidée

La première fois que vous ouvrez l’interface web, une visite vous propose de parcourir les pages principales. Vous pouvez **Passer la visite** ou choisir **Ne plus afficher**. Relancez-la depuis **Application → Paramètres → Visite guidée**.

Pour les problèmes d’alimentation en détail : [Sous-tension et bridage](https://docs.uavmatrix.com/fr/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/dashboard/
