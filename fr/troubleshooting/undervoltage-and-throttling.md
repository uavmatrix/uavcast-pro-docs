# Sous-tension et bridage du CPU sur Raspberry Pi

> UAVcast-Pro affiche Tension trop basse ou Ralenti ? Dimensionnez l’alimentation pour le Pi, le modem et la caméra, corrigez les câbles fins et le refroidissement, et supprimez les redémarrages.

La ligne **Alimentation** du tableau de bord affiche un avertissement, le modem se déconnecte, la liaison avec le contrôleur de vol se réinitialise, ou le Pi redémarre en vol. Sur un drone, une alimentation sous-dimensionnée provoque plus de pannes étranges que n’importe quel réglage logiciel.

![Carte d’état du tableau de bord avec la ligne Alimentation sous Système, affichant Stable](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Tableau de bord → carte d’état. La ligne Alimentation se trouve sous Système ; ici elle affiche Stable. Les avertissements remplacent ce texte, comme indiqué ci-dessous.*

| Ligne Alimentation | Signification |
| --- | --- |
| **Stable** | Ni sous-tension ni bridage du CPU depuis le démarrage |
| **Tension trop basse - utilisez une alimentation plus puissante** | La tension d’alimentation est inférieure à ce dont le Pi a besoin à cet instant |
| **La tension a chuté depuis le démarrage** | Cela s’est produit plus tôt, par exemple au moment de la connexion du modem ou de la mise en rotation des moteurs |
| **Ralenti (chaleur ou alimentation)** | Le CPU tourne plus lentement pour se protéger de la chaleur ou d’une tension trop basse |

Les valeurs proviennent du micrologiciel du Raspberry Pi : elles ne sont donc disponibles que sur un Raspberry Pi.

## Vérification 1 : dimensionner l’alimentation pour tout ce qui y est branché

Le Pi alimente le modem et la caméra USB par ses ports USB. Un modem 4G tire son courant maximal lors de sa connexion et quand le signal est faible.

1. Utilisez un BEC ou un régulateur 5 V dont la puissance est largement supérieure au courant total du Pi, du modem, de la caméra et de tout autre élément sur la même ligne. Les spécifications officielles de l’alimentation Raspberry Pi indiquent ce dont chaque modèle a besoin.
2. N’alimentez jamais le Pi depuis le port TELEM ou USB du contrôleur de vol.
3. Si le modem consomme plus que ce que le Pi peut transmettre, alimentez le modem directement depuis le régulateur, par un hub USB alimenté, ou par un câble USB à alimentation séparée.

## Vérification 2 : câbles et connecteurs

Les câbles fins ou longs perdent de la tension sous charge. Utilisez des fils d’alimentation courts et épais, et un bon câble USB pour le modem. Un câble suffisant pour un chargeur de téléphone peut tout de même provoquer une sous-tension au courant maximal.

## Vérification 3 : la chaleur

**Température**, sous **Informations système**, indique la température du CPU. Un Pi qui encode la vidéo dans une cellule fermée, au soleil, chauffe. Ajoutez un dissipateur ou un petit ventilateur, et assurez une circulation d’air dans le boîtier. Un Pi 5 a besoin d’un refroidissement actif pour un encodage continu.

## Vérification 4 : contrôler après la correction

**La tension a chuté depuis le démarrage** reste affiché jusqu’au prochain démarrage. Redémarrez, lancez une mission type au banc (modem connecté, caméra en flux), et vérifiez que la ligne reste **Stable**.

## Toujours des avertissements ?

Le téléchargement des journaux inclut les événements d’alimentation et USB du noyau dans `diagnostics.txt`. [Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) et envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, avec une photo de votre câblage d’alimentation.

Voir aussi : [Configuration matérielle requise](https://docs.uavmatrix.com/fr/get-started/hardware-requirements/) · [Tableau de bord](https://docs.uavmatrix.com/fr/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/undervoltage-and-throttling/
