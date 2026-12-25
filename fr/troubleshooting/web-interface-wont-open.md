# L’interface web ne s’ouvre pas après l’installation

> Impossible d’ouvrir UAVcast-Pro à l’adresse de l’appareil après l’installation ? Trouvez la bonne adresse, vérifiez le service uavcast-web, le port du serveur et le port 80.

L’installateur s’est terminé, mais `http://<device-ip>/` expire, refuse la connexion, ou affiche la page d’un autre programme.

| Ce que vous voyez | Cause probable | Commencer à |
| --- | --- | --- |
| Délai dépassé, ou la page ne charge jamais | Mauvaise adresse, ou votre ordinateur est sur un autre réseau | [Contrôle 1](https://docs.uavmatrix.com/fr/troubleshooting/web-interface-wont-open/#check-1) |
| Connexion refusée | Le service web ne tourne pas | [Contrôle 2](https://docs.uavmatrix.com/fr/troubleshooting/web-interface-wont-open/#check-2) |
| Une autre page web, par exemple nginx ou Apache | Un autre programme utilise le port 80 | [Contrôle 3](https://docs.uavmatrix.com/fr/troubleshooting/web-interface-wont-open/#check-3) |
| Fonctionnait avant, arrêté après une modification des réglages | Le port du serveur a été modifié | [Contrôle 4](https://docs.uavmatrix.com/fr/troubleshooting/web-interface-wont-open/#check-4) |
| Se charge, mais chaque page renvoie vers Application | Aucune licence active pour l’instant | [Contrôle 5](https://docs.uavmatrix.com/fr/troubleshooting/web-interface-wont-open/#check-5) |

## Vérification 1 : utiliser la bonne adresse

L’interface web fonctionne sur le **port 80** par défaut ; l’adresse est donc simplement `http://<device-ip>/`.

1. Trouvez l’adresse IP de l’appareil. L’installateur l’affiche à la fin. Sur l’appareil, vous pouvez aussi exécuter `hostname -I`.
2. Sur un Raspberry Pi avec le nom d’hôte par défaut, essayez `http://raspberrypi.local/`.
3. Utilisez `http://`, et non `https://`. L’interface web ne sert pas en HTTPS.
4. Vérifiez que votre ordinateur est sur le même réseau que l’appareil, ou sur le même VPN. En 4G, vous devez utiliser l’adresse VPN du drone.

## Vérification 2 : le service web tourne-t-il ?

Sur l’appareil, exécutez :

```bash
sudo systemctl status uavcast-web
```

Il doit indiquer **active (running)**. Sinon, démarrez-le et lisez pourquoi il s’est arrêté :

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

L’interface web a aussi besoin des services d’arrière-plan. Vérifiez-les de la même façon : `uavcast-factory`, `mavlink-manager`, `uavcast-camera` et `redis-server`. La liste complète est dans [Services et fichiers](https://docs.uavmatrix.com/fr/reference/services-and-files/).

## Vérification 3 : port 80 déjà utilisé

Si un autre serveur web est installé sur l’appareil, il peut occuper le port 80. Trouvez qui écoute :

```bash
sudo ss -ltnp | grep ':80 '
```

Arrêtez et désactivez l’autre serveur (`sudo systemctl disable --now nginx`, par exemple), puis redémarrez `uavcast-web`.

## Vérification 4 : le port du serveur a été modifié

**Application → Paramètres → Port du serveur** déplace l’interface web vers un autre port, et l’adresse devient `http://<device-ip>:<port>/`. Si vous ne vous souvenez plus du port, lisez-le sur l’appareil :

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Vérification 5 : chaque page renvoie vers Application

C’est normal tant qu’aucune licence n’est active sur l’appareil. Activez-la sous **Application → Gestion des licences**. Si cela échoue, voir [La licence UAVcast-Pro ne s’active pas](https://docs.uavmatrix.com/fr/troubleshooting/license-activation-failed/).

## Vérification 6 : l’installateur ne s’est pas terminé

Si `uavcast-web` n’existe pas (`Unit uavcast-web.service could not be found`), l’installation s’est arrêtée trop tôt. Voir [L’installation d’UAVcast-Pro échoue](https://docs.uavmatrix.com/fr/troubleshooting/installation-fails/).

## Toujours pas de solution ?

Envoyez la sortie de `systemctl status uavcast-web` et de `journalctl -u uavcast-web --since yesterday`, ainsi que `/opt/uavcast-pro/installer.log`, à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Voir aussi : [Installer UAVcast-Pro](https://docs.uavmatrix.com/fr/get-started/installation/) · [Réglages de l’application](https://docs.uavmatrix.com/fr/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/fr/troubleshooting/web-interface-wont-open/
