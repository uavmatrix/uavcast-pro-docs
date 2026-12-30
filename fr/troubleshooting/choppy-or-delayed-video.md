# Vidéo saccadée, décalée ou grise en 4G

> Corrigez les saccades, les traces grises et le retard de la vidéo UAVcast-Pro en LTE ou VPN : adaptez le débit, la résolution, la fréquence et la Vitesse de rétablissement du flux à la liaison.

L’image arrive, mais elle saccade, se fige, présente des blocs gris ou accuse plusieurs secondes de retard. Presque toujours, le flux demande plus que ce que la liaison peut transporter, ou l’encodeur envoie les images clés trop rarement pour récupérer les paquets perdus.

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Traces grises ou vertes qui disparaissent après une ou deux secondes | Paquets perdus, et trop peu d’images clés pour récupérer | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/choppy-or-delayed-video/#check-2) |
| Fluide en Wi-Fi, mais saccade ou se fige en LTE | Débit supérieur à ce que la liaison montante cellulaire transporte | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/choppy-or-delayed-video/#check-1) |
| Saccade même sur le réseau local | Limite du CPU du drone, ou la GCS ne décode pas assez vite | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/choppy-or-delayed-video/#check-3) |
| La vidéo a plusieurs secondes de retard sur le drone | Vous regardez l’aperçu du navigateur, ou la GCS met en mémoire tampon | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/choppy-or-delayed-video/#check-4) |

## Vérification 1 : réduire le débit et la résolution

Un lien montant cellulaire est beaucoup plus lent que son débit descendant, et il varie quand le drone passe d’une cellule à l’autre. Commencez bas, puis montez.

1. Allez dans **Caméra → Réglages de la caméra**.
2. Dans **Résolution**, choisissez 1280×720 ou moins.
3. Dans **Choisir la fréquence**, choisissez 15 ou 20.
4. Placez le curseur **Débit :** vers 1000–1500 kbps. `0` signifie auto.
5. Les réglages s’enregistrent au fur et à mesure, et la caméra les prend en compte.
6. Effectuez le vol, ou le trajet, qui vous intéresse. S’il tient, augmentez une seule valeur à la fois.

![Carte Réglages de la caméra avec Résolution, Choisir la fréquence, Débit et Vitesse de rétablissement du flux](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Caméra → Réglages de la caméra : Résolution, Choisir la fréquence, Débit et Vitesse de rétablissement du flux sont les valeurs à régler selon la liaison montante.*

> **Quel débit supporte la liaison ?**
>
> **Tableau de bord → Trafic réseau** affiche le débit d’émission en direct par interface. Si l’interface du modem reste au même plafond quel que soit le débit réglé, ce plafond est celui de votre liaison montante.

## Vérification 2 : rétablissement du flux plus rapide

Les traces grises viennent de paquets perdus. Le décodeur ne peut réparer l’image qu’à l’image clé suivante. **Vitesse de rétablissement du flux** règle la fréquence à laquelle les images clés sont envoyées.

1. Dans **Caméra → Réglages de la caméra**, repérez **Vitesse de rétablissement du flux**.
2. Déplacez le curseur depuis **Auto** vers **Ultra rapide** : moins d’images entre deux images clés réparent l’image plus vite, mais consomment davantage de bande passante. Vers **Économie de bande passante**, la bande passante est économisée, mais la récupération est lente. L’indication sous le curseur (par exemple *Compatible VPN/WiFi*) précise à quoi convient chaque position.
3. Enregistrez, puis comparez. Si la liaison est très lente, combinez une vitesse de rétablissement plus rapide avec un débit plus bas (vérification 1).

Sur **Auto**, UAVcast-Pro envoie une image clé par seconde (une tous les *i/s* images, ou toutes les 30 images quand la fréquence est en Auto).

## Vérification 3 : contrôler la charge du CPU

UAVcast-Pro encode le H.264 par logiciel. Sur un Raspberry Pi Zero 2 W, ou avec deux caméras qui diffusent en même temps, le CPU peut saturer.

1. Ouvrez **Caméra → Réglages de la caméra** et regardez la carte **Charge système**.
2. Si elle indique **Le CPU approche de sa limite. Réduisez la résolution ou le débit.**, faites exactement cela.
3. Avec **Double flux** activé, réduisez la résolution ou le débit d’un flux, ou désactivez le second flux.
4. Vérifiez sur le **Tableau de bord** si **Ralenti (chaleur ou alimentation)** apparaît sous **Alimentation**. Un CPU bridé encode plus lentement. Voir [Sous-tension et bridage du CPU sur Raspberry Pi](https://docs.uavmatrix.com/fr/troubleshooting/undervoltage-and-throttling/).

## Vérification 4 : savoir quel flux vous regardez

L’**Aperçu en direct** dans le navigateur et la fenêtre vidéo de la **Carte de vol** passent par le serveur média intégré, qui ajoute du délai. Ils servent à la configuration, pas au pilotage. Le flux vers votre station sol passe directement en UDP et a une latence bien plus faible.

Si la station sol elle-même accuse du retard :

- Dans QGroundControl, vérifiez que le mode à faible latence est activé dans les réglages vidéo.
- Dans les pipelines GStreamer, utilisez `sync=false` sur le puits vidéo, comme dans la [commande de test](https://docs.uavmatrix.com/fr/troubleshooting/no-video-in-gcs/#check-5).
- Par VPN, vérifiez que ZeroTier ou Tailscale joint le drone directement et non via un relais. Tailscale affiche le relais utilisé sous **Relais** sur la page **Réseau privé virtuel**.

## Vérification 5 : contrôler le signal cellulaire

Allez dans **Modem** et regardez **Qualité du signal** et **Technologie** sous **Informations sur le modem**. Un signal faible, ou un repli de LTE vers la 3G, réduit la liaison montante. Éloignez le modem du contrôleur de vol, des ESC et des câbles d’alimentation, ou utilisez un modem à antennes externes.

## Toujours saccadé ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) (**Serveur caméra**, 30 dernières minutes) et envoyez-les à **[support@uavmatrix.com](mailto:support@uavmatrix.com)** avec le modèle de votre caméra, la résolution, la fréquence, le débit et le type de liaison que vous utilisez en vol.

Voir aussi : [Réglages de la caméra](https://docs.uavmatrix.com/fr/uavcast-pro/camera/) · [Modem cellulaire](https://docs.uavmatrix.com/fr/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/choppy-or-delayed-video/
