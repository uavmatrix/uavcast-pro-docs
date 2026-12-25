# Caméra non détectée

> UAVcast-Pro affiche Aucune caméra disponible ? Vérifiez la nappe CSI, rpicam-hello, la prise en charge caméra sous Ubuntu et v4l2-ctl pour les caméras USB.

**Caméra → Réglages de la caméra** affiche **Aucune caméra disponible** dans **Choisir la caméra**, la caméra recherchée n’apparaît pas dans la liste, ou les **Journaux des actions** indiquent *No camera detected*.

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Une caméra CSI Raspberry Pi (nappe) est absente | Câble, connecteur ou pile caméra | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/#check-1) |
| Caméra CSI sous Ubuntu | Ubuntu n’inclut pas la pile caméra du Raspberry Pi par défaut | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/#check-2) |
| Une caméra USB est absente | Non vue par Linux, ou ce n’est pas un périphérique de capture vidéo | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/#check-3) |
| Caméra présente dans la liste, mais la vidéo ne démarre jamais | Résolution non prise en charge, ou un autre programme l’utilise | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/#check-4) |

## Vérification 1 : caméra CSI du Raspberry Pi

1. Éteignez le Pi. Rebranchez fermement la nappe aux deux extrémités, contacts dans le bon sens, puis refermez les verrous du connecteur. Un Pi 5 et un Pi Zero 2 W demandent la nappe plus étroite à 22 broches.

2. Démarrez le Pi et lancez cette commande dessus :

   ```bash
   rpicam-hello --list-cameras
   ```

   Sur les anciennes images de Raspberry Pi OS, la commande est `libcamera-hello --list-cameras`.

3. Si la caméra n’apparaît pas ici, Linux ne la voit pas. Essayez un autre câble ou une autre caméra avant de modifier quoi que ce soit dans UAVcast-Pro.

4. Si elle apparaît, redémarrez la caméra depuis la page Caméra (**Redémarrer**, ou **Arrêter** puis **Départ**) et ouvrez à nouveau **Choisir la caméra**. Chaque caméra CSI apparaît comme une entrée distincte, par exemple *CSI Camera 0 - imx708 (libcamera)*.

> **Deux caméras CSI**
>
> Pour deux caméras, le pilote a besoin de plus de mémoire. Depuis la v6.2.2, l’installateur augmente automatiquement la mémoire CMA dans `config.txt` pour les configurations multi-caméras. Redémarrez après l’installation si vous avez ajouté la seconde caméra plus tard.

## Vérification 2 : caméra CSI sous Ubuntu ou Debian

UAVcast-Pro utilise `rpicam-vid` pour les caméras CSI. L’installateur installe `rpicam-apps` (ou `rpicam-apps-core`) sur Raspberry Pi OS et Debian. Sous Ubuntu, la pile caméra du Raspberry Pi n’est pas empaquetée, et le journal indique : *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Utilisez Raspberry Pi OS 64 bits si vous avez besoin d’une caméra CSI, ou une caméra USB sous Ubuntu.

## Vérification 3 : caméra USB

1. Branchez la caméra directement sur l’ordinateur compagnon, pas sur un hub sans alimentation.

2. Exécutez :

   ```bash
   v4l2-ctl --list-devices
   ```

3. Si la caméra est absente, Linux ne la voit pas. Vérifiez avec `lsusb` et essayez un autre port et un autre câble.

4. Si elle apparaît, redémarrez-la avec **Redémarrer** sur la page Caméra, puis ouvrez à nouveau **Choisir la caméra**.

La plupart des webcams UVC fonctionnent, par exemple les Logitech C920 et C615. Les caméras qui ne fournissent qu’un format que l’encodeur ne peut pas traiter, ou les périphériques qui ne sont pas des périphériques de capture vidéo (certaines cartes d’acquisition), n’apparaissent pas dans la liste.

## Vérification 4 : caméra présente, mais la vidéo ne démarre pas

- Si le journal indique *Camera … does not support …x… - streaming at …x… instead*, choisissez dans **Résolution** une résolution que la caméra prend en charge.
- Fermez tout autre programme qui utilise la caméra. Un seul programme peut l’ouvrir à la fois.
- Si **Activer la caméra ?** affiche *Autorisations insuffisantes*, passez à la v6.5.2 ou à une version ultérieure, qui a corrigé ce point.

## Toujours pas détectée ?

[Téléchargez les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/) avec **Tous les journaux** sélectionné, ajoutez la sortie de `rpicam-hello --list-cameras` ou de `v4l2-ctl --list-devices`, puis envoyez le tout à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Voir aussi : [Réglages de la caméra](https://docs.uavmatrix.com/fr/uavcast-pro/camera/) · [Matériel compatible](https://docs.uavmatrix.com/fr/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/camera-not-detected/
