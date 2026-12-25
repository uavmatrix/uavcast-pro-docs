# Commandes de vol

> Utilisez le gadget Commandes de vol de la vue Vol de MavCraft GCS pour mettre en pause ou reprendre un véhicule, changer son altitude ou sa vitesse, annuler un atterrissage et reprendre une mission arrêtée.

MavCraft GCS est en alpha. Attendez-vous à des bugs, et testez soigneusement les commandes en vol avant de vous y fier.

Le gadget **Commandes de vol** est une petite rangée de boutons en vol sur la vue Vol. Il agit sur les véhicules que vous avez sélectionnés dans le panneau [Flotte](https://docs.uavmatrix.com/fr/mavcraft/fleet/), ou sur le véhicule actif lorsqu’aucun n’est sélectionné.

## Le gadget Commandes de vol

![La rangée Commandes de vol : un bouton Pause en orange, un bouton d’altitude affichant 42 m avec une flèche haut et bas, et un bouton de vitesse affichant 6.5 m/s avec un cadran. La rangée a un fond sombre aux coins arrondis](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

La rangée est un gadget de la vue Vol. Elle se trouve dans le coin supérieur droit, juste à gauche de **+ Gadget**, et la vue Vol la démarre une seule fois. Ses boutons affichent des valeurs en direct : l’altitude et la vitesse du véhicule que vous commandez.

- Supprimez-la comme n’importe quel gadget. Pour la rajouter, choisissez **Gadget**, puis **Commandes de vol**. Il y a une seule rangée par vue Vol.
- Déplacez-la, stylisez-la ou verrouillez-la comme tout autre gadget. La rangée prend sa largeur de ses boutons et ne peut pas être redimensionnée.
- Faites un clic droit sur la rangée et choisissez **Modifier les commandes de vol** pour ajouter, retirer ou faire glisser des boutons. Vous pouvez aussi ajouter vos propres boutons d’action, qui s’actionnent avec la même confirmation qu’un panneau de commande.
- Chaque type de véhicule garde sa propre liste : multirotors, avions, avions VTOL, rovers et bateaux, sous-marins et autres véhicules. **Rétablir pour ...** remet une liste par défaut.

La rangée affiche les commandes intégrées ci-dessous. Une commande n’apparaît que lorsque les véhicules sélectionnés peuvent l’utiliser.

| Commande | Apparaît quand | Fonctionne quand |
| --- | --- | --- |
| Pause, puis Continuer | Le véhicule a un mode Hold | Pause : il est armé et non en pause. Continuer : il est en pause |
| Altitude | Le véhicule peut changer d’altitude | Il est armé et en vol |
| Vitesse | Le véhicule peut changer de vitesse | Il est armé |
| Rayon | Le véhicule est un avion | Toujours |
| Annuler l'atterrissage | Le véhicule actif exécute un atterrissage dans une mission | Toujours |

## Pause et Continuer

![La rangée Commandes de vol pendant une pause : le bouton Pause est devenu un bouton orange Continuer avec une icône lecture, suivi du bouton d’altitude affichant 42 m et du bouton de vitesse affichant 6.5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pause** arrête les véhicules sélectionnés là où ils sont. Dans une mission, **Continuer** reprend la mission. Pendant qu’un véhicule est en pause, son bouton Pause devient **Continuer**, et le bouton reste en surbrillance.

Lorsque le mode de vol du véhicule peut s’arrêter sur place, Pause le garde dans ce mode. Dans les autres modes, Pause fait passer le véhicule en mode Hold. Continuer affiche un aperçu et demande un glissement, comme les autres commandes envoyées au véhicule.

Par défaut, Pause demande un second clic. Vous pouvez changer cela dans **Modifier les commandes de vol**.

## Changer l’altitude

![Le panneau Changer l’altitude : un affichage Actuel 42 m, un bouton moins, un champ avec 42 et l’unité m, un bouton plus, la ligne Au-dessus du départ, et un bouton orange Aller à 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Cliquez sur le bouton d’altitude pour ouvrir **Changer l'altitude**. Le panneau affiche l’altitude actuelle sous **Actuel**, et la cible au-dessus du départ dans l’unité que vous utilisez. Réglez-la avec les boutons **−** et **+**, ou saisissez-la, puis appuyez sur **Aller à** la nouvelle hauteur. Lorsque la cible est l’altitude actuelle, le panneau l’indique et le bouton est désactivé.

Avec plusieurs véhicules sélectionnés, le panneau part du plus haut. La commande passe par le même aperçu que les autres commandes de la flotte, pour que vous puissiez vérifier chaque véhicule avant de glisser pour envoyer.

L’altitude peut aussi être réglée par pas d’une valeur fixe à chaque clic, sans ouvrir le panneau. Choisissez **Pas** pour cela dans **Modifier les commandes de vol**.

## Changer la vitesse

![Le panneau Vitesse sol : un affichage Actuel 6.5 m/s, un bouton moins, un champ avec 7 et l’unité m/s, un bouton plus, et un bouton orange Régler 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Cliquez sur le bouton de vitesse pour ouvrir le panneau de vitesse. Il s’intitule **Vitesse sol** pour la plupart des véhicules, ou **Vitesse air** pour les avions, et affiche la valeur actuelle sous **Actuel**. Réglez la cible avec **−** et **+**, ou saisissez-la, puis appuyez sur **Régler** avec la nouvelle vitesse.

Un changement de vitesse n’est pris en compte qu’en Auto ou en Guided. Dans tout autre mode, l’aperçu indique qu’il est *Non pris en compte dans ...*, donc changez d’abord de mode.

## Rayon (avions)

Le bouton **Rayon** n’apparaît que pour les avions. Il règle le rayon du cercle que décrivent les avions lorsqu’ils tournent en attente, en Loiter, en Guided, en Return et lors des attentes de mission. Réglez-le aussi avant le décollage.

## Orbiter ici

**Orbiter ici** ne figure pas sur la rangée. Faites un clic droit sur un point de la carte et choisissez **Orbiter ici…**. Une fenêtre demande le rayon, le sens, la vitesse et l’altitude, et un cercle sur la carte montre l’orbite, que vous pouvez faire glisser pour la redimensionner.

Seuls les véhicules capables de tourner autour d’un point proposent cette commande. Pour un multirotor, le manche des gaz continue de monter et descendre en mode Circle, donc gardez-le au centre pendant que le véhicule orbite. L’aperçu indique lorsqu’un véhicule vole d’abord vers le centre en Guided, puis vers le cercle.

## Annuler l'atterrissage

**Annuler l'atterrissage** n’apparaît que lorsque le véhicule actif vole la partie atterrissage d’une mission. C’est une remise des gaz : le véhicule monte jusqu’à l’altitude d’annulation de l’atterrissage et recommence l’atterrissage. Par défaut, il demande un second clic.

Le bouton n’apparaît que pour les véhicules capables de remettre les gaz, comme ArduPlane et QuadPlane.

## Reprendre la mission

**Reprendre la mission** est un encart de la vue Vol. Il apparaît après l’arrêt d’une mission, par exemple après Retour, Atterrir ou un désarmement, et il suit l’endroit où le véhicule s’est arrêté :

- Tant que le véhicule est encore armé, l’encart propose **Continuer la mission au WP** et un numéro de point de passage.
- Une fois le véhicule désarmé, vous choisissez **Reprendre depuis** un point de passage à l’aide d’un compteur. L’encart peut alors **Envoyer la mission depuis le WP** et afficher *Armez le véhicule, puis démarrez la mission.*
- Lorsque le véhicule a atterri après le dernier point de passage, l’encart indique *Atterri après le dernier point de passage* et demande s’il faut retirer la mission du véhicule. **Garder** la laisse en place.

Reprendre saute les points de passage déjà parcourus, et garde les réglages de décollage, de vitesse et de caméra du plan.

Source: https://docs.uavmatrix.com/fr/mavcraft/flight-controls/
