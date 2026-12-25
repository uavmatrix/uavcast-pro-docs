# Glossaire

> Explications simples des termes des documentations UAVcast-Pro et Fleet Manager : MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Altitude au-dessus du sol (ici : au-dessus du point de décollage) et au-dessus du niveau moyen de la mer. UAVcast-Pro utilise ces termes depuis la v6.5.0, à la place de REL et MSL.

### APN (nom du point d'accès)

Le nom de la passerelle de l'opérateur par laquelle un modem cellulaire se connecte. UAVcast-Pro le détecte automatiquement lorsque **Nom du point d'accès (APN, facultatif)** est vide.

### ArduPilot

Firmware d'autopilote libre pour multicoptères, avions, VTOL, rovers et bateaux. UAVcast-Pro fonctionne avec ArduPilot et avec tout autre contrôleur de vol MAVLink, comme PX4. Ses boutons de mode de vol reprennent les noms de modes d'ArduPilot.

### Clé d'authentification

Une clé Tailscale qui connecte un appareil à un tailnet sans navigateur. Fleet Manager utilise les clés d'authentification pour placer les stations sol sur le réseau VPN de l'organisation.

### Débit

Le nombre de bits par seconde que produit l'encodeur vidéo. Il doit tenir dans la liaison montante de votre connexion, avec une marge.

### Caméra CSI

Une caméra branchée sur le connecteur à nappe du Raspberry Pi, comme le Camera Module 3.

### Destination

Dans UAVcast-Pro, une entrée de station sol sous **Stations sol** : une adresse IP avec un port de télémétrie et un port vidéo.

### Double flux

Diffusion de deux caméras vers la station sol en même temps, sur deux ports vidéo.

### Fleet Manager

Le tableau de bord web d'UAVmatrix pour surveiller et piloter plusieurs drones UAVcast-Pro dans une même organisation.

### GCS (station de contrôle au sol)

Le logiciel, et l'ordinateur sur lequel il tourne, que vous utilisez pour surveiller et commander le drone : QGroundControl, Mission Planner, MAVProxy.

### Failsafe GCS

Un réglage du contrôleur de vol qui fait agir le drone seul (retour, atterrissage, Loiter) lorsqu'il n'entend plus la station sol.

### GGA

Une phrase NMEA contenant votre position. Les casters VRS et les casters NTRIP à point de montage le plus proche en ont besoin pour calculer les corrections de votre position.

### H.264

Le format de compression vidéo qu'UAVcast-Pro envoie. Toutes les stations sol courantes savent le décoder.

### Heartbeat

Le message MAVLink qu'un contrôleur de vol envoie environ une fois par seconde pour signaler « je suis là ». *Pas de heartbeat* signifie que la liaison ne transporte aucun MAVLink lisible.

### Modem HiLink

Un modem USB doté d'un routeur intégré qui se connecte tout seul et apparaît sous Linux comme une carte réseau.

### Injecteur

Un écouteur UAVcast-Pro (HTTP, UDP ou série) qui transforme vos propres valeurs de capteurs en messages MAVLink `NAMED_VALUE_FLOAT`.

### Image clé

Une image vidéo complète à partir de laquelle le décodeur peut démarrer. Des images clés plus fréquentes permettent de récupérer plus vite après une perte de paquets. Réglé avec **Vitesse de rétablissement du flux**.

### MAVLink

Le protocole de messages entre les contrôleurs de vol et les stations sol.

### Point de montage

Un flux de corrections nommé sur un caster NTRIP, généralement lié à une station de base ou à un service VRS.

### MQTT

Le protocole de messages que les drones utilisent pour communiquer avec Fleet Manager, chiffré avec TLS sur le port 8883.

### NTRIP / serveur NTRIP

Un protocole, et le serveur qui le met en œuvre, pour diffuser les corrections GNSS par Internet.

### Code d'appairage

Le code à 8 chiffres qu'UAVcast-Pro affiche lorsque vous connectez un drone à Fleet Manager. Valable 5 minutes, une seule fois.

### Lecture seule (destination)

Une destination de station sol qui reçoit la télémétrie mais ne peut rien modifier sur le véhicule : les commandes, les changements de mode ainsi que les écritures de paramètres et de missions depuis cette station sont bloqués. Cela s'applique à partir d'UAVcast-Pro 6.5.3 ; sur les versions antérieures, Lecture seule ne bloque pas les écritures de paramètres.

### Lecture seule (utilisateur)

Un rôle d'utilisateur UAVcast-Pro qui peut consulter les pages mais ne peut pas modifier les réglages ni piloter le drone.

### RTCM3

Le format de messages standard des corrections GNSS.

### RTK, RTK float, RTK fixe

Positionnement cinématique temps réel avec corrections. Float est une solution approximative ; Fixe donne la solution au centimètre près.

### RTP / UDP

Le transport qu'UAVcast-Pro utilise pour la vidéo et la télémétrie : rapide, sans retransmission, ce qui garde la latence faible.

### SERIALx_PROTOCOL / SERIALx_BAUD

Paramètres ArduPilot qui définissent le protocole parlé par un port série (2 = MAVLink2) et sa vitesse.

### Affectation de flux

Dans Fleet Manager, une liaison qui envoie la vidéo et la télémétrie d'un drone vers une station sol, sur ses propres ports.

### sysid / compid

Identifiant de système MAVLink (quel véhicule) et identifiant de composant (quelle partie de celui-ci). Le contrôleur de vol a en général le sysid 1 et le compid 1.

### Tailnet

Un réseau privé Tailscale.

### Tailscale

Un VPN basé sur WireGuard. UAVcast-Pro peut rejoindre votre tailnet, ou le réseau de l'organisation Fleet Manager.

### UAVnet

Le contrôleur de réseau ZeroTier hébergé par UAVmatrix, à uavnet.uavmatrix.com. Il est en cours d'arrêt au profit du VPN Fleet Manager ; les utilisateurs actuels doivent passer à Fleet Manager.

### VRS (station de référence virtuelle)

Un service de corrections qui calcule les corrections pour votre position à partir d'un réseau de stations de base. Nécessite GGA en amont.

### ZeroTier

Un VPN pair à pair. UAVcast-Pro peut rejoindre votre propre réseau ZeroTier.

Source: https://docs.uavmatrix.com/fr/reference/glossary/
