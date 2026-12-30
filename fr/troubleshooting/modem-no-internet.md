# Modem 4G connecté, mais pas d’accès à internet

> Modem LTE qui affiche le signal et un opérateur, mais pas d’internet sur le drone ? Vérifiez le type de modem, l’APN, le code PIN et les données de la SIM, la priorité réseau et la route par défaut.

La page **Modem** affiche le signal, un opérateur et peut-être une adresse IP, mais le drone ne peut pas accéder à internet : le VPN ne se connecte pas, la licence ne peut pas être vérifiée, et la vidéo comme la télémétrie n’arrivent jamais à la station sol en LTE.

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Aucun modem connecté | Linux ne voit pas le modem, ou il manque d’alimentation | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/#check-1) |
| Erreur mentionnant un modem HiLink, ou aucun bouton Connecter pour une clé USB | Mauvais type de modem | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/#check-2) |
| Enregistré sur le réseau, mais sans adresse IPv4 | Mauvais APN, mauvais code PIN, ou pas de données sur la SIM | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/#check-3) |
| Le modem a une adresse IP, mais internet passe encore par le Wi-Fi | La priorité réseau favorise le Wi-Fi | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/#check-4) |
| Fonctionne à la maison, pas sur le terrain (ou l’inverse) | Itinérance, couverture, ou un réseau domestique sur le sous-réseau du modem | [Contrôle 5](https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/#check-5) |

![Page Modem d’UAVcast-Pro avec Traditionnel (PPP) sélectionné et le panneau Aucun modem connecté](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Page Modem avec Traditionnel (PPP) sélectionné et aucun modem branché. Avec un modem connecté, la carte de droite affiche la qualité du signal, l’état, l’opérateur et les informations IPv4.*

## Vérification 1 : le modem est-il détecté ?

Si la page indique **Aucun modem connecté** :

1. Vérifiez que le voyant d’alimentation du modem est allumé et qu’il est bien enfoncé dans un port USB.
2. Un modem peut tirer plus de courant qu’un port USB du Raspberry Pi n’en fournit. Surveillez la ligne **Alimentation** du tableau de bord. Si elle affiche **Tension trop basse - utilisez une alimentation plus puissante**, corrigez d’abord l’alimentation : [Sous-tension et bridage du CPU sur Raspberry Pi](https://docs.uavmatrix.com/fr/troubleshooting/undervoltage-and-throttling/).
3. Sur le Pi, exécutez `lsusb` pour voir le modem, et `mmcli -L` pour savoir si ModemManager l’a trouvé. Un modem HiLink n’apparaît pas dans `mmcli` : il apparaît comme une interface réseau dans `ip addr`.

Le modem apparaît sur la page tout seul dès qu’il est détecté.

## Vérification 2 : choisir le bon type de modem

Il existe deux types de modems USB, et **Type de modem** doit correspondre au vôtre.

|  | **HiLink** | **Traditionnel (PPP)** |
| --- | --- | --- |
| Comment Linux le voit | Une carte réseau (le modem est un petit routeur) | Un modem géré par ModemManager |
| Qui se connecte | Le modem lui-même, automatiquement | UAVcast-Pro, avec les boutons **Connecter** et **Déconnecter** |
| Exemple Huawei | E3372**h** | E3372**s** |

Si vous choisissez **Traditionnel (PPP)** pour un modem HiLink, le journal indique *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Changez **Type de modem** et l’erreur disparaît.

## Vérification 3 : APN, code PIN et SIM

Pour un modem **Traditionnel (PPP)** :

1. Laissez d’abord **Nom du point d'accès (APN, facultatif)** vide. UAVcast-Pro essaie alors l’APN par défaut de votre réseau et les APN connus pour la SIM, et retient celui qui fonctionne (*Found a working … it will be used from now on* dans le journal).
2. Si cela échoue, saisissez l’APN fourni par votre opérateur pour les données mobiles. Certains opérateurs demandent aussi **Nom d'utilisateur (facultatif)** et **Mot de passe (facultatif)**.
3. Si la SIM a un code PIN, saisissez-le dans **Code PIN (facultatif)**, ou désactivez le code PIN en insérant la SIM dans un téléphone. **Déverrouillage requis**, sous **Informations sur le modem**, indique si la SIM est verrouillée.
4. Insérez la SIM dans un téléphone et vérifiez que les données mobiles fonctionnent et que le forfait a encore du volume de données.

Pour un modem **HiLink**, l’APN se règle sur la page web du modem elle-même, généralement à l’adresse `http://192.168.8.1`. Ouvrez-la depuis le Pi, ou branchez le modem sur un ordinateur portable.

> **UAVcast-Pro continue d’essayer**
>
> Un modem Traditionnel se connecte au démarrage et se reconnecte tout seul après une perte de signal. Si un modem se connecte sans obtenir d’adresse, UAVcast-Pro le passe en mode IP brut et réessaie. Attendez une minute après le démarrage avant de modifier les réglages.

## Vérification 4 : faire du modem la route par défaut

Si le Pi est aussi connecté en Wi-Fi ou en Ethernet, le trafic sort par l’interface prioritaire, pas forcément par le modem.

1. Allez dans **Réseaux**.
2. Sous **Priorité réseau**, choisissez **Priorité au modem (mode extérieur)** avant le vol. **Priorité au WiFi (mode intérieur)** économise les données cellulaires à la maison, mais envoie tout par le Wi-Fi.
3. Dans **Interfaces réseau**, vérifiez que l’interface du modem est marquée **Par défaut** et que **Passerelle par défaut** indique *via* l’interface du modem.

![Page Réseaux avec Priorité réseau sur Auto et le tableau des interfaces affichant wlan0 par défaut](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Page Réseaux avec Auto (par défaut du système) actif et le Wi-Fi (wlan0) comme route par défaut. Sélectionnez Priorité au modem (mode extérieur) ici pour router par le modem.*

Testez depuis le Pi, à travers le modem seul :

```bash
ping -c 3 -I wwan0 1.1.1.1   # modem traditionnel (le nom de l’interface peut varier)
ip route                     # la première ligne « default via » est la route utilisée
```

## Vérification 5 : problèmes propres au terrain

- **Itinérance** : une SIM utilisée à l’étranger peut nécessiter une activation de l’itinérance par l’opérateur. Vérifiez avec un téléphone équipé de la même SIM.
- **Couverture** : regardez **Qualité du signal** et **Technologie**. Certaines SIM IoT ne fonctionnent que sur certaines bandes ou technologies.
- **Conflit de sous-réseau** : les modems HiLink attribuent des adresses `192.168.8.x`. Si votre réseau domestique ou de bureau utilise aussi `192.168.8.0/24`, le routage casse. Changez le réseau local ou le sous-réseau du modem.

## Toujours pas d’internet ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Gestionnaire de modem** sélectionné, ajoutez la sortie de `mmcli -m 0` et de `ip route`, et envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)** avec le modèle du modem et l’opérateur.

Voir aussi : [Modem cellulaire](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/cellular-modem/) · [Réseaux](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/modem-no-internet/
