# Extensions

> Ce qu’est une extension MavCraft GCS et comment l’utiliser : installer depuis le registre, les étiquettes Officielle, Communautaire, Vérifié et Non vérifiée, ce qu’une extension ajoute (thèmes, mises en page du HUD, calques de carte, listes de contrôle, scripts Lua, commandes, vues remplacées, pilotes de périphériques), les propositions de paramètres et de missions, le badge Pilote le drone et l’Accès au vol, les extensions à accès complet, la barre de sécurité, la signature et le démarrage sûr.

Les extensions ajoutent des gadgets, des thèmes, des données de carte, des commandes, des pilotes de périphériques et d’autres fonctions à MavCraft GCS, sans modifier l’application. Vous les installez depuis la page **Extensions**. Les extensions de UAVmatrix, comme **Agent MCP** (voir [Contrôle par agent (MCP)](https://docs.uavmatrix.com/fr/mavcraft/plugins/agent-control/)), sont listées sous **Par UAVmatrix**.

## Types d’extension

La page de l’extension indique son type.

| Type | Ce que c’est | Ce qui s’exécute |
| --- | --- | --- |
| **Données seulement** (pack) | Thèmes de couleurs, mises en page du HUD, calques de carte, listes de contrôle avant vol et scripts Lua pour le drone. | Rien. MavCraft utilise les données telles quelles. |
| **Gadgets et pages** (extension d’interface) | Une petite page web : gadgets, commandes, une page qui tourne en arrière-plan, ou une page qui remplace une vue intégrée. | Son code tourne dans un bac à sable. Il n’atteint MavCraft que par le SDK. Voir [Le bac à sable](https://docs.uavmatrix.com/fr/mavcraft/plugins/#the-sandbox). |
| **Pilote de périphérique** | Lit un périphérique, comme un sonar ou un capteur de gaz, sur un port que vous choisissez, et affiche ses valeurs. | Dans un bac à sable à l’intérieur de MavCraft, avec des limites de CPU et de mémoire. Il n’a accès qu’à ce port. Bureau uniquement. |
| **Programme à accès complet** | Son propre programme sur votre ordinateur, pour ce qu’un bac à sable ne peut pas faire, comme le logiciel d’une caméra ou d’une radio d’un fabricant. | Un programme séparé avec les pleins droits de votre compte utilisateur. Voir [Accès complet à cet ordinateur](https://docs.uavmatrix.com/fr/mavcraft/plugins/#full-access-to-this-computer). Bureau uniquement. |

## Installer une extension

1. Ouvrez **Extensions** depuis la barre gauche. Utilisez les puces pour n’afficher que les **Packs**, les extensions à l’étiquette **Vérifié**, les **Mises à jour**, ou celles qui **Fonctionnent avec ce drone**.

2. Choisissez une extension. Le panneau liste ce qu’elle a le droit de faire, du plus risqué au moins risqué.

3. Cliquez sur **Installer**. La boîte de dialogue vous demande d’accepter chaque autorisation listée.

   - Les extensions communautaires demandent de cocher une case de risque.
   - Une extension qui peut piloter le drone demande sa propre case. Voir [Pilote le drone](https://docs.uavmatrix.com/fr/mavcraft/plugins/#flies-the-drone).
   - Une extension à accès complet demande de cocher **Je comprends que ce programme peut faire tout ce que peut mon compte utilisateur**, à chaque installation et à chaque mise à jour.

4. Utilisez ce qu’elle ajoute depuis sa page. Voir [Ce qu’elle ajoute](https://docs.uavmatrix.com/fr/mavcraft/plugins/#what-it-adds).

Pour gérer les extensions installées, ouvrez **Application › Extensions**. Vous pouvez y activer ou désactiver une extension, revenir à la version précédente après une mise à jour, la retirer, ou désactiver toutes les extensions d’un coup avec **Toutes les extensions désactivées**.

Rien ne s’installe ni ne se met à jour tout seul. Une mise à jour qui ajoute une autorisation vous la demande à nouveau. Les mises à jour attendent que tous les drones soient désarmés.

## Ce qu’elle ajoute

La page d’une extension contient une liste **Ce qu’elle ajoute**. Chaque élément a un bouton qui l’utilise, si bien que vous n’avez pas besoin de chercher dans l’application. Les boutons fonctionnent tant que l’extension est activée.

| Élément | Bouton | Ce qui se passe |
| --- | --- | --- |
| Gadget | **Ajouter à Vol** ou **Afficher** | Ajoute le gadget à la vue Vol, ou affiche celui qui s’y trouve déjà. |
| Thème de couleurs | **Utiliser** | Change l’application pour ce thème. Vous pouvez aussi le choisir dans **Application › Apparence › Thème du plugin**. |
| Mise en page du HUD | **Utiliser sur le HUD** | Remplace votre mise en page du HUD pour ce type de véhicule. **Réinitialiser** dans l’éditeur de mise en page du HUD rétablit celle par défaut. |
| Calque de carte | **Afficher** ou **Masquer** | Affiche le calque sur toutes les cartes. Vous trouvez aussi les calques de l’extension sous **Carte › Calques du plugin**. |
| Liste de contrôle avant vol | **Ajouter au pré-vol** | Ajoute les points à votre liste de contrôle pré-vol. Ils deviennent les vôtres, et restent si vous retirez l’extension. |
| Script Lua | **Installer sur le drone** | Copie le script sur le contrôleur de vol (ArduPilot uniquement). Seulement quand tous les drones sont désarmés, après une confirmation. |
| Commande | **Lancer** | Lance une commande Ctrl+K. Voir [Commandes](https://docs.uavmatrix.com/fr/mavcraft/plugins/#commands). |
| Remplace une vue | **Utiliser à la place de Vol** (ou une autre vue) | Voir [Vues affichées par une extension](https://docs.uavmatrix.com/fr/mavcraft/plugins/#views-shown-by-a-plugin). |
| Valeur | (aucun) | Une valeur d’un pilote de périphérique. Voir [Pilotes de périphériques](https://docs.uavmatrix.com/fr/mavcraft/plugins/#device-drivers). |

### Thèmes

Un thème d’extension change les couleurs, et peut aussi changer les polices, les tailles et les formes dans toute l’application. Il ne s’applique que pendant que son extension est activée. En démarrage sûr, quand l’extension est désactivée et après **Toutes les extensions désactivées**, l’application reprend son aspect d’origine.

Pendant qu’un thème d’extension est actif, la [barre de sécurité](https://docs.uavmatrix.com/fr/mavcraft/plugins/#the-safety-strip) s’affiche en bas de la fenêtre.

### Commandes

Les extensions peuvent ajouter des commandes à trois endroits :

- **Ctrl+K**, la palette de commandes ;
- le **menu du clic droit de chaque carte**, avec le lieu où vous avez cliqué ;
- le **menu d’un véhicule**, pour ce véhicule.

Chaque commande affiche le nom de l’extension. Une commande ne peut rien faire que l’extension ne puisse déjà faire : chaque appel qu’elle fait est vérifié par rapport à ses autorisations. Si une commande a besoin du gadget de l’extension et qu’aucun n’est affiché, MavCraft vous demande d’afficher d’abord le gadget.

Certaines extensions font tourner une page sans fenêtre pendant qu’elles sont activées, si bien que leurs commandes fonctionnent sans gadget. C’est l’autorisation **S’exécuter en arrière-plan**.

### Propositions

Une extension peut suggérer des changements de paramètres ou une mission. Elle ne les écrit jamais. Vous recevez une carte qui indique ce qu’elle suggère :

1. Appuyez sur **Revoir**. Les changements passent dans **Paramètres**, ou la mission dans **Plan**, sous forme de modifications non enregistrées marquées du nom de l’extension.
2. Examinez-les. Modifiez-les ou retirez-les à votre convenance.
3. Seule votre **Écrire** envoie quoi que ce soit au drone.

Appuyez sur **Ignorer** pour écarter la suggestion.

### Vues affichées par une extension

Une extension avec l’autorisation **Remplacer les vues intégrées** peut afficher sa propre page à la place de Vol, Plan, Configuration, Param. ou Outils. Rien ne change tant que vous n’appuyez pas sur **Utiliser à la place de Vol** (ou sur la vue qu’elle indique), sur la page de l’extension.

La vue affiche ensuite une barre en haut : **Affiché par** l’extension, et **Utiliser la vue intégrée**. Un clic vous ramène à la vue d’origine, et MavCraft se souvient de votre choix pour cette vue. La [barre de sécurité](https://docs.uavmatrix.com/fr/mavcraft/plugins/#the-safety-strip) reste en bas. Rien n’est remplacé en démarrage sûr ni quand l’extension est désactivée.

### Pilotes de périphériques

Un pilote lit un périphérique branché sur un port série de cet ordinateur, sur un socket UDP ou sur une connexion TCP. Sur la page de l’extension, sous **Port du périphérique** :

1. Choisissez le port (et la vitesse, pour un port série), ou tapez l’adresse du périphérique.
2. Appuyez sur **Démarrer**.

La page indique s’il tourne, combien de valeurs il lit par seconde, ses valeurs et sa dernière erreur. Les valeurs numériques apparaissent aussi dans **État**, sous **Valeurs des plugins**, dans le sélecteur de valeurs des gadgets (Valeurs rapides, cadrans, barres) et dans les règles d’alerte, avec des noms comme « Distance (Line sensor) ».

Un pilote ne peut pas utiliser un port série que la liaison d’un drone utilise. Si son démarrage échoue, il réessaie trois fois, puis reste arrêté jusqu’à ce que vous appuyiez sur **Démarrer**. Les pilotes ne fonctionnent que sur les ordinateurs de bureau.

## Étiquettes

Chaque extension porte l’une de ces étiquettes.

| Étiquette | Signification |
| --- | --- |
| **Officielle** | Créée par UAVmatrix. |
| **Communautaire** | Créée par quelqu’un d’autre et inscrite au registre par pull request. UAVmatrix ne l’a pas entièrement testée. Son installateur demande de cocher une case de risque. Testez-la d’abord dans le simulateur. |
| **Vérifié** | Une extension communautaire dont la version actuelle a été lue par un responsable. Ce n’est pas une garantie qu’elle est sûre pour voler. |
| **Non vérifiée** | Chargée depuis un dossier de votre ordinateur, et non depuis le registre. Voir [Extensions non vérifiées](https://docs.uavmatrix.com/fr/mavcraft/plugins/#unverified-plugins). |

Deux étiquettes rouges vous avertissent de ce qu’une extension peut faire :

- **Pilote le drone** : elle peut envoyer des commandes de vol. Voir [Pilote le drone](https://docs.uavmatrix.com/fr/mavcraft/plugins/#flies-the-drone).
- **Accès complet à cet ordinateur** : elle fait tourner son propre programme. Voir [Accès complet à cet ordinateur](https://docs.uavmatrix.com/fr/mavcraft/plugins/#full-access-to-this-computer).

## Autorisations

La boîte de dialogue d’installation liste chaque autorisation avant que vous acceptiez. Une mise à jour qui en ajoute une vous le redemande.

| Autorisation | Dans la boîte de dialogue | Ce qu’elle permet à l’extension | Risque |
| --- | --- | --- | --- |
| `telemetry.read` | Lire la télémétrie | Lire la position, la hauteur, la vitesse, la batterie et le mode de vos drones, ainsi que les valeurs des pilotes de périphériques en cours d’exécution. | Faible |
| `gadget` | Ajouter des gadgets | Ajouter des gadgets à la vue Vol et garder leurs réglages avec votre mise en page. | Faible |
| `notify` | Afficher des messages | Afficher de courtes fenêtres avec son nom, jusqu’à 6 par minute. | Faible |
| `storage` | Garder ses propres réglages | Garder un petit espace de stockage sur cet ordinateur, jusqu’à 256 Ko. | Faible |
| `net` | Accéder à Internet | Récupérer des adresses https, seulement sur les hôtes qu’elle liste. Un pack l’utilise pour les tuiles de carte. | Moyen |
| `service` | S’exécuter en arrière-plan | Faire tourner une page sans fenêtre pendant que l’extension est activée. | Moyen |
| `params.propose` | Proposer des changements de paramètres | Lire les paramètres du drone et suggérer de nouvelles valeurs. Rien n’est écrit tant que vous n’appuyez pas sur Écrire. | Moyen |
| `mission.propose` | Proposer des missions | Lire le plan et suggérer une mission. Rien n’est envoyé tant que vous n’appuyez pas sur Écrire. | Moyen |
| `ui.replace` | Remplacer les vues intégrées | Afficher sa propre page à la place d’une vue intégrée, seulement après que vous l’avez activé. | Moyen |
| `local.server` | Écouter sur cet ordinateur | Écouter sur 127.0.0.1, pour les programmes de cet ordinateur uniquement. L’Agent MCP l’utilise. | Moyen |
| `device.port` | Utiliser un port de périphérique | Lire et écrire sur le seul port que vous choisissez sur sa page. Ni drones, ni fichiers, ni Internet. Pilotes uniquement. | Élevé |
| `vehicle.scripts` | Mettre des scripts Lua sur le drone | Proposer des scripts Lua à installer sur le contrôleur de vol, seulement quand vous appuyez sur Installer et que tous les drones sont désarmés. | Élevé |
| `flight.command` | Pilote le drone | Envoyer des commandes de vol par le filtre des commandes, seulement aux drones que vous autorisez. Affiché avec le badge rouge **Pilote le drone**. | Élevé |
| `system.full` | Accès complet à cet ordinateur | Faire tourner son propre programme avec les droits de votre compte utilisateur. MavCraft ne peut pas limiter ce qu’il fait. | Maximal (au-dessus d’élevé) |

Il n’existe aucune autorisation pour les messages MAVLink bruts, l’armement en dehors du filtre des commandes, l’écriture de paramètres sans vous, les liaisons ou les fichiers. Le port d’un pilote est celui que vous choisissez, jamais une liaison de drone.

## Pilote le drone

Une extension qui a l’autorisation `flight.command` porte un badge rouge **Pilote le drone** sur sa fiche, dans sa boîte d’installation et dans la liste des extensions. Sa boîte d’installation demande une case supplémentaire.

- **Seulement par le filtre des commandes.** L’extension envoie des requêtes typées, comme décoller, aller à, orbiter, revenir ou atterrir. MavCraft vérifie chacune par rapport au type de drone, à son état et à vos limites, et son superviseur surveille la tâche. L’extension n’envoie jamais de commandes directement au drone.
- **Rien ne vole tant que vous ne l’autorisez pas.** Installer n’accorde rien. Sur la page de l’extension, sous **Accès au vol**, choisissez pour chaque drone : **Non (voir seulement)**, **Demander à chaque tâche** (chaque tâche attend votre approbation dans la barre supérieure) ou **Sans demander**. Choisissez **Cette session** ou **Toujours**.
- **Arrêtez-la à tout moment.** **Révoquer** (par drone, ou **Tout révoquer**) arrête immédiatement les tâches de l’extension ; les drones restent en position. **Arrêter** dans la barre supérieure ou dans la barre de sécurité fait de même. Désactiver l’extension, la retirer, la mettre à jour et **Toutes les extensions désactivées** arrêtent aussi ses tâches.
- **Vous gardez toujours la main.** Si vous changez de mode, touchez les manches ou appuyez sur Entrée, la tâche relâche ce drone immédiatement.
- **Simulateurs seulement.** Dans cette version, tout drone réel est refusé, quoi que vous autorisiez. Une extension non vérifiée ne peut jamais piloter que des simulateurs.

Les limites qu’une extension doit respecter, comme l’altitude maximale et la distance maximale, sont celles sous **Application › Extensions › Limites des extensions qui volent**. Elles s’appliquent à toutes les extensions qui pilotent, l’Agent MCP compris. Chaque requête, chaque refus et chaque commande est écrit dans `plugin-flight-audit.jsonl`, dans le dossier des journaux.

Pour l’Agent MCP, voir [Contrôle par agent (MCP)](https://docs.uavmatrix.com/fr/mavcraft/plugins/agent-control/).

## Accès complet à cet ordinateur

Une extension à accès complet fait tourner son propre programme sur votre ordinateur, avec les droits de votre compte utilisateur. Elle peut lire, modifier et envoyer vos fichiers, utiliser le réseau et les périphériques, et faire tout ce que vous pouvez faire. MavCraft ne peut pas la mettre dans un bac à sable. C’est pourquoi :

- elle porte la plus grande étiquette rouge, **Accès complet à cet ordinateur**, sur sa carte, sur sa page et dans **Application › Extensions** ;
- la boîte d’installation vous demande de cocher **Je comprends que ce programme peut faire tout ce que peut mon compte utilisateur**, à chaque installation et à chaque mise à jour ;
- dans le registre, elle doit être **open source**, son programme est **compilé à partir du code source par le registre**, et **chaque version est vérifiée** par un responsable. MavCraft refuse d’installer celle qui ne l’est pas ;
- MavCraft vérifie avant chaque démarrage que le programme est bien celui que le registre a signé. S’il a été modifié, il ne démarre pas.

Ses commandes de vol passent toujours uniquement par le filtre des commandes, et seulement vers les drones que vous autorisez.

Sur la page de l’extension, sous **Programme**, vous voyez s’il tourne, combien de fois il a redémarré après un plantage, et son journal. **Arrêter** le maintient à l’arrêt jusqu’à ce que vous appuyiez sur **Démarrer**. S’il plante trois fois de suite, il reste arrêté jusqu’à ce que vous appuyiez sur **Démarrer**.

Il ne tourne jamais en démarrage sûr. **Toutes les extensions désactivées**, la désactivation, la suppression, la mise à jour ou le retour en arrière, un blocage par le registre et la fermeture de MavCraft l’arrêtent, ainsi que tout ce qu’il a lancé. Les extensions à accès complet ne fonctionnent que sur les ordinateurs de bureau.

N’en installez une que si vous faites confiance à son auteur et si vous en avez besoin.

## La barre de sécurité

Pendant qu’un thème d’extension est actif, qu’une vue est affichée par une extension, ou qu’une extension pilote, MavCraft garde une fine barre en bas de la fenêtre. Aucune extension ne peut la couvrir ni la modifier. Elle affiche :

- le nombre de drones armés ;
- la dernière alarme critique ou le dernier failsafe ;
- l’extension qui pilote, avec **Arrêter** ;
- **Utiliser la vue intégrée** quand une extension affiche une vue ;
- **Toutes les extensions désactivées**, qui demande confirmation dans la barre elle-même.

## Signature et contrôles

Les extensions du registre sont vérifiées avant d’être installées.

- **Liste signée.** Le registre publie sa liste d’extensions (`index.json`) avec une signature Ed25519. MavCraft embarque les clés publiques du registre. Une liste qu’aucune de ces clés ne vérifie est refusée, y compris une copie en cache.
- **Contrôle du paquet.** Un paquet téléchargé doit correspondre à la taille et au hachage SHA-256 indiqués dans la liste signée. Sinon, MavCraft ne le décompresse pas.
- **Contrôle des fichiers.** La liste signée contient aussi le SHA-256 de chaque fichier du paquet. Après décompression, rien ne doit manquer, être modifié ni être en trop. Une extension à accès complet ne peut pas être installée sans cette liste.
- **Contrôle du manifeste.** Le `plugin.toml` du paquet doit correspondre exactement à l’entrée signée, y compris ses autorisations, les hôtes qu’elle peut joindre et ses gadgets.
- **Décompression sûre.** Les fichiers sont décompressés dans un nouveau dossier. Les chemins qui sortiraient de ce dossier, ainsi que les liens, sont refusés.
- **Liste de blocage.** Le registre peut bloquer une extension. MavCraft la désactive alors : une extension qui peut piloter est arrêtée immédiatement, les autres au prochain désarmement. Une extension bloquée ne peut plus être activée.

Les extensions chargées depuis un dossier ne sont pas signées par le registre : elles sont donc toujours **Non vérifiées**.

## Extensions non vérifiées

Une extension chargée depuis un dossier de votre ordinateur ne fonctionne qu’avec un simulateur, la démo ou une relecture de journal. Pour la laisser piloter de vrais drones, activez **Extensions non vérifiées sur de vrais drones** dans **Application › Extensions**. Désactivez-le à nouveau quand vous n’en avez plus besoin.

Deux choses ne changent jamais avec cet interrupteur :

- Une extension non vérifiée ne peut jamais piloter que des simulateurs.
- Le programme d’une extension non vérifiée à accès complet ne démarre que si vous activez **Exécuter les extensions à accès complet non vérifiées** dans **Application › Extensions**, et jamais pendant qu’un drone réel est connecté. Cet interrupteur est destiné aux développeurs d’extensions.

## Le bac à sable

Le code des extensions ne s’exécute pas dans la fenêtre principale de MavCraft.

- La page d’une extension d’interface s’affiche dans un cadre isolé. Elle n’a ni cookies, ni stockage local, ni accès aux éléments internes de l’application, ni accès à la fenêtre de MavCraft.
- Elle ne peut charger que ses propres fichiers. Elle ne peut pas ouvrir de connexions réseau ni de cadres de son propre chef.
- Chaque appel à MavCraft passe par un intermédiaire, qui le vérifie par rapport aux autorisations que vous avez acceptées. Une extension désactivée n’obtient rien.
- L’accès réseau ne passe que par MavCraft, uniquement vers les hôtes listés par l’extension, en https.
- Un pilote de périphérique s’exécute dans un interpréteur à l’intérieur de MavCraft, avec des limites de CPU et de mémoire. Il n’a accès qu’à son port.

## Démarrage sûr

Pour lancer MavCraft avec toutes les extensions désactivées, démarrez-le avec l’option `--no-plugins`. Vous pouvez aussi appuyer sur **Application › Extensions › Toutes les extensions désactivées** pendant que MavCraft tourne. Rien ne tourne tant que vous ne réactivez pas les extensions : ni gadgets, ni thèmes, ni vues remplacées, ni pilotes, ni programmes, ni tâches de vol. La page Extensions affiche un avis quand MavCraft a été lancé en mode sûr.

## Bonnes pratiques

- Installez seulement ce dont vous avez besoin, et lisez les autorisations avant d’accepter.
- Préférez un pack ou une extension vérifiée s’il y a le choix.
- Testez d’abord une extension communautaire ou non vérifiée dans le simulateur ou la démo.
- Laissez **Extensions non vérifiées sur de vrais drones** et **Exécuter les extensions à accès complet non vérifiées** désactivés, sauf raison valable de les activer.
- Signalez une extension nuisible au [registre des extensions](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Exemples d’extensions

Le [registre des extensions](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) contient un exemple de chaque type. Chargez-en un avec **Extensions › Charger depuis un dossier…** pour voir ce qu’il fait.

| Exemple | Montre |
| --- | --- |
| Rain watch | Un gadget avec une prévision de pluie et une alerte. Voir [Rain watch](https://docs.uavmatrix.com/fr/mavcraft/plugins/rain-watch/). |
| Field pack | Un thème, une mise en page du HUD, des calques de carte, une liste de contrôle et un script Lua. |
| Quick commands | Des commandes dans Ctrl+K et dans les menus de la carte et du véhicule, avec des propositions de paramètres et de missions. |
| Simple cockpit | Un cockpit à gros chiffres, à utiliser à la place de la vue Vol. |
| Orbit here | Une extension qui pilote : fait orbiter un simulateur autour de sa position. |
| Line sensor | Un pilote de périphérique pour un capteur de distance série. |
| Hello (full access) | Un programme à accès complet qui affiche une fenêtre quand un drone monte au-dessus de 10 m. |

## Pages de cette section

- [Contrôle par agent (MCP)](https://docs.uavmatrix.com/fr/mavcraft/plugins/agent-control/) : l’extension Agent MCP, qui permet aux agents IA de piloter des simulateurs.
- [Rain watch](https://docs.uavmatrix.com/fr/mavcraft/plugins/rain-watch/) : l’extension d’exemple officielle.
- [Créer une extension](https://docs.uavmatrix.com/fr/mavcraft/plugins/developers/) : comment écrire une extension de chaque type, la tester et l’inscrire dans le registre.

Source: https://docs.uavmatrix.com/fr/mavcraft/plugins/
