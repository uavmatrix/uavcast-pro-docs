# Configurer votre organisation

> Connectez-vous à Fleet Manager avec votre compte UAVmatrix, créez l’organisation de vos drones et de votre équipe, puis changez-la, renommez-la ou supprimez-la.

Tout dans Fleet Manager appartient à une organisation : drones, missions, réseau VPN, affectations de flux et membres de l’équipe. Créez-en une avant d’appairer votre premier drone.

## Connexion

Fleet Manager n’a pas de mot de passe séparé. Il vous connecte avec votre compte UAVmatrix, le même que celui que vous utilisez sur [uavmatrix.com](https://uavmatrix.com/) pour acheter et gérer vos licences UAVcast-Pro.

1. Allez sur [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) et sélectionnez **Se connecter** (ou **Commencer**).
2. Connectez-vous sur la page UAVmatrix vers laquelle vous êtes redirigé. Si vous n’avez pas encore de compte, créez-en un là-bas.
3. Vous revenez au **Tableau de bord** de Fleet Manager.

> **Connectez-vous avec l’adresse e-mail qui possède vos licences**
>
> Fleet Manager n’accepte un drone que si sa licence UAVcast-Pro appartient à un membre de l’organisation, par correspondance d’adresse e-mail. Vous connecter avec le compte qui a acheté les licences vous évitera une demande au support plus tard. Voir [Licences](https://docs.uavmatrix.com/fr/fleet-manager/licenses/).

Les informations de profil (nom, e-mail, mot de passe) se gèrent dans votre compte UAVmatrix, et non dans Fleet Manager. **Paramètres → Profil** renvoie vers ce compte.

## Créer l’organisation

1. Ouvrez le sélecteur d’organisation en haut de la barre latérale et sélectionnez **Créer une organisation**. Si vous n’avez encore aucune organisation, des pages comme **Flotte** et **Réseau** affichent aussi **Pas encore d’organisation** avec un bouton **Créer une organisation**.
2. Saisissez un **Nom de l’organisation** (2 à 50 caractères), par exemple le nom de votre entreprise ou « Survey Operations North ». Ajoutez une **Description (facultative)** si vous le souhaitez.
3. Sélectionnez **Créer**.

![Boîte de dialogue Créer une organisation avec les champs Nom de l’organisation et Description](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Boîte de dialogue Créer une organisation, remplie avec un nom d’entreprise comme Nordic Aerial Survey AS.*

Vous devenez le **Propriétaire** de l’organisation. Fleet Manager crée aussi, en arrière-plan, un réseau VPN privé pour l’organisation. Il reste désactivé tant que vous n’avez pas [activé le VPN](https://docs.uavmatrix.com/fr/fleet-manager/network/).

> **Une seule organisation par propriétaire**
>
> Chaque utilisateur peut créer (et posséder) une seule organisation. Si vous essayez d’en créer une deuxième, Fleet Manager répond **Vous possédez déjà une organisation**. Vous pouvez toutefois être administrateur ou observateur dans autant d’autres organisations que vous le souhaitez, par exemple celle d’un client ou d’un partenaire.

## Changer d’organisation

Si vous appartenez à plusieurs organisations, le sélecteur en haut de la barre latérale les liste sous **Organisations**. L’organisation choisie détermine ce qu’affichent **Flotte**, **Carte de la flotte**, **Missions**, **Réseau** et le tableau de bord. Fleet Manager se souvient de votre choix dans ce navigateur.

![Sélecteur d’organisation ouvert dans la barre latérale, listant deux organisations](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Sélecteur d’organisation ouvert, listant Nordwind Aerial Services et Nordwind R&D Sandbox.*

## Renommer ou supprimer l’organisation

Allez dans **Paramètres → Organisations**. L’onglet liste les organisations dont vous êtes propriétaire ou administrateur.

- **Renommer ou modifier la description :** propriétaire ou administrateur. Modifiez le **Nom** ou la **Description**, puis sélectionnez **Enregistrer les modifications**.
- **Supprimer :** propriétaire uniquement. Sélectionnez **Supprimer l’organisation** et confirmez. Cela supprime tous les drones, leur historique de télémétrie, les missions, les affectations de flux et les appartenances à l’équipe, et cette action est définitive.

![Onglet Organisations des paramètres avec le nom, la description et le bouton Supprimer l’organisation](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Paramètres → Organisations pour le propriétaire, avec Enregistrer les modifications et Supprimer l’organisation.*

> **Désappairez les drones avant de supprimer une organisation**
>
> Supprimer l’organisation ne prévient pas les drones. Ils continuent d’essayer de se reconnecter jusqu’à ce que vous sélectionniez **Se déconnecter de la flotte** dans UAVcast-Pro sur chacun d’eux. Retirez d’abord les drones depuis leur page (voir [Retirer ou transférer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/)) : Fleet Manager les désappairera ainsi pour vous.

Pour confier l’organisation à quelqu’un d’autre, [transférez la propriété](https://docs.uavmatrix.com/fr/fleet-manager/team/#transfer-ownership).

## Étapes suivantes

- [Ajouter votre premier drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/)
- [Inviter votre équipe](https://docs.uavmatrix.com/fr/fleet-manager/team/)

Source: https://docs.uavmatrix.com/fr/fleet-manager/set-up-organization/
