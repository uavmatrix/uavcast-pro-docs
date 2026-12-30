# Licence et activation

> Acheter une licence UAVcast-Pro, l'activer sur un drone, vérifier les emplacements d'appareils, la renouveler et la transférer vers un nouveau matériel en désenregistrant l'ancien appareil.

UAVcast-Pro a besoin d'une clé de licence activée sur chaque drone. Vous achetez une licence sur la boutique UAVmatrix, vous collez la clé dans **Application → Gestion des licences** sur le drone et sélectionnez **Valider**. Chaque licence comporte un certain nombre d'emplacements d'appareils. Activer un drone utilise un emplacement ; le désenregistrer libère cet emplacement pour un autre drone.

> Vous avez besoin d’une licence UAVcast-Pro pour activer le drone. Achetez-en une dans la boutique UAVmatrix.
>
> [Acheter UAVcast-Pro](https://uavmatrix.com/fr/checkout) · [Voir les offres et les tarifs](https://uavmatrix.com/fr/products)

## Acheter une licence

Les licences sont vendues sur [uavmatrix.com/products](https://uavmatrix.com/products/). Chaque licence inclut les mises à jour pendant toute sa durée et [Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/), y compris son VPN pour atteindre le drone en 4G.

| Formule | Emplacements d'appareils | Durée de validité |
| --- | --- | --- |
| Basic | 1 | 1 an |
| Silver | 2 | 1 an |
| Gold | 4 | 2 ans |

La page de la boutique affiche toujours les formules et les prix en vigueur. Il n'existe pas de licence d'essai gratuite.

Après le paiement, vous recevez un e-mail de confirmation de commande contenant la **clé de licence**, cinq groupes de quatre caractères.

La clé figure aussi dans votre compte boutique, sous **Licences**, avec ses emplacements d'appareils et sa date d'expiration.

> **La durée de la licence commence à la première activation**
>
> Une licence achetée aujourd'hui et activée le mois prochain expire une durée après la date d'activation, et non après la date d'achat.

## Activer la licence sur un drone

Le drone a besoin d'un accès Internet pendant l'activation (Wi-Fi, Ethernet ou modem).

1. Ouvrez l'interface web d'UAVcast-Pro. Un appareil sans licence s'ouvre toujours sur **Application**.
2. Dans **Gestion des licences**, collez la clé dans **Saisir la clé de licence**.
3. Sélectionnez **Valider**. Le message *Licence activée avec succès* s'affiche et le reste de la barre latérale se déverrouille.

![Gestion des licences d'UAVcast-Pro affichant une licence active avec le nom enregistré, les appareils autorisés et restants, la date d'expiration et le tableau des appareils activés](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Application → Gestion des licences après l'activation. L'appareil en cours est marqué Actuel dans Appareils activés.*

**Détails de la licence** affiche :

| Champ | Signification |
| --- | --- |
| **Nom enregistré** | Le compte boutique auquel appartient la licence. |
| **État de la licence** | **Active**, **Inactive** ou **Expirée**. |
| **Appareils autorisés** | Nombre total d'emplacements d'appareils. |
| **Appareils restants** | Emplacements libres. |
| **Date d'activation** / **Date d'expiration** | Début et fin de la durée de la licence. |

**Appareils activés** liste chaque drone de cette licence avec son **Nom de l'appareil**, son **Nom d'hôte** et sa **Date d'activation**. Le drone sur lequel vous êtes est marqué **Actuel**. Sélectionnez **Modifier** pour donner à un appareil un nom que vous reconnaîtrez.

### Erreurs d'activation

| Message | Que faire |
| --- | --- |
| *Maximum activations reached. Please deactivate another device first or upgrade your license.* | Tous les emplacements sont utilisés. [Désenregistrez un appareil](https://docs.uavmatrix.com/fr/get-started/license-activation/#unregister-a-device) ou ajoutez des emplacements. |
| *Clé de licence invalide* | Vérifiez les fautes de frappe et les espaces en trop. Copiez la clé depuis votre compte boutique. |
| *Licence déjà activée sur cet appareil* | Rien à faire. Cet appareil a déjà un emplacement (par exemple après une réinstallation sur la même carte SD). |
| *Network error! Could not fetch license details…* | L'appareil n'a pas accès à Internet. Vérifiez **Réseaux** et réessayez. |

## Vérification de la licence

- Le drone vérifie la licence auprès du serveur de licences UAVmatrix toutes les **4 heures**.
- Si le serveur est injoignable, le drone conserve son dernier état connu. Vous pouvez voler sans aucune connexion Internet : rien ne se verrouille hors ligne.
- Un appareil est identifié par le numéro de série de son processeur et celui de son disque de démarrage (carte SD ou SSD). Réinstaller sur le même Pi avec la même carte conserve la même identité et le même emplacement. Une nouvelle carte SD ou un nouveau SSD compte comme un **nouvel appareil**.
- Les données de licence du drone sont chiffrées avec cette identité : une [sauvegarde de la base de données](https://docs.uavmatrix.com/fr/uavcast-pro/application-settings/#database) restaurée sur un autre matériel nécessite une nouvelle activation de la licence.

## Désenregistrer un appareil

Désenregistrer libère un emplacement immédiatement. Vous pouvez désenregistrer **n'importe quel** appareil de la licence depuis **n'importe quel** drone où la licence est active, et pas seulement depuis le drone sur lequel vous êtes.

1. Allez dans **Application → Gestion des licences → Appareils activés**.
2. Trouvez l'appareil et sélectionnez **Désenregistrer**. Le message *Appareil désenregistré avec succès* s'affiche.

Si vous désenregistrez le drone sur lequel vous travaillez, il n'a plus de licence et l'interface web reste bloquée sur la page **Application** jusqu'à ce que vous activiez de nouveau une clé.

> **Vous ne pouvez pas désenregistrer depuis la boutique**
>
> La boutique affiche les appareils enregistrés, mais ne peut pas les retirer. Désenregistrez-les depuis UAVcast-Pro sur l'un des appareils de la licence. Si tous les appareils de la licence sont perdus ou effacés, écrivez à [support@uavmatrix.com](mailto:support@uavmatrix.com) avec votre clé de licence.

## Changer de matériel

Utilisez cette procédure si vous remplacez le Pi, si vous changez de carte SD ou si vous passez d'un banc de test au drone.

1. Sur l'appareil **précédent**, allez dans **Application → Gestion des licences** et sélectionnez **Désenregistrer** à côté de celui-ci. Faites-le avant d'effacer la carte.
2. Installez UAVcast-Pro sur le nouveau matériel. Voir [Installation](https://docs.uavmatrix.com/fr/get-started/installation/).
3. Activez la même clé sur le nouvel appareil.

Si l'ancien appareil est hors d'usage, désenregistrez-le depuis un autre drone de la même licence, ou contactez le support.

## Renouveler ou faire évoluer

Depuis votre compte boutique, ouvrez la licence et sélectionnez **Options de mise à niveau** :

- **Prolonger l'abonnement** ajoute une nouvelle période. Si la licence est encore valable, la nouvelle période s'ajoute à la date d'expiration actuelle ; si elle a expiré, elle commence à la date de renouvellement. La clé ne change pas.
- **Ajouter des appareils** ajoute des emplacements à la licence. Une licence expirée doit d'abord être renouvelée.
- **Changer de formule** fait passer la licence à une formule avec plus d'emplacements.

Le drone prend en compte la nouvelle date d'expiration et les nouveaux emplacements lors de sa prochaine vérification, dans un délai de 4 heures. Pour les actualiser tout de suite, sélectionnez **Modifier** dans **Gestion des licences**, saisissez la même clé et sélectionnez **Valider**.

## Expiration d'une licence

> **Une licence expirée bloque UAVcast-Pro**
>
> Lorsqu'une licence expire, UAVcast-Pro ne peut plus être utilisé sur aucun de ses drones. Il ne continue pas à fonctionner dans la version installée.

Lorsque le serveur de licences signale la licence comme expirée, le drone se déclare sans licence : l'interface web ne s'ouvre que sur **Application**, et la télémétrie, la vidéo, NTRIP et le DNS dynamique s'arrêtent au prochain redémarrage de leurs services. Renouvelez la licence avant la date d'expiration pour éviter toute interruption, puis validez de nouveau la clé sur le drone (ou attendez sa prochaine vérification, dans un délai de 4 heures) pour le déverrouiller.

## Licences et Fleet Manager

Fleet Manager est inclus dans votre licence UAVcast-Pro et utilise la même licence. Un drone ne peut être appairé à une organisation que si sa licence appartient à un membre de cette organisation. Si vous avez acheté la licence avec une adresse e-mail différente de celle avec laquelle vous vous connectez à Fleet Manager, ajoutez cette adresse dans Fleet Manager (voir [Licences dans Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/licenses/)). Voir [Appairer un drone avec Fleet Manager](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/).

Problèmes d'activation : voir [Échec de l'activation de la licence](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/fr/get-started/license-activation/
