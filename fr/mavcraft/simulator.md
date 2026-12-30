# Simulateur

> Lancez le véritable autopilote ArduPilot ou PX4 avec un multirotor, un avion, un VTOL, un rover ou un sous-marin simulé sur votre ordinateur, depuis MavCraft GCS, et testez les missions avant de voler.

Le panneau **Simulateur** exécute le vrai code d’ArduPilot ou de PX4 sur votre ordinateur, avec un véhicule simulé. Utilisez-le pour apprendre, et pour tester une mission ou un réglage de sécurité avant de voler.

Cliquez sur **Simulateur** dans la barre supérieure lorsqu’aucun véhicule n’est connecté, ou faites un clic droit sur la carte de la vue Vol et choisissez **Simuler ici**.

## Lancer un véhicule simulé

![Le panneau Simulateur : le départ, ArduPilot ou PX4, les types de véhicule, le modèle, le firmware, le cap, la vitesse du simulateur, le nombre de véhicules, et le bouton Démarrer et connecter](https://docs.uavmatrix.com/fr/img/mavcraft/settings/sim-drawer.webp)

1. **Départ :** faites glisser l’épingle orange sur la carte jusqu’à l’endroit où le véhicule doit démarrer.
2. Choisissez **ArduPilot** ou **PX4**, le type de véhicule et le **Modèle**.
3. Choisissez la version du **Firmware**. **Stable** est le choix habituel.
4. Cliquez sur **Démarrer et connecter**.

Le simulateur est téléchargé la première fois, quelques MB. Ensuite, il fonctionne hors ligne. Le véhicule se comporte alors comme un vrai : armez-le, changez de mode, envoyez une mission.

- **Vitesse du simulateur** accélère le temps, par exemple pour tester une longue mission.
- **Véhicules** lance un essaim. Chaque véhicule reçoit son propre ID, espacés de 5 m.
- **Effacer les paramètres** repart des réglages par défaut, au lieu de ceux de la dernière fois.
- **En cours** liste les véhicules, avec **Redémarrer** et **Arrêter**.

Pour tester un plan, ouvrez [Plan](https://docs.uavmatrix.com/fr/mavcraft/plan/) et choisissez **Voler dans le simulateur**. Le plan est envoyé pour vous.

> **Windows et PX4**
>
> Sous Windows, PX4 s’exécute dans WSL. Si WSL n’est pas installé, lancez une fois cette commande dans PowerShell en tant qu’administrateur, puis redémarrez Windows :
>
> ```powershell
> wsl --install
> ```

## Avancé

![La section Avancé : un champ pour une ligne de commande supplémentaire avec --rate 400 en exemple, et Utiliser mon propre build SITL](https://docs.uavmatrix.com/fr/img/mavcraft/settings/sim-advanced.webp)

- **Ligne de commande supplémentaire :** options transmises au simulateur. Pour PX4, saisissez les paramètres sous la forme `NAME=VALUE`.
- **Utiliser mon propre build SITL :** lance un programme que vous avez compilé vous-même. Vous en avez besoin sous macOS, ou pour un firmware que vous avez modifié.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# puis choisissez build/sitl/bin/arducopter
```

Pour un aperçu rapide sans rien installer, utilisez plutôt la [démo](https://docs.uavmatrix.com/fr/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/fr/mavcraft/simulator/
