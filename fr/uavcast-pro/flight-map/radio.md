# Onglet Radio

> Consultez en direct les valeurs PWM des canaux RC et le RSSI de votre contrôleur de vol dans l’onglet Radio d’UAVcast-Pro, pour vérifier les interrupteurs de la radiocommande et la commutation caméra RC.

L’onglet Radio affiche l’entrée RC que le contrôleur de vol reçoit de votre radiocommande : la valeur PWM de chaque canal et le RSSI (puissance du signal). Utilisez-le pour vérifier l’affectation des interrupteurs, par exemple le canal utilisé pour la [commutation caméra RC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/multi-camera/), sans connecter de station au sol. Ouvrez **Carte de vol → Radio**.

![Onglet Radio avec le badge RSSI, les quatre canaux principaux et les canaux auxiliaires, tous à 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Carte de vol → Radio sur une unité de banc sans récepteur RC : chaque canal affiche donc 0.*

## Ce que vous voyez

- **RSSI** : la puissance du signal du récepteur remontée par le contrôleur de vol, classée **Pas de signal**, **Faible**, **Moyen**, **Bon** ou **Excellent**. Le RSSI doit être configuré sur le contrôleur de vol (`RSSI_TYPE` sur ArduPilot).
- **Commandes principales** : **Canal 1 - Roulis**, **Canal 2 - Tangage**, **Canal 3 - Gaz** et **Canal 4 - Lacet**, selon la disposition de Mission Planner.
- **Canaux auxiliaires** : les autres canaux.

Les valeurs PWM vont en général de 1000 (min) à 2000 (max). Un canal qui ne bouge jamais n’est pas affecté sur la radiocommande, ou le récepteur ne l’envoie pas.

Les valeurs proviennent du message `RC_CHANNELS` du contrôleur de vol : elles ne se mettent à jour que lorsque la liaison avec le contrôleur de vol est **Connecté**.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/flight-map/radio/
