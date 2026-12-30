# Diffuser en direct

> Où trouver votre clé de diffusion YouTube, où la coller dans MavCraft GCS et comment diffuser en direct avec le HUD sur la vidéo. Aussi Twitch, Facebook, tout serveur RTMP et SRT.

**Diffuser en direct** envoie la vidéo du drone, avec le HUD dessiné par-dessus, directement de MavCraft vers YouTube, Twitch, Facebook, votre propre serveur ou un récepteur de diffusion. Vous n’avez besoin ni d’OBS ni d’un autre programme.

Ouvrez l’onglet **Vidéo** sur le bord droit, puis ouvrez la section **Diffuser en direct**.

## Diffuser sur YouTube

Il vous faut une seule chose de YouTube : votre **clé de diffusion**. Elle indique à YouTube à quelle chaîne appartient la vidéo.

### 1. Copier la clé de diffusion

*Illustration de YouTube Studio : 1 le bouton Créer en haut à droite avec Go live dans son menu, 2 Stream dans le menu de gauche, 3 le champ Stream key avec un bouton Copy à côté.*

*Illustration Emplacement de la clé de diffusion dans YouTube Studio.*

1. Dans MavCraft, cliquez sur **Ouvrir YouTube Studio** dans la section Diffuser en direct, puis connectez-vous à votre chaîne.
2. Cliquez sur **Créer** en haut à droite, puis sur **Diffuser en direct**.
3. Cliquez sur **Flux** dans le menu de gauche. La première fois, cliquez sur **Créer un flux** et donnez-lui un titre.
4. À côté de **Clé de diffusion**, cliquez sur **Copier**.

Vous n’avez pas besoin de l’URL du flux sur cette page. MavCraft connaît déjà l’adresse de YouTube et envoie la vidéo chiffrée.

> **Première fois sur cette chaîne ?**
>
> YouTube peut mettre **jusqu’à 24 heures** à activer la diffusion en direct, et la chaîne doit être vérifiée. Faites-le la veille du jour où vous en avez besoin. Voir [Premiers pas avec la diffusion en direct](https://support.google.com/youtube/answer/2474026) dans l’aide YouTube.

### 2. Coller la clé dans MavCraft et diffuser

![La section Diffuser en direct avec cinq repères numérotés : Diffuser vers réglé sur YouTube, le champ Clé de diffusion rempli de points, Envoyer réglé sur Vidéo + HUD, le débit, et le bouton orange Diffuser en direct](https://docs.uavmatrix.com/fr/img/mavcraft/settings/golive-youtube.webp)

1. Réglez **Diffuser vers** sur **YouTube**.
2. Collez la clé dans **Clé de diffusion** et appuyez sur **Entrée**. Elle est enregistrée dans le trousseau de cet ordinateur, vous ne le faites donc qu’une fois.
3. Choisissez ce qu’il faut **Envoyer**. **Vidéo + HUD** est le choix habituel.
4. Gardez la taille et le débit tels quels pour un premier essai. Voir [Qualité de l’image](https://docs.uavmatrix.com/fr/mavcraft/settings/go-live/#quality).
5. Cliquez sur **Diffuser en direct**.

### 3. Vérifier que vous êtes en direct

![Le bas de la section Diffuser en direct pendant la diffusion : un bouton Arrêter la diffusion et une ligne avec un point rouge, En direct, 1280×720, 30 fps, 4.1 Mbit/s, encodeur GPU, son activé](https://docs.uavmatrix.com/fr/img/mavcraft/settings/golive-live.webp)

La ligne sous le bouton affiche **En direct** quand YouTube a accepté la vidéo. Cela prend quelques secondes.

Une pastille rouge **LIVE** avec la durée d’antenne reste dans la barre supérieure, sur toutes les pages, pour que vous n’oubliez jamais qu’elle est active. Cliquez dessus pour revenir à ces réglages.

![Le badge LIVE avec la durée d’antenne dans la barre supérieure](data:image/webp;base64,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)

YouTube Studio affiche l’image quelques secondes plus tard. Si l’**auto-start** est désactivé pour votre flux, cliquez aussi sur **Diffuser en direct** dans YouTube Studio.

Cliquez sur **Arrêter la diffusion** dans MavCraft quand vous avez fini.

> **Essayez d’abord en privé**
>
> Réglez le flux sur **Privé** ou **Non répertorié** dans YouTube Studio avant un test. Les spectateurs voient tout ce qu’affiche le HUD.

> **Gardez la clé de diffusion secrète**
>
> Quiconque possède votre clé peut diffuser sur votre chaîne. MavCraft n’affiche jamais une clé enregistrée, et elle n’est jamais écrite dans les fichiers de réglages ni dans les journaux. Si une clé a fuité, par exemple dans une capture d’écran, cliquez sur **Réinitialiser** à côté dans YouTube Studio, puis collez la nouvelle dans MavCraft.

## Twitch, Facebook et autres serveurs RTMP

![La section Diffuser en direct avec Diffuser vers réglé sur RTMP, une adresse de serveur qui commence par rtmps://live.example.com/app, et une clé de diffusion affichée en points](https://docs.uavmatrix.com/fr/img/mavcraft/settings/golive-rtmp.webp)

1. Réglez **Diffuser vers** sur **RTMP**.
2. Tapez l’adresse du **Serveur** indiquée dans le tableau ci-dessous.
3. Collez la **Clé de diffusion** et appuyez sur **Entrée**.
4. Cliquez sur **Diffuser en direct**.

Si l’on vous a donné une seule longue adresse avec la clé à la fin, collez tout dans **Serveur**. MavCraft déplace la clé dans son propre champ.

| Service | Serveur | Où trouver la clé |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Paramètres › Flux, **Clé de flux principale** |
| Facebook | L’**URL du serveur** affichée à côté de la clé | Live Producer › Streaming software |
| Vimeo, Wowza et autres | L’adresse RTMP ou RTMPS dans les réglages de l’événement | La même page |
| Votre propre serveur MediaMTX ou nginx-rtmp | `rtmp://192.168.1.10/live` | Le nom que vous voulez, par exemple `drone` |

Choisissez une adresse qui commence par `rtmps://` quand le service en propose une. La vidéo est alors chiffrée pendant le trajet.

## SRT, pour un centre de commande ou un diffuseur

SRT renvoie la vidéo perdue, il résiste donc mieux à un réseau médiocre que RTMP. Utilisez-le quand le récepteur le demande.

![La section Diffuser en direct avec Diffuser vers réglé sur SRT : serveur 203.0.113.5:9000, ID de flux et phrase secrète affichés en points, et une latence de 200 ms](https://docs.uavmatrix.com/fr/img/mavcraft/settings/golive-srt.webp)

1. Réglez **Diffuser vers** sur **SRT**.
2. Dans **Serveur**, tapez l’hôte et le port du récepteur, par exemple `203.0.113.5:9000`.
3. Remplissez **ID de flux** et **Phrase secrète** si l’on vous les a donnés. Une phrase secrète compte de 10 à 79 caractères et chiffre le flux.
4. Réglez la **Latence**. Prenez environ quatre fois le temps d’aller-retour jusqu’au récepteur, et davantage sur un réseau médiocre. 200 ms est un bon point de départ.
5. Cliquez sur **Diffuser en direct**.

Vous pouvez aussi coller une adresse SRT complète dans **Serveur**. MavCraft remplit les autres champs à partir d’elle :

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Pour tester avec [MediaMTX](https://mediamtx.org/) sur votre propre réseau, utilisez le serveur `192.168.1.10:8890` et l’ID de flux `publish:drone`. Ouvrez ensuite `http://192.168.1.10:8888/drone` dans un navigateur pour regarder.

## Qualité de l’image

| Votre connexion internet | Taille | Fréquence d'images | Débit |
| --- | --- | --- | --- |
| 4G faible, environ 3 Mbit/s en envoi | 480p | 25 | 1500 kbit/s |
| 4G ou 5G normale, 6 Mbit/s en envoi ou plus | 720p | 30 | 4000 kbit/s (la valeur par défaut) |
| Rapide, 12 Mbit/s en envoi ou plus | 1080p | 30 | 8000 kbit/s |

Ce sont de bons points de départ. Votre débit montant doit valoir environ une fois et demie le débit vidéo, car une connexion n’est jamais stable. YouTube publie sa propre liste de [débits recommandés](https://support.google.com/youtube/answer/2853702).

- **Envoyer :** **Vidéo + HUD** dessine les instruments sur la vidéo. **HUD seulement** envoie les instruments sans image de la caméra. **Vidéo seulement** transmet le flux propre de la caméra tel quel, ce qui consomme presque pas de CPU.
- **HUD :** **Complet** ou **Minimal** pour les instruments dans le flux. Cela ne change pas votre propre écran.
- **Son :** envoie le son de la vidéo principale, même quand vos haut-parleurs sont coupés. Vous pouvez le changer pendant la diffusion.

Les autres réglages sont verrouillés pendant la diffusion. Arrêtez le flux pour les modifier.

## En cas de problème

| Message | Que faire |
| --- | --- |
| **En attente de la vidéo** | La vidéo principale ne joue pas encore. Démarrez-la dans [Vidéo › Source](https://docs.uavmatrix.com/fr/mavcraft/settings/video/#source). |
| **Le serveur a refusé le flux. Vérifiez la clé de diffusion** | Copiez à nouveau la clé. Vérifiez qu’il s’agit de la clé de cette chaîne et qu’elle n’a pas été réinitialisée. |
| **Le serveur ferme sans cesse la connexion** | La clé est fausse, ou la diffusion en direct n’est pas encore activée pour la chaîne. |
| **Le nom du serveur est introuvable** ou **Impossible de joindre le serveur** | Vérifiez l’adresse du serveur et la connexion internet de cet ordinateur. Certains réseaux d’entreprise bloquent le port 1935 (RTMP). Essayez une adresse `rtmps://`. |
| **La connexion internet ne suit pas** | Baissez le **Débit**, puis la **Taille**. |
| **Cet ordinateur n’arrive pas à produire le flux assez vite** | Baissez la **Taille** ou la **Fréquence d'images**, ou utilisez **Vidéo seulement**. |
| **Le récepteur ne répond pas** (SRT) | Vérifiez l’adresse, et que le récepteur tourne et écoute sur ce port UDP. |
| **Phrase secrète incorrecte, ou un seul côté en utilise une** (SRT) | Tapez la même phrase secrète des deux côtés, ou laissez-la vide des deux côtés. |
| **Reconnexion** | La connexion a été perdue. MavCraft réessaie tout seul. |

Quand vous diffusez la [démo](https://docs.uavmatrix.com/fr/mavcraft/connections/#demo), le HUD porte la mention **DEMO**, pour que personne ne la prenne pour un vrai vol.

Pour envoyer l’image à un programme de votre réseau local à la place, voir [Sortie HUD](https://docs.uavmatrix.com/fr/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/fr/mavcraft/settings/go-live/
