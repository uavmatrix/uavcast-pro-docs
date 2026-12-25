# Installer UAVcast-Pro

> Installez UAVcast-Pro en une seule commande sur Raspberry Pi OS, Debian ou Ubuntu 64 bits (arm64 ou amd64), puis ouvrez l'interface web et créez un utilisateur administrateur.

Installer en une commande

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Exécutez-la sur l’ordinateur compagnon (Raspberry Pi OS 64 bits, Debian ou Ubuntu, avec internet). Les étapes ci-dessous expliquent ce qu’elle fait et comment préparer l’appareil.

> Vous avez besoin d’une licence UAVcast-Pro pour activer le drone. Achetez-en une dans la boutique UAVmatrix.
>
> [Acheter UAVcast-Pro](https://uavmatrix.com/fr/checkout) · [Voir les offres et les tarifs](https://uavmatrix.com/fr/products)

UAVcast-Pro s'installe avec une seule commande sur tout système Linux 64 bits dérivé de Debian : Raspberry Pi OS, Debian ou Ubuntu, en arm64 ou amd64. L'installateur télécharge la dernière version, installe ses dépendances et ses services, puis affiche l'adresse de l'interface web une fois terminé. L'opération prend environ 10 minutes, ou environ 30 minutes sur un Raspberry Pi Zero 2 W, 2 ou 3.

## Avant de commencer

- Un système 64 bits sur l'ordinateur compagnon. Vérifiez avec `uname -m` : il doit afficher `aarch64` ou `x86_64`.
- Au moins 500 Mo libres sur le disque système (`df -h /`).
- Un accès à Internet sur l'appareil pendant l'installation.
- Une connexion SSH ou un clavier et un écran sur l'appareil, et un utilisateur avec les droits `sudo`.

## Étape 1 : graver le système d'exploitation

**Raspberry Pi**

1. Ouvrez [Raspberry Pi Imager](https://www.raspberrypi.com/software/) et choisissez votre modèle de Pi.
2. Choisissez **Raspberry Pi OS (64-bit)**. La version **Lite** suffit et laisse plus de processeur à la vidéo.
3. Ouvrez les paramètres de personnalisation du système. Définissez un nom d'hôte, un nom d'utilisateur et un mot de passe, votre réseau Wi-Fi et votre pays, puis activez SSH.
4. Écrivez la carte, insérez-la dans le Pi et mettez-le sous tension.

Ubuntu Server 64 bits pour Raspberry Pi fonctionne aussi.

**Autres cartes arm64**

Gravez l'image Ubuntu ou Debian 64 bits du fabricant (par exemple l'Ubuntu de JetPack sur NVIDIA Jetson), terminez la configuration au premier démarrage et activez SSH.

Les cartes arm64 autres qu'un Raspberry Pi nécessitent UAVcast-Pro 6.5.3 ou une version ultérieure ; les anciens installateurs s'arrêtent avec *Device is not a Raspberry Pi*.

**PC x86-64**

Installez Debian ou Ubuntu 64 bits (Server ou Desktop). L'installateur ne vérifie pas la version : utilisez une version récente et prise en charge, par exemple Ubuntu 22.04 LTS ou plus récente.

Connectez-vous ensuite en SSH et mettez à jour le système :

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Étape 2 : lancer l'installateur

Sur le drone :

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

L'installateur :

1. Détecte l'architecture et télécharge la version correspondante dans `/opt/uavcast-pro`.
2. Installe les paquets système dont il a besoin : NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python et d'autres.
3. Sur un Raspberry Pi, libère l'UART GPIO pour le contrôleur de vol (retire la console série de `cmdline.txt`, déplace le Bluetooth hors de l'UART) et augmente la mémoire réservée à la caméra pour les installations à deux caméras. Vos fichiers `config.txt` et `cmdline.txt` d'origine sont sauvegardés au préalable.
4. Installe ZeroTier, Tailscale, mavlink-router et MediaMTX.
5. Installe et démarre les services UAVcast-Pro.
6. Vérifie que les outils essentiels sont présents et affiche l'adresse web.

Une fois terminé, vous voyez :

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

Redémarrez pour que les changements de l'UART et de la caméra soient pris en compte :

```bash
sudo reboot
```

> **Laisser finir les cartes lentes**
>
> Sur un Pi Zero 2 W, la barre de progression peut rester figée pendant plusieurs minutes pendant qu'apt travaille. Ne lancez pas une deuxième installation : l'installateur refuse de tourner deux fois, et une seconde copie ne fait que ralentir la première. Le journal complet se trouve dans `/opt/uavcast-pro/installer.log`.

### Installer une version précise

Listez les versions disponibles pour votre architecture :

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Installez l'une d'elles avec `-b` :

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Vous pouvez aussi changer de version plus tard depuis l'interface web. Voir [Mettre à jour UAVcast-Pro](https://docs.uavmatrix.com/fr/get-started/updating/).

## Étape 3 : ouvrir l'interface web

Sur un ordinateur du même réseau, ouvrez un navigateur et allez à l'adresse affichée par l'installateur, par exemple `http://192.168.1.50`. L'interface web fonctionne sur le port **80**.

Si vous ne connaissez pas l'adresse :

- Essayez le nom d'hôte défini dans Raspberry Pi Imager, par exemple `http://raspberrypi.local`. Cela nécessite mDNS, qui fonctionne sur la plupart des réseaux domestiques et sous macOS, Linux et Windows 10 ou plus récent.
- Cherchez l'appareil dans la liste des clients connectés de votre routeur.
- Sur l'appareil, exécutez `hostname -I`.

La première page affichée est **Application**, car UAVcast-Pro n'a pas encore de licence. La barre latérale reste grisée (*Fonction soumise à licence*) tant que l'appareil n'est pas sous licence.

## Étape 4 : activer votre licence

Dans **Application → Gestion des licences**, collez votre clé dans **Saisir la clé de licence** et sélectionnez **Valider**. L'appareil a besoin d'un accès Internet pour cela. Le détail de la procédure, des emplacements d'appareils et du transfert d'une licence est dans [Licence et activation](https://docs.uavmatrix.com/fr/get-started/license-activation/).

## Étape 5 : créer un utilisateur administrateur

Une installation neuve n'a **aucun utilisateur et aucune connexion** : toute personne qui peut atteindre l'interface web a un accès administrateur complet. Créez un compte administrateur avant de connecter le drone à un réseau partagé ou à Internet.

1. Allez dans **Utilisateurs** dans la barre latérale (sous **Gestion**).
2. Sélectionnez **Ajouter un utilisateur**.
3. Saisissez un **Nom d'utilisateur** (3 caractères minimum) et un **Mot de passe** (6 caractères minimum). Le premier utilisateur est toujours **Administrateur**.
4. Sélectionnez **Créer l'utilisateur**.

Désormais, l'interface web demande une connexion. Les sessions durent 7 jours. Voir [Utilisateurs et accès](https://docs.uavmatrix.com/fr/uavcast-pro/users/) pour les comptes en lecture seule.

## Ce qui est installé

| Élément | Emplacement |
| --- | --- |
| Application, binaires, base de données (`uavcast.db`), journaux | `/opt/uavcast-pro` |
| Journal de l'installateur | `/opt/uavcast-pro/installer.log` |
| Services systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Configuration du routeur MAVLink | `/etc/mavlink-router/main.conf` (générée par UAVcast-Pro, ne la modifiez pas) |

Vérifiez que le service web fonctionne :

```bash
sudo systemctl status uavcast-web
```

## Désinstallation

L'installateur a un mode de désinstallation. Il arrête et supprime tous les services UAVcast-Pro, la base de données des réglages et les fichiers du programme dans `/opt/uavcast-pro`, et supprime ZeroTier, Tailscale et Redis si UAVcast-Pro les a installés. Les paquets généraux comme NetworkManager, ModemManager et GStreamer restent en place.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

À partir d'UAVcast-Pro 6.5.3, les enregistrements de vol dans `/opt/uavcast-pro/recordings` sont conservés. Ajoutez `--delete-recordings` pour les supprimer aussi, ou `--purge-deps` pour supprimer aussi ZeroTier, Tailscale et Redis installés avant UAVcast-Pro. Avec les versions antérieures, la désinstallation supprime tout le dossier `/opt/uavcast-pro`, enregistrements compris : copiez d'abord ceux que vous voulez garder.

> **Désenregistrer d'abord la licence**
>
> La désinstallation ne libère pas l'emplacement de la licence. Désenregistrez l'appareil dans **Application → Gestion des licences** avant de l'effacer, sinon vous ne pourrez le faire qu'avec un autre appareil. Voir [Licence et activation](https://docs.uavmatrix.com/fr/get-started/license-activation/#unregister-a-device).

## Passer depuis UAVcast-Pro 4.x ou 5.x

La version 6 est une réécriture complète et ne peut pas importer les réglages des versions 4.x ou 5.x. Notez vos réglages de station sol, de caméra et de modem, gravez un système 64 bits neuf, puis installez la version 6.

Si l'installateur signale *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, supprimez-la d'abord. Cela efface les anciens réglages :

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Si l'installation échoue

| Message ou symptôme | Solution |
| --- | --- |
| *No installation candidate for … found!* | Le système est en 32 bits ou l'architecture n'est pas prise en charge. Vérifiez `uname -m` et regravez avec une image 64 bits. |
| *Not enough free space. … need 500MB* | Libérez de l'espace ou utilisez une carte plus grande. |
| *Another process is currently using the system package manager* | Une mise à jour automatique est en cours. Attendez quelques minutes, puis relancez l'installateur. |
| *Another installer is already running* | Attendez la fin de la première installation. |
| *Installation completed with errors* avec une croix rouge ✗ | Relancez l'installateur. Si le problème revient, envoyez `/opt/uavcast-pro/installer.log` à [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| La page web ne se charge pas | Vérifiez `sudo systemctl status uavcast-web`, essayez l'adresse IP au lieu du nom d'hôte, et assurez-vous qu'aucune autre application n'utilise le port 80. |

Autres solutions : [L'installation échoue](https://docs.uavmatrix.com/fr/troubleshooting/installation-fails/) et [L'interface web ne s'ouvre pas](https://docs.uavmatrix.com/fr/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/fr/get-started/installation/
