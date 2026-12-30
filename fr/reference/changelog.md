# Nouveautés

> Ce qui a changé dans chaque version d’UAVcast-Pro v6, de la réécriture en Rust de la v6.0.0 à l’enregistrement, l’analyse de vol, l’audio, le RTK par NTRIP et Fleet Manager.

Toutes les versions v6 d’UAVcast-Pro, de la plus récente à la plus ancienne. Mettez à jour depuis **Application → Mettre à jour l’application**, ou relancez le programme d’installation.

## v6.6.7 (30 déc. 2026)

**Nouveau**

- **Caméras réseau (IP)** : une caméra IP ou un gimbal qui envoie du RTSP, sur le port Ethernet du drone ou derrière un switch, peut maintenant être ajouté comme n’importe quelle autre caméra. Dans **Caméra → Réglages caméra**, les deux emplacements de caméra proposent **Caméra réseau (RTSP)…**. La boîte de dialogue remplit l’adresse pour les caméras SIYI, ViewPro, Hikvision, Dahua, Axis et d’autres, et **Tester la connexion** indique ce que la caméra envoie, ou ce qui ne va pas et quoi vérifier. Une caméra réseau utilise votre liste de stations au sol, la liaison directe, l’aperçu en direct, l’enregistrement, le double flux et le basculement entre deux caméras avec un interrupteur de la radiocommande RC, et fonctionne à côté d’une caméra USB ou CSI. La vidéo H.264 et H.265 est transmise telle quelle, sans encodage sur le drone. Les réglages d’image qui ne s’appliquent pas sont alors masqués, et **Réencoder sur le drone** les rétablit. Le drone attend la caméra au démarrage et se reconnecte tout seul, et la page Caméra affiche l’état de chaque caméra réseau et la raison si elle n’envoie rien. Le mot de passe de la caméra reste sur le drone et n’est plus jamais affiché. Le son d’une caméra réseau n’est pas encore transmis. Voir [Caméras réseau (IP)](https://docs.uavmatrix.com/fr/uavcast-pro/camera/network-camera/).

**Amélioré**

- **Page Gestion de flotte** : la page a été refaite autour d’une seule tâche, connecter le drone à Fleet Manager. Le code reste après un rechargement de la page, indique quand il a expiré et ouvre Fleet Manager avec le code déjà rempli. **Connecté** signifie maintenant que Fleet Manager reçoit réellement le drone, et pas seulement que le drone est appairé. Voir [Appairage à Fleet Manager](https://docs.uavmatrix.com/fr/uavcast-pro/fleet-pairing/).

**Corrigé**

- Après une coupure d’internet, le drone pouvait cesser d’envoyer ses données à Fleet Manager jusqu’à son redémarrage. Il reprend maintenant l’envoi tout seul dès que l’internet revient.

## v6.6.6 (25 déc. 2026)

**Nouveau**

- **36 langues** : UAVcast-Pro est maintenant disponible en 36 langues au lieu de 10. Les nouvelles sont l’allemand, l’arabe, le bulgare, le coréen, le croate, le danois, le filipino, le finnois, le français, le grec, l’hébreu, le hindi, le hongrois, l’indonésien, le japonais, le lituanien, le malais, le norvégien, le roumain, le serbe, le slovaque, le suédois, le tchèque, le thaï, l’ukrainien et le vietnamien. Les textes encore en anglais dans les autres langues, comme ceux de la page Gestion de flotte, sont traduits aussi. Les dates et les nombres suivent la langue choisie, et l’arabe et l’hébreu s’affichent de droite à gauche. Certains messages envoyés par le drone lui-même, par exemple la raison de l’échec de la liaison avec le contrôleur de vol, sont encore en anglais.
- **Nouveau menu des langues** : la page de connexion, le menu utilisateur et la page Application partagent maintenant le même menu, avec un drapeau à côté de chaque langue et un champ de recherche. La langue que vous aviez déjà choisie est conservée.

**Amélioré**

- Les textes longs ne poussent plus de boutons ni de champs hors de vue sur les pages de la caméra, du contrôleur de vol, de NTRIP, de la gestion de flotte, des stations au sol et de la carte de vol. Sur un téléphone, les outils de la carte de vol qui se trouvaient hors de l’écran sont maintenant accessibles.
- La page Application ne propose une mise à jour que si elle est plus récente que votre version. Un drone en version bêta ne se voit plus proposer une version stable plus ancienne comme mise à jour.

**Corrigé**

- **Un micro perdu ne coupe que le son de sa propre caméra** : en double flux, débrancher une caméra coupait le son des deux et interrompait l’image de l’autre, et le son restait coupé jusqu’au redémarrage suivant. Maintenant, l’autre caméra garde son image et son son, et le micro perdu revient tout seul quand il est rebranché. La page Caméra n’affiche l’erreur audio que pour la caméra qui a perdu son micro.
- Quand le drone ne pouvait pas joindre le serveur de mises à jour, la page Application indiquait que vous étiez sur la dernière version. Elle affiche maintenant **Impossible de vérifier les mises à jour**, avec un bouton **Réessayer**.

## v6.6.5 (22 déc. 2026)

**Nouveau**

- **Son AAC** : la section Audio de la page Caméra a un nouveau réglage **Format**, **Opus** (par défaut) ou **AAC**, pour la caméra 1 et la caméra 2. Choisissez l’AAC lorsqu’un serveur de diffusion ou un lecteur ne prend pas en charge l’Opus. Un serveur RTMP peut alors reprendre l’image et le son RTSP du drone sans les réencoder. L’AAC est aussi utilisé dans les enregistrements et dans le son envoyé aux stations au sol, et ajoute un peu plus de délai que l’Opus. L’aperçu en direct diffuse le son dans les deux formats. MavCraft doit être à jour pour lire l’AAC. Voir [Choisir Opus ou AAC](https://docs.uavmatrix.com/fr/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 déc. 2026)

**Nouveau**

- **Son de la caméra sur la liaison directe** : lorsque l’audio d’une caméra est activé et que **Liaison directe** est activée, MavCraft reçoit maintenant aussi le son, même si **Envoyer l’audio aux stations sol** est désactivé. MavCraft le joue lorsque vous activez le son de cette vidéo. Seules les stations au sol approuvées pour la vidéo reçoivent le son.
- **Audio pour la caméra 2** : en double flux, la section Audio comporte désormais **Audio avec la caméra 1** et **Audio avec la caméra 2**. La caméra 2 peut utiliser son propre microphone, un autre périphérique de capture, la tonalité de test ou **Même audio que la caméra 1**. Son son est diffusé dans l’aperçu de la caméra 2 et envoyé à chaque station au sol sur le port vidéo + 2 de la caméra 2 (5603 par défaut). Chaque aperçu affiche son propre niveau audio.
- **Retournement et rotation pour les deux caméras** en mode Changement (deux caméras, une seule envoyée à la fois) : la page Caméra liste les réglages des deux caméras, avec une étiquette **LIVE** sur celle qui est envoyée, si bien que la caméra 2 peut être retournée sans avoir à y passer d’abord.
- **Chaque page dans votre langue** : environ 530 textes par langue étaient encore en anglais (caméra, tableau de bord, contrôleur de vol, stations au sol, VPN, pages Application et connexion). Ils sont maintenant traduits dans les dix langues, ainsi que les noms des modes de vol, leurs descriptions et les boîtes de confirmation de la carte de vol. Après une mise à jour, le navigateur charge aussitôt les nouvelles traductions.

**Amélioré**

- **Les mises à jour ne figent plus la page** : l’écran de mise à jour restait bloqué sur « Stopping UAVcast services... » (14 %) jusqu’à la fin de l’installation, et une installation échouée coupait la page web et la liaison avec le contrôleur de vol. Désormais, tout continue de fonctionner pendant l’installation, et chaque service redémarre une fois sur la nouvelle version à la fin ; la télémétrie et la vidéo ne s’interrompent donc que quelques secondes. La progression rattrape les étapes que la page a manquées.
- **Pas de caméra branchée** : la caméra attend désormais une caméra au lieu de redémarrer toutes les 10 secondes, si bien que la page Caméra et le tableau de bord ne basculent plus entre **EN DIRECT** et arrêté. La page Caméra affiche **En attente d’une caméra**, le tableau de bord affiche **Aucune caméra détectée**, et le flux démarre tout seul dès qu’une caméra est branchée.
- **Tableau de bord** : plus de faux **Liaison arrêtée** ni de **1 problème** pendant les premières secondes après son ouverture, avec le contrôleur de vol connecté. La durée de fonctionnement s’affiche dans votre langue et indique « 1 h 44 min » au lieu de « 0 days 1 hours 44 minutes ». Le nom du processeur ne répète plus le fabricant (« Intel Intel(R) … »).
- **Modes de vol** : ArduPlane affiche désormais **Manual** et **Training**, ArduSub affiche **Manual**, et les décacoptères disposent d’une liste de modes.
- **Réseaux** : lorsque **Interfaces pour le streaming** est vide, la page indique pourquoi : NetworkManager ne contrôle aucune interface sur cette carte, donc la vidéo et la télémétrie utilisent la route par défaut du système.
- Les **Journaux des actions** de la page Contrôleur de vol ne se remplissent plus de messages de fichiers de mission à chaque ouverture de la carte de vol.
- Le programme d’installation ne s’arrête plus à la première étape sur les systèmes qui n’ont pas la commande `ping`.

**Corrigé**

- ArduPilot affichait « No ap_message for mavlink id (252) » à chaque connexion, et ce message était transmis à chaque station au sol. UAVcast-Pro ne demande plus les flux qu’ArduPilot ne possède pas.
- **RTL** sur un sous-marin était toujours refusé ; il bascule désormais en mode Surface. **Loiter illimité** sur un rover était toujours refusé ; il bascule désormais en mode Loiter.
- Le HDOP et le VDOP étaient affichés 100 fois trop grands (par exemple 121.00 au lieu de 1.21), et la carte indiquait le HDOP en mètres.
- L’altitude et le taux de montée au sol pouvaient afficher « -0.0 ».
- Sur les avions, la case vitesse air du HUD était décalée par rapport à l’axe central, et « GS » était dessiné par-dessus la bande.
- La vérification de la connexion du contrôleur de vol affichait deux fois le nom du port, par exemple « Hardware UART (ttyS0) (ttyS0) ».
- Le lien **appareils pris en charge** de la page Modem ne faisait rien, et les champs PPP étaient à l’étroit.

## v6.6.3 (17 déc. 2026)

**Amélioré**

- **Le double flux continue si une caméra se déconnecte** : avec deux caméras USB, débrancher l’une d’elles (ou un connecteur mal fixé qui vibre en vol) arrêtait les deux, et la première caméra ne revenait qu’après que la seconde avait été retirée à la main. Maintenant, seule la caméra perdue s’arrête. L’autre continue de diffuser vers chaque station au sol et vers son aperçu, et l’audio ne s’interrompt pas. La caméra perdue revient d’elle-même lorsqu’elle est rebranchée, y compris lorsqu’elle revient sous un autre périphérique `/dev/video`. Une caméra absente ou qui ne peut pas être ouverte au démarrage n’empêche plus l’autre de démarrer.
- **La liste des caméras reste à jour** : la liste des caméras de la page Caméra se rafraîchit à l’ouverture d’un menu caméra et toutes les 15 secondes, si bien qu’une caméra branchée plus tard apparaît dans **Ajouter une caméra**.
- **Retournement pour les caméras USB** : **Retournement horizontal** et **Retournement vertical** sont désormais aussi disponibles sur la page Caméra (et dans les réglages du double flux) pour les caméras USB, et plus seulement pour les caméras Raspberry Pi. Si l’image est en miroir et que le texte se lit à l’envers, activez **Retournement horizontal**.
- **Rotation plus claire** : les boutons **Rotation** indiquent désormais comment la caméra est montée, vue depuis l’arrière : **Droit**, **Tourné à droite**, **À l’envers** ou **Tourné à gauche**, avec une petite image. La vidéo est remise à l’endroit.

**Corrigé**

- Avec le traitement vidéo matériel (GPU), la rotation était ignorée lorsqu’un retournement était aussi activé : 180° plus **Retournement horizontal** ne donnait que le retournement. La rotation et le retournement s’appliquent maintenant tous les deux, comme avec le traitement logiciel.

## v6.6.2 (14 déc. 2026)

**Corrigé**

- **Aperçu en direct sur Raspberry Pi** : l’aperçu de la page Caméra sur Raspberry Pi et les autres cartes arm64 affichait « could not load reader.js » et ne lisait rien. Il fonctionne de nouveau, et l’aperçu réessaie désormais tout seul si le lecteur ne se charge pas du premier coup, y compris dans une fenêtre qui avait gardé l’ancienne erreur en cache.
- **Vidéo fluide depuis les caméras USB avec Fréquence d’images sur Auto** : Auto pouvait choisir un mode brut que la caméra ne tenait qu’à 5 fps (courant en 1080p sur USB 2.0), si bien que la vidéo saccadait et se figeait pendant plusieurs secondes après chaque paquet perdu. Auto utilise maintenant le MJPEG à la même taille, à la meilleure fréquence possible jusqu’à 30 fps, et envoie une image clé chaque seconde pour que l’image se rétablisse vite.
- Les **Diagnostic en direct** de la page Caméra affichent le débit réel et l’état d’envoi pour chaque station au sol. Avant, les stations pouvaient afficher environ 1 kbps et **Pas d’envoi** alors que la vidéo partait.

## v6.6.1 (13 déc. 2026)

**Nouveau**

- **Mises à jour signées** : chaque mise à jour d’UAVcast-Pro est désormais signée par UAVmatrix, et le drone vérifie la signature avant de supprimer ou de décompresser quoi que ce soit. Une mise à jour qui échoue à la vérification, ou qui a été préparée pour un autre canal, un autre type de carte ou une autre version, est refusée, et le drone continue de faire tourner la version qu’il a. La commande d’installation vérifie aussi la signature.

**Amélioré**

- Lorsqu’une mise à jour échoue, la page Application indique désormais la raison : le téléchargement a échoué, le paquet n’a pas réussi la vérification de signature, ou l’installation s’est arrêtée en cours de route.

## v6.6.0 (11 déc. 2026)

**Nouveau**

- **Liaison directe** : pilotez avec MavCraft en 4G/5G depuis n’importe où, sans VPN à configurer. Activez-la sous **Stations sol → Liaison directe**, collez l’**ID de connexion** du drone dans MavCraft, puis approuvez la station au sol en saisissant le code à six chiffres qu’elle affiche. La liaison est chiffrée de bout en bout (avec un échange de clés post-quantique) et passe en pair à pair ; le serveur UAVmatrix ne fait que mettre en relation les deux extrémités, et relaie le trafic lorsqu’un chemin direct est bloqué. L’activer demande un compte administrateur, et la liaison reste désactivée sur un drone qui n’en a pas.
- **Stations sol** repensées : les destinations IP sont regroupées dans un seul tableau avec un interrupteur marche/arrêt par ligne, et un panneau latéral permet d’en ajouter ou d’en modifier une, avec des préréglages pour Mission Planner, QGroundControl et MavCraft. **Lequel me faut-il ?** ouvre un schéma animé qui explique les destinations IP et la liaison directe.
- **Tableau de bord** repensé en chemin de liaison en direct : contrôleur de vol et caméra, cet appareil, chaque réseau (réseau mobile, Ethernet, Wi-Fi, VPN), puis stations au sol et RTK, avec l’état de chacun et ce qui circule entre eux. Le trafic réseau par interface, la mémoire et le stockage sont affichés en dessous.
- **Interfaces pour le streaming** sur la page Réseaux : choisissez l’ordre d’Ethernet, du Wi-Fi et du réseau mobile, désactivez une interface, et utilisez **Basculement automatique** pour ignorer une interface sans accès à internet. Sans ordre enregistré, Ethernet et le modem passent désormais avant le Wi-Fi, si bien que le flux ne reste plus sur le Wi-Fi domestique lorsqu’un modem est branché.
- Le **VPN** a sa propre page sous **Réseaux → VPN**, avec une configuration en 1-2-3 pour ZeroTier ou Tailscale, et l’adresse VPN du drone avec un bouton de copie.
- Page **Caméra** repensée : tous les réglages dans une seule liste, avec l’aperçu en direct, l’état du flux et la destination de la vidéo épinglés à droite.
- **Encodage vidéo matériel** : la caméra encode en H.264 sur le GPU ou l’encodeur vidéo de la carte, lorsqu’il en a un (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, caméras USB des Raspberry Pi 4 et autres encodeurs V4L2), ce qui consomme beaucoup moins de processeur. UAVcast-Pro vérifie que l’encodeur suit la fréquence d’images, et passe sinon au logiciel. Choisissez-le avec le nouveau réglage **Encodeur** ; la page Caméra indique lequel est utilisé et pourquoi.
- **Diagnostic en direct** sur la page Caméra : processeur de la caméra, fréquence d’images et débit comparés aux réglages, ce que la caméra envoie, images perdues, encodeur utilisé, et état d’envoi de chaque station au sol.
- **Lecteur de l’aperçu en direct** avec moins de délai : il affiche le délai actuel et rattrape tout seul son retard.
- **Nom de la carte** : nommez chaque drone sous **Application → Nom de la carte**. Le nom s’affiche dans la barre supérieure et dans l’onglet du navigateur, et est envoyé à Fleet Manager et MavCraft.
- Page **Application** repensée, avec des messages de licence clairs : chaque problème (clé inconnue, tous les drones utilisés, expirée, pas d’internet) indique ce qui s’est passé et donne le bouton qui le corrige. **Modifier la clé** part de la clé complète actuelle (administrateurs uniquement).
- Nouvelle **page de connexion** : la touche Tab passe directement du nom d’utilisateur au mot de passe, **Alt+F8** affiche ou masque le mot de passe, et une installation neuve vous demande de créer le compte administrateur.
- **Carte de vol** : chaque véhicule a une icône selon son châssis (quad, hexa, octo, hélico, avion, VTOL, rover, bateau, sous-marin et d’autres), et un véhicule qui perd sa liaison est grisé à sa dernière position et marqué **Pas de liaison**.

**Amélioré**

- La **caméra démarre toute seule** après un redémarrage ou une mise à jour. **Arrêter** est mémorisé jusqu’à ce que vous appuyiez sur **Départ**, et les modifications des réglages de la caméra s’appliquent sans redémarrage manuel.
- Une station au sol lente ne peut plus retarder la vidéo des autres, ni celle de l’aperçu en direct.
- **Caméras USB** : les modes que la caméra ne propose qu’en MJPEG fonctionnent désormais, et 5, 10 et 15 fps peuvent être choisis.
- Les **contrôleurs de vol branchés par câbles USB-série** (FTDI, CP210x, CH340, PL2303) fonctionnent plus fiablement : le programme d’installation empêche le gestionnaire de modem et les pilotes braille de les accaparer, et règle une latence FTDI plus faible. Sur les ordinateurs x86, **Série auto** essaie d’abord les câbles USB-série, et les ports série vides ne sont plus proposés.
- UAVcast-Pro fonctionne désormais **entièrement en Rust** sur le drone (sans Node.js, Redis ni Python), et le téléchargement est environ 25 MB plus léger.
- Nouvel aspect du programme d’installation dans le terminal : une liste d’étapes avec la progression, un récapitulatif avec l’adresse web à la fin, et une carte d’erreur claire en cas d’échec.
- Le retour à une version plus ancienne, depuis la page Application ou avec le programme d’installation, fonctionne de nouveau.
- Les boutons **Copier** fonctionnent lorsque UAVcast-Pro est ouvert en `http://` simple. Si le navigateur bloque encore la copie, le texte est sélectionné pour vous.
- Le réglage **Langue** n’est plus vide sur une installation neuve lorsque la langue du navigateur ne fait pas partie des dix langues prises en charge.
- Le fichier de diagnostic inclus dans les téléchargements des journaux contient davantage de détails sur le système, l’USB, les périphériques vidéo et SSH, pour le support.
- Les pages repensées portent une étiquette **Nouveau** dans la barre latérale jusqu’à ce que vous les ouvriez.
- La visite guidée est supprimée.

## v6.5.3 (4 déc. 2026)

**Nouveau**

- Interrupteur **Flux RTSP** sur la page Caméra, avec un nom d’utilisateur et un mot de passe facultatifs. D’autres appareils peuvent récupérer la vidéo en RTSP (port 8554) uniquement tant que l’interrupteur est activé, et, si un nom d’utilisateur est défini, ils doivent se connecter. L’aperçu en direct dans le navigateur n’est pas touché. **Le RTSP est désactivé après une mise à jour** : si un PC d’enregistrement, un lecteur vidéo ou une station au sol récupère la vidéo en RTSP, activez **Flux RTSP**.
- **Alarme de failsafe dans Fleet Manager** : lorsque le contrôleur de vol déclenche un failsafe, le drone le signale et Fleet Manager affiche **Failsafe actif** avec la raison, par exemple *Sécurité radio*. L’alarme disparaît lorsque le contrôleur de vol lève le failsafe.
- **Vitesse air pour les avions et les VTOL** : la vue cockpit et le lecteur d’analyse de vol affichent d’abord la vitesse air, avec la vitesse sol en dessous. La vitesse sol est marquée comme non fiable sans fix 3D.

**Amélioré**

- Les stations au sol en **Lecture seule** ne peuvent plus rien modifier sur le véhicule : écriture des paramètres, envoi de missions, commandes et surcharge RC venant d’elles sont bloqués. Auparavant, la lecture seule ne bloquait pas l’écriture des paramètres.
- Le programme d’installation fonctionne désormais sur **n’importe quelle carte arm64** (Jetson, Orange Pi, Banana Pi et autres), et pas seulement sur un Raspberry Pi. Les paquets de caméra Raspberry Pi et la configuration du port série ne sont appliqués que sur un Pi.
- Un **Port du serveur** personnalisé sur la page Application est conservé lors d’une mise à jour (les versions antérieures le remettaient à 80). Seuls les numéros de port entiers de 80 à 65535 sont acceptés.
- La **désinstallation** fonctionne de nouveau. Elle demande une confirmation, et conserve vos enregistrements de vol, sauf si vous ajoutez `--delete-recordings`.
- **RTK** : les gros messages de correction (comme MSM7 avec de nombreux satellites) sont désormais transmis au GPS au lieu d’être écartés.
- Lorsque votre connexion a expiré, UAVcast-Pro affiche désormais **vous avez été déconnecté**, ouvre la page de connexion, puis vous ramène à la page où vous étiez. Auparavant, cela affichait des erreurs sans rapport, comme *Insufficient permissions*.
- Un port vidéo de la caméra 2 réglé à la main est conservé lorsque Fleet Manager met à jour les destinations des stations au sol.
- Liens vers la documentation corrigés.

## v6.5.2 (21 nov. 2026)

- Corrigé : activer la caméra pouvait afficher **« Insufficient permissions »**.
- Corrigé : la caméra s’arrêtait lorsque l’**aperçu en direct** était désactivé pendant un enregistrement. La vidéo vers la station au sol continue désormais, et l’aperçu et l’enregistrement reviennent d’eux-mêmes lorsque le serveur vidéo est de nouveau disponible.
- Corrigé : le service caméra pouvait se bloquer après un redémarrage automatique de la vidéo, jusqu’à ce qu’il soit redémarré.

## v6.5.1 (16 nov. 2026)

**Nouveau**

- **Enregistrement vidéo** : enregistrez la caméra 1 et la caméra 2 d’un seul clic depuis la carte de vol, ou automatiquement lorsque le drone est armé. L’enregistrement utilise le flux déjà encodé : il ne coûte donc aucun processeur supplémentaire et n’interrompt jamais la vidéo en direct vers la station au sol.
- **Gestion du stockage** : enregistrez sur le disque interne ou sur une clé USB ou un SSD, gardez une réserve d’espace libre, et supprimez automatiquement les plus anciens enregistrements avant que le disque ne soit plein (ou arrêtez plutôt l’enregistrement).
- Page **Caméra → Enregistrements** : chaque vol avec sa vidéo et sa télémétrie, des miniatures, un badge en direct pendant l’enregistrement, les téléchargements MP4, et la suppression (vidéo seule, ou vidéo et télémétrie).
- **Lecteur d’analyse de vol** : la vidéo d’un vol avec la trace sur la carte, la vue cockpit et les données de vol sur une même chronologie, avec des repères d’armement, de désarmement et de changement de mode, une vitesse de lecture de 0.5× à 4× et les dispositions à deux caméras.
- Réglage **Enregistrer la télémétrie** : pendant l’armement (par défaut), toujours lorsque connecté, ou arrêt.
- Bouton **ARM / DISARM** sur la carte de vol, toujours derrière une confirmation. Les contrôles de sécurité propres au contrôleur de vol restent décisifs.
- Liste des **Messages** sur la carte de vol : chaque message du contrôleur de vol, les problèmes de pré-armement en cours étant affichés à part. Les messages qui arrivent en rafales ne sont plus perdus.
- **APN automatique** : laissez l’APN vide, et UAVcast-Pro trouve celui qui convient à votre carte SIM et le mémorise.

**Amélioré**

- **Effacer la mission** supprime désormais la mission du contrôleur de vol et attend sa confirmation ; auparavant, elle ne faisait que la masquer sur la carte.
- L’altitude **AGL** affiche désormais la hauteur au-dessus du point de décollage (elle affichait la hauteur au-dessus du niveau de la mer).
- **Vue cockpit** repensée pour qu’aucun texte ne se chevauche, quelle que soit la taille du panneau ; le panneau latéral dispose d’une poignée visible pour le redimensionner.
- **Fenêtre caméra** repensée : elle garde la forme propre de la caméra (sans bandes noires), avec des commandes qui apparaissent au survol.
- **Latence vidéo réduite sur Raspberry Pi 5** : environ la moitié du processeur, pas de mise en mémoire tampon des images, et pleine fréquence d’images sur les caméras CSI.
- L’aperçu en direct se rétablit tout seul si le serveur vidéo redémarre.
- Les utilisateurs en **lecture seule** peuvent tout consulter, mais ne peuvent plus piloter le drone ni les enregistrements.
- Connexion automatique du modem corrigée sur Ubuntu et les autres systèmes netplan ; un modem branché se connecte désormais automatiquement par défaut.
- Connexions de modem plus robustes, y compris pour les modems qui se connectaient sans obtenir d’adresse internet.
- La page du modem affiche ses informations dès son ouverture.
- La version installée s’affiche dans la barre latérale.

## v6.5.0 (9 nov. 2026)

- Nouveau **son de la caméra** : le son d’un microphone USB ou du microphone intégré d’une caméra USB, encodé en Opus. Le microphone propre à la caméra est choisi automatiquement lorsqu’elle en a un.
- L’audio est transmis dans l’**aperçu en direct** (activez le son du lecteur pour l’entendre) et peut être envoyé à chaque station au sol sous forme de flux RTP/Opus séparé, sur le **Port vidéo + 2**, pour les récepteurs GStreamer ou VLC.
- Nouvel **indicateur audio** sur la page Caméra : vumètre en direct, périphérique actif, et une raison en langage clair si l’audio n’a pas pu démarrer. Un microphone défaillant n’interrompt jamais la vidéo.
- Sélectionner une caméra qui ne peut pas fournir la résolution configurée n’interrompt plus la vidéo : le flux revient à la plus grande taille prise en charge, et le journal indique quelle résolution choisir.
- Une erreur vidéo fatale relance désormais automatiquement le pipeline.
- **Reprise NTRIP/RTK plus rapide** : après une brève coupure d’internet, les corrections reprennent en quelques secondes au lieu d’environ 18 minutes. Une connexion silencieuse au serveur est détectée en 15 s et rétablie.
- **L’interrupteur de télémétrie contrôle désormais entièrement l’accès** : le routeur de télémétrie n’accepte plus les connexions TCP sur le port 5760, si bien qu’une station au sol dont la télémétrie est désactivée ne reçoit aucune donnée. Si vous vous êtes connecté en TCP 5760, ajoutez votre PC comme station au sol et connectez-vous en UDP.
- Désactiver **Activer le point de terminaison** sur une station au sol arrête désormais aussi sa vidéo et son audio, et plus seulement la télémétrie.
- Les couches Claire et Sombre de la carte de vol n’affichent plus « API key required ».
- Les libellés d’altitude sont remplacés par les termes aéronautiques : **REL → AGL** et **MSL → AMSL**.
- Corrigé : les actions des services (bascule de l’aperçu en direct, démarrage et arrêt de la caméra) échouaient dans les installations de développement.

## v6.4.3 (2 oct. 2026)

- **Connexion au contrôleur de vol reconstruite pour plus de fiabilité** : la liaison se rétablit d’elle-même après un redémarrage du contrôleur de vol, un incident USB ou une mise sous tension tardive.
- Nouveaux **port et débit automatiques** (par défaut, y compris après une mise à niveau) : UAVcast-Pro trouve le contrôleur de vol, retient ce qui a fonctionné et le suit si le nom de l’appareil change.
- Nouveau bouton **Détection automatique** et **Vérification de la connexion** en direct sur la page Contrôleur de vol, qui indique étape par étape si l’appareil est trouvé, si les données arrivent et si la télémétrie atteint chaque station au sol, avec une solution en langage clair pour le premier problème trouvé.
- **La télémétrie et la vidéo démarrent à la mise sous tension sans attendre internet** et commencent à diffuser dès que la connexion est établie, quel que soit le temps que met le modem.
- Carte d’**état du tableau de bord** repensée, avec un résumé général de santé, le type de fix GPS, la batterie, la puissance du signal mobile, le trafic des stations au sol et un avertissement d’alimentation (sous-tension).
- Les **téléchargements de journaux** incluent désormais un instantané `diagnostics.txt` (réglages, ports série, événements d’alimentation et USB).
- Sélection du type de contrôleur supprimée (ArduPilot uniquement) ; les réglages de connexion s’appliquent instantanément, sans redémarrage.

## v6.4.2 (26 juil. 2026)

- Installations plus fiables sur les cartes peu puissantes (Pi Zero 2 W), avec une estimation de durée réaliste.
- Journalisation complète et persistante de tous les services, regroupée dans l’archive de journaux téléchargeable, et journalisation plus claire de la connexion au contrôleur de vol.
- Corrigé : une adresse IP de destination absente ou invalide pouvait casser la connexion au contrôleur de vol. Ces adresses sont désormais refusées dans l’interface et ignorées par le routeur de télémétrie.

## v6.4.1 (9 juil. 2026)

- Nouveau **double flux caméra** : diffusez deux caméras en même temps, chacune avec sa propre résolution, son FPS et son débit.
- Nouvel **indicateur de charge processeur** sur la page Caméra, qui avertit lorsque l’encodage H.264 logiciel approche de la limite.
- La **carte de vol** affiche une fenêtre vidéo par flux actif, que vous pouvez masquer sous forme d’onglets en bas de la carte.
- Le programme d’installation gère les paquets de caméra renommés (`rpicam-apps` → `rpicam-apps-core`) et les modules GStreamer, ce qui corrige les installations sur les versions récentes de Raspberry Pi OS et Debian.
- La diffusion CSI passe sur un pipeline GStreamer x264 lorsque rpicam-apps ne prend pas en charge le H.264 (Raspberry Pi OS Lite / Debian trixie sur Pi 5).
- Le multicaméra et le double flux démarrent de façon fiable sur tous les systèmes pris en charge, avec une reprise automatique si le flux se bloque.
- Les résolutions non prises en charge n’empêchent plus la caméra de démarrer (y compris **Aligner sur la résolution de la caméra 1**) : la capture revient à une valeur possible et la sortie est redimensionnée.

## v6.4.0 (20 mai 2026)

- Nouvelle page **Flux de données** : tableaux de bord de télémétrie personnalisés avec graphiques, jauges, sparklines et tuiles numériques liés à n’importe quelle valeur MAVLink ou signal `NAMED_VALUE_FLOAT`. Plusieurs tableaux de bord, disposition modifiable par glisser-déposer, historique conservé après le rechargement des pages.
- Nouveaux **Injecteurs de télémétrie** (Contrôleur de vol → Injecteurs) : ils injectent des données de capteurs externes dans le flux MAVLink en HTTP, UDP ou série, sous forme de `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Les écouteurs démarrent au démarrage, sans que l’interface web soit ouverte.
- Nouvel onglet **NTRIP / RTK** : connexion à un serveur NTRIP, parcours de ses points de montage et diffusion des corrections RTCM vers le contrôleur de vol, y compris les serveurs en TLS.
- Merci à Bobby Russell pour la demande de fonctionnalité et ses retours issus de ses vols de ballon à haute altitude, qui ont inspiré les flux de données et les injecteurs.

## v6.3.2 (13 avr. 2026)

- Mises à jour des dépendances pour la sécurité et les performances (Vite, Axios, bibliothèques backend et frontend, crates Rust).

## v6.3.1 (20 mars 2026)

- Programme d’installation corrigé sur le Raspberry Pi Compute Module.
- Davantage de débits en bauds pour la télémétrie série.
- Meilleure gestion des erreurs et retours plus clairs.
- Mises à jour des dépendances.

## v6.3.0 (19 févr. 2026)

- Nouvelle **Gestion de flotte** : connectez les appareils UAVcast-Pro à Fleet Manager pour suivre et gérer toute la flotte depuis un seul endroit.
- Apparence cohérente entre UAVcast-Pro, Fleet Manager et la boutique.
- Aperçu en direct pour les pipelines personnalisés avec flux RTSP sur la page Caméra.

## v6.2.3 (12 janv. 2026)

- Plusieurs caméras CSI apparaissent chacune comme un périphérique distinct (par exemple « Raspberry Pi Camera 0 - imx219 » et « Raspberry Pi Camera 1 - imx708 »).
- Les résolutions et le FPS maximal des caméras CSI sont détectés à partir du capteur connecté.

## v6.2.2 (5 janv. 2026)

- Catégories de la barre latérale.
- Restauration de l’application depuis une sauvegarde de la base de données corrigée.
- Icônes de la carte de vol améliorées.
- Lien vers les nouveautés dans la carte de mise à jour.
- Correction des enregistrements sauvegardés dans le mauvais dossier.
- Le programme d’installation ajoute `rpicam-apps` sur Ubuntu et Debian sur Raspberry Pi pour les caméras CSI, et augmente la mémoire CMA (128 MB → 512 MB) dans `config.txt` pour les configurations multicaméras.
- Correction du changement manuel de caméra après la désactivation du changement par canal RC.
- Correction : les données MAVLink ne se chargeaient pas dans les onglets Radio et Inspecteur sans rechargement de la page.

## v6.2.1 (29 déc. 2025)

- Langue chinoise (traditionnel).
- Validation de licence améliorée ; certains utilisateurs ne pouvaient pas désenregistrer d’anciens appareils.

## v6.2.0 (20 déc. 2025)

- **Prise en charge d’arm64 et d’amd64** : UAVcast-Pro n’est plus limité au Raspberry Pi et fonctionne sur les NVIDIA Jetson, les ordinateurs x86/x64 et d’autres appareils arm64/amd64.

## v6.1.0 (7 déc. 2025)

- **Prise en charge de deux caméras** avec changement instantané depuis l’interface ou un canal RC (canaux 1–18).

## v6.0.5

- Correction : le port de télémétrie n’était pas enregistré lorsqu’il différait de 14550.
- Correction des conflits de noms de point de terminaison avec plusieurs destinations sur la même IP et des ports différents.

## v6.0.4

- Prise en charge de tous les types de véhicules ArduPilot, y compris les VTOL.
- Gestion plus stable de la connexion MAVLink.

## v6.0.3

- Nouvelle page **Analyse de vol** avec les données MAVLink sous forme de graphiques.
- Enregistrement MAVLink dans un fichier, pour analyse.
- Autorisations plus strictes pour les utilisateurs en lecture seule.

## v6.0.2

- L’ID système MAVLink et la version MAVLink sont détectés à partir du contrôleur de vol.

## v6.0.1

- Programme d’installation plus fiable sur les appareils peu gourmands en ressources, comme le Raspberry Pi Zero 2 W.
- Configuration UART améliorée sur Pi Zero 2 W.

## v6.0.0

- Version majeure : le backend a été réécrit en Rust pour les performances et une consommation de ressources réduite, et le paquet est environ 70 % plus petit.
- Nouvelles pages **Carte de vol**, **Mission Planner**, **Inspecteur MAVLink** et **Radio**.
- Nouveau réglage de **priorité réseau** pour choisir entre le Wi-Fi et le modem.
- Nouvelle **Gestion des utilisateurs** avec des rôles.
- Nouvelle gestion de la caméra et aperçu en direct basé sur MediaMTX.
- La v6 utilise une nouvelle base de données : les réglages des v4 et v5 ne peuvent pas être importés.

Source: https://docs.uavmatrix.com/fr/reference/changelog/
