# Référence des réglages

> Tous les réglages UAVcast-Pro sur une seule page, avec leur libellé exact, leur valeur par défaut et leur plage : contrôleur de vol, NTRIP, stations sol, caméra, enregistrement, modem, VPN.

Chaque réglage de l'interface web UAVcast-Pro, regroupé par page, avec le libellé tel qu'il s'affiche dans l'application et la valeur par défaut d'une installation neuve. Les pages qui modifient des réglages les appliquent immédiatement, sauf mention contraire. Les pages de fonctionnalités expliquent chaque domaine en détail ; celle-ci sert à la consultation.

## Contrôleur de vol → Connexion

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Liaison activée** | Activé | Active ou désactive la liaison avec le contrôleur de vol. |
| **Type de liaison** | **USB** | **USB** (le port USB propre du contrôleur de vol) ou **UART / Série** (port TELEM sur les broches GPIO ou câble USB-série). |
| **Port** | **Automatique** | Automatique trouve le contrôleur de vol et le suit si le numéro de périphérique change. **Chemin personnalisé…** accepte un périphérique tel que `/dev/ttyAMA0`. |
| **Débit** | **Automatique** | Doit correspondre à `SERIALx_BAUD` sur le contrôleur de vol. Automatique essaie 57600, 115200, 921600, 1500000, 460800, 230400 et 500000. Non utilisé pour l'USB. |

Boutons : **Détection automatique** (analyse tous les ports et toutes les vitesses, puis enregistre le résultat), **Connecter**, **Redémarrer la liaison**, **Arrêter**. Les modifications s'appliquent immédiatement, sans redémarrage.

## Contrôleur de vol → NTRIP / RTK

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Activer le client NTRIP** | Désactivé |  |
| **Hôte du serveur** | vide | Nom d'hôte du caster NTRIP. |
| **Port** | `2101` | Certains casters TLS utilisent 2102 ou 443. |
| **Point de montage** | vide | Choisissez-le avec **Parcourir les points de montage**. |
| **Utiliser TLS (HTTPS)** | Désactivé | Pour les casters qui exigent TLS. |
| **Nom d'utilisateur** / **Mot de passe** | vide | rtk2go.com : adresse e-mail comme nom d'utilisateur, pas de mot de passe. |
| **Envoyer le GGA en amont** | Activé | Requis par les casters VRS et à point de montage le plus proche. |
| **Intervalle d'envoi (secondes)** | `10` |  |
| **Source de position** | **Position en direct du contrôleur de vol** | Ou **Position manuelle fixe** (**Latitude**, **Longitude**, **Altitude (m)**), également utilisée en secours avant la première position GPS valide. |

## Contrôleur de vol → Injecteurs

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Type d'entrée** |  | **HTTP**, **UDP** ou **Série**. Impossible à modifier après la création. |
| **sysid MAVLink** | `1` | Identique à celui du contrôleur de vol. |
| **compid MAVLink** | `194` | Charge utilisateur. |
| **Préfixe de nom** | vide | Jusqu'à 8 caractères ASCII, ajoutés devant le nom de chaque signal. |
| **Limite de débit (Hz par signal)** |  | Nombre maximal d'échantillons par seconde pour chaque nom de signal. |
| **Protocole** (UDP, Série) |  | **Key=Value (ligne par ligne)** ou **JSON** (`{name, value}`). |
| **Port** / **Adresse d'écoute** (UDP) |  | Choisissez un port libre, par exemple 14600. `0.0.0.0` = toutes les interfaces, `127.0.0.1` = local uniquement. |
| **Chemin du périphérique** / **Débit** (Série) |  | Par exemple `/dev/ttyUSB0` ; le débit doit correspondre à celui de l'émetteur. |

## Stations sol

Une carte par destination.

| Réglage | Par défaut pour une nouvelle destination | Valeurs et remarques |
| --- | --- | --- |
| **Nom** | vide | Jusqu'à 50 caractères. |
| **IP ou hôte de destination** | vide | Une adresse IPv4. Obligatoire avant d'activer la vidéo ou la télémétrie. |
| **Port de télémétrie** | `14550` | 1–65535. |
| **Port vidéo** | `5600` | 1–65535. |
| **Port vidéo (caméra 2)** | vide (= Port vidéo + 1) | Affiché uniquement lorsque **Double flux** est activé. |
| **Activer le point de terminaison** | Activé | Désactivé arrête tout vers cette destination : télémétrie, vidéo et audio. |
| **Activer la vidéo** | **Désactivé** |  |
| **Activer la télémétrie** | **Désactivé** |  |
| **Lecture seule** | Désactivé | La station sol reçoit la télémétrie mais ne peut rien modifier sur le véhicule. Cela s'applique à partir d'UAVcast-Pro 6.5.3 ; sur les versions antérieures, Lecture seule ne bloque pas les écritures de paramètres. |

## Caméra → Réglages de la caméra

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Activer la caméra ?** | Oui |  |
| **Choisir la caméra** | Caméra Raspberry Pi | Caméras CSI et USB détectées. |
| **Résolution** | 640×480 | Seules les tailles prises en charge par la caméra sont proposées. |
| **Choisir la fréquence** | **Auto** | La caméra négocie la valeur. |
| **Débit :** | `0` (auto) | 0–10000 kbps. |
| **Vitesse de rétablissement du flux** | **Auto** | Intervalle entre les images clés. Auto = une image clé par seconde. Les niveaux plus rapides se rétablissent plus vite après une perte de paquets, mais consomment plus de bande passante. |
| **Rotation :** / **Réglages de retournement** | 0°, pas de retournement | **Retournement horizontal**, **Retournement vertical**. |
| **Activer l'aperçu en direct ?** | Oui | Aperçu sur cette page et dans la carte de vol. |
| **Pipeline personnalisé** | pipeline de test | Remplace les destinations des stations sol. Omettez le préfixe `gst-launch-1.0`. |
| **Activer le changement de caméra par canal RC** | Désactivé |  |
| **Canal RC** | 7 | PWM < 1500 = Caméra 1, PWM > 1500 = Caméra 2. |
| **Aligner sur la résolution de la caméra 1** | Désactivé | La caméra 2 capture à la résolution de la caméra 1. |
| **Double flux** | Désactivé | Diffuse les deux caméras en même temps. |
| **Audio** | Désactivé | Son provenant d'un microphone dans l'aperçu. |
| **Périphérique audio** | **Auto (micro de la caméra s'il est présent)** | Ou un périphérique de capture, ou **Tonalité de test (aucun microphone nécessaire)**. |
| **Format** (audio) | **Opus** | Ou [AAC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac), pour les serveurs de diffusion et les lecteurs sans prise en charge d'Opus. Nécessite la v6.6.5 ou une version ultérieure. |
| **Débit** (audio) | 64 kbps |  |
| **Envoyer l'audio aux stations sol** | Désactivé | RTP (Opus ou AAC) vers chaque destination vidéo, sur le Port vidéo + 2. |

## Caméra → Enregistrements → Réglages

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Emplacement de stockage** | **Stockage interne** | Une clé USB ou un SSD, ou **Ou un autre dossier**. |
| **Espace libre à conserver** | 2 GB | 0.5–1000 GB. |
| **Supprimer les plus anciens enregistrements quand l'espace manque** | Activé | Désactivé = l'enregistrement s'arrête lorsque le disque est plein. |
| **Supprimer les enregistrements plus anciens que** | 0 jour | 0 les conserve jusqu'à ce que l'espace soit nécessaire. |
| **Enregistrer automatiquement à l'armement** | Activé |  |
| **Enregistrer la caméra 1** / **Enregistrer la caméra 2** | Activé / Activé | La caméra 2 seulement avec le double flux. |
| **Durée des fichiers** | 1 min | 1–30 minutes par fichier. |
| **Enregistrer la télémétrie** | **Pendant l'armement** | **Toujours lorsque connecté** ou **Désactivé**. |

## Modem

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Activer le modem cellulaire ?** | Oui |  |
| **Type de modem** | **Traditionnel (PPP)** | Ou **HiLink**. |
| **Nom du point d'accès (APN, facultatif)** | vide (**Automatique**) | Laissez vide pour le détecter automatiquement. |
| **Nom d'utilisateur (facultatif)** / **Mot de passe (facultatif)** | vide | La plupart des opérateurs n'en demandent aucun des deux. |
| **Code PIN (facultatif)** | vide | Code PIN de la carte SIM, sauf si le code PIN est désactivé. |

## Réseau privé virtuel

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Activer le VPN** | Désactivé |  |
| **Services** | **ZeroTier** | **ZeroTier** ou **Tailscale**. |
| **ID du réseau** (ZeroTier) | vide | Fourni par votre propre contrôleur ZeroTier. |
| **Clé d'authentification** / **Nom d'hôte (facultatif)** (Tailscale) | vide | Ou connectez-vous avec **Connexion web**, ou via l'onglet **Fleet Manager** après l'appairage. |

## DNS dynamique

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Activer le DNS dynamique ?** | Désactivé |  |
| **Système DNS** | `noip` | `generic` (avec **URL DNS**), `noip`, `dyndns`, `duck`. |
| Nom d'utilisateur, **Mot de passe**, **Alias** | vide | Fournis par votre fournisseur DNS. |

## Réseaux

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Priorité réseau** | routage du système | **Priorité au WiFi (mode intérieur)**, **Priorité au modem (mode extérieur)** ou **Auto (par défaut du système)**. |

## Gestion de flotte

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Nom de l'appareil** | vide | Affiché dans Fleet Manager. Sans nom, le nom d'hôte est utilisé. |

## Utilisateurs

| Réglage | Valeurs et remarques |
| --- | --- |
| **Rôle** | **Administrateur - Accès complet** ou **Lecture seule - Consultation uniquement**. Le premier utilisateur doit être administrateur. |

## Application

| Réglage | Par défaut | Valeurs et remarques |
| --- | --- | --- |
| **Port du serveur** | `80` | 80 ou plus. **Valider et redémarrer le serveur** l'applique ; l'adresse devient `http://<device>:<port>/`. |
| **Langue** | Langue du navigateur | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Thème sombre** |  |  |
| **Journalisation** : liste des journaux / plage horaire | **Tous les journaux** / **2 dernières heures** | Voir [Collecter les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/). |

**Base de données** propose **Sauvegarder la base de données**, **Restaurer la base de données** (un fichier `.db`) et **Réinitialiser la base de données**, qui supprime tous les réglages.

Source: https://docs.uavmatrix.com/fr/reference/settings/
