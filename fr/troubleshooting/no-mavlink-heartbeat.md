# Pas de heartbeat MAVLink depuis le contrôleur de vol

> UAVcast-Pro affiche Pas de heartbeat ou En attente de l'appareil ? Vérifiez le câble USB, le câblage TELEM, le protocole SERIAL et le débit, puis utilisez Détection automatique.

La page **Contrôleur de vol → Connexion** affiche **Pas de heartbeat**, **En attente de l'appareil**, **Détection du débit** ou **Recherche**, et la ligne **Contrôleur de vol** du tableau de bord ne passe jamais au vert. UAVcast-Pro n’entend pas encore le contrôleur de vol.

La page dispose d’une **Vérification de la connexion** en direct, qui teste chaque étape une fois par seconde et explique le premier problème trouvé. Lisez-la d’abord : elle est souvent plus rapide que cette page.

![Carte Vérification de la connexion avec quatre lignes : contrôleur de vol branché, données lisibles du contrôleur de vol, contrôleur de vol qui répond et envoi à la station sol](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*La Vérification de la connexion sur une liaison qui fonctionne : les quatre étapes sont validées. Quand la liaison échoue, la première étape en échec est signalée et expliquée.*

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| En attente de l’appareil, ou Contrôleur de vol branché : Non détecté | Pas de câble de données, ou la carte n’est pas alimentée | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signal présent sur le fil, mais aucune donnée lisible | Mauvais débit, TX et RX inversés, ou port non réglé sur MAVLink | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Les données lisibles affichent un fort pourcentage endommagées | Fil lâche ou long, masse absente, ou bruit électrique | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Port indiqué comme déjà utilisé par un autre programme | Un autre logiciel occupe le port série | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Statut désactivé ou liaison arrêtée | La liaison est désactivée | [Contrôle 5](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Vérification 1 : le contrôleur de vol est-il vu ?

**Par USB :**

1. Vérifiez que le contrôleur de vol est alimenté et que son câble USB va à l’ordinateur compagnon.
2. Essayez un autre câble. Beaucoup de câbles USB ne font que charger et ne transportent aucune donnée. Si la carte s’allume mais que **Contrôleur de vol branché** indique **Non détecté**, le câble est la cause habituelle.
3. Sous **Type de liaison**, choisissez **USB** et laissez **Port** sur **Automatique**. Le mode automatique trouve le contrôleur de vol et le suit si son numéro de périphérique change.

**Par un port TELEM (UART / Série) :**

1. Sous **Type de liaison**, choisissez **UART / Série**.
2. Vérifiez le câblage : contrôleur de vol **TX → RX** côté ordinateur compagnon, **RX → TX**, et **GND → GND**. Un fil de masse absent est une cause fréquente.
3. N’alimentez jamais le Raspberry Pi depuis le port TELEM. Alimentez-le séparément.

> **Port série du Raspberry Pi**
>
> L’installateur active l’UART du Pi et retire la console série de `cmdline.txt`. Sur un Pi 3, 4 ou Zero 2 W, il désactive aussi le Bluetooth pour libérer l’UART complet. Si vous avez réinstallé le système d’exploitation après UAVcast-Pro, relancez l’installateur.

## Vérification 2 : régler le port sur le contrôleur de vol

Sur un port TELEM, le contrôleur de vol doit parler MAVLink à la vitesse sur laquelle UAVcast-Pro écoute. Les connexions USB n’utilisent pas de débit en bauds.

1. Connectez le contrôleur de vol à Mission Planner ou QGroundControl en USB.
2. Ouvrez la liste complète des paramètres et repérez le port série câblé : `SERIAL1` pour TELEM1, `SERIAL2` pour TELEM2.
3. Réglez `SERIALx_PROTOCOL` sur `2` (MAVLink2). Écrivez les paramètres et redémarrez le contrôleur de vol.
4. Notez `SERIALx_BAUD`. Dans UAVcast-Pro, laissez **Débit** sur **Automatique**, ou choisissez la même valeur.

Avec **Automatique**, UAVcast-Pro essaie 57600, 115200, 921600, 1500000, 460800, 230400 et 500000 bauds, et retient le débit qui a fonctionné. Le statut affiche *Essai à … bauds (n sur 7)* pendant la recherche.

> **Laissez UAVcast-Pro chercher pour vous**
>
> Appuyez sur **Détection automatique**. La liaison se met en pause, UAVcast-Pro écoute chaque port et chaque débit, puis enregistre ce qu’il trouve. Cela peut prendre jusqu’à une minute. S’il indique **Aucun contrôleur de vol trouvé**, ouvrez **Afficher ce qui a été essayé** pour voir chaque port et chaque vitesse testés.

## Vérification 3 : données endommagées

Si **Données lisibles du contrôleur de vol** affiche un pourcentage *endommagées*, des octets arrivent, mais ils sont corrompus. Cela signifie en général un fil lâche ou long, un fil de masse absent, ou du bruit venant des moteurs et des câbles d’alimentation.

- Rebranchez les connecteurs et raccourcissez le câble.
- Éloignez les fils de signal des ESC et des câbles de batterie.
- Essayez un `SERIALx_BAUD` plus bas, par exemple 57600 ou 115200.

## Vérification 4 : port déjà utilisé

La liste **Port** marque les ports qu’un autre programme occupe (*utilisé par …*). Arrêtez ce programme, par exemple un MAVProxy ou un second routeur que vous avez lancé vous-même, ou choisissez un autre port.

## Vérification 5 : la liaison est-elle activée ?

En haut de la page, **Liaison activée** doit être actif. Si le statut indique **Liaison arrêtée**, appuyez sur **Connecter**. Les réglages s’appliquent immédiatement, sans redémarrage.

## Toujours pas de heartbeat ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Gestionnaire Mavlink** sélectionné. Le `diagnostics.txt` inclus liste les périphériques série, ceux qui les utilisent, ainsi que les événements USB et d’alimentation du noyau, ce dont le support a besoin pour les problèmes de liaison.

Quand le contrôleur de vol affiche **Connecté** mais que votre station sol attend encore, passez à [Pas de télémétrie dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/).

Voir aussi : [Connexion au contrôleur de vol](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/) · [Configuration matérielle requise](https://docs.uavmatrix.com/fr/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/
