# L’installation échoue

> Corrigez les erreurs de l’installateur UAVcast-Pro comme No installation candidate found ou failed dependencies : vérifiez l’OS 64 bits, l’internet, le disque et le journal d’installation.

Vous avez lancé `curl -fsSL https://install.uavmatrix.com | sudo bash`, et l’installation s’est arrêtée avec une erreur, est restée bloquée, ou s’est terminée sans interface web fonctionnelle.

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| No installation candidate for … found! | OS 32 bits ou architecture non prise en charge | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/installation-fails/#check-1) |
| Failed to update package lists, ou Failed to install dependencies | Pas d’internet, ou configuration apt cassée | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/installation-fails/#check-2) |
| Bloqué longtemps sur un Pi Zero 2 W | Mémoire faible et stockage lent | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/installation-fails/#check-3) |
| Service failed to start | Un composant n’a pas pu démarrer après l’installation | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/installation-fails/#check-4) |

## Vérification 1 : système d’exploitation 64 bits

UAVcast-Pro v6 demande un OS 64 bits : arm64 ou amd64 (PC x86). Sur arm64, les cartes autres qu’un Raspberry Pi (Jetson et autres cartes ARM) demandent UAVcast-Pro 6.5.3 ou une version ultérieure ; les anciens installateurs s’arrêtent avec *Device is not a Raspberry Pi*.

```bash
dpkg --print-architecture   # doit afficher arm64 ou amd64
uname -m                    # aarch64 ou x86_64
```

Si vous voyez `armhf`, `armv7l` ou `i686`, vous êtes sur un OS 32 bits. Écrivez l’image **Raspberry Pi OS (64-bit)** avec Raspberry Pi Imager, puis relancez l’installation. Les systèmes pris en charge sont Raspberry Pi OS, Debian et Ubuntu ; voir [Matériel compatible](https://docs.uavmatrix.com/fr/reference/supported-hardware/).

## Vérification 2 : internet et apt

L’installateur télécharge UAVcast-Pro et les paquets système, puis installe ZeroTier et Tailscale.

1. Vérifiez l’accès à internet : `curl -I https://install.uavmatrix.com`.
2. Lancez `sudo apt update` à la main et corrigez les erreurs affichées, par exemple un dépôt tiers dont la clé a expiré.
3. Relancez l’installateur. Il est sans risque de le lancer plusieurs fois.

## Vérification 3 : cartes à faible puissance

Sur un Raspberry Pi Zero 2 W, l’installation prend beaucoup plus de temps que sur un Pi 4 ou 5, et l’installateur affiche une estimation. Laissez-le terminer. Utilisez une carte SD rapide et une alimentation stable : une coupure par sous-tension pendant l’installation laisse une installation inachevée.

## Vérification 4 : lire le journal de l’installateur

L’installateur écrit tout dans `/opt/uavcast-pro/installer.log`.

```bash
sudo tail -n 100 /opt/uavcast-pro/installer.log
```

Regardez les dernières lignes d’erreur. Si l’installateur échoue avant de pouvoir créer `/opt/uavcast-pro`, le journal se trouve dans `/tmp/uavcast-installer.log`.

## Installer une version précise

Pour lister les versions disponibles pour votre architecture, ou en installer une :

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l          # lister les versions
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2  # installer la 6.5.2
```

## Toujours en échec ?

Envoyez `/opt/uavcast-pro/installer.log`, la sortie de `cat /etc/os-release` et de `dpkg --print-architecture`, ainsi que le modèle de votre carte, à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Voir aussi : [Installer UAVcast-Pro](https://docs.uavmatrix.com/fr/get-started/installation/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/installation-fails/
