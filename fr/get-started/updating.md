# Mettre à jour UAVcast-Pro

> Mettez à jour UAVcast-Pro depuis l'interface web ou la ligne de commande, installez une version antérieure, et découvrez ce qui est conservé : vos réglages, le port du serveur et les enregistrements.

Mettez à jour UAVcast-Pro depuis **Application → Mettre à jour l'application** dans l'interface web, ou en relançant l'installateur en SSH. Les deux méthodes conservent vos réglages, vos utilisateurs, votre licence et vos enregistrements. Le drone doit avoir accès à Internet, et vous devez redémarrer à la fin de la mise à jour.

> **Ne jamais mettre à jour avant un vol**
>
> Une mise à jour arrête tous les services UAVcast-Pro, y compris la télémétrie et la vidéo, et nécessite un redémarrage. Effectuez la mise à jour au sol, avec le drone désarmé.

## Mettre à jour depuis l'interface web

1. Allez dans **Application**. La carte **Mettre à jour l'application** affiche la **Version actuelle** et la **Dernière version**. Une bannière verte *Nouvelle version … disponible* apparaît lorsqu'une version plus récente existe.
2. Laissez **Sélectionner la version à installer** sur la dernière version, ou choisissez-en une autre.
3. Sélectionnez **Mettre à jour vers …** (ou **Mettre à jour maintenant**). **Progression** affiche les étapes de téléchargement et d'installation. Cela prend quelques minutes, davantage sur un Pi Zero 2 W ou un Pi 3.
4. Lorsque la bannière **Redémarrage en attente** apparaît, sélectionnez **Redémarrer maintenant**. L'appareil redémarre.
5. Rouvrez l'interface web et vérifiez la **Version actuelle**.

![Carte Mettre à jour l'application avec la version actuelle et la dernière version, une bannière Nouvelle version disponible et le bouton de mise à jour](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Application → Mettre à jour l'application avec une version plus récente disponible.*

## Mettre à jour depuis la ligne de commande

Relancez l'installateur. Il remplace les fichiers du programme et conserve la base de données :

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Pour installer une version précise, listez les versions (pas besoin de droits root), puis installez-en une avec `-b` :

```bash
# Lister les versions disponibles pour cet appareil
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Installer une version précise
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Revenir à une version antérieure

Choisissez la version antérieure dans **Sélectionner la version à installer** et mettez à jour comme d'habitude, ou utilisez `-b` en ligne de commande. Les réglages faits dans une version plus récente peuvent ne pas exister dans la version antérieure.

## Ce qu'une mise à jour conserve et remplace

| Conservé | Remplacé |
| --- | --- |
| Base de données des réglages (`/opt/uavcast-pro/uavcast.db`) : stations sol, caméra, modem, VPN, utilisateurs, licence | Fichiers du programme dans `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Enregistrements et journaux de télémétrie | Fichiers de services systemd |
| Adhésion à ZeroTier et Tailscale | Paquets système dont dépend UAVcast-Pro (mis à jour par apt) |

À partir d'UAVcast-Pro 6.5.3, un **Port du serveur** personnalisé défini sur la page Application est conservé lors d'une mise à jour. Les versions antérieures le remettaient à 80 : après une mise à jour depuis l'une d'elles, ouvrez l'interface web sur le port 80 et enregistrez à nouveau votre port.

## Voir les nouveautés

Chaque version est présentée avec ses modifications dans les [nouveautés](https://docs.uavmatrix.com/fr/reference/changelog/). Lisez-les avant de mettre à jour un drone en exploitation.

Source: https://docs.uavmatrix.com/fr/get-started/updating/
