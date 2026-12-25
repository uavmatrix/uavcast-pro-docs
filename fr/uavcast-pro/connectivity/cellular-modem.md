# Modem cellulaire (4G/LTE)

> Connectez à UAVcast-Pro un modem USB 4G/LTE HiLink ou traditionnel : détection automatique de l’APN, code PIN, reconnexion automatique et informations sur le signal pour voler via le réseau mobile.

Un modem 4G/LTE donne au drone un accès à Internet partout où il y a une couverture mobile. La télémétrie et la vidéo atteignent ainsi votre station au sol bien au-delà de la portée du Wi-Fi. UAVcast-Pro prend en charge les modems **HiLink**, qui se connectent d’eux-mêmes, et les modems **Traditionnel (PPP)**, que UAVcast-Pro connecte via ModemManager. Pour les modems traditionnels, il détecte l’APN automatiquement, se connecte au démarrage et se reconnecte après une coupure. Ouvrez **Modem** dans la barre latérale.

![Page Modem avec Traditionnel (PPP) sélectionné, APN laissé sur Automatique, et le panneau Aucun modem connecté](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Page Modem avec Traditionnel (PPP) sélectionné et l’APN laissé sur Automatique, avant de brancher un modem.*

## Quel est le type de mon modem ?

|  | HiLink | Traditionnel (PPP) |
| --- | --- | --- |
| Apparence | Une carte réseau (`usb0` ou `eth1`). Le modem fait office de routeur et héberge sa propre page web, souvent à l’adresse `192.168.8.1`. | Un périphérique modem géré par ModemManager. La connexion apparaît en général sous le nom `ppp0` ou `wwan0`. |
| Qui se connecte | Le modem lui-même. | UAVcast-Pro, via ModemManager et NetworkManager. |
| Réglages dans UAVcast-Pro | Aucun. Réglez l’APN dans la page web du modem si besoin. | APN (facultatif), nom d'utilisateur, mot de passe, code PIN. |
| Exemples | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Un doute ? Branchez le modem et lancez `mmcli -L` sur le drone. Si ModemManager le liste, choisissez **Traditionnel (PPP)**. Sinon, et si une nouvelle interface réseau apparaît dans **Réseaux**, c’est un modem HiLink.

## Configurer un modem traditionnel

1. Insérez une carte SIM data et branchez le modem sur l’ordinateur compagnon.
2. Allez dans **Modem**. Réglez **Activer le modem** sur **Oui** et **Type de modem** sur **Traditionnel (PPP)**.
3. Laissez vide **Nom du point d'accès (APN, facultatif)**. UAVcast-Pro le détecte.
4. Saisissez **Code PIN (facultatif)** si votre carte SIM en demande un.
5. Attendez de 30 à 90 secondes. Une fois connecté, **Informations sur le modem** affiche l’opérateur, la technologie et les **Informations IPv4**.

Un modem branché se connecte automatiquement. Si vous sélectionnez **Déconnecter**, il reste déconnecté jusqu’à ce que vous le reconnectiez, même après un redémarrage.

### Fonctionnement de la détection automatique de l’APN

Lorsque le champ APN est vide, UAVcast-Pro essaie, dans cet ordre :

1. l’APN qui a fonctionné la dernière fois avec l’opérateur de cette carte SIM,
2. l’APN par défaut du réseau (APN vide),
3. l’APN avec lequel le modem s’est rattaché au LTE,
4. les APN Internet de l’opérateur, tirés de la base de données des opérateurs mobiles.

Le premier qui obtient une adresse Internet est enregistré pour cet opérateur. Si vous insérez une nouvelle carte SIM d’un autre opérateur, la détection recommence. Si votre opérateur exige un APN particulier (APN privé, cartes M2M ou cartes d’entreprise), saisissez-le. Si vous saisissez un APN, c’est le seul qui est essayé.

## Configurer un modem HiLink

1. Branchez le modem. Attendez que son voyant soit allumé en continu.
2. Dans **Modem**, réglez **Activer le modem** sur **Oui** et **Type de modem** sur **HiLink**.
3. Vérifiez **Informations sur le modem HiLink** : vous devez voir l’**Interface** et une **Adresse IP**.

Les modems HiLink se connectent, choisissent le réseau et se reconnectent seuls : il n’y a donc aucun bouton de connexion. Modifiez l’APN, le code PIN ou le mode réseau dans la page web du modem (ouvrez-la depuis le réseau du drone, souvent à l’adresse `http://192.168.8.1`).

## Référence des réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Activer le modem** | **Oui** | **Oui**, **Non** |  |
| **Type de modem** | **Traditionnel (PPP)** | **HiLink**, **Traditionnel (PPP)** |  |
| **Nom du point d'accès (APN, facultatif)** | vide (**Automatique**) | APN de votre opérateur | Traditionnel uniquement. |
| **Nom d'utilisateur (facultatif)** / **Mot de passe (facultatif)** | vide |  | Traditionnel uniquement. La plupart des opérateurs n’en demandent aucun des deux. |
| **Code PIN (facultatif)** | vide | Code PIN de la carte SIM | Traditionnel uniquement. Laissez vide si la carte SIM n’a pas de code PIN. |

## Informations sur le modem

Pour les modems traditionnels, **Informations sur le modem** affiche la **Qualité du signal**, la **Technologie** (LTE, UMTS …), le **Déverrouillage requis**, l’**État**, le **Fabricant**, l’**IMEI**, le réseau (**Opérateur**, **Code**, **Inscription au réseau**), les **Informations IPv4** (**Adresse IP**, **Passerelle**, **DNS**, **MTU**) et les **Propriétés de connexion** (**APN**, **Type d’IP**, **Itinérance**).

La ligne **Réseau mobile** du tableau de bord affiche le même résumé de signal.

## Avant de voler via le réseau mobile

- Sur la page [Réseaux](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/networks/), sélectionnez **Priorité au modem (mode extérieur)** pour que le trafic reste sur le modem quand le Wi-Fi est encore à portée au décollage.
- Utilisez un [VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/) : les opérateurs mobiles n’attribuent pas au drone d’adresse que votre station au sol peut atteindre.
- Activez le failsafe GCS sur le contrôleur de vol.
- Vérifiez le signal en altitude : la couverture est prévue pour le sol, et le signal change à mesure que vous montez.

## Dépannage

| Symptôme | Vérification |
| --- | --- |
| *Aucun modem connecté* | Le modem n’est pas détecté. Vérifiez la connexion USB et le voyant d’alimentation du modem. Utilisez un hub alimenté si le Pi redémarre lorsque le modem se connecte. |
| **Déverrouillage requis** affiche *verrouillé* | Saisissez le code PIN de la carte SIM, ou désactivez le code PIN sur un téléphone. |
| Inscrit, mais sans adresse IP | APN incorrect. Saisissez l’APN de l’opérateur au lieu de laisser la détection automatique. |
| Se connecte puis coupe sous charge | En général, c’est l’alimentation. Vérifiez la ligne **Alimentation** du tableau de bord. |

Les **Journaux des actions** affichent chaque tentative d’APN et la raison de son échec. Pour plus d’aide, consultez [Modem connecté mais sans accès Internet](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/cellular-modem/
