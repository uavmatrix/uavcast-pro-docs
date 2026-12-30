# Assistant IA

> Fonctionnement de l’assistant IA facultatif de MavCraft GCS : réponses avec liens vers la bonne page, diagnostic des problèmes d’armement et des écrasements à partir des journaux de vol, paramètres, modes de vol, brouillons de mission, votre propre clé API, et pourquoi il n’envoie jamais rien au contrôleur de vol.

L’assistant IA répond à vos questions sur MavCraft GCS et sur votre véhicule, en langage courant. Demandez-lui « comment faire pour qu’un bouton de manette change le mode de vol ? », « régler serial0 baud sur 57600 », « pourquoi ça n’arme pas ? », « pourquoi il s’est écrasé au dernier vol ? » ou « relever le champ sur la carte à 60 m ». Il cherche la réponse, lit l’état de santé du véhicule et les journaux de vol, vous indique la bonne page avec un bouton, propose la modification ou rédige la mission.

L’assistant est **désactivé par défaut**. Vous l’activez, vous choisissez le fournisseur d’IA et vous saisissez votre propre clé API. Rien n’est envoyé à un fournisseur tant qu’il est désactivé.

> **L’assistant n’envoie jamais de commandes au contrôleur de vol**
>
> L’assistant ne peut que lire et proposer. Une modification de paramètre suggérée arrive dans la page Paramètres sous forme de modification non enregistrée, et ne part vers le véhicule que lorsque **vous** appuyez sur **Écrire** là-bas, exactement comme une modification que vous auriez saisie vous-même. Une mission rédigée arrive dans la vue Plan sous forme de modifications non enregistrées, et ne part vers le véhicule que lorsque **vous** appuyez sur **Écrire** là-bas. L’assistant ne peut pas armer, changer de mode, écrire des paramètres, envoyer des missions ni envoyer aucune autre commande.

![Le panneau Assistant proposant une nouvelle valeur de SERIAL0_BAUD dans la vue Vol](https://docs.uavmatrix.com/fr/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Activer l’assistant

1. Ouvrez le panneau **Assistant** : l’onglet en forme d’étoile en bas du bord droit de la vue Vol. Tant qu’aucune clé n’est enregistrée, il s’ouvre sur son onglet **Réglages**. (**Application** › **Assistant IA** contient aussi un bouton qui vous y mène.)

2. Choisissez un **Fournisseur** :

   - **Anthropic** pour les modèles Claude. Créez une clé sur [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** pour les modèles GPT. Créez une clé sur [platform.openai.com](https://platform.openai.com/api-keys).
   - **Serveur propre** pour tout serveur compatible OpenAI, comme Ollama, LM Studio ou vLLM, sur votre ordinateur ou sur votre réseau.

3. Vérifiez le **Modèle**. MavCraft remplit une valeur par défaut pour chaque fournisseur. **Tester la connexion** charge les modèles accessibles avec votre clé, pour que vous puissiez en choisir un autre dans la liste.

4. Collez votre **Clé API** et appuyez sur **Enregistrer la clé**. Enregistrer une clé active **Assistant**. Un serveur local n’a souvent pas besoin de clé : réglez vous-même **Assistant** sur **Activé**.

5. Pour **Serveur propre**, saisissez l’**URL du serveur**, par exemple `http://localhost:11434/v1` pour Ollama.

6. Appuyez sur **Tester la connexion** pour vérifier que la clé et l’URL fonctionnent.

Une fois la clé enregistrée, le panneau passe à son onglet **Discussion**, et vous pouvez commencer à poser vos questions. Basculez entre **Discussion** et **Réglages** en haut du panneau à tout moment. Appuyez sur **Ctrl+K** (**Cmd+K** sur macOS) et tapez « assistant » ou « clé API » pour l’ouvrir depuis n’importe où.

![L’onglet Réglages du panneau Assistant, avec la note de sécurité en haut](https://docs.uavmatrix.com/fr/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Votre clé API

La clé vous appartient, et le fournisseur vous facture ce que vous demandez. MavCraft la conserve dans le trousseau de votre système : Gestionnaire d’identifiants Windows, trousseau macOS ou Secret Service sous Linux. Si aucun trousseau n’est disponible, la clé n’est gardée que jusqu’à la fermeture de MavCraft, et les réglages l’indiquent. Appuyez sur **Supprimer la clé** (la **×** à côté) pour la supprimer.

La clé n’est envoyée qu’au fournisseur que vous avez choisi, et seulement lorsque vous posez une question.

## Poser une question

Écrivez dans la zone en bas du panneau et appuyez sur **Entrée**. **Maj+Entrée** ajoute une nouvelle ligne. Les exemples affichés sous une conversation vide sont un bon point de départ.

Pendant qu’il travaille, l’assistant consulte MavCraft : chaque page, chaque panneau, chaque gadget et chaque outil de la vue Plan, et à quoi ils servent, les modes de vol de votre véhicule, les noms des paramètres et leur documentation, les ports série, les messages récents du véhicule et l’emplacement de chaque réglage. Sous chaque réponse, **Consulté** indique ce qu’il a vérifié. Appuyez sur **Arrêter** pour annuler, et sur **Nouvelle conversation** pour recommencer.

L’assistant répond dans la langue dans laquelle vous écrivez. Il connaît les noms des paramètres d’ArduPilot et de PX4, y compris ceux qu’ArduPilot 4.7 a renommés, ainsi que les paramètres que MavCraft connaît sur les contrôleurs de vol ACFLY.

### Comment faire ?

Demandez où se trouve une fonction ou comment la régler : la réponse donne le chemin et les étapes, par exemple **Configuration › Radio › Manette** avec la manière de donner à un bouton l’action **Mode**. Un bouton sous la réponse, comme **Ouvrir Configuration › Radio › Manette**, vous y emmène.

### Modes de vol

Les modes diffèrent d’un autopilote à l’autre : ArduPilot a **Loiter** et, sur les avions, **Cruise**, tandis que PX4 et ACFLY ont **Position**. L’assistant lit la liste des modes propre à votre véhicule. Si vous demandez un mode que votre véhicule n’a pas, comme Cruise sur un multirotor, il le signale et vous donne le mode le plus proche parmi les siens.

## Modifications suggérées

Lorsque la réponse est une modification, l’assistant l’affiche dans un encart marqué **Modification suggérée · non envoyée** :

- le paramètre, sa valeur actuelle et la valeur suggérée, avec ce que signifie chaque valeur
- l’unité, et **Redémarrage requis** lorsque le véhicule n’utilise la nouvelle valeur qu’après un redémarrage
- la raison de la suggestion
- des avertissements lorsqu’ils comptent : le véhicule est armé, la valeur est un résultat d’étalonnage, le port est le port USB, ou la modification couperait MAVLink sur le port par lequel vous êtes connecté

MavCraft vérifie chaque suggestion avant d’afficher l’encart. Le paramètre doit exister sur votre véhicule, ne doit pas être en lecture seule, et la valeur doit être dans la plage et faire partie des options autorisées. Par exemple, ArduPilot n’a pas de débit de 57000 bauds : l’assistant suggère donc 57600 (stocké sous la forme `57`) et l’explique.

### Vérifier et écrire

Appuyez sur **Vérifier dans Paramètres** dans l’encart. MavCraft ouvre la page Paramètres filtrée sur le paramètre, avec la valeur suggérée en modification non enregistrée marquée **de l’assistant**.

![La page Paramètres avec la valeur suggérée en modification non enregistrée, marquée de l’assistant, et le bouton Écrire](https://docs.uavmatrix.com/fr/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Vérifiez la valeur, puis appuyez sur **Écrire** pour l’envoyer au véhicule. Appuyez sur la **×** dans la valeur pour l’abandonner. Rien n’est écrit tant que vous n’avez pas appuyé sur **Écrire**. **Ignorer** sur l’encart écarte la suggestion.

### Réglages de MavCraft

Certaines demandes concernent MavCraft lui-même, et non le véhicule : « mettre les alarmes en haut de la fenêtre », « afficher l’altitude en pieds », « carte satellite », « agrandir le texte ». L’assistant connaît les réglages de MavCraft, leurs valeurs actuelles et chaque choix sous le nom affiché par l’application, et il les modifie pour vous sur cet ordinateur :

- Les réglages courants (position et taille des fenêtres contextuelles, unités, thème, langue, taille de l’interface, carte, vidéo, valeurs par défaut de la planification, etc.) changent tout de suite. L’encart affiche **Modifié**, avec **Annuler** pour revenir en arrière et **Afficher** pour ouvrir le panneau sur ce réglage.
- Les réglages qui décident si vous voyez ou entendez un avertissement (alertes vocales, sons d’avertissement, fenêtres contextuelles qui s’affichent, seuils d’alerte de batterie et de liaison) attendent votre accord : l’encart affiche **Appliquer**, et rien ne change tant que vous n’appuyez pas dessus. **Annuler** fonctionne aussi ici.

Les réglages qu’il ne peut pas modifier, comme les clés de carte ou les adresses de connexion, reçoivent un bouton qui ouvre le panneau où se trouve le réglage et le désigne. Aucun de ces réglages n’atteint le véhicule.

## Diagnostiquer les problèmes

Demandez à l’assistant ce qui s’est mal passé, par exemple :

- « Pourquoi ça n’arme pas ? »
- « Pourquoi il s’est écrasé au dernier vol ? »
- « Pourquoi il est passé en RTL ? »
- « Les vibrations étaient-elles trop fortes pendant mon dernier vol ? »
- « Il tourne en rond en Loiter, que dois-je vérifier ? »

Il répond à partir de faits, pas de suppositions. Il cite les moments, les valeurs et les messages qu’il a trouvés, explique ce qu’ils signifient, et propose l’étape suivante avec un bouton vers la bonne page. Lorsque les éléments ne suffisent pas, il le dit et vous indique quoi vérifier.

### Ce qu’il examine

- **État du véhicule :** les mêmes contrôles d’armement et de capteurs que la liste Vérifications avant vol et la barre supérieure, plus les derniers messages PreArm, pour chaque véhicule connecté.
- **Journaux de vol :** les fichiers `.bin` et `.ulg` de la page **Journaux**, et le journal ouvert dans **Analyse de journal**. Il lit d’abord un résumé du vol (modes, erreurs, failsafes, événements, vibrations, batterie, GPS, EKF, sorties moteurs, fin du vol), puis examine de plus près le moment qui compte, par exemple les secondes précédant un écrasement. Un journal de télémétrie `.tlog` ne contient que ce qui a été envoyé par la liaison, donc il peut en dire moins.
- **Le journal de l’application :** le journal récent de MavCraft, pour les problèmes de liaison, de vidéo et de connexion.
- **Paramètres modifiés :** les paramètres qui diffèrent de leurs valeurs par défaut, les valeurs d’étalonnage étant tenues à part.
- **Un guide de dépannage** pour les problèmes courants (armement, compas, GPS, EKF, vibrations, écrasements, failsafes, batterie, alimentation, moteurs, réglages, radio, liaison, vidéo, missions), avec les paramètres et les pages qui les corrigent.

Pour qu’il lise le journal d’un vol encore enregistré dans le véhicule, téléchargez-le d’abord : ouvrez **Journaux**, puis **Sur le véhicule**, et téléchargez le vol. L’assistant ne lit les journaux que sur cet ordinateur.

Les positions (latitude et longitude) des journaux ne sont jamais envoyées au fournisseur. Il reçoit les événements, les erreurs et les mesures, comme la hauteur, la vitesse, l’attitude, les vibrations et la batterie.

## Rédiger une mission

Demandez des points de passage ou un relevé, par exemple :

- « Relever le champ affiché sur la carte à 60 m »
- « Ajouter 6 points de passage sur un cercle de 40 m autour du départ »
- « Tracer un couloir le long de cette route, large de 50 m »

L’assistant ne voit pas la carte. Il place la mission là où se trouve le centre de la carte du Plan (ou autour du départ, ou aux coordonnées que vous donnez), et il construit les relevés avec le même outil de relevé que la vue Plan. L’encart marqué **Mission rédigée · non envoyée** indique le nombre de lignes, la distance, la durée de vol, la hauteur et les photos, et signale les espaces aériens que traverse le trajet ou les aéroports proches, grâce au même contrôle que la barre d’outils Plan.

Appuyez sur **Mettre dans Plan**. Les lignes apparaissent dans la vue Plan sous forme de modifications non enregistrées. Un relevé reste modifiable : faites glisser ses coins sur le vrai champ et appuyez sur **Mettre à jour** dans le panneau du relevé. Vérifiez la mission, puis appuyez sur **Écrire** pour l’envoyer au véhicule.

## Ce qu’il peut lire

Sous **Ce qu’il peut lire**, dans l’onglet **Réglages** de l’assistant, vous choisissez ce que MavCraft peut partager avec le fournisseur :

| Élément | Par défaut | Ce qui est partagé |
| --- | --- | --- |
| Type de véhicule, firmware et paramètres | Activé | Noms des paramètres, valeurs et leur documentation, ports série |
| Réglages de MavCraft GCS | Activé | Carte, vidéo, unités, fenêtres contextuelles, alertes et autres réglages de l’application avec leurs valeurs actuelles, et le panneau où se trouve chacun. Désactivé l’empêche aussi de les modifier |
| Messages du véhicule, raisons PreArm et état de santé | Activé | Messages d’état récents et contrôles d’armement et de capteurs, pour qu’il puisse expliquer un échec PreArm |
| Journaux de vol et journal de l’application | Activé | Événements, erreurs et mesures des journaux de vol de cet ordinateur (jamais les positions), et le journal récent de MavCraft |
| La mission en cours de modification et la zone de carte | Activé | Points de passage, départ et centre de la carte, pour qu’il puisse rédiger des missions |
| Télémétrie en direct et position | Désactivé | Mode, attitude, vitesses, altitude, position, GPS, batterie et qualité de liaison |

L’assistant ne voit que ce qui est coché. Il reçoit une copie des valeurs lorsque vous posez une question, et non une connexion en direct au véhicule. Vos questions et les valeurs partagées sont envoyées au fournisseur que vous avez choisi, selon les conditions de confidentialité de ce fournisseur. Avec **Serveur propre**, rien ne quitte votre réseau.

## Comment MavCraft l’empêche de piloter votre drone

La règle selon laquelle l’assistant n’envoie jamais rien au contrôleur de vol est intégrée à MavCraft, elle ne repose pas sur le modèle d’IA :

- L’assistant dispose de deux sortes d’outils : ceux qui **lisent** une copie de l’état de MavCraft, et ceux qui **proposent** une modification sous forme d’encart. Le seul élément qu’il peut modifier lui-même, ce sont les réglages de MavCraft sur cet ordinateur, listés un par un, chacun avec Annuler. Aucun outil n’écrit de paramètre, n’envoie de mission ni aucune commande.
- La partie de MavCraft qui communique avec le fournisseur d’IA n’a aucun accès à la liaison avec le véhicule.
- Une valeur suggérée ne devient une modification non enregistrée dans la page Paramètres qu’après votre appui sur **Vérifier dans Paramètres**. L’écrire exige encore votre appui sur **Écrire**, avec les mêmes contrôles que pour toute autre modification de paramètre. Une mission rédigée fonctionne de la même façon dans la vue Plan.
- Des tests automatisés vérifient à chaque version qu’aucun code de l’assistant ne peut atteindre les parties de MavCraft qui envoient des commandes au véhicule.

Cela dit, les réponses de l’IA peuvent être fausses. Lisez chaque suggestion avant de l’écrire, surtout pour les failsafes, les ports série et les valeurs d’étalonnage, et testez les changements au sol.

## Dépannage

- **Aucune clé enregistrée :** collez votre clé dans l’onglet **Réglages** de l’assistant et appuyez sur **Enregistrer la clé**.
- **La clé a été refusée :** vérifiez que vous avez copié la clé entière et qu’elle appartient au fournisseur choisi.
- **Modèle introuvable :** appuyez sur **Tester la connexion** et choisissez un modèle dans la liste.
- **Limite de requêtes atteinte ou crédit épuisé :** patientez un moment, ou consultez la page de facturation de votre fournisseur.
- **Il ne trouve pas mon journal :** téléchargez le vol depuis le véhicule dans **Journaux** › **Sur le véhicule**, ou ouvrez-le dans **Analyse de journal**, puis reposez la question.
- **Le serveur propre ne répond pas :** vérifiez l’URL du serveur, y compris le `/v1` à la fin, et que le serveur est en marche et joignable depuis cet ordinateur.

Source: https://docs.uavmatrix.com/fr/mavcraft/ai-assistant/
