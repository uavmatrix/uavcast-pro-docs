# Réappairer, retirer ou transférer un drone

> Réappairez un drone quand Fleet Manager le demande, retirez-le de votre organisation, déplacez-le vers une autre ou remplacez son ordinateur compagnon.

Un drone appartient à une seule organisation à la fois. Cette page couvre les trois opérations sur un drone existant : le réappairer, le retirer et le déplacer ailleurs.

## Réappairer un drone

Le réappairage renouvelle le certificat de connexion du drone. Le drone conserve sa fiche dans Fleet Manager : nom, historique de télémétrie, vols enregistrés et affectations de flux restent inchangés.

Vous en avez besoin dans les cas suivants :

- Fleet Manager affiche **Réappairage requis** sur le drone, ou la bannière **Ce drone doit être réappairé** sur sa page. Fleet Manager est passé à un certificat plus récent et plus strict, et ce drone en a encore un ancien.
- Quelqu’un a sélectionné **Se déconnecter de la flotte** dans UAVcast-Pro.

![Page du drone avec la bannière Ce drone doit être réappairé](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Page du drone avec la bannière Ce drone doit être réappairé, qui explique les étapes Se déconnecter et Connexion à Fleet Manager.*

1. Dans l’interface UAVcast-Pro du drone, ouvrez **Gestion de flotte** et sélectionnez **Se déconnecter de la flotte**. Confirmez **Se déconnecter de la flotte ?** Si la page affiche déjà **Connexion à Fleet Manager**, passez cette étape.
2. Sélectionnez **Connexion à Fleet Manager** pour obtenir un nouveau code à 8 chiffres.
3. Dans Fleet Manager, allez dans **Flotte → Appairer un appareil**, choisissez la **même organisation** et saisissez le code. Suivez l’assistant comme dans [Ajouter votre premier drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/).

Ne retirez pas d’abord le drone dans Fleet Manager. Le retirer supprime son historique ; le réappairer le conserve.

## Retirer un drone

Procédez ainsi lorsqu’un drone est mis hors service, vendu ou transféré vers une autre organisation. Réservé aux propriétaires et aux administrateurs.

1. Ouvrez la [page du drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/uav-details/) et sélectionnez **Retirer**.
2. Confirmez **Supprimer le drone**.

Si le drone est en ligne, Fleet Manager demande d’abord à UAVcast-Pro de se désappairer et attend jusqu’à 5 secondes une réponse. UAVcast-Pro affiche alors de nouveau **Connexion à Fleet Manager** et quitte le VPN de l’organisation.

Si le drone est hors ligne ou ne répond pas, **UAVcast ne répond pas** vous demande si vous voulez continuer. **Supprimer quand même** le retire seulement de Fleet Manager. Ensuite, la prochaine fois que vous pourrez joindre le drone, sélectionnez vous-même **Se déconnecter de la flotte** dans UAVcast-Pro. Jusque-là, le drone se croit toujours appairé.

![Boîte de confirmation Supprimer le drone avertissant que la télémétrie et l’historique des commandes seront supprimés](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Boîte Supprimer le drone pour un appareil mis hors service, avec l’avertissement que toutes les données de télémétrie et l’historique des commandes seront supprimés définitivement.*

### Ce que la suppression efface

| Supprimé | Conservé |
| --- | --- |
| La fiche du drone et son nom | Les entrées de **Activité récente** |
| Toute la télémétrie et tout l’historique de vol enregistrés, y compris les vols enregistrés | Les missions enregistrées (elles appartiennent à l’organisation) |
| L’historique des commandes et les affectations de flux | La licence UAVcast-Pro, qui reste activée sur le drone |
| L’appareil VPN du drone |  |

> **Cette action est irréversible**
>
> Il n’existe aucune exportation de l’historique de vol avant de retirer un drone. Si vous avez besoin de ces données, rejouez le vol ou enregistrez-le depuis l’[historique des vols](https://docs.uavmatrix.com/fr/fleet-manager/map/flight-history/) avant de continuer.

## Déplacer un drone vers une autre organisation

Fleet Manager n’a pas de bouton de « transfert » pour un seul drone, car l’historique reste avec l’organisation qui l’a enregistré. Pour déplacer un drone :

1. Dans l’organisation actuelle, [retirez le drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Son historique y est supprimé.
2. Vérifiez que la licence UAVcast-Pro du drone appartient à un membre de la nouvelle organisation. Voir [Licences](https://docs.uavmatrix.com/fr/fleet-manager/licenses/).
3. Dans la nouvelle organisation, [appairez le drone](https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/).

Si vous essayez d’appairer un drone qui appartient encore à une autre organisation, Fleet Manager s’arrête avec **Ce drone est déjà appairé à une organisation**. Seul un propriétaire ou un administrateur de cette organisation peut le libérer.

Pour céder une **flotte entière** avec son historique (par exemple lors de la vente d’une entreprise), conservez l’organisation et [transférez la propriété](https://docs.uavmatrix.com/fr/fleet-manager/team/#transfer-ownership) au nouveau propriétaire.

## Remplacer l’ordinateur compagnon

Fleet Manager identifie un drone grâce à un ID d’appareil que UAVcast-Pro calcule à partir du numéro de série du processeur de l’ordinateur compagnon et de son disque de démarrage (carte SD ou SSD). Un nouvel ordinateur compagnon, ou une nouvelle carte SD ou un nouveau SSD dans le même, apparaît comme un **nouveau** drone. Réinstaller UAVcast-Pro sur la même carte et le même disque conserve le même ID d’appareil.

1. Retirez l’ancien drone dans Fleet Manager (ou conservez-le tant que vous avez besoin de son historique).
2. Installez UAVcast-Pro sur le nouvel ordinateur et activez la licence. Voir [Activer votre licence](https://docs.uavmatrix.com/fr/get-started/license-activation/).
3. Appairez-le comme nouveau drone et recréez ses affectations de flux.

Source: https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/
