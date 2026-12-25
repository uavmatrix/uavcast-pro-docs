# Rôles et permissions

> Matrice exacte des permissions des rôles Propriétaire, Administrateur et Observateur de Fleet Manager : appairage, commandes de vol, terminal, missions, VPN et équipe.

Fleet Manager propose trois rôles, définis pour chaque organisation. Une personne peut être administrateur dans une organisation et observateur dans une autre.

| Rôle | En bref |
| --- | --- |
| **Propriétaire** | Tout ce que peut faire un administrateur, plus la suppression de l’organisation et le transfert de propriété. Il n’y en a qu’un par organisation : la personne qui l’a créée, ou celle à qui la propriété a été transférée. |
| **Administrateur** | Gère la flotte : appaire et retire des drones, envoie des commandes, ouvre le terminal, prépare et envoie des missions, gère le VPN et les affectations de flux, et gère l’équipe. |
| **Observateur** | Lecture seule. Voit le tableau de bord, la flotte, la carte en direct, l’historique des vols, les missions, le réseau et l’équipe, mais ne peut rien modifier ni commander. |

Les nouveaux membres sont invités comme administrateur ou observateur. Le rôle de propriétaire ne change de mains que par le [transfert de propriété](https://docs.uavmatrix.com/fr/fleet-manager/team/#transfer-ownership).

## Matrice des permissions

La matrice découle des règles de permission que Fleet Manager applique côté serveur : un bouton masqué n’est donc jamais le seul obstacle.

| Action | Propriétaire | Administrateur | Observateur |
| --- | --- | --- | --- |
| **Flotte et drones** |  |  |  |
| Voir le tableau de bord, la liste de la flotte, les pages des drones et la carte en direct | ✓ | ✓ | ✓ |
| Regarder la lecture de l’historique des vols | ✓ | ✓ | ✓ |
| Enregistrer, renommer et supprimer les vols nommés | ✓ | ✓ | – |
| Appairer un drone (**Appairer un appareil**) | ✓ | ✓ | – |
| Renommer un drone, changer sa couleur sur la carte | ✓ | ✓ | – |
| Retirer un drone | ✓ | ✓ | – |
| **Commandes** |  |  |  |
| Changer le mode de vol, RTL, Loiter, Circle | ✓ | ✓ | – |
| Armer, désarmer, forcer l’armement | ✓ | ✓ | – |
| Calibration pré-vol | ✓ | ✓ | – |
| Démarrer, arrêter et lire les missions sur un drone | ✓ | ✓ | – |
| Redémarrer ou éteindre l’ordinateur compagnon | ✓ | ✓ | – |
| **Terminal** SSH sur la page du drone | ✓ | ✓ | – |
| **Ouvrir via proxy** (interface web UAVcast-Pro via Fleet Manager) | ✓ | ✓ | – |
| **Missions** |  |  |  |
| Voir les missions enregistrées | ✓ | ✓ | ✓ |
| Créer, modifier et supprimer des missions | ✓ | ✓ | – |
| **Envoyer au drone** | ✓ | ✓ | – |
| **Réseau et VPN** |  |  |  |
| Voir la page Réseau, les appareils et les affectations de flux | ✓ | ✓ | ✓ |
| Voir la clé d’authentification VPN et la **Commande de connexion GCS** | ✓ | ✓ | – |
| Activer le VPN, générer des clés d’authentification, **Envoyer au drone** | ✓ | ✓ | – |
| Renommer, changer le type ou retirer des appareils VPN | ✓ | ✓ | – |
| Ajouter, mettre en pause ou retirer des affectations de flux | ✓ | ✓ | – |
| Supprimer le réseau VPN | ✓ | ✓ | – |
| **Équipe** |  |  |  |
| Voir les membres et les rôles | ✓ | ✓ | ✓ |
| Inviter des membres (comme administrateur ou observateur) | ✓ | ✓ | – |
| Changer le rôle d’un membre (sauf celui du propriétaire) | ✓ | ✓ | – |
| Retirer des membres (sauf le propriétaire), révoquer des invitations | ✓ | ✓ | – |
| Transférer la propriété | ✓ | – | – |
| **Organisation et paramètres** |  |  |  |
| Renommer l’organisation, modifier sa description | ✓ | ✓ | – |
| Modifier la conservation de la télémétrie, purger ou supprimer l’historique | ✓ | ✓ | – |
| Supprimer l’organisation | ✓ | – | – |
| **Tout le monde** |  |  |  |
| Utiliser FleetBot, créer et fermer ses propres tickets d’assistance | ✓ | ✓ | ✓ |
| Modifier son propre profil (dans le compte UAVmatrix) | ✓ | ✓ | ✓ |

> **Les administrateurs peuvent gérer d’autres administrateurs**
>
> Un administrateur peut inviter de nouveaux administrateurs, rétrograder un autre administrateur au rang d’observateur et retirer d’autres administrateurs. N’attribuez le rôle d’administrateur qu’à des personnes à qui vous confieriez toute la flotte. Le propriétaire est le seul membre qu’un administrateur ne peut pas modifier.

> **Ce que voient les observateurs**
>
> Les observateurs voient les mêmes pages, sans les commandes. Le panneau de contrôle du drone affiche à un observateur l’état en direct et les journaux, mais aucun bouton de mode de vol, de mission ou d’armement, et pas d’onglet Terminal. Sur **Réseau**, les observateurs ne voient pas la clé d’authentification VPN : *Seuls les propriétaires et les administrateurs peuvent voir la clé d’authentification VPN.* Fleet Manager contrôle aussi chaque commande côté serveur : un observateur ne peut donc pas en envoyer une par un autre moyen.

## Choisir les rôles pour une flotte professionnelle

| Personne | Rôle conseillé |
| --- | --- |
| Responsable de flotte ou des opérations | Propriétaire (une seule personne) |
| Pilotes, techniciens, la personne qui appaire les nouveaux drones | Administrateur |
| Clients qui suivent leur chantier en direct, direction, auditeurs | Observateur |
| Prestataires qui doivent piloter vos drones | Administrateur, retiré à la fin du chantier |

## Pas un rôle : super administrateur

Le personnel d’UAVmatrix dispose d’un rôle d’assistance distinct, valable dans toutes les organisations. Il sert à des tâches d’assistance, comme [ajouter des adresses e-mail supplémentaires de licence](https://docs.uavmatrix.com/fr/fleet-manager/licenses/#licenses-bought-with-another-email) à un compte. Ce rôle ne fait pas partie de votre organisation et ne peut pas être attribué.

Source: https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/
