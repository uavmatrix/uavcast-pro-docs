# Les corrections RTK NTRIP n’arrivent pas

> NTRIP bloqué sur Connexion en cours, RTCM non transmis ou pas de RTK fixed ? Vérifiez l’hôte du serveur, le port, le point de montage, les identifiants, le GGA en amont et le récepteur GPS.

Sous **Contrôleur de vol → NTRIP / RTK**, le statut n’atteint pas **Diffusion des corrections**, **Messages RTCM transmis** reste à zéro, ou les corrections arrivent mais le contrôleur de vol ne dépasse jamais **Fix 3D** ou **RTK float**.

La chaîne comporte quatre maillons : internet, serveur, UAVcast-Pro, contrôleur de vol, puis récepteur GPS. Trouvez le premier qui casse.

![Onglet NTRIP / RTK avec le panneau de statut, les compteurs et la ligne de réponse du serveur, et la carte Qualité GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Contrôleur de vol → NTRIP / RTK sur un appareil sans serveur configuré : statut Désactivé, compteurs à zéro et réponse du serveur vide. Un bon fonctionnement affiche Diffusion des corrections, une réponse 200 du serveur et des compteurs qui augmentent.*

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Statut Connexion en cours ou Erreur, pas de réponse du serveur | Mauvais hôte ou port, TLS non concordant, ou pas d’internet | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Réponse du serveur 401 Unauthorized | Mauvais nom d’utilisateur, mot de passe ou point de montage | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Le journal affiche « caster returned sourcetable » | Le nom du point de montage est faux | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Connecté, mais aucune donnée RTCM, reconnexions toutes les quelques secondes | Le serveur a besoin d’une position GGA d’abord | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM transmis, fix bloqué sur Fix 3D | Liaison avec le contrôleur de vol coupée, ou récepteur incapable de RTK | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, jamais RTK fixed | Vue du ciel, distance de la base, ou heure | [Contrôle 5](https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Vérification 1 : atteindre le serveur

1. Vérifiez **Hôte du serveur** et **Port**. La plupart des serveurs publics utilisent le TCP simple sur le port `2101`.
2. **Utiliser TLS (HTTPS)** doit correspondre au serveur. Les serveurs commerciaux (Trimble, Hexagon, Topcon et d’autres) demandent souvent TLS, généralement toujours sur le port 2101, parfois 2102 ou 443. Les serveurs publics n’utilisent normalement pas TLS.
3. Vérifiez que le drone a accès à internet. **Tableau de bord → Réseau mobile** doit être connecté. Sinon, voir [Modem 4G connecté, mais pas d’accès à internet](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/).
4. Certains forfaits cellulaires bloquent les ports sortants inhabituels. Si le serveur propose le port 443, essayez-le.

## Vérification 2 : identifiants et point de montage

1. Appuyez sur **Tester la connexion**. **Le serveur a accepté les identifiants.** signifie que le nom d’utilisateur et le mot de passe sont corrects.
2. Pour rtk2go.com, utilisez une adresse e-mail réelle comme **Nom d'utilisateur**, et laissez **Mot de passe** vide.
3. Appuyez sur **Parcourir les points de montage** et choisissez un point de montage dans la liste, au lieu de saisir le nom. Préférez-en un proche de votre zone de vol.

Si le serveur répond avec sa table des sources au lieu de données, le journal NTRIP indique *caster returned sourcetable — check mountpoint*. Le nom du point de montage est faux, ou n’existe plus.

## Vérification 3 : envoyer le GGA en amont

Les serveurs VRS et ceux du point de montage le plus proche n’envoient des corrections qu’après avoir connu votre position. La colonne **NMEA** du navigateur de points de montage indique **Obligatoire** pour ces points de montage.

1. Activez **Envoyer le GGA en amont** (activé par défaut). **Intervalle d'envoi (secondes)** vaut 10 par défaut.
2. **Source de position** : **Position en direct du contrôleur de vol** est le bon choix en vol. Tant que le contrôleur de vol ne signale pas de fix GPS, UAVcast-Pro utilise la **Position manuelle fixe** : saisissez une latitude et une longitude proches pour les tests au banc.
3. Regardez **Dernier GGA envoyé** se mettre à jour.

UAVcast-Pro se reconnecte tout seul quand le serveur devient silencieux, et le journal affiche *no data from caster for …s — reconnecting*. Après une courte coupure internet, les corrections reprennent en quelques secondes.

## Vérification 4 : de UAVcast-Pro au récepteur

Les corrections atteignent le GPS par la liaison avec le contrôleur de vol, sous forme de messages MAVLink `GPS_RTCM_DATA`.

1. Le contrôleur de vol doit être **Connecté** dans **Contrôleur de vol → Connexion**. Sinon, voir [Pas de heartbeat MAVLink depuis le contrôleur de vol](https://docs.uavmatrix.com/fr/troubleshooting/no-mavlink-heartbeat/).
2. Regardez la carte **Qualité GPS**. **Aucun statut RTK du récepteur** signifie que le contrôleur de vol n’a jamais signalé de statut RTK. Le GPS connecté n’est en général pas capable de RTK : le RTK demande un récepteur RTK à phase de porteuse, comme un u-blox F9P, un Here3+ ou un Septentrio Mosaic. Un module de navigation standard M8N ou M10 ne suffit pas pour le RTK.
3. **Types de messages récents** doit inclure les constellations utilisées par votre récepteur (par exemple 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) et un message de position de base (1005 ou 1006).

## Vérification 5 : RTK float, mais jamais RTK fixed

- Donnez à l’antenne une vue dégagée du ciel. Les arbres, les bâtiments et l’électronique du drone provoquent du multitrajet et du bruit.
- Patientez. Un démarrage à froid peut prendre une ou deux minutes, même dans de bonnes conditions.
- Choisissez une base plus proche. La précision et la chance d’obtenir un fix baissent avec la distance à la station de base.
- **Dernière correction**, dans **Qualité GPS**, doit rester à quelques secondes. Si elle augmente, les corrections se perdent sur la liaison.

## Toujours pas de résultat ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Client NTRIP** sélectionné, et envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)** avec le nom de votre fournisseur de serveur et le modèle de votre GPS. La configuration complète est dans [Configurer le RTK avec un serveur NTRIP](https://docs.uavmatrix.com/fr/guides/rtk-ntrip-caster/).

Voir aussi : [Réglages NTRIP / RTK](https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/rtk-corrections-not-arriving/
