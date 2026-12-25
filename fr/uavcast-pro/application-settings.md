# Réglages de l’application, journaux et sauvegardes

> Changez le port web et la langue d’UAVcast-Pro, téléchargez les journaux pour le support avec le mode débogage, et sauvegardez, restaurez ou réinitialisez la base des réglages depuis la page Application.

La page **Application** regroupe tout ce qui concerne UAVcast-Pro lui-même : la licence, les mises à jour, les réglages de l’interface, le téléchargement des journaux et la base de données des réglages. Elle n’est visible que par les administrateurs, et c’est la seule page qui fonctionne avant que l’appareil soit sous licence. Ouvrez **Gestion → Application**.

![Page Application avec Gestion des licences et Mettre à jour l'application à gauche, et les cartes Paramètres, Journalisation et Base de données à droite](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Gestion → Application.*

| Carte | Détaillé dans |
| --- | --- |
| **Gestion des licences** | [Licence et activation](https://docs.uavmatrix.com/fr/get-started/license-activation/) |
| **Mettre à jour l'application** | [Mise à jour d’UAVcast-Pro](https://docs.uavmatrix.com/fr/get-started/updating/) |
| **Paramètres**, **Journalisation**, **Base de données** | Cette page |

## Paramètres

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Visite guidée** |  |  | Relance la visite guidée de l’interface. |
| **Thème sombre** | Activé | Activé, désactivé | Enregistré par navigateur. Également dans le bouton de changement de thème, en haut de l’écran. |
| **Port du serveur** | `80` | 1–65535 | Port de l’interface web. Voir ci-dessous. |
| **Langue** | Langue du navigateur, sinon anglais | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Également dans le menu utilisateur, en bas de la barre latérale. |

### Modifier le port de l’interface web

1. Saisissez le nouveau port dans **Port du serveur**.
2. Sélectionnez **Valider et redémarrer le serveur**. Une boîte de dialogue affiche la **Nouvelle URL**, par exemple `http://192.168.1.50:8080`.
3. Patientez quelques secondes, puis ouvrez la nouvelle URL.

Les favoris et les liens vers l’ancienne adresse ne fonctionnent plus. Un port modifié affiche l’avertissement *Le port du serveur a été modifié par rapport au port par défaut 80.* À partir de la version 6.5.3 d’UAVcast-Pro, le port est conservé lors d’une mise à jour ; les versions antérieures le remettaient à 80.

## Journalisation

UAVcast-Pro journalise chaque service séparément. Téléchargez les journaux quand un problème survient et envoyez-les au support.

1. Activez **Mode débogage** pour plus de détails. Reproduisez le problème.
2. Dans **Sélectionner les journaux à télécharger**, gardez **Tous les journaux** ou choisissez un seul service.
3. Dans **Sélectionner la période**, choisissez une plage qui couvre le problème (de **10 dernières minutes** à **Toute la période**).
4. Sélectionnez **Télécharger**. Vous obtenez un fichier zip.
5. Envoyez-le par e-mail à [support@uavmatrix.com](mailto:support@uavmatrix.com) avec une courte description de ce qui s’est passé. Désactivez ensuite de nouveau le **Mode débogage**.

Le téléchargement contient un instantané `diagnostics.txt` (réglages, ports série, événements d’alimentation et USB) qui accélère le travail du support.

| Journal | Couvre |
| --- | --- |
| **Gestionnaire Mavlink**, **Diffuseur Mavlink** | Liaison avec le contrôleur de vol, routage vers les stations sol |
| **Serveur caméra**, **Détecteur de caméra** | Chaîne vidéo, détection des caméras |
| **Gestionnaire de modem**, **Détecteur de modem** | Connexion du modem, tentatives d’APN |
| **Gestionnaire VPN** | ZeroTier et Tailscale |
| **Client NTRIP** | Corrections RTK |
| **Gestionnaire DNS** | Mises à jour du DNS dynamique |
| **Gestion des licences** | L’activation et la vérification de la licence toutes les 4 heures |
| **Programme de mise à jour de l'application**, **Programme d'installation de l'application** | Mises à jour et installations |
| **Serveur API interne** | L’API interne |

**Supprimer tous les journaux** efface tous les fichiers journaux. C’est irréversible : faites-le avant de reproduire un problème si vous voulez un journal propre. Sur le drone, les journaux se trouvent dans `/opt/uavcast-pro/logs`.

Chaque page dispose aussi d’une console **Journaux des actions** qui affiche en direct le journal du service de cette page.

## Base de données

Tous les réglages (stations sol, contrôleur de vol, caméra, modem, VPN, NTRIP, utilisateurs, tableaux de bord, injecteurs, données de licence) sont stockés dans une seule base SQLite, `/opt/uavcast-pro/uavcast.db`.

| Action | Effet |
| --- | --- |
| **Sauvegarder la base de données** | Télécharge la base sous le nom `uavcast_backup.db`. |
| **Restaurer la base de données** | Envoie une sauvegarde `.db` et remplace les réglages actuels, utilisateurs compris. |
| **Réinitialiser la base de données** | Remet aux valeurs par défaut les réglages des stations sol, du contrôleur de vol, de la caméra, du VPN et du DNS dynamique. Les utilisateurs, la licence, le modem, NTRIP, les réglages d’enregistrement, les tableaux de bord, les injecteurs et l’appairage Fleet Manager sont conservés. Action irréversible. |

Utilisez les sauvegardes pour garder une configuration qui fonctionne avant des modifications, ou pour configurer un second drone de la même manière. Redémarrez après une restauration pour que chaque service démarre avec les réglages restaurés.

> **Restauration sur un autre matériel**
>
> Les données de licence de la base sont liées à l’appareil d’origine. Après une restauration sur un autre Raspberry Pi ou une autre carte SD, activez la licence sur le nouvel appareil. La restauration rétablit aussi les utilisateurs et les mots de passe de la sauvegarde.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/application-settings/
