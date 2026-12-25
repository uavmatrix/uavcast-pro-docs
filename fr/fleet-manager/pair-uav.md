# Ajouter votre premier drone

> Appairez un drone UAVcast-Pro à votre organisation Fleet Manager avec le code d’appairage à 8 chiffres, choisissez l’accès VPN et voyez-le en direct sur la carte de la flotte.

L’appairage relie un drone qui fait tourner UAVcast-Pro à votre organisation. Une fois appairé, le drone garde une connexion authentifiée par certificat vers Fleet Manager et se reconnecte tout seul après un redémarrage ou un changement de réseau. Vous n’appairez chaque drone qu’une seule fois, ce qui prend environ deux minutes.

Vous travaillez dans deux onglets du navigateur : l’interface web UAVcast-Pro du drone et Fleet Manager. Gardez-les tous les deux ouverts.

## Avant de commencer

- **UAVcast-Pro installé avec une licence activée.** UAVcast-Pro refuse de démarrer l’appairage sans licence et affiche **Aucune licence valide trouvée. Veuillez d’abord activer votre licence.** Voir [Activer votre licence](https://docs.uavmatrix.com/fr/get-started/license-activation/).
- **La licence appartient à un membre de votre organisation.** Fleet Manager compare l’adresse e-mail du propriétaire de la licence dans la boutique UAVmatrix avec celles de vos membres. Voir [Licences](https://docs.uavmatrix.com/fr/fleet-manager/licenses/).
- **Rôle de propriétaire ou d’administrateur** dans l’organisation. Les observateurs ne voient pas **Appairer un appareil**. Voir [Rôles et autorisations](https://docs.uavmatrix.com/fr/fleet-manager/team/roles-and-permissions/).
- **Connexion Internet sur le drone** par Ethernet, Wi-Fi ou modem cellulaire, avec le HTTPS sortant (TCP 443) et le TCP **8883** ouverts. Le port 8883 transporte la connexion MQTT chiffrée vers Fleet Manager.
- **Une version récente d’UAVcast-Pro 6.** L’appairage démarre depuis **Gestion → Gestion de flotte** dans UAVcast-Pro. L’armement, le désarmement et la calibration avant vol depuis Fleet Manager nécessitent UAVcast-Pro 6.3.0_rc13 ou plus récent ; Fleet Manager les signale par un badge de version sur les anciens drones.

## Appairer le drone

1. **Obtenez un code d’appairage dans UAVcast-Pro.** Ouvrez l’interface web du drone. Dans la barre latérale, sous **Gestion**, sélectionnez **Gestion de flotte**, puis **Connecter à Fleet Manager**. UAVcast-Pro affiche un **Code d’appairage** à 8 chiffres, un compte à rebours **Expire dans** et **En attente de la confirmation de l'appairage par le Manager...**

   ![Carte UAVcast-Pro Connecter à Fleet Manager avec le bouton Connecter à Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Gestion de flotte avant l’appairage. Sélectionner Connecter à Fleet Manager affiche le code à 8 chiffres, le compte à rebours Expire dans et En attente de la confirmation de l'appairage par le Manager...*

   > **Le code est valide pendant 5 minutes**
   >
   > Si le compte à rebours arrive à zéro avant que vous ne le saisissiez, sélectionnez à nouveau **Connecter à Fleet Manager**. Saisissez toujours le code affiché à l’écran : UAVcast-Pro n’attend que son code le plus récent.

2. **Ouvrez Appairer un appareil dans Fleet Manager.** Allez dans **Flotte** et sélectionnez **Appairer un appareil**. L’assistant **Appairer un drone** s’ouvre.

3. **Choisissez l’organisation.** À l’étape **Organisation**, choisissez l’organisation à laquelle ce drone doit appartenir et sélectionnez **Continuer**. La liste n’affiche que les organisations dont vous êtes propriétaire ou administrateur. Si vous n’en avez qu’une, Fleet Manager la sélectionne et passe cette étape.

4. **Saisissez le code.** À l’étape **Code d’appairage**, saisissez les 8 chiffres et sélectionnez **Continuer**. Fleet Manager vérifie le code et passe à **Confirmer l’appareil**.

   ![Assistant Appairer un drone à l’étape Code d’appairage, avec un code à 8 chiffres saisi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flotte → Appairer un appareil, étape Code d’appairage, avec la barre de progression indiquant Organisation terminée.*

5. **Confirmez l’appareil.** Vérifiez les informations envoyées par UAVcast-Pro : **Nom**, **Nom d’hôte**, **Système d’exploitation**, **Architecture** et **Version d’UAVcast**. Assurez-vous qu’elles correspondent au drone devant vous, puis sélectionnez **Terminer l’appairage**. Si votre organisation a le VPN activé, le bouton affiche **Continuer** et l’étape suivante est le VPN.

   ![Étape Confirmer l’appareil listant le nom, le nom d’hôte, le système d’exploitation, l’architecture et la version d’UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Étape Confirmer l’appareil : vérifiez que le nom, le nom d’hôte, le système d’exploitation, l’architecture et la Version d’UAVcast correspondent au drone devant vous.*

6. **Choisissez l’accès VPN (seulement si le VPN est activé).** L’étape **Connexion VPN** apparaît lorsque l’organisation a [le VPN activé](https://docs.uavmatrix.com/fr/fleet-manager/network/). Avec le VPN, les stations sol du réseau de votre organisation reçoivent directement la vidéo et la télémétrie de ce drone, via 4G, Wi-Fi ou satellite, sans redirection de port.

   - **Activer le VPN pour ce drone** est coché par défaut. UAVcast-Pro rejoint le VPN de votre organisation juste après l’appairage.
   - Si le drone est déjà sur un réseau Tailscale, Fleet Manager affiche **Connexion VPN existante détectée** avec le serveur et l’adresse IP de ce réseau. La case devient **Remplacer le VPN existant par le réseau Fleet Manager** et n’est pas cochée. Ne la cochez que si vous voulez que le drone quitte son réseau actuel.

   Sélectionnez **Terminer l’appairage**.

   ![Étape Connexion VPN avec la case Activer le VPN pour ce drone cochée](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Étape Connexion VPN, avec les trois avantages listés et Activer le VPN pour ce drone cochée.*

   > **Remplacer un VPN peut interrompre votre session SSH**
   >
   > Si vous remplacez une connexion Tailscale existante et que votre session SSH ou navigateur vers le drone passe par elle, cette session est coupée. Connectez-vous au drone par le réseau local avant de continuer, ou utilisez sa nouvelle adresse VPN ensuite.

7. **Nommez le drone.** **Appairage terminé !** apparaît avec un champ **Nom du drone**. Saisissez un nom que votre équipe reconnaîtra sur la carte, comme le numéro d’immatriculation de la cellule ou « Survey-14 », puis sélectionnez **Enregistrer**. Le nom est synchronisé avec UAVcast-Pro lorsque le drone est en ligne. Sélectionnez **Voir le drone** pour ouvrir sa page.

   ![Écran Appairage terminé avec le champ Nom du drone et le bouton Voir le drone](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Appairage terminé ! avec le champ Nom du drone modifié en numéro d’immatriculation.*

Pendant ce temps, UAVcast-Pro, qui vérifie toutes les 5 secondes, reçoit le certificat du drone et les paramètres de connexion (et la clé VPN, si vous avez choisi le VPN). Sa page Gestion de flotte passe sur **Connecté**.

## Vérifier la connexion

Le drone apparaît dans **Flotte** et sur la **Carte de la flotte** en quelques secondes. Son badge indique :

| Badge | Signification |
| --- | --- |
| **APPAIRAGE** | Fleet Manager a émis le certificat et attend le premier heartbeat du drone. |
| **EN LIGNE** | Le drone est connecté. UAVcast-Pro envoie un heartbeat toutes les 5 secondes. |
| **HORS LIGNE** | Aucune donnée reçue pendant 20 secondes. La carte indique la dernière fois que le drone a été vu. |

Si le badge reste sur **APPAIRAGE** ou passe sur **HORS LIGNE**, vérifiez depuis le drone qu’il peut atteindre Fleet Manager sur le port 8883 :

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Une ligne se terminant par `succeeded!` signifie que le port est ouvert. Tout autre résultat indique un pare-feu ou un opérateur mobile qui bloque le port. Voir [Drone hors ligne dans Fleet Manager](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/).

## Envoyer la vidéo et la télémétrie à une station sol

L’appairage ne démarre aucun flux. Pour piloter depuis QGroundControl ou Mission Planner, [rattachez une station sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/) au VPN et ajoutez une [affectation de flux](https://docs.uavmatrix.com/fr/fleet-manager/network/stream-bindings/). Fleet Manager donne à chaque affectation son propre bloc de ports (vidéo, place pour la caméra 2 et l’audio, et télémétrie), si bien que plusieurs drones peuvent diffuser vers une même station sol en même temps. Le premier drone utilise les valeurs par défaut, 5600 et 14550 ; lisez les autres dans la colonne **Ports** de l’affectation.

## En cas d’échec de l’appairage

| Message | Cause et solution |
| --- | --- |
| **Code d’appairage non valide** | Ce code n’existe pas. Vérifiez les chiffres, ou obtenez un nouveau code dans UAVcast-Pro. |
| **Ce code d’appairage a expiré** | Plus de 5 minutes se sont écoulées. Sélectionnez à nouveau **Connecter à Fleet Manager** dans UAVcast-Pro. |
| **Ce code d’appairage a déjà été utilisé** | Le code a déjà été utilisé, par vous ou par un collègue. Vérifiez dans **Flotte** si le drone y figure avant de l’appairer à nouveau. |
| **La licence n’appartient à aucun membre de cette organisation** | La licence du drone appartient à une adresse e-mail qui n’est pas membre. Invitez cette personne, ou demandez au support d’ajouter l’adresse à votre compte. Voir [Licences](https://docs.uavmatrix.com/fr/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **La licence a expiré** / **La licence a été remboursée** | La licence du drone n’est plus active. Renouvelez-la ou activez une autre licence dans UAVcast-Pro. |
| **Ce drone est déjà appairé à une organisation** | Le drone appartient à une autre organisation. Il doit d’abord en être retiré. Voir [Retirer ou transférer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/). |
| **Trop de tentatives. Patientez une minute puis réessayez.** | Plus de 10 vérifications de code ou 5 tentatives d’appairage en une minute. Attendez une minute. |

Autres causes et vérifications : [Code d’appairage non valide ou expiré](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/).

## Appairer de nouveau le même drone

Appairer un drone de nouveau dans la **même** organisation conserve son nom, son historique de télémétrie et ses affectations de flux, et renouvelle seulement son certificat. Vous en avez besoin après avoir sélectionné **Se déconnecter de la flotte** dans UAVcast-Pro, ou lorsque Fleet Manager affiche **Réappairage requis**. Voir [Réappairer un drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/fr/fleet-manager/pair-uav/
