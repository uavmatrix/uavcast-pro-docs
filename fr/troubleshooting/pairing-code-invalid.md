# Code d’appairage invalide ou expiré

> Corrigez Code d’appairage non valide, Ce code d’appairage a expiré et La licence n’appartient à aucun membre de cette organisation lors de l’appairage d’un drone avec Fleet Manager.

Vous avez saisi le code d’UAVcast-Pro dans l’assistant **Appairer un appareil** de Fleet Manager, et il a été refusé.

L’appairage fonctionne dans ce sens : **UAVcast-Pro affiche le code, vous le saisissez dans Fleet Manager**. Le code comporte 8 chiffres et reste valable 5 minutes.

![Assistant Appairer un drone de Fleet Manager avec la notification d’erreur Ce code d’appairage a expiré](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager refuse un code : l’erreur apparaît sous forme de notification, à l’étape Code d’appairage. Ici, Ce code d’appairage a expiré.*

| Erreur dans Fleet Manager | Cause | Solution |
| --- | --- | --- |
| **Le code d’appairage doit comporter 8 chiffres** / **Saisissez un code valide à 8 chiffres** | Trop peu de chiffres, ou des lettres | [Vérification 1](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/#check-1) |
| **Code d’appairage non valide** | Une faute de frappe, ou un code qui n’a jamais existé | [Vérification 1](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/#check-1) |
| **Ce code d’appairage a expiré** | Plus de 5 minutes se sont écoulées | [Vérification 2](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/#check-2) |
| **Ce code d’appairage a déjà été utilisé** | Le code a déjà servi une fois | [Vérification 2](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/#check-2) |
| **La licence n’appartient à aucun membre de cette organisation** | La licence du drone appartient à un compte extérieur à l’organisation | [Vérification 3](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/#check-3) |
| **Clé de licence invalide** / **La licence a expiré** / **La licence a été remboursée** | La licence du drone n’est pas valide dans la boutique | [Vérification 4](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/#check-4) |
| **Ce drone est déjà appairé à une organisation** | Appairé à une autre organisation | [Vérification 5](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/#check-5) |
| **Trop de tentatives. Patientez une minute puis réessayez.** | Limite de débit après plusieurs essais | Attendez une minute |

## Vérification 1 : saisir le code actuel

1. Dans UAVcast-Pro, allez dans **Gestion de flotte** et appuyez sur **Connecter à Fleet Manager**.
2. Copiez les 8 chiffres affichés sous **Code d'appairage**.
3. Dans Fleet Manager, allez dans **Flotte → Appairer un appareil**, choisissez l’organisation et saisissez le code sous **Saisir le code d’appairage**.

## Vérification 2 : obtenir un nouveau code

Un code est valable 5 minutes et ne fonctionne qu’une fois. Quand **Expire dans** atteint zéro, appuyez à nouveau sur **Connecter à Fleet Manager** dans UAVcast-Pro pour obtenir un nouveau code. Si UAVcast-Pro n’arrive pas du tout à obtenir un code, il affiche *Impossible de se connecter à Fleet Manager. Vérifiez votre connexion internet.* : corrigez d’abord l’internet du drone.

## Vérification 3 : licence détenue hors de l’organisation

Fleet Manager n’accepte un drone que si sa licence UAVcast-Pro a été achetée par un membre de l’organisation dans laquelle vous l’appairez. La correspondance se fait sur l’adresse e-mail du compte de la boutique qui possède la licence.

Corrigez de l’une de ces façons :

- Invitez le compte qui a acheté la licence dans l’organisation (**Équipe**), puis appairez à nouveau.
- Appairez dans une organisation où le propriétaire de la licence est membre.
- Si la licence a été achetée avec une autre adresse e-mail à vous, demandez à **[support@uavmatrix.com](mailto:support@uavmatrix.com)** d’ajouter cette adresse comme e-mail de licence sur votre utilisateur Fleet Manager.

Voir [Licences dans Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/licenses/).

## Vérification 4 : licence non valide

Ouvrez **Application → Gestion des licences** sur le drone et vérifiez **État de la licence**. Une licence expirée ou remboursée doit être renouvelée sur [uavmatrix.com](https://uavmatrix.com/). Si UAVcast-Pro n’a aucune licence active, il ne peut pas demander de code (*Aucune licence valide trouvée. Activez d’abord votre licence.*) : voir [La licence UAVcast-Pro ne s’active pas](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/).

## Vérification 5 : déjà appairé ailleurs

Un drone appartient à une seule organisation. Pour le déplacer, retirez-le d’abord de l’ancienne organisation. Réappairer dans la même organisation est permis, et conserve l’historique du drone. Voir [Retirer ou transférer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/).

## Toujours refusé ?

Envoyez le texte exact de l’erreur, le nom d’hôte du drone et le nom de l’organisation à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Voir aussi : [Appairage avec Fleet Manager dans UAVcast-Pro](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/) · [Appairer votre premier drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/
