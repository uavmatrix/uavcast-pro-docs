# La licence UAVcast-Pro ne s’active pas

> Corrigez Clé de licence invalide, Nombre maximal d'activations atteint et Échec de l'activation de la licence dans UAVcast-Pro : la clé, l’internet, les emplacements libres et le matériel remplacé.

Vous saisissez la clé sous **Application → Gestion des licences**, appuyez sur **Valider**, et une erreur s’affiche au lieu de **Licence activée avec succès**. Tant qu’aucune licence n’est active sur cet appareil, chaque page vous renvoie vers **Application**.

> Vous avez besoin d’une licence UAVcast-Pro pour activer le drone. Achetez-en une dans la boutique UAVmatrix.
>
> [Acheter UAVcast-Pro](https://uavmatrix.com/fr/checkout) · [Voir les offres et les tarifs](https://uavmatrix.com/fr/products)

![Page Application, carte Gestion des licences avec le champ de clé de licence, les Détails de la licence et le tableau Appareils activés](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Application → Gestion des licences sur un appareil activé : Détails de la licence et le tableau Appareils activés, avec cet appareil marqué Actuel.*

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Clé de licence invalide, ou format de clé de licence invalide | Faute de frappe, espaces en trop, ou clé d’un autre produit | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/#check-1) |
| Nombre maximal d’activations atteint | Tous les emplacements d’appareils de la clé sont utilisés | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/#check-2) |
| Fonctionnait avant, mais redemande après une nouvelle carte SD ou une nouvelle carte | L’appareil compte comme un nouvel appareil | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/#check-3) |
| Échec de l’activation de la licence, ou rien ne se passe | Pas d’internet, ou mauvaise heure sur l’appareil | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/#check-4) |
| Impossible de se connecter au service de licence | Le service d’arrière-plan d’UAVcast-Pro ne tourne pas | [Contrôle 5](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/#check-5) |
| État de la licence : expirée | Une licence à durée limitée est arrivée à son terme | [Contrôle 6](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/#check-6) |

## Vérification 1 : la clé elle-même

1. Copiez la clé depuis votre e-mail de commande ou depuis votre compte sur [uavmatrix.com](https://uavmatrix.com/), puis collez-la dans le champ **Clé de licence**. La saisie à la main est la source d’erreur la plus fréquente.
2. Vérifiez qu’il n’y a aucun espace avant ni après la clé.
3. Appuyez sur **Valider**.

## Vérification 2 : libérer un emplacement d’appareil

Chaque licence autorise un nombre fixe d’appareils (**Appareils autorisés**). Quand **Appareils restants** est à 0, l’activation échoue avec **Nombre maximal d'activations atteint. Désactivez d'abord un autre appareil ou passez à une licence supérieure.**

1. Sur tout appareil où la licence est active, ouvrez **Application → Gestion des licences → Appareils activés**.
2. Repérez l’appareil que vous n’utilisez plus et appuyez sur **Désenregistrer**. L’emplacement est libéré immédiatement.
3. Activez le nouvel appareil.

Si vous ne pouvez atteindre aucun appareil activé, contactez **[support@uavmatrix.com](mailto:support@uavmatrix.com)** avec la clé de licence : ils peuvent libérer un emplacement. Pour ajouter des emplacements, achetez davantage d’appareils pour la licence sur [uavmatrix.com](https://uavmatrix.com/).

## Vérification 3 : carte SD ou carte remplacée

La licence est liée au matériel, y compris le support de stockage. Une nouvelle carte SD, un nouveau SSD ou une nouvelle carte compte comme un nouvel appareil et prend un nouvel emplacement. Désenregistrez l’ancienne entrée dans **Appareils activés**, avant ou après le changement, comme dans la vérification 2. **Licence déjà activée sur cet appareil** n’est pas une erreur : la clé était déjà active ici.

## Vérification 4 : accès internet et heure

L’activation contacte le serveur de licences UAVmatrix en HTTPS (port 443) : l’appareil a donc besoin d’un accès internet fonctionnel à ce moment-là.

1. Sur l’appareil, exécutez `curl -I https://uavmatrix.com`. Vous devez obtenir une réponse HTTP, pas un délai dépassé.
2. Si vous êtes sur un modem cellulaire, vérifiez qu’il a réellement accès à internet : [Modem 4G connecté, mais pas d’accès à internet](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/).
3. Vérifiez la date avec `date`. Un appareil à l’horloge fausse ne peut pas ouvrir de connexions HTTPS. Les cartes sans horloge temps réel règlent l’heure depuis internet après le démarrage : attendez une minute après le démarrage, puis réessayez.

## Vérification 5 : impossible de se connecter au service de licence

Ce message signifie que l’interface web ne peut pas joindre le service d’arrière-plan d’UAVcast-Pro, et non internet. Redémarrez-le et réessayez :

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Si le service ne reste pas **active (running)**, [recueillez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Gestion des licences** sélectionné.

## Vérification 6 : licence expirée

Les détails de la licence affichent **État de la licence :** et **Date d'expiration :**. Une licence expirée doit être renouvelée sur [uavmatrix.com](https://uavmatrix.com/).

> **Système d’exploitation 64 bits**
>
> UAVcast-Pro v6 ne fonctionne que sur un OS 64 bits. Si vous en êtes là, l’OS est correct ; sur un OS 32 bits, l’installateur s’arrête déjà avec *No installation candidate*.

## Toujours en échec ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Gestion des licences** sélectionné. Ils contiennent le code de réponse du serveur de licences, par exemple `code 550` pour aucun emplacement libre. Envoyez-les avec les quatre premiers et les quatre derniers caractères de votre clé à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Vous utilisez Fleet Manager ? Une licence qui s’active correctement peut quand même être refusée à l’appairage. Voir [Code d’appairage Fleet Manager invalide ou expiré](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/).

Voir aussi : [Activer votre licence](https://docs.uavmatrix.com/fr/get-started/license-activation/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/
