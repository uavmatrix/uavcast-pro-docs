# Connexions

> Connectez MavCraft GCS par USB, UDP ou TCP, ou à un drone UAVcast en 4G ou 5G avec son ID de connexion. Ajoutez des véhicules, enregistrez des flottes et essayez la démo.

Ouvrez le panneau **Connexions** en cliquant sur la pastille de liaison dans la barre supérieure. Il indique à quoi vous êtes connecté, et c’est là que vous vous connectez, que vous ajoutez des véhicules et que vous essayez la démo.

![Le panneau Connexions, connecté à une liaison UDP](https://docs.uavmatrix.com/fr/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Deux façons de se connecter

La section **Connexion** a deux onglets :

- **Local :** un véhicule à proximité, par USB, par radio de télémétrie, par Wi-Fi ou par un port réseau de cet ordinateur.
- **UAVcast 4G/5G :** un drone qui fait tourner UAVcast-Pro, n’importe où sur Internet, en 4G ou en 5G, sans redirection de port ni VPN.

## Connecter une liaison locale

![Le panneau Connexion sur l’onglet Local : un bouton Trouver le véhicule, la case Se connecter au démarrage, et les choix de connexion manuelle Série, UDP et TCP avec un port d’écoute et un bouton Connecter](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Ouvrez **Connexions** et restez sur l’onglet **Local**.

2. Cliquez sur **Trouver le véhicule**. MavCraft cherche un véhicule sur l’UDP 14550, sur le TCP 5760 et sur les autopilotes USB ou les radios de télémétrie. Activez **Se connecter au démarrage** si vous voulez que cela se fasse à chaque ouverture de l’application.

3. Ou choisissez une liaison sous **Récents**, ou ouvrez **Connexion manuelle** et choisissez le type :

   - **Série :** choisissez le port et le débit en bauds (de 9600 à 921600).
   - **UDP :** le port d’écoute (14550 est le plus courant).
   - **TCP :** l’hôte et le port. Le simulateur écoute sur le TCP 5760.

## Connecter un drone UAVcast (4G/5G)

D’abord, sur le drone :

![La page Stations sol d’UAVcast-Pro : l’interrupteur Liaison directe est activé, et la case ID de connexion a un bouton Copier](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Dans UAVcast-Pro, ouvrez **Stations sol**.
2. Activez **Liaison directe**, et copiez l’**ID de connexion** du drone. Il compte 64 caractères, avec les chiffres de 0 à 9 et les lettres de a à f.

Puis, dans MavCraft :

![Le panneau de liaison avec l’onglet UAVcast 4G/5G sélectionné : une case ID de connexion, un champ Nom, un bouton Ajouter un véhicule grisé, et le lien Afficher l'ID de connexion de cet ordinateur](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Ouvrez **Connexions** et choisissez l’onglet **UAVcast 4G/5G**.
2. Collez l’ID de connexion. Donnez un nom au drone si vous le souhaitez, puis choisissez **Connecter**.
3. MavCraft affiche **En attente d'approbation** et un code d’approbation. Dans UAVcast-Pro, sous **Stations sol › Liaison directe**, saisissez ce code à la demande et autorisez-la.

![La demande d’approbation d’UAVcast-Pro : une demande de MavCraft veut se connecter, avec six cases pour le code à 6 chiffres, et les boutons Refuser, Autoriser en affichage seul et Autoriser](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Une fois autorisée, la télémétrie et la vidéo démarrent toutes seules. La pastille indique si le chemin est **Direct** ou **Relais**. Un relais n’est utilisé que lorsqu’un chemin direct est bloqué, et la liaison reste chiffrée dans les deux cas.

Si vous avez besoin d’un code, vous pouvez aussi copier l’ID de connexion de cet ordinateur avec **Afficher l'ID de connexion de cet ordinateur**. N’autorisez qu’une demande qui affiche le code attendu, car les noms peuvent être falsifiés.

> **remarque**
>
> Pour activer la liaison directe sur le drone, il faut un compte administrateur dans UAVcast-Pro. Sur un drone qui n’en a pas, la liaison reste désactivée.

## Ajouter un véhicule

Cliquez sur **Ajouter un véhicule** pour piloter plusieurs véhicules à la fois. Les véhicules déjà connectés restent connectés. Le nouveau rejoint la flotte tout seul, sur sa propre liaison : un ID de connexion dans l’onglet UAVcast, ou un port UDP, une adresse TCP ou un port USB dans l’onglet Local.

Chaque véhicule a besoin de sa propre liaison. Si deux véhicules partagent un ID système, MavCraft propose de donner un nouvel ID à l’un d’eux, ce qui redémarre l’autopilote de ce drone. Le drone doit d’abord être désarmé.

## La carte d’état

![La carte d’état pendant la connexion : un libellé Connecté avec un bouton Déconnecter, un bouton d’enregistrement et Ajouter un véhicule, et une ligne de liaison UDP avec son menu ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

La carte d’état, en haut, indique combien de liaisons sont ouvertes et combien de véhicules sont OK, en attente ou perdus. Chaque liaison occupe une ligne :

- **Filtrer les véhicules** trouve un véhicule par son nom ou par sa liaison.
- Le menu **⋯** d’une ligne regroupe les actions de cette liaison, comme copier l’ID de connexion ou fermer la liaison.
- **Double-cliquez** sur un nom pour le renommer.
- **Tout déconnecter** ferme toutes les liaisons.

## Flottes enregistrées

![La section Flottes enregistrées avec une flotte nommée Équipe de relevé, trois liaisons, et des boutons pour l’enregistrer dans un fichier, la supprimer et l’ouvrir, et Ouvrir le fichier de flotte](https://docs.uavmatrix.com/fr/img/mavcraft/settings/link-fleets.webp)

**Flottes enregistrées** garde un ensemble de liaisons sous un seul nom, pour ouvrir plusieurs véhicules ensemble. Connectez vos drones, puis appuyez sur le bouton d’enregistrement à côté de **Ajouter un véhicule**. Cliquez sur **Ouvrir** pour vous reconnecter à tous, ou enregistrez la flotte dans un fichier et ouvrez-le sur un autre ordinateur.

## Votre position

![La section Votre position : source GPS sur série/USB, port série, débit 9600, Pas encore de position GPS, et Position perdue après 3 secondes](https://docs.uavmatrix.com/fr/img/mavcraft/settings/link-position.webp)

Indique à MavCraft où **vous** êtes. Les fonctions Suivez-moi et les antennes de suivi en ont besoin. Choisissez une **Source** :

- **GPS sur série/USB :** un récepteur GPS branché sur cet ordinateur.
- **NMEA par TCP** ou **UDP :** une application de téléphone qui partage son GPS par Wi-Fi.
- **Position de cet ordinateur :** pratique, mais souvent précise à quelques dizaines de mètres près.

**Position perdue après** est le délai pendant lequel le suivi attend une nouvelle position avant que le véhicule s’arrête et reste en place.

## Démo

![La section Démo du panneau Connexions : un bouton Démarrer le mode démo et un bouton qui ouvre d’autres simulateurs, avec une courte description](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Démo** lance quatre drones simulés qui suivent seuls une mission, avec vidéo, avertissements et trafic aérien simulé. Rien ici ne touche au matériel réel. Reprenez les commandes à tout moment : changez de mode, armez-le ou envoyez une mission. Connecter un véhicule réel met fin à la démo.

- **Démarrer le mode démo** lance la démo à quatre drones.
- Sous **Autres simulateurs**, vous pouvez lancer un seul simulateur ArduCopter ou PX4, un essaim de 2 à 20 multirotors, ou un vol de ballon ou de fusée.
- Pour un essaim, choisissez le nombre de multirotors, la disposition au sol (ligne, grille ou cercle) et l’espacement entre eux, de 3 à 50 m.

La démo se signale partout où elle tourne. Arrêtez-la depuis le même endroit.

## Avancé

**Avancé** regroupe les réglages que la plupart des gens ne modifient jamais.

### Station sol

![Les réglages de la station sol : ID système MAVLink 255, Émettre le heartbeat activé, Affichage seul sur cet appareil désactivé](https://docs.uavmatrix.com/fr/img/mavcraft/settings/link-ground-station.webp)

- **ID système MAVLink :** l’ID avec lequel cette application envoie, de 1 à 255. 255 est l’ID habituel d’une station sol. Utilisez-en un autre lorsque deux stations sol pilotent le même véhicule.
- **Émettre le heartbeat :** indique au véhicule qu’une station sol est là. Le [failsafe GCS](https://docs.uavmatrix.com/fr/mavcraft/settings/safety/#gcs-link) en a besoin.
- **Affichage seul sur cet appareil :** empêche cette application d’envoyer quoi que ce soit qui modifie le véhicule. Sur une liaison UDP ou TCP simple, seul MavCraft applique cette règle, pas le véhicule.

### Transfert MAVLink

![Les réglages de transfert MAVLink : Activer désactivé et nom d’hôte localhost:14445](https://docs.uavmatrix.com/fr/img/mavcraft/settings/link-forwarding.webp)

Envoie tout ce que le véhicule transmet vers un autre programme, par exemple QGroundControl ou votre propre script. Saisissez l’adresse et le port du programme dans **Nom d'hôte**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Les réglages Cursor-on-Target : Envoyer les véhicules désactivé, adresse 239.2.3.1:6969, indicatif UAV et Afficher comme ami](https://docs.uavmatrix.com/fr/img/mavcraft/settings/link-cot.webp)

Affiche vos véhicules sur la carte dans ATAK, WinTAK et iTAK.

1. Activez **Envoyer les véhicules**.
2. Gardez l’adresse `239.2.3.1:6969` si les appareils TAK sont sur le même réseau. Sinon, saisissez l’adresse d’un appareil TAK, ou celle de l’entrée UDP d’un serveur TAK.
3. Choisissez l’**Indicatif**. L’ID du véhicule s’y ajoute, par exemple UAV-1.

### Débits de télémétrie

![Les réglages des débits de télémétrie : Débits Auto, environ 3.7 kB/s depuis le véhicule](https://docs.uavmatrix.com/fr/img/mavcraft/settings/link-rates.webp)

La fréquence d’envoi des données du véhicule. **Auto** convient à la plupart des liaisons. Choisissez **Personnalisé** pour une radio lente, puis baissez les débits jusqu’à ce que l’estimation tienne. Une radio à 57600 bauds transporte environ 5 kB/s. **Véhicule** laisse les débits tels que le véhicule les a.

### Signature des messages

![Les réglages de signature des messages : un champ de phrase secrète avec Générer la clé et Clé aléatoire, la clé, Envoyer la clé au véhicule, Retirer la clé du véhicule, Signer mes liaisons et Accepter les messages non signés](https://docs.uavmatrix.com/fr/img/mavcraft/settings/link-signing.webp)

Avec la signature activée, seule une station sol qui possède la même clé peut commander le véhicule.

1. Connectez-vous par une liaison de confiance, comme l’USB.
2. Saisissez une phrase secrète et cliquez sur **Générer la clé**, ou cliquez sur **Clé aléatoire**.
3. Cliquez sur **Envoyer la clé au véhicule**.
4. Activez **Signer mes liaisons**, puis reconnectez-vous.

La même phrase secrète donne la même clé dans Mission Planner. Gardez-en une copie. Si vous perdez la clé, connectez-vous à un véhicule ArduPilot par USB, qui fonctionne sans elle, et retirez-la à partir de là.

Source: https://docs.uavmatrix.com/fr/mavcraft/connections/
