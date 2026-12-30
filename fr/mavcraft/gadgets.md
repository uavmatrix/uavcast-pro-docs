# Gadgets

> Ajoutez des gadgets à la vue Vol de MavCraft GCS, utilisez les valeurs rapides, changez l’apparence d’un gadget et construisez un panneau de commande avec vos propres boutons d’action.

Les gadgets sont des instruments que vous placez sur la vue Vol : un cadran, un nombre, une barre, un graphe, un jeu de valeurs rapides, ou un panneau de commande avec vos propres boutons. Vous pouvez déplacer, redimensionner, verrouiller et détacher n’importe quel gadget.

## Ajouter un gadget

![Le menu Gadget : panneaux prêts à l’emploi comme Panneau de commande et Batterie, Panneaux enregistrés et Tableaux de bord, une liste Suggérés de valeurs avec leur type, et le formulaire Personnalisé avec les types Cadran, Nombre, Barre et Graphe](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Cliquez sur **Gadget** en haut à droite de la vue Vol.

2. Choisissez dans le menu :

   - **Panneau de commande**, **Commandes de vol**, **Contrôle de charge utile**, **Proximité** et **Batterie** sont des panneaux prêts à l’emploi.
   - **Panneaux enregistrés** et **Tableaux de bord** regroupent les panneaux et les tableaux de bord que vous avez déjà enregistrés.
   - **Suggérés** liste les valeurs courantes, comme Vitesse air, Vitesse sol, Altitude, Vitesse verticale et Tension de la batterie. Choisissez-en une pour l’ajouter.
   - **Personnalisé** ajoute n’importe quelle valeur. Cherchez-la, par exemple `servo3` ou `ekf vel`, puis choisissez le type : **Cadran**, **Nombre**, **Barre** ou **Graphe**, et cliquez sur **Ajouter un gadget**.

Faites un clic droit sur un gadget pour ouvrir son menu :

- **Modifier…** change ce qu’il affiche, sa plage et ses seuils d’alerte.
- **Style** et **Apparence…** changent son aspect (voir ci-dessous).
- **Dupliquer**, **Verrouiller la position**, **Ouvrir dans sa propre fenêtre** et **Retirer**.

Faites glisser un gadget pour le déplacer. Un gadget verrouillé ne peut pas être déplacé tant que vous ne l’avez pas déverrouillé.

## Valeurs rapides

**Valeurs rapides** est une petite liste de valeurs, une par ligne, que vous choisissez vous-même. Utilisez-la pour suivre les quelques chiffres qui vous importent le plus.

- Ajoutez une valeur avec **Ajouter une valeur…**, ou mettez-en une en étoile dans le panneau **État**. Une valeur mise en étoile dans État apparaît ici.
- Retirez une valeur avec **Retirer la valeur**, et retirez tout le gadget avec **Retirer le gadget**.
- Un gadget vide affiche *Ajoutez une valeur, ou mettez-en une en étoile dans le panneau État*.

## Apparence

Faites un clic droit sur un gadget et choisissez **Apparence…** pour changer son aspect. Le panneau a ces réglages :

![Le panneau Apparence d’un gadget cadran, avec les réglages Fond, Texte, Couleur et Échelle, et les boutons Réinitialiser et Appliquer à tous les gadgets en bas](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Fond :** opacité, flou, bordure et ombre.
- **Texte :** afficher le nom, contour du texte, luminosité du nom, luminosité de la valeur et taille de la valeur.
- **Couleur :** la couleur d’accentuation, parmi les dix couleurs du panneau (l’orange est la couleur du thème).
- **Échelle :** graduations numériques, luminosité et taille du texte des axes, et la piste.

Cliquez sur **Réinitialiser** pour revenir à l’aspect standard. Cliquez sur **Appliquer à tous les gadgets** pour donner cet aspect à tous les gadgets, y compris aux nouveaux.

## Panneau de commande

![Le gadget panneau de commande avec ses boutons par défaut : Retour, Atterrir, Maintien, Lancer la mission, Armer et Désarmer](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Un panneau de commande est un groupe de boutons qui envoient des commandes au véhicule. Utilisez-le pour les actions que vous répétez : retour, atterrissage, maintien, lancement de mission, armement, changement de mode, ou réglage d’une sortie.

### Ajouter et modifier des boutons

Faites un clic droit sur le panneau et choisissez **Ajouter un bouton**. Faites un clic droit sur un bouton pour le modifier, le dupliquer, le déplacer ou le retirer. Chaque bouton a :

- **Action :** retour, atterrissage, maintien, lancement de mission, décollage, armement, désarmement, mode de vol, réglage de servo, relais, fonction auxiliaire, prise de photo ou changement de vitesse.
- **Libellé, icône et couleur**, et un titre pour le panneau.
- **Confirmation :** la façon dont le bouton demande avant d’envoyer. Choisissez **Immédiate**, **Double clic** (clic, puis nouveau clic dans les 3 secondes), **Maintien** (appuyez et maintenez jusqu’à ce que le bouton se remplisse) ou **Glisser** (glissez-le pour envoyer).

Certaines actions exigent toujours une confirmation. Pendant que le véhicule est armé, un bouton peut en demander davantage.

Chaque bouton indique pourquoi il est désactivé lorsqu’il ne peut pas être utilisé, par exemple *Aucun véhicule connecté*, *Le véhicule n’est pas armé*, ou *Ce véhicule n’a pas cette commande*.

### Boutons et changements de véhicule

Un bouton est configuré pour le véhicule pour lequel il a été créé. Si vous choisissez un autre type de véhicule, le bouton affiche **Configuré pour ..., pas pour ce ...** et attend. Cliquez dessus pour le réaffecter, vérifiez les réglages, puis appuyez sur **Terminé** pour l’utiliser sur ce véhicule.

Les panneaux que vous créez sont conservés sous **Panneaux enregistrés**, pour que vous puissiez les rajouter après les avoir fermés.

## Commandes de vol

**Commandes de vol** est un panneau prêt à l’emploi avec les boutons de vol habituels : Pause, Altitude, Vitesse, et vos propres boutons. C’est un bon point de départ avant de construire votre propre panneau de commande.

Source: https://docs.uavmatrix.com/fr/mavcraft/gadgets/
