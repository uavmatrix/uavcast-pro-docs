# Appairer avec Fleet Manager

> Connectez un drone sous UAVcast-Pro à UAVmatrix Fleet Manager : obtenez le code d’appairage sur le drone, saisissez-le dans Fleet Manager, vérifiez la connexion, puis renommez ou désappairez.

L’appairage relie un drone sous UAVcast-Pro à votre organisation dans [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/), le tableau de bord cloud de votre flotte. Une fois appairé, le drone garde une connexion chiffrée et authentifiée par certificat avec Fleet Manager, et se reconnecte seul après un redémarrage ou un changement de réseau. Vous commencez l’appairage sur le drone et le terminez dans Fleet Manager. Cela prend environ deux minutes.

## Avant de commencer

- UAVcast-Pro avec une **licence activée** sur le drone. L’appairage est refusé sans elle (*Aucune licence valide trouvée. Activez d’abord votre licence.*).
- Un utilisateur **administrateur** dans UAVcast-Pro. **Gestion de flotte** est masqué pour les utilisateurs en lecture seule.
- Un compte Fleet Manager avec le rôle **Propriétaire** ou **Administrateur** dans l’organisation. La licence du drone doit appartenir à un membre de cette organisation.
- Une connexion Internet sur le drone, avec le TCP sortant **8883** (MQTT sur TLS) et le HTTPS (443) autorisés.

## Appairer le drone

1. Sur l’interface web du drone, allez dans **Gestion → Gestion de flotte**.
2. Sélectionnez **Connexion à Fleet Manager**. Le drone demande un code à Fleet Manager et affiche un **Code d'appairage** avec un compte à rebours **Expire dans**, puis *En attente de la confirmation de l'appairage par le Manager...*.
3. Dans un autre onglet, connectez-vous sur [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) et allez dans **Flotte → Appairer un appareil**.
4. Saisissez le code affiché par le drone, et vérifiez que les informations de l’appareil (nom d’hôte, architecture, version d’UAVcast-Pro) correspondent au drone devant vous.
5. Terminez les étapes dans Fleet Manager (choix du VPN et nom).
6. De retour sur le drone, la page passe à **Connexion à la flotte** avec l’état **Connecté**.

![Carte Connexion à Fleet Manager avec le bouton Connexion à Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Gestion → Gestion de flotte sur un drone non appairé. Sélectionner Connexion à Fleet Manager remplace cette carte par le Code d'appairage à 8 chiffres et son compte à rebours Expire dans.*

> **Le code est valable 5 minutes**
>
> Si le code expire avant que vous le saisissiez, sélectionnez de nouveau **Connexion à Fleet Manager** pour en obtenir un nouveau.

Le côté Fleet Manager, y compris les organisations, le VPN et ce qu’il faut faire du drone une fois dans la flotte, est décrit dans [Ajouter votre premier drone à Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/).

## Après l’appairage

La carte **Connexion à la flotte** affiche :

| Champ | Signification |
| --- | --- |
| **Connecté** / **Déconnecté** | Si le drone communique avec Fleet Manager en ce moment. |
| **Nom de l'appareil** | Le nom affiché dans Fleet Manager. Modifiez-le ici ou dans Fleet Manager. *Géré par Fleet Manager* signifie que le nom est défini là-bas. |
| **Nom d'hôte**, **ID de l'appareil** | Comment Fleet Manager identifie ce drone. |
| **URL du Manager** | L’instance de Fleet Manager à laquelle le drone est appairé. |
| **Dernière connexion** | La dernière fois que le drone a atteint Fleet Manager. |

Fleet Manager reçoit du drone la télémétrie en direct (position, batterie, GPS, état de vol), l’état système d’UAVcast-Pro et le contrôle à distance des services. Les destinations de stations sol que Fleet Manager crée via les liaisons de flux apparaissent dans [Stations sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/), avec une icône de nuage.

Pour rattacher plus tard le drone au VPN de votre organisation, utilisez l’onglet **Fleet Manager** de [Réseau privé virtuel](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/).

## Désappairer

1. Allez dans **Gestion → Gestion de flotte**.
2. Sélectionnez **Se déconnecter de la flotte** et confirmez.

Cela supprime l’appairage et les certificats du drone. Pour utiliser à nouveau le drone dans Fleet Manager, appairez-le de nouveau avec un nouveau code. Retirez aussi le drone de votre flotte dans Fleet Manager, pour qu’il n’apparaisse pas comme hors ligne.

## Dépannage

| Symptôme | Vérifier |
| --- | --- |
| *Aucune licence valide trouvée. Activez d’abord votre licence.* | Activez la licence sur **Application**. Voir [Licence et activation](https://docs.uavmatrix.com/fr/get-started/license-activation/). |
| Fleet Manager indique que la licence n’appartient pas à un membre de l’organisation | La licence a été achetée avec une adresse e-mail qui n’est pas membre de l’organisation. Ajoutez cette adresse dans Fleet Manager (voir [Licences](https://docs.uavmatrix.com/fr/fleet-manager/licenses/)), ou invitez ce compte dans l’organisation. |
| Code expiré | Sélectionnez de nouveau **Connexion à Fleet Manager**. |
| Appairé, mais l’état reste **Déconnecté** | Le drone ne peut pas joindre Fleet Manager sur le TCP 8883. Certains réseaux bloquent ce port. Vérifiez la connexion Internet du drone et le pare-feu. |

Pour aller plus loin : [Code d’appairage invalide](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/) et [Drone hors ligne dans Fleet Manager](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/
