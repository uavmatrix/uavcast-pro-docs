# Connecter le contrôleur de vol

> Connectez un Pixhawk ou tout autre contrôleur de vol ArduPilot ou PX4 à UAVcast-Pro en USB ou UART, avec détection automatique du port et du débit et vérification de la connexion en direct.

UAVcast-Pro lit le MAVLink de votre contrôleur de vol (ArduPilot, PX4 ou tout autre autopilote MAVLink) en USB ou en UART (port TELEM), et le transmet à chaque station sol que vous ajoutez. Avec **Port** et **Débit** sur **Automatique**, réglage par défaut, il trouve le contrôleur de vol tout seul, retient ce qui a fonctionné et se reconnecte après un redémarrage, une coupure USB ou une mise sous tension tardive. Vous le trouvez sous **Contrôleur de vol → Connexion**.

![Page Connexion du contrôleur de vol affichant Connecté, la vérification de la connexion avec quatre étapes réussies, et l’inspecteur MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Contrôleur de vol → Connexion avec une liaison USB vers un Pixhawk.*

## Connecter en USB

1. Branchez le port USB du contrôleur de vol sur l’ordinateur compagnon avec un câble qui transmet les données.
2. Allez dans **Contrôleur de vol → Connexion** et sélectionnez **USB** sous **Type de liaison**.
3. Laissez **Port** sur **Automatique**. Les connexions USB n’utilisent pas de débit.
4. Si le panneau d’état affiche **Liaison arrêtée**, sélectionnez **Connecter**.

En quelques secondes, l’état affiche **CONNECTÉ** avec le type de véhicule et l’ID système, par exemple *Connecté à Quadrotor (système 1) sur ArduPilot fmuv2 (ttyACM0)*.

## Connecter via un port TELEM (UART)

1. Câblez le port TELEM : **TX → RX** (TX du contrôleur de vol vers RX de l’ordinateur compagnon), **RX → TX**, et **GND → GND**. Ne reliez pas le 5 V si les deux cartes ont leur propre alimentation.
2. Sur le contrôleur de vol, réglez le port sur MAVLink 2 : pour TELEM2, c’est `SERIAL2_PROTOCOL = 2`. Notez `SERIAL2_BAUD`.
3. Dans UAVcast-Pro, sélectionnez **UART / Série** sous **Type de liaison**.
4. Laissez **Port** et **Débit** sur **Automatique**, ou choisissez le port (sur un Raspberry Pi, l’UART GPIO est marqué **recommandé**) et le débit qui correspond à `SERIALx_BAUD`.
5. Sélectionnez **Connecter** si la liaison est arrêtée.

Les changements s’appliquent immédiatement. Pas besoin de redémarrer quoi que ce soit.

> **Débit automatique**
>
> En mode automatique, UAVcast-Pro essaie 57600, 115200, 921600, 1500000, 460800, 230400 et 500000 bauds, en commençant par le dernier débit qui a fonctionné. Si les heartbeats s’arrêtent pendant 20 secondes alors que des données continuent d’arriver (par exemple après une modification de `SERIALx_BAUD`), il recommence la recherche.

## Référence des réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Liaison activée** | Activé | Activé, désactivé | Désactivé libère le port série et arrête la télémétrie vers toutes les stations sol. |
| **Type de liaison** | **USB** | **USB**, **UART / Série** | Détermine les ports que **Automatique** recherche. |
| **Port** | **Automatique** | **Automatique**, un port détecté, **Chemin personnalisé…** | Automatique privilégie le chemin stable `/dev/serial/by-id/…` et suit le périphérique si son numéro change. Chemin personnalisé accepte n’importe quel périphérique, comme `/dev/ttyAMA0`. Les ports utilisés par un autre programme affichent *utilisé par …*. |
| **Débit** | **Automatique** | **Automatique** ou un débit fixe | Ignoré pour l’USB. Doit correspondre à `SERIALx_BAUD` si fixe. |

## Lire le panneau d’état

| État | Signification |
| --- | --- |
| **Connecté** | Les heartbeats arrivent. **Connecté depuis**, **Dernier heartbeat** et **Reconnexions automatiques** indiquent la santé de la liaison. |
| **En attente de l'appareil** | Le port n’existe pas. Le contrôleur de vol est débranché, non alimenté ou encore en démarrage. |
| **Détection du débit** | Essai des débits (*Essai à 115200 bauds (2 sur 7)*). |
| **Pas de heartbeat** | Le port est ouvert mais aucun MAVLink valide n’arrive : mauvais débit, TX et RX inversés, ou port non réglé sur MAVLink. |
| **Reconnexion** | La liaison est tombée et revient d’elle-même. |
| **Recherche** | La **Détection automatique** analyse chaque port et chaque vitesse. Cela peut prendre jusqu’à une minute. |
| **Arrêt** / **Arrêté** | La liaison est désactivée ou arrêtée. Sélectionnez **Connecter**. |

### Vérification de la connexion

La carte **Vérification de la connexion**, mise à jour chaque seconde, suit les données depuis le fil jusqu’à la station sol. La première ligne qui n’est pas verte indique le problème :

1. **Contrôleur de vol branché** (USB) ou **Port série disponible** (UART). *Non détecté* signifie en général un câble USB de charge uniquement, ou une absence d’alimentation.
2. **Signal sur le fil** : des octets arrivent sur le port.
3. **Données lisibles du contrôleur de vol** : les octets se décodent en MAVLink. *% endommagés* indique un fil lâche ou trop long, une masse absente, ou du bruit venant des câbles d’alimentation.
4. **Le contrôleur de vol répond** : heartbeats du véhicule.
5. **Envoi à la station sol** : paquets par seconde vers chaque destination activée, ou *Aucune station sol configurée*.

### Détection automatique

**Détection automatique** met la liaison en pause, écoute chaque port série à chaque débit, enregistre le port et la vitesse trouvés, puis démarre la liaison avec eux. Utilisez-la quand vous ne savez pas quel port ou quel débit utilise le contrôleur de vol. **Afficher ce qui a été essayé** liste chaque tentative.

## Panneau de l’inspecteur MAVLink

La colonne de droite affiche l’état du véhicule en direct : connexion, **Informations sur le failsafe GCS**, **Informations sur le véhicule** (type, contrôleur, mode de vol, armé), **État de la batterie**, **Informations GPS** et données de vol. Si le panneau affiche **Attention - Failsafe désactivé**, le contrôleur de vol n’a pas de failsafe GCS. Activez-le (`FS_GCS_ENABLE` sur ArduPilot) avant de voler sur une liaison 4G.

## Sécurité : aucun port de télémétrie ouvert

UAVcast-Pro n’accepte aucune connexion de télémétrie entrante. Le serveur TCP sur le port 5760, que mavlink-router ouvre habituellement, est désactivé : seules les stations sol que vous ajoutez dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/) reçoivent la télémétrie, et uniquement quand **Activer la télémétrie** est activé.

> **Venant d’une version antérieure**
>
> Les versions antérieures utilisaient par défaut `/dev/ttyACM0` à 57600 bauds et acceptaient les connexions TCP sur le port 5760. Depuis la v6.4.3, chaque périphérique passe une fois en **Automatique**, avec l’ancien port et le débit essayés en premier. Depuis la v6.5.0, le TCP 5760 est fermé : ajoutez votre PC comme station sol et connectez-vous en UDP.

## Voir aussi

- [Corrections NTRIP / RTK](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injecteurs : envoyer vos propres données de capteurs dans MAVLink](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/injectors/)
- [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/)
- [Dépannage : pas de heartbeat MAVLink](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/
