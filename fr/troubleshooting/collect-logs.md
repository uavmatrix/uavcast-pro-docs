# Recueillir les journaux pour le support

> Téléchargez l’archive de journaux d’UAVcast-Pro avec diagnostics.txt depuis Application, Journalisation ou en SSH, et envoyez-la au support UAVmatrix avec les bons détails.

Un seul téléchargement de journaux répond à la plupart des questions que le support poserait autrement. Chaque archive contient les journaux de services que vous choisissez, plus un instantané `diagnostics.txt` : version, OS et carte, réglages, configuration générée du routeur de télémétrie, périphériques série et ceux qui les utilisent, ainsi que les événements d’alimentation et USB du noyau. Les mots de passe, clés et jetons ne sont jamais inclus.

## Télécharger depuis l’interface web

1. Allez dans **Application** et faites défiler jusqu’à **Journalisation**.
2. Dans la première liste, gardez **Tous les journaux**, ou choisissez le service qui correspond au problème (voir le tableau).
3. Dans la seconde liste, choisissez une plage horaire qui couvre le problème. La valeur par défaut est **2 dernières heures**.
4. Appuyez sur **Télécharger**. Votre navigateur enregistre un fichier `.zip`.

![Carte Journalisation de la page Application, avec la liste des journaux sur Tous les journaux, la plage sur 2 dernières heures et le bouton Télécharger](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Application → Journalisation avec Tous les journaux et 2 dernières heures sélectionnés.*

| Problème | À choisir dans la liste des journaux |
| --- | --- |
| Liaison avec le contrôleur de vol, pas de heartbeat, pas de télémétrie | **Gestionnaire Mavlink** |
| Caméra, vidéo, aperçu | **Serveur caméra** |
| Modem, réseau cellulaire | **Gestionnaire de modem** |
| ZeroTier, Tailscale | **Gestionnaire VPN** |
| RTK, NTRIP | **Client NTRIP** |
| Licence | **Gestion des licences** |
| DNS dynamique | **Gestionnaire DNS** |
| Installation | **Programme d'installation de l'application** |
| Vous ne savez pas | **Tous les journaux** |

Seuls les administrateurs peuvent télécharger les journaux. **Supprimer tous les journaux** efface tous les fichiers de journal, et cette action est irréversible : téléchargez-les d’abord.

## Depuis la ligne de commande

Si l’interface web ne s’ouvre pas, recueillez les journaux en SSH :

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Copiez les deux fichiers sur votre ordinateur, par exemple avec `scp`.

## Envoyer les journaux au support

Envoyez un e-mail à **[support@uavmatrix.com](mailto:support@uavmatrix.com)** en joignant :

- l’archive de journaux,
- votre version d’UAVcast-Pro (affichée en bas de la barre latérale),
- la carte, l’OS, le contrôleur de vol, la caméra et le modem que vous utilisez,
- ce que vous attendiez, ce qui s’est passé, et ce que vous avez déjà essayé à partir de ces pages.

Vous pouvez aussi poser votre question sur le [Discord d’UAVmatrix](https://discord.gg/xwqMTXh). Ne publiez pas les fichiers de journaux en public : ils contiennent des adresses IP et des noms d’appareils.

Voir aussi : [Réglages de l’application](https://docs.uavmatrix.com/fr/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/
