# Lien de partage et confidentialité

> Fonctionnement d’un lien de partage MavCraft GCS : chiffrement de bout en bout sur votre ordinateur, relais UAVmatrix à view.uavmatrix.com qui ne peut pas lire vos données, spectateurs en lecture seule, durée des liens, et ce qui est ou non conservé (RGPD).

Le panneau **Partager** crée un lien web privé vers votre carte et vers les véhicules que vous choisissez. Toute personne à qui vous envoyez le lien peut suivre en direct depuis un navigateur, sur un téléphone ou un ordinateur, sans rien installer. Les spectateurs ne peuvent rien commander.

Cette page explique comment fonctionne le lien, qui exploite le serveur par lequel il passe, et ce qui est exactement conservé ou non.

## Créer un lien

Ouvrez l’onglet **Partager** sur le bord droit de la vue Vol, puis choisissez :

- **Titre :** affiché en haut de la page.
- **Véhicules :** tous les véhicules, y compris ceux qui se connectent plus tard, ou seulement ceux que vous choisissez.
- **Ce qui est partagé :** position et trajectoire, altitude et vitesse, état, mission et géofence, vidéo, et position du départ. Le départ est désactivé par défaut. Tout ce que vous décochez n’est jamais envoyé.
- **Qualité vidéo :** Auto, Basse, Moyenne ou Haute.
- **Le lien prend fin après :** 1, 4, 8 ou 24 heures. Vous pouvez ajouter une heure pendant le partage, jusqu’à 24 heures au total.
- **Personnes qui regardent en même temps :** 25 par défaut, 100 au maximum.
- **Continuer le partage après redémarrage de MavCraft :** le lien est conservé dans le trousseau de votre ordinateur et revient au démarrage de MavCraft. Sans cette option, le lien prend fin environ 10 minutes après la fermeture de MavCraft. Avec elle, environ 1 heure.

Appuyez sur **Commencer le partage**, puis copiez le lien ou affichez son QR code. **Arrêter le partage** met fin au lien immédiatement, pour tout le monde.

## Fonctionnement

![MavCraft chiffre la vue sur votre ordinateur et envoie les données verrouillées au relais UAVmatrix à view.uavmatrix.com. Le relais les transmet aux navigateurs qui ouvrent le lien. La clé ne voyage que dans le lien que vous envoyez vous-même.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft crée un secret** sur votre ordinateur : 22 caractères aléatoires. À partir de lui, MavCraft dérive deux éléments : un **identifiant de canal**, qui indique au relais de quel lien il s’agit, et une **clé AES-256-GCM**, qui verrouille les données.
2. **MavCraft chiffre tout sur votre ordinateur** : les véhicules, la mission, les géofences et la vidéo, avant que quoi que ce soit ne quitte la machine.
3. **Les données verrouillées partent vers le relais UAVmatrix** à `view.uavmatrix.com`, qui les transmet à toutes les personnes qui regardent ce lien. Le relais ne possède que l’identifiant de canal. Il n’a jamais la clé, donc il ne peut lire ni les positions, ni les noms, ni la vidéo, ni rien d’autre de ce que vous partagez.
4. **Vous envoyez vous-même le lien**, par message, par e-mail ou par QR code. Il ressemble à `https://view.uavmatrix.com/#…`. La clé se trouve dans la partie qui suit le `#`. Les navigateurs n’envoient jamais cette partie à un serveur, donc la clé n’atteint jamais le relais, ni Cloudflare, ni quiconque se trouve sur le chemin.
5. **Le navigateur déverrouille les données** avec la clé du lien, et affiche la carte, les véhicules et la vidéo.

### Vue seule

Le navigateur d’un spectateur ne peut renvoyer qu’une seule chose : un signal de maintien en vie. Il n’existe aucun moyen d’envoyer des commandes, de modifier des réglages ou d’atteindre le véhicule par un lien de partage. MavCraft ne sait lui-même que le nombre de personnes qui regardent et l’heure à laquelle le lien prend fin.

### Fin des liens

Un lien prend fin lorsque vous appuyez sur **Arrêter le partage**, lorsque sa durée est écoulée (24 heures au maximum), ou lorsque MavCraft est resté fermé pendant 10 minutes (1 heure avec **Continuer le partage après redémarrage de MavCraft**). Ensuite, la page indique que le lien a pris fin. Un lien terminé ne peut plus être ouvert ni rétabli par personne : créez-en un nouveau si vous voulez partager à nouveau.

### Qui exploite le relais

Le relais est exploité par **UAVmatrix**, qui est opéré par **Kodea Solutions Egeland ENK** (Norvège, org. nr. 911 782 162). Il tourne sur un serveur loué chez **Hetzner Online GmbH**, avec **Cloudflare** devant pour le protéger contre les attaques. Cloudflare et Hetzner ne voient jamais que des données de partage chiffrées, comme le relais.

Le relais fait partie du service UAVmatrix. MavCraft lui-même est gratuit et open source, et le code de chiffrement se trouve dans le [dépôt MavCraft](https://github.com/uavmatrix/mavcraft) public (`crates/mavcraft-share`).

## Confidentialité et RGPD

Nous avons conçu le lien de partage pour que nous **ne puissions pas voir ce que vous partagez**. Nous ne conservons aucune donnée personnelle sur la personne qui partage ni sur les personnes qui regardent. Pour faire fonctionner le service et le protéger contre les abus, le relais traite toutefois une petite quantité de données techniques, listées ci-dessous dans leur intégralité.

### Ce que le relais ne voit pas

- Les positions, trajectoires, altitudes, noms, missions, géofences, position du départ ou vidéos des véhicules. Ils sont chiffrés avec une clé que nous n’avons jamais.
- La clé du lien, ou le lien complet.
- Le titre du partage.

### Ce que le relais conserve pendant qu’un lien est ouvert

- **L’identifiant de canal** de chaque lien ouvert, un hachage du jeton secret que MavCraft utilise pour le gérer, la date de création, la date de fin et la limite de spectateurs. Il est enregistré sur le disque du serveur (`shares.json`) uniquement pour que les liens ouverts continuent de fonctionner si le relais redémarre. Il ne contient aucune clé et rien sur vous. Il est supprimé lorsque le lien prend fin.
- **L’identifiant d’un lien terminé** pendant 25 heures au maximum après sa fin, pour que personne ne puisse créer un nouveau lien avec le même identifiant. Il est ensuite supprimé.
- **La dernière trame chiffrée** de chaque type (véhicules, mission, trajectoires), en mémoire uniquement, pour que la personne qui ouvre le lien voie tout de suite la carte. Elle reste chiffrée, et disparaît lorsque le lien prend fin.
- **Les adresses IP, en mémoire uniquement,** pour limiter le nombre de liens qu’une adresse peut créer par heure, et le nombre de vues qu’une adresse peut avoir ouvertes. Elles ne sont jamais écrites sur le disque ni dans les journaux, et sont oubliées dès que la vue se ferme ou au bout d’une heure.

### Statistiques d’usage anonymes

Le relais tient des **compteurs par jour**, sans rien qui identifie une personne, un lien ou une adresse IP. Ils permettent de voir si la fonction est utilisée et fonctionne bien :

- Liens créés, liens regardés, nombre d’ouvertures d’un lien, nombre maximal de personnes qui regardent en même temps, et durée des liens.
- Façons dont les liens se sont terminés (arrêtés, expirés, ou MavCraft fermé).
- La version de MavCraft et le système d’exploitation de l’expéditeur (par exemple `0.2.30`, `windows`).
- **Pays** de l’expéditeur et de chaque spectateur, sur deux lettres (par exemple `NO`). Il provient de l’en-tête pays de Cloudflare. L’adresse IP elle-même n’est pas stockée.
- Le **type d’appareil** du spectateur (téléphone, tablette ou ordinateur) et son **navigateur** (Chrome, Edge, Safari, Firefox ou autre), lus dans le User-Agent du navigateur. Le User-Agent lui-même n’est pas stocké.
- Si la vidéo a été partagée et regardée, et la quantité de données chiffrées transmises.

Ces compteurs sont conservés pendant **400 jours**, puis supprimés. Comme il ne s’agit que de totaux par jour, ils ne peuvent pas être remontés jusqu’à vous ni jusqu’à un lien.

### Ce qui n’est pas conservé

- **Aucun journal d’accès.** La journalisation des accès du serveur web est désactivée pour `view.uavmatrix.com`.
- **Aucun cookie et aucun script de suivi** sur la page du spectateur. Elle retient seulement votre choix de carte claire ou sombre dans votre propre navigateur (stockage local).
- **Aucun compte.** Vous n’avez pas besoin de vous connecter pour partager ni pour regarder.

### Autres services impliqués

- **Cloudflare** gère la connexion à `view.uavmatrix.com` et voit l’adresse IP du visiteur, comme pour tout site derrière Cloudflare. Il ne voit que des données de partage chiffrées. Voir [la politique de confidentialité de Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Les tuiles de carte** de la page du spectateur sont chargées depuis [OpenFreeMap](https://openfreemap.org/), directement par le navigateur du spectateur. Comme tout service de cartes, il voit l’adresse IP du spectateur et la zone de carte affichée.

### Vos droits

La base légale des données techniques ci-dessus est notre intérêt légitime à faire fonctionner un service fiable et sécurisé (RGPD, article 6, paragraphe 1, point f). Comme nous ne conservons aucune donnée personnelle sur les expéditeurs ni sur les spectateurs, il n’y a normalement rien que nous pourrions rechercher, corriger ou supprimer vous concernant. Si vous avez des questions, écrivez-nous à [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) ou lisez la [politique de confidentialité d’UAVmatrix](https://uavmatrix.com/privacy-policy).

### Gardez votre lien privé

Toute personne qui possède le lien peut regarder jusqu’à sa fin, donc ne le partagez qu’avec des personnes de confiance. Si un lien parvient à la mauvaise personne, appuyez sur **Arrêter le partage** et créez-en un nouveau.

Source: https://docs.uavmatrix.com/fr/mavcraft/share/
