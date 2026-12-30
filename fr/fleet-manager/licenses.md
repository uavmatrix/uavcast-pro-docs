# Licences et emplacements

> Comment les licences et les emplacements d’appareil UAVcast-Pro déterminent les drones que vous pouvez appairer dans Fleet Manager, et comment utiliser des licences achetées avec une autre adresse e-mail.

Fleet Manager est inclus dans votre licence UAVcast-Pro. Il n’a pas d’abonnement, d’emplacements ni d’offres propres. Ce que vous pouvez appairer dépend de vos licences UAVcast-Pro achetées sur la [boutique UAVmatrix](https://uavmatrix.com/) :

- **Drones :** chaque drone appairé fonctionne avec UAVcast-Pro et une licence activée. Chaque activation utilise un des **emplacements d’appareil** de la licence dans la boutique (« 2 emplacements d’appareil sur 5 utilisés »). Besoin de plus de drones ? Achetez d’autres licences ou emplacements. **Flotte → Besoin de plus d’appareils ? → Voir les offres** vous mène à la boutique.
- **Membres de l’équipe :** gratuits. Fleet Manager ne limite pas le nombre de personnes que vous invitez, et les membres n’ont pas besoin de licence personnelle.

> Fleet Manager est inclus avec une licence UAVcast-Pro. Chaque drone que vous appairez en a besoin d’une.
>
> [Acheter UAVcast-Pro](https://uavmatrix.com/fr/checkout) · [Voir les offres et les tarifs](https://uavmatrix.com/fr/products)

## Ce que Fleet Manager vérifie à l’appairage

Quand vous saisissez un code d’appairage, Fleet Manager recherche la licence activée sur ce drone et vérifie que :

1. la licence existe et est active, non expirée et non remboursée, et
2. son **adresse e-mail de propriétaire** (le compte de la boutique qui l’a achetée) appartient à un **membre de l’organisation** dans laquelle vous appairez, quel que soit son rôle.

Si les deux conditions sont remplies, le drone est appairé. Fleet Manager refait ces vérifications à chaque réappairage du drone.

| Message de l’assistant d’appairage | Signification |
| --- | --- |
| **La licence n’appartient à aucun membre de cette organisation** | La licence appartient à un compte de la boutique dont l’e-mail n’est pas membre ici. |
| **La licence a expiré** | La date d’expiration de la licence est dépassée. |
| **La licence a été remboursée** | La licence a été remboursée. |
| **Clé de licence non valide** | La boutique ne connaît pas la licence du drone. Vérifiez l’activation dans UAVcast-Pro. |

La licence est aussi vérifiée une étape plus tôt, lorsque UAVcast-Pro demande un code d’appairage. Si UAVcast-Pro affiche **Licence non valide ou inactive** au lieu d’un code, la licence est expirée, remboursée ou non liée à un compte de la boutique.

Pour les problèmes d’activation sur le drone lui-même, voir [Activer votre licence](https://docs.uavmatrix.com/fr/get-started/license-activation/) et [La licence ne s’active pas](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/).

## Qui doit posséder les licences

Fleet Manager fait la correspondance par e-mail, il faut donc prévoir qui achète :

- **Le plus simple :** le propriétaire de l’organisation achète toutes les licences avec l’adresse e-mail avec laquelle il se connecte à Fleet Manager.
- **Plusieurs acheteurs :** les licences de chaque membre comptent, y compris celles des observateurs. Un collègue qui achète peut être observateur.
- **Drones appartenant à des clients :** si un client a acheté les licences, invitez son adresse e-mail de boutique dans votre organisation (le rôle d’observateur suffit).

## Licences achetées avec une autre adresse e-mail

Un cas fréquent : les licences ont été achetées avec `purchasing@company.com`, mais le pilote se connecte à Fleet Manager sous `anna@company.com`. L’appairage échoue avec **La licence n’appartient à aucun membre de cette organisation**.

Vous avez deux solutions :

1. **Invitez l’adresse e-mail d’achat** dans l’organisation. Ce compte doit se connecter une fois pour accepter l’invitation.
2. **Demandez au support UAVmatrix d’ajouter une adresse e-mail de licence** à votre compte. Le support peut ajouter une ou plusieurs adresses e-mail supplémentaires à un utilisateur de Fleet Manager. Les licences appartenant à l’une de ces adresses comptent alors pour cet utilisateur lors de l’appairage, dans toutes les organisations dont il est membre.

Pour le demander, ouvrez un ticket depuis la bulle d’assistance (catégorie **Demande générale**) ou écrivez à [support@uavmatrix.com](mailto:support@uavmatrix.com) depuis l’adresse avec laquelle vous vous connectez, en indiquant la ou les autres adresses e-mail utilisées pour acheter les licences. Voir [Assistance](https://docs.uavmatrix.com/fr/fleet-manager/support/).

Bon à savoir :

- Les adresses e-mail sont comparées sans tenir compte de la casse.
- Chaque adresse supplémentaire ne peut appartenir qu’à un seul utilisateur de Fleet Manager.
- Seul le support UAVmatrix peut ajouter ou retirer ces adresses. Elles n’apparaissent pas dans vos propres paramètres.
- Les licences restent sur le compte d’origine de la boutique. Cela change seulement la personne que Fleet Manager considère comme propriétaire lors de l’appairage.

## Déplacer des licences entre les drones

Une licence s’active par appareil dans UAVcast-Pro, et non dans Fleet Manager. Pour en déplacer une, libérez l’emplacement d’appareil dans UAVcast-Pro ou dans la boutique, activez-la sur le nouveau drone, puis [appairez le nouveau drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/). Voir [Remplacer l’ordinateur compagnon](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/fr/fleet-manager/licenses/
