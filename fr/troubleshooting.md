# Dépannage

> Corrigez l’absence de vidéo, le heartbeat MAVLink, les problèmes de modem et de VPN, les erreurs de licence et l’appairage Fleet Manager. Partez du symptôme et suivez les vérifications.

Partez du symptôme. Chaque page ci-dessous liste les causes probables, dans l’ordre où elles se produisent sur le terrain, avec des vérifications numérotées qui utilisent les libellés exacts des interfaces d’UAVcast-Pro et de Fleet Manager.

> **Commencez par le tableau de bord**
>
> Ouvrez le **Tableau de bord** d’UAVcast-Pro. La carte d’état résume le drone en une ligne (**Tous les systèmes sont normaux**, ou le nombre de problèmes et d’avertissements) et comporte une ligne pour chacun de : **Contrôleur de vol**, **Station sol**, **Réseau mobile**, **VPN**, **Corrections RTK**, **Vidéo** et **Alimentation**. La première ligne en rouge est généralement le bon point de départ.

![Tableau de bord d’UAVcast-Pro avec la carte d’état affichant 2 problèmes : GPS (pas de fix) et VPN (non connecté)](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Tableau de bord → carte d’état. Les lignes en problème passent en rouge et sont comptées dans le badge des problèmes, ici GPS (pas de fix) et VPN (non connecté).*

## Trouver votre symptôme

| Ce que vous voyez | Cause probable | Aller à |
| --- | --- | --- |
| La télémétrie fonctionne, mais la zone vidéo de QGroundControl ou Mission Planner est noire | **Activer la vidéo** est désactivé pour cette station sol, mauvaise IP, ou un pare-feu | [Pas de vidéo dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/) |
| La vidéo se fige, présente des traces grises ou a du retard de plusieurs secondes | Débit trop élevé pour la liaison, ou images clés trop espacées | [Vidéo saccadée, décalée ou grise en 4G](https://docs.uavmatrix.com/fr/troubleshooting/choppy-or-delayed-video/) |
| La page Contrôleur de vol affiche **Pas de heartbeat**, **En attente de l'appareil** ou **Détection du débit** | Câble, câblage, port ou débit | [Pas de heartbeat MAVLink depuis le contrôleur de vol](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro affiche le contrôleur de vol comme **Connecté**, et la GCS attend une connexion | La télémétrie n’est pas envoyée à la GCS, ou la GCS n’écoute pas | [Pas de télémétrie dans QGroundControl ou Mission Planner](https://docs.uavmatrix.com/fr/troubleshooting/no-telemetry-in-gcs/) |
| **Aucune caméra disponible** dans **Choisir la caméra** | Pile caméra CSI absente, nappe, ou caméra USB non vue | [Caméra non détectée dans UAVcast-Pro (CSI et USB)](https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/) |
| **Clé de licence invalide**, **Nombre maximal d'activations atteint** ou **Échec de l'activation de la licence** | Mauvaise clé, pas d’emplacement d’appareil libre, ou pas d’internet | [La licence UAVcast-Pro ne s’active pas](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/) |
| Le modem affiche un signal et un opérateur, mais rien ne charge | APN, priorité réseau ou données de la SIM | [Modem 4G connecté, mais pas d’accès à internet](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/) |
| Le navigateur n’atteint pas `http://<device-ip>/` après l’installation | Mauvaise adresse, service arrêté, ou port modifié | [L’interface web d’UAVcast-Pro ne s’ouvre pas après l’installation](https://docs.uavmatrix.com/fr/troubleshooting/web-interface-wont-open/) |
| L’installateur s’arrête avec une erreur | OS 32 bits, pas d’internet, ou espace disque insuffisant | [L’installation d’UAVcast-Pro échoue](https://docs.uavmatrix.com/fr/troubleshooting/installation-fails/) |
| ZeroTier ou Tailscale indique connecté, mais vous ne pouvez pas faire de ping ni ouvrir le drone | Membre non autorisé, mauvais réseau, ou GCS hors du VPN | [VPN connecté, mais le drone est injoignable](https://docs.uavmatrix.com/fr/troubleshooting/vpn-cant-reach-drone/) |
| Le statut NTRIP n’est pas **Diffusion des corrections**, ou le fix n’atteint jamais **RTK fixed** | Réglages du serveur, GGA, ou récepteur incapable de RTK | [Les corrections RTK NTRIP n’arrivent pas](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/) |
| **Tension trop basse - utilisez une alimentation plus puissante** ou **Ralenti (chaleur ou alimentation)** | Alimentation ou câble trop faible, surchauffe | [Sous-tension et bridage du CPU sur Raspberry Pi](https://docs.uavmatrix.com/fr/troubleshooting/undervoltage-and-throttling/) |
| Le drone est **Hors ligne** dans Fleet Manager | Le drone n’a pas d’internet, port MQTT bloqué, ou réappairage requis | [Le drone apparaît hors ligne dans Fleet Manager](https://docs.uavmatrix.com/fr/troubleshooting/drone-offline-fleet-manager/) |
| **Code d’appairage non valide**, **Ce code d’appairage a expiré** ou **La licence n’appartient à aucun membre de cette organisation** | Code mal saisi ou trop ancien, ou licence détenue par quelqu’un hors de l’organisation | [Code d’appairage Fleet Manager invalide ou expiré](https://docs.uavmatrix.com/fr/troubleshooting/pairing-code-invalid/) |

## Vous êtes toujours bloqué ?

1. [Recueillez les fichiers de journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/). Le téléchargement comprend un instantané `diagnostics.txt` de vos réglages et de votre matériel, pour que le support n’ait pas à les demander.
2. Envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)** avec la version de votre UAVcast-Pro, le matériel que vous utilisez et ce que vous avez déjà essayé. Vous pouvez aussi poser la question sur le [Discord d’UAVmatrix](https://discord.gg/xwqMTXh).

Les réponses courtes aux questions courantes sont dans les [questions fréquentes](https://docs.uavmatrix.com/fr/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/fr/troubleshooting/
