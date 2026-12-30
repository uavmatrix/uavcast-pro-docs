# Le drone apparaît hors ligne dans Fleet Manager

> Un drone appairé affiché Hors ligne ou Réappairage requis dans Fleet Manager ? Vérifiez l’internet du drone, le port sortant 8883, la Gestion de flotte d’UAVcast-Pro et la licence.

Le drone est appairé, mais Fleet Manager l’affiche comme **Hors ligne** (en gris sur la carte de la flotte), sa télémétrie est figée, ou il porte un badge **Réappairage requis**.

Fleet Manager marque un drone comme hors ligne quand il n’a rien reçu de lui depuis 20 secondes. Le drone communique avec Fleet Manager par une connexion MQTT chiffrée, sur sa propre connexion internet.

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Hors ligne, et Gestion de flotte d’UAVcast-Pro indique Déconnecté | Le drone n’a pas d’internet, ou le port 8883 est bloqué | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Badge Réappairage requis, ou Ce drone doit être réappairé | Le drone a un ancien certificat | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Hors ligne juste après une réinstallation ou une réinitialisation d’UAVcast-Pro | L’appairage a été supprimé sur le drone | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/#check-3) |
| En ligne, mais sans position ni batterie | Contrôleur de vol non connecté à UAVcast-Pro | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Vérification 1 : la connexion du drone à Fleet Manager

1. Ouvrez UAVcast-Pro sur le drone et allez dans **Gestion de flotte**. **Connexion à la flotte** affiche **Connecté** ou **Déconnecté**, ainsi que **Dernière connexion**.
2. Si l’état est **Déconnecté**, vérifiez que le drone a accès à internet : la ligne **Réseau mobile** du tableau de bord, ou `curl -I https://fleet-manager.uavmatrix.com` sur l’appareil. Corrigez d’abord la liaison avec [Modem 4G connecté, mais pas d’accès à internet](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/).
3. Le drone doit pouvoir ouvrir une **connexion TCP sortante sur le port 8883** (MQTT sur TLS). Certains réseaux d’entreprise, les Wi-Fi publics et quelques forfaits SIM IoT n’autorisent que les ports web. Essayez un autre réseau, ou demandez à l’opérateur d’ouvrir le 8883.
4. Vérifiez la date et l’heure de l’appareil avec `date`. La connexion utilise des certificats, qui échouent sur un appareil dont l’horloge est fausse.
5. Vérifiez que la licence du drone est toujours active (**Application → Gestion des licences**).

## Vérification 2 : réappairage requis

Fleet Manager a changé la façon dont les drones se connectent, et les drones appairés avant ce changement doivent être appairés une nouvelle fois. Rien n’est perdu : le drone garde son nom et son historique, et vous n’avez pas besoin de le supprimer dans Fleet Manager.

1. Dans UAVcast-Pro sur le drone, ouvrez **Gestion de flotte**, appuyez sur **Se déconnecter de la flotte**, puis confirmez.
2. Appuyez sur **Connecter à Fleet Manager**. Un **Code d'appairage** à 8 chiffres apparaît, avec un compte à rebours.
3. Dans Fleet Manager, allez dans **Flotte → Appairer un appareil**, choisissez l’organisation et saisissez le code.

## Vérification 3 : le drone a perdu son appairage

Une réinstallation avec réinitialisation de la base de données, **Réinitialiser la base de données**, ou **Se déconnecter de la flotte** supprime l’appairage sur le drone : il cesse alors d’envoyer ses données. Appairez-le à nouveau comme dans la vérification 2. Un appairage dans la même organisation réutilise la fiche du drone existante.

## Vérification 4 : en ligne, mais sans télémétrie

La position, la batterie et le mode de vol viennent du contrôleur de vol. Si le drone est en ligne mais que ces champs sont vides, UAVcast-Pro n’entend pas le contrôleur de vol : voir [Pas de heartbeat MAVLink depuis le contrôleur de vol](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/).

## Toujours hors ligne ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) depuis le drone avec **Tous les journaux** sélectionné, et envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)** avec le nom du drone et l’organisation. D’autres problèmes de Fleet Manager sont traités dans [Dépannage de Fleet Manager](https://docs.uavmatrix.com/fr/fleet-manager/troubleshooting/).

Voir aussi : [Appairage avec Fleet Manager dans UAVcast-Pro](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/
