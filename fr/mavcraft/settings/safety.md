# Sécurité

> Réglez ce que fait votre véhicule ArduPilot ou PX4 en cas de batterie faible, de radio ou de station au sol perdue, ainsi que l’altitude de retour, la vitesse d’atterrissage et la géofence, dans MavCraft GCS.

L’onglet **Sécurité** sur le bord droit règle ce que fait le véhicule seul quand quelque chose tourne mal. Ces réglages sont des paramètres du véhicule : ils continuent de fonctionner quand MavCraft est fermé.

Une valeur est envoyée au véhicule dès que vous la modifiez. Vous ne voyez que les sections et les réglages que votre véhicule possède. Les images montrent un copter ArduPilot. **Afficher tous les paramètres** ouvre la liste complète dans Param.

> **Testez avant de vous y fier**
>
> Après un changement, vérifiez-le au sol, hélices retirées, ou volez d’abord dans le [simulateur](https://docs.uavmatrix.com/fr/mavcraft/simulator/).

## Batterie

![La section Batterie : tension basse 14 V avec action RTL, tension critique 13,2 V avec action Atterrir, capacité basse désactivée et capacité 5200 mAh](https://docs.uavmatrix.com/fr/img/mavcraft/settings/safety-battery.webp)

Il y a deux niveaux. **Bas** doit laisser assez d’énergie pour rentrer. **Critique** est la dernière chance d’atterrir.

- **Tension basse** et **Action niveau bas :** en général **RTL**.
- **Tension critique** et **Action critique :** en général **Atterrir**.
- **Capacité basse :** compte aussi comme bas quand il reste moins de ce nombre de mAh. 0 désactive.
- **Capacité :** la taille de la batterie en mAh.

Un point de départ courant pour une LiPo est 3,5 V par cellule pour le niveau bas, et 3,3 V pour le niveau critique. Pour 4 cellules, cela fait 14,0 V et 13,2 V. Vérifiez la fiche technique de votre batterie.

Sur PX4, les niveaux sont exprimés en pourcentage : **Bas**, **Critique** et **Seuil d’urgence**.

## Radio

![La section Radio : Action radio RTL et PWM radio 975 µs](https://docs.uavmatrix.com/fr/img/mavcraft/settings/safety-radio.webp)

Ce que fait le véhicule quand le signal de la radiocommande est perdu.

- **Action radio :** en général **RTL**.
- **PWM radio :** le signal est considéré comme perdu quand les gaz sont en dessous de cette valeur. Réglez-la au moins 10 µs sous votre plus bas niveau de gaz, et au-dessus de ce que le récepteur envoie quand il a perdu la radiocommande.

Sur PX4, **Délai de perte radio** est la durée pendant laquelle le signal doit être absent.

## Liaison avec la station au sol

![La section Liaison station : Action station sol RTL et Délai station sol 5 secondes](https://docs.uavmatrix.com/fr/img/mavcraft/settings/safety-gcs.webp)

Ce que fait le véhicule quand il n’entend plus MavCraft.

- **Action station sol :** ce qu’il faut faire. Activez ce réglage quand vous volez sans radiocommande, par exemple en 4G.
- **Délai station sol :** le nombre de secondes à attendre. Un réseau mobile peut avoir de courtes coupures, donc 5 secondes ou plus évitent les fausses alertes.

> **remarque**
>
> Avec ce réglage activé, fermer MavCraft ou sa liaison en vol déclenche aussi l’action.

## EKF

![La section EKF : Action EKF Atterrir et seuil EKF 0.8](https://docs.uavmatrix.com/fr/img/mavcraft/settings/safety-ekf.webp)

L’EKF estime la position du véhicule. Quand il n’est plus sûr de cette position, par exemple avec un GPS médiocre ou une boussole perturbée, cette action démarre. Gardez le seuil à 0.8, sauf si vous savez pourquoi vous le modifiez.

## Retour

![La section Retour : altitude de retour 30 m, vitesse de retour 0, orbiter au point de départ 5 secondes et vitesse d’atterrissage 0,5 m/s](https://docs.uavmatrix.com/fr/img/mavcraft/settings/safety-return.webp)

- **Altitude de retour :** le véhicule monte à cette hauteur avant de rentrer. Réglez-la plus haut que chaque arbre, mât et bâtiment autour de vous.
- **Vitesse de retour :** 0 utilise la vitesse normale du véhicule.
- **Orbiter au point de départ :** la durée pendant laquelle il attend au-dessus du point de départ avant d’atterrir.
- **Vitesse d’atterrissage :** la vitesse de la dernière partie de l’atterrissage.

## Géofence

![La section Géofence : géofence activée, altitude max 100 m, rayon 300 m et action de géofence RTL ou Atterrir](https://docs.uavmatrix.com/fr/img/mavcraft/settings/safety-fence.webp)

Une limite à laquelle le véhicule fait demi-tour.

- **Géofence :** activée ou désactivée.
- **Altitude max** et **Rayon :** mesurés depuis le point de départ.
- **Action de géofence :** ce qui se passe quand elle est atteinte.

Pour dessiner sur la carte les zones à rester dedans et les zones à éviter, utilisez l’onglet **Géofence** de [Plan](https://docs.uavmatrix.com/fr/mavcraft/plan/).

## Offboard (PX4)

![La section Offboard sur un véhicule PX4 : Action en cas de perte Offboard, mode Position](https://docs.uavmatrix.com/fr/img/mavcraft/settings/px4-offboard.webp)

Ce que fait un véhicule PX4 quand l’ordinateur compagnon qui le pilote en mode Offboard se tait.

## Autres autopilotes

Certains contrôleurs de vol se déclarent ArduPilot ou PX4, mais utilisent leurs propres noms de paramètres. MavCraft liste alors les paramètres qui semblent liés à la sécurité. Lisez le manuel du contrôleur de vol avant de les modifier.

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/safety/
