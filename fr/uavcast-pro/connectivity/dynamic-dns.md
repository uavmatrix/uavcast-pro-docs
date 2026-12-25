# DNS dynamique

> Gardez un nom d’hôte pointé vers l’adresse IP publique changeante de votre drone avec le DNS dynamique d’UAVcast-Pro (No-IP, DynDNS, DuckDNS ou une URL générique), et sachez quand un VPN est le meilleur choix.

Le DNS dynamique maintient un nom d’hôte, comme `mydrone.ddns.net`, pointé vers l’adresse IP publique actuelle du drone. UAVcast-Pro vérifie l’IP publique toutes les 5 minutes et met à jour votre fournisseur DNS lorsqu’elle change. Ouvrez **DNS dynamique** dans la barre latérale.

> **Les liaisons cellulaires ont le plus souvent besoin d’un VPN**
>
> Le DNS dynamique n’est utile que si l’adresse IP publique du drone peut recevoir des connexions entrantes. La plupart des opérateurs mobiles placent les cartes SIM derrière un NAT de niveau opérateur : l’IP publique appartient alors à l’opérateur, et non à votre drone. Utilisez un [VPN](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/vpn/), sauf si votre carte SIM dispose d’une adresse IP publique (souvent appelée « statique » ou « M2M »).

Le DNS dynamique ne change pas la destination de la télémétrie et de la vidéo : elles vont toujours aux adresses IP des [stations au sol](https://docs.uavmatrix.com/fr/uavcast-pro/ground-stations/). Il sert à atteindre l’interface web ou SSH du drone depuis l’extérieur.

## Le configurer

1. Créez un nom d’hôte auprès de votre fournisseur DNS (No-IP, DynDNS ou DuckDNS).
2. Dans UAVcast-Pro, ouvrez **DNS dynamique**. Réglez **Activer le DNS dynamique ?** sur **Oui**.
3. Choisissez votre **Système DNS**.
4. Saisissez le nom d’utilisateur de votre compte (le champ est intitulé **Configuration du DNS dynamique**), votre **Mot de passe** et le nom d’hôte dans **Alias**. Pour DuckDNS, mettez votre jeton dans le champ du nom d’utilisateur et n’importe quelle valeur dans **Mot de passe** (le formulaire l’exige, DuckDNS l’ignore). Les champs s’enregistrent dès que vous les quittez.
5. Sélectionnez **Connecter** pour lancer la mise à jour. Elle envoie tout de suite l’IP actuelle, puis vérifie toutes les 5 minutes. **Déconnecter** arrête la mise à jour.

![Gestionnaire DNS dynamique avec Activer le DNS dynamique ? réglé sur Non, champs nom d’utilisateur, mot de passe et alias vides, et Système DNS noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Gestionnaire DNS dynamique avant son activation.*

## Référence des réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Activer le DNS dynamique ?** | **Non** | **Oui**, **Non** |  |
| **Système DNS** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **générique** |  |
| **URL DNS** | vide | URL de mise à jour | Uniquement pour **générique**. L’URL de mise à jour compatible DynDNS du fournisseur. |
| **Configuration du DNS dynamique** (nom d'utilisateur) | vide |  | Le nom d’utilisateur de votre compte DNS, ou votre jeton pour DuckDNS. L’interface nomme ce champ de façon peu claire : c’est bien le nom d’utilisateur. |
| **Mot de passe** | vide |  | Le mot de passe de votre compte DNS. Exigé par le formulaire ; ignoré pour DuckDNS. |
| **Alias** | vide | nom d’hôte | Le nom d’hôte à mettre à jour, par exemple `mydrone.ddns.net`. |
| Intervalle de mise à jour | 5 minutes | fixe |  |

La ligne **DNS dynamique** du [tableau de bord](https://docs.uavmatrix.com/fr/uavcast-pro/dashboard/) indique si la mise à jour est en cours. Les **Journaux des actions** affichent chaque mise à jour et la réponse du fournisseur.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/dynamic-dns/
