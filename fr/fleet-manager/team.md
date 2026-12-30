# Inviter votre équipe

> Invitez pilotes, opérateurs et clients dans votre organisation Fleet Manager par e-mail, modifiez les rôles, révoquez les invitations et transférez la propriété.

Chaque personne se connecte avec son propre compte UAVmatrix et reçoit un rôle dans votre organisation : **Administrateur** ou **Observateur** (il y a exactement un **Propriétaire**). Fleet Manager ne limite pas le nombre de membres, et les membres ne consomment pas de licences. Voir [Rôles et permissions](https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/) pour savoir précisément ce que peut faire chaque rôle.

Tout cela se passe dans **Équipe** (titre de la page : **Gestion de l’équipe**). Les propriétaires et les administrateurs peuvent gérer les membres. Les observateurs voient uniquement la liste des membres.

![Page Gestion de l’équipe listant les membres de l’organisation avec leur rôle et les invitations en attente](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Gestion de l’équipe pour un opérateur avec 13 membres : un propriétaire, quatre administrateurs et huit observateurs.*

## Inviter un membre

1. Dans **Équipe**, sélectionnez **Inviter un membre**.
2. Dans **Inviter un membre dans l’équipe**, saisissez l’**Adresse e-mail** de la personne, choisissez l’**Organisation** (si vous en gérez plusieurs) et le **Rôle** : **Administrateur** ou **Observateur**.
3. Sélectionnez **Envoyer l’invitation**.

![Boîte Inviter un membre dans l’équipe avec les champs e-mail, organisation et rôle](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Boîte Inviter un membre dans l’équipe avec le rôle Observateur choisi pour un contact client.*

Fleet Manager envoie un lien d’invitation par e-mail. L’invitation figure sous **Invitations en attente** jusqu’à son acceptation, et elle expire au bout de **7 jours**. Vous ne pouvez pas envoyer une deuxième invitation à une adresse qui a déjà une invitation en attente : révoquez d’abord l’ancienne.

> **Invitez avec l’adresse e-mail utilisée pour acheter les licences**
>
> Si cette personne possède des licences UAVcast-Pro pour des drones que vous voulez appairer, invitez-la avec l’adresse e-mail qu’elle a utilisée dans la boutique UAVmatrix. Fleet Manager associe les propriétaires de licences aux membres grâce à l’e-mail. Voir [Licences](https://docs.uavmatrix.com/fr/fleet-manager/licenses/).

## Accepter une invitation

La personne invitée ouvre le lien reçu par e-mail. La page d’invitation affiche l’organisation, **Invitation envoyée à** et **Votre rôle**, avec une courte description.

- Déjà connecté : sélectionnez **Accepter l’invitation**.
- Pas encore connecté : sélectionnez **Se connecter** sous **Connectez-vous pour accepter cette invitation**. Les nouveaux utilisateurs sélectionnent **Créer un compte**, ce qui ouvre l’inscription UAVmatrix avec l’e-mail déjà saisi, puis reviennent ensuite à l’invitation.

![Page d’invitation avec le nom de l’organisation, l’e-mail invité, la description du rôle et le bouton Accepter l’invitation](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Page d’invitation vue par l’invité : Votre rôle Observateur, accès en lecture seule aux drones et aux données de flotte, et bouton Accepter l’invitation.*

Si la page affiche **Invitation expirée**, **Invitation déjà utilisée** ou **Déjà membre**, demandez à un propriétaire ou à un administrateur une nouvelle invitation, ou connectez-vous simplement.

## Changer le rôle d’un membre

Ouvrez le menu à côté d’un membre et sélectionnez **Changer de rôle → Administrateur** ou **Observateur**. Le changement prend effet immédiatement ; la personne devra peut-être recharger la page pour le voir. Les administrateurs peuvent modifier le rôle d’autres administrateurs. Personne ne peut modifier le rôle du propriétaire : utilisez plutôt [le transfert de propriété](https://docs.uavmatrix.com/fr/fleet-manager/team/#transfer-ownership).

![Menu d’actions d’un membre avec Changer de rôle, Transférer la propriété et Retirer le membre](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Menu d’un membre ouvert par le propriétaire, affichant Changer de rôle, Transférer la propriété et Retirer le membre.*

## Retirer un membre ou révoquer une invitation

- **Retirer un membre :** ouvrez le menu du membre et sélectionnez **Retirer le membre**. Il perd l’accès immédiatement. Le propriétaire ne peut pas être retiré.
- **Révoquer une invitation :** sous **Invitations en attente**, sélectionnez **Révoquer**. Le lien cesse de fonctionner.

> **Aucune étape de confirmation**
>
> **Retirer le membre** et **Transférer la propriété** agissent dès que vous les sélectionnez. Vérifiez le nom avant de cliquer.

Retirer un membre ne touche pas aux drones. Mais si cette personne possède les licences de drones que vous voulez appairer plus tard, l’appairage de ces drones échouera tant qu’elle ne sera pas de nouveau membre.

## Transférer la propriété

Seul le propriétaire peut le faire. Ouvrez le menu du membre qui doit reprendre l’organisation et sélectionnez **Transférer la propriété**. Ce membre devient le **Propriétaire**, et vous devenez **Administrateur**.

Utilisez cette option lorsque la personne qui a créé l’organisation quitte l’équipe, ou avant de supprimer votre compte UAVmatrix : Fleet Manager ne supprime pas un compte qui possède encore une organisation.

## Travailler avec des clients et des partenaires

Un utilisateur peut être membre d’un nombre quelconque d’organisations, avec un rôle différent dans chacune. Configurations typiques :

- **Prestataire de services :** votre personnel est administrateur dans votre organisation. Chaque client reçoit le rôle Observateur pour pouvoir suivre ses vols en direct sur la carte.
- **Sous-traitant :** un partenaire invite votre pilote comme administrateur dans son organisation. Votre pilote passe de l’une à l’autre avec le sélecteur d’organisation.

Source: https://docs.uavmatrix.com/fr/fleet-manager/team/
