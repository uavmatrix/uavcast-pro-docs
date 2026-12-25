# Ouvrir UAVcast-Pro à distance

> Accédez aux réglages UAVcast-Pro d’un drone depuis n’importe où, via Fleet Manager : par le proxy intégré, sans VPN, ou directement par le VPN de votre organisation.

Vous pouvez modifier les réglages UAVcast-Pro d’un drone (caméra, modem, stations au sol, etc.) sans être sur le même réseau que lui. Sur la [page du drone](https://docs.uavmatrix.com/fr/fleet-manager/fleet/uav-details/), la carte **Application UAVcast** comporte deux boutons :

| Bouton | Mode de connexion | Utilisation |
| --- | --- | --- |
| **Ouvrir via proxy** | Par la connexion chiffrée de Fleet Manager jusqu’au drone. Fonctionne pour tout drone en ligne, sans VPN. | Modifications de configuration et gestion de base. |
| **Ouvrir via VPN** | Ouvre `http://<drone VPN address>` directement. Affiché seulement lorsque le drone est sur le VPN de votre organisation, et votre ordinateur doit aussi être sur ce VPN. | Tout, y compris la carte de vol en direct et la télémétrie. |

Le proxy est réservé aux propriétaires et aux administrateurs. Fleet Manager le refuse aux observateurs avec **Accès refusé. Seuls les administrateurs peuvent accéder à UAVcast à distance.**

## Ouvrir via proxy

1. Sur la page du drone, sélectionnez **Ouvrir via proxy**.
2. Lisez la boîte **Accès distant à UAVcast via proxy** et sélectionnez **Continuer**.
3. UAVcast-Pro s’ouvre dans un nouvel onglet, sur sa page **Application**. Connectez-vous avec l’utilisateur UAVcast-Pro du drone : le proxy ne transmet pas votre identifiant Fleet Manager. (Un drone qui n’a pas encore d’utilisateur UAVcast-Pro s’ouvre sans connexion.)

![Boîte Accès distant à UAVcast via proxy listant les fonctions indisponibles](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Boîte Accès distant à UAVcast via proxy, avec la liste des fonctions WebSocket indisponibles : télémétrie en direct, état de la connexion MAVLink et carte de vol.*

Le proxy transporte les requêtes de pages ordinaires, pas les connexions en direct. **Fonctions WebSocket indisponibles** signifie que les éléments suivants ne fonctionnent pas à travers lui :

- la télémétrie en direct et les mises à jour en temps réel
- l’état de la connexion MAVLink
- la carte de vol

Chaque requête dispose de 30 secondes pour aboutir. Sur une liaison lente, les grandes pages peuvent expirer avec **Délai de la requête dépassé. UAVcast est peut-être injoignable.** Si le drone est hors ligne, vous obtenez **Drone hors ligne. L’interface UAVcast n’est pas disponible.**

> **Soyez prudent avec les réglages réseau passant par le proxy**
>
> Le proxy passe par la connexion Internet propre au drone. Si vous modifiez le modem, la **priorité réseau** ou les réglages VPN et que le drone perd Internet, le proxy est coupé aussi, et il faut un accès local pour réparer.

## Ouvrir via VPN

Connectez votre ordinateur au VPN de l’organisation de la même façon qu’une station au sol (voir [Connecter une station au sol](https://docs.uavmatrix.com/fr/fleet-manager/connect-gcs/)). Ensuite, **Ouvrir via VPN** ouvre directement l’interface du drone, avec toutes les fonctions en direct. C’est le meilleur choix pour tout ce qui va au-delà d’un simple réglage.

Source: https://docs.uavmatrix.com/fr/fleet-manager/fleet/remote-uavcast/
