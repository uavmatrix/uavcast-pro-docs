# Détails du drone

> La page d’un drone dans Fleet Manager affiche la télémétrie en direct et l’état de l’ordinateur compagnon, un terminal SSH et le journal MAVLink, avec redémarrage et retrait.

Chaque drone a sa propre page. Ouvrez-la avec **Détails** sur la carte de la [flotte](https://docs.uavmatrix.com/fr/fleet-manager/fleet/), depuis le tableau de bord, ou avec **Voir le drone** à la fin de l’appairage.

L’en-tête affiche le nom, un badge d’état en direct, **Réappairage requis** si nécessaire, l’organisation, l’**ID** de l’appareil et la **Dernière activité**. Les propriétaires et les administrateurs ont aussi **Renommer** et **Retirer**.

La page compte quatre onglets : **Vue d’ensemble**, **Terminal**, **Journaux** et **Actions**.

## Vue d’ensemble

Données en direct, envoyées au navigateur dès leur réception.

![Onglet Vue d’ensemble des détails du drone avec la carte Application UAVcast et la carte MAVLink / Contrôleur de vol](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Onglet Vue d’ensemble d’un VTOL armé en AUTO : carte Application UAVcast avec Temp. CPU, CPU, Mémoire et Disque, et carte MAVLink / Contrôleur de vol avec batterie, GPS, altitude et cap.*

**Application UAVcast** décrit l’ordinateur compagnon : état de la connexion (**Connecté**, **En attente de données...** ou **Connexion...**), **Nom d’hôte**, **Durée d’activité**, **Temp. CPU**, **CPU**, utilisation de la **Mémoire** et du **Disque**, les services UAVcast-Pro et leur état, ainsi que les adresses réseau du drone (LAN et VPN). Elle comporte aussi les boutons pour [ouvrir UAVcast-Pro à distance](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-uavcast/) : **Ouvrir via proxy** et, lorsque le drone est sur le VPN, **Ouvrir via VPN**.

**MAVLink / Contrôleur de vol** affiche ce que remonte le contrôleur de vol : **ARMÉ** ou **DÉSARMÉ**, les indicateurs **FAILSAFE** et **Sécurité GCS**, **Batterie**, **GPS** (satellites et fixation GPS), **Altitude** et **Cap**.

> **Surveillez la température du CPU par forte chaleur**
>
> Un Raspberry Pi qui chauffe ralentit, et la vidéo est la première à en souffrir. Si **Temp. CPU** grimpe pendant un vol, voir [Sous-tension et limitation de performances](https://docs.uavmatrix.com/fr/troubleshooting/undervoltage-and-throttling/).

### Stations sol connectées

Sous les cartes, **Stations sol connectées** liste les stations sol qui reçoivent les flux de ce drone, avec les interrupteurs **Vidéo** et **Télémétrie** et les boutons **Pause** / **Reprendre**. **Ajouter une GCS** (propriétaires et administrateurs) associe une autre station sol à ce drone. Cela crée la même affectation de flux que **Réseau → Affectations des flux**, avec les prochains ports libres sur cette station sol, et envoie la nouvelle destination au drone. Voir [Affectations des flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/).

## Terminal

Une session SSH dans le navigateur vers l’ordinateur compagnon, par la connexion chiffrée de Fleet Manager. Aucune redirection de port ni VPN n’est nécessaire. Réservé aux propriétaires et aux administrateurs. Le drone doit être en ligne.

Sélectionnez **Connecter** pour ouvrir un shell. Les boutons de commandes rapides lancent à votre place les vérifications courantes : `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` et `ps aux`. **Déconnecter** ferme la session.

![Onglet Terminal avec une session SSH affichant la sortie de df -h et les boutons de commandes rapides](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Onglet Terminal connecté à un drone sur le terrain, après l’exécution de la commande rapide df -h.*

> **Il s’agit d’un shell en direct sur l’aéronef**
>
> Le terminal est un vrai shell sur l’ordinateur compagnon. Redémarrer des services ou le réseau pendant que le drone est en l’air peut couper la télémétrie et la vidéo. Utilisez-le au sol, sauf si vous savez ce que fait une commande.

## Journaux

Une vue en direct des messages de télémétrie et de heartbeat que le drone envoie à Fleet Manager, avec les filtres **Télémétrie** et **Heartbeat**, **Défilement auto**, **Pause** et effacer. **Télécharger les journaux** enregistre ce qui est affiché dans un fichier texte (`mavlink-log-<id>-<time>.txt`), utile à envoyer par e-mail au support avec votre numéro de ticket (les tickets n’acceptent qu’une image).

Il s’agit d’un journal en direct, et non d’une archive des journaux de vol. Fleet Manager conserve la télémétrie pour l’[historique des vols](https://docs.uavmatrix.com/fr/fleet-manager/map/flight-history/), mais ne stocke ni n’exporte les fichiers DataFlash ou `.tlog`. Ceux-ci restent sur le contrôleur de vol et dans votre logiciel de station sol.

![Onglet Journaux avec une liste défilante de messages de télémétrie et de heartbeat et les interrupteurs Télémétrie, Heartbeat et Défilement auto](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Onglet Journaux diffusant des entrées TELEMETRY et HEARTBEAT, avec Télémétrie, Heartbeat et Défilement auto activés.*

## Actions

**Actions système** comporte **Redémarrer** (redémarre l’ordinateur compagnon) et **Éteindre** (éteint l’ordinateur compagnon). Les deux exigent que le drone soit en ligne. Pour confirmer, vous saisissez le nom de l’action.

Ces actions ne touchent que l’ordinateur compagnon, pas le contrôleur de vol. Un arrêt ne peut pas être annulé à distance : quelqu’un doit couper puis rétablir l’alimentation du drone.

![Onglet Actions avec la carte Actions système et les boutons Redémarrer et Éteindre](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Onglet Actions avec la boîte de confirmation du redémarrage ouverte, qui demande de saisir reboot pour confirmer.*

## Renommer

Sélectionnez **Renommer**, saisissez le nouveau nom dans **Modifier le drone** et enregistrez. Le nom se synchronise avec UAVcast-Pro lorsque le drone est en ligne.

## Retirer

**Retirer** supprime le drone de l’organisation et le désappaire. Voir [Réappairer, retirer ou transférer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/fr/fleet-manager/fleet/uav-details/
