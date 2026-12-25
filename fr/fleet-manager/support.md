# Assistance et FleetBot

> Obtenez de l’aide dans Fleet Manager : posez vos questions à l’assistant FleetBot, ouvrez un ticket avec une capture d’écran, suivez son état et consultez l’état du système.

De l’aide est à portée de clic sur chaque page de Fleet Manager : le bouton rond d’assistance en bas à droite ouvre un panneau avec deux onglets, **FleetBot** et **Ticket**.

## Demander à FleetBot

**FleetBot** est un assistant IA qui connaît les pages et les fonctionnalités de Fleet Manager. Demandez-lui par exemple « Comment connecter une seconde station sol ? » : il répond avec des liens vers la bonne page.

![Panneau d’assistance sur l’onglet FleetBot, avec une question et une réponse renvoyant vers la page Réseau](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Panneau d’assistance, onglet FleetBot, qui explique comment ajouter une affectation de flux, avec un lien vers Réseau → Affectations des flux.*

- Saisissez votre question dans **Demandez à FleetBot...** et envoyez-la.
- Une conversation contient jusqu’à 20 messages, de 2 000 caractères chacun au maximum. Si vous atteignez la limite, commencez une nouvelle conversation.
- FleetBot peut se tromper, surtout sur les chiffres. En cas de différence avec cette documentation, la documentation fait foi.

> **Ce que voit FleetBot**
>
> FleetBot ne reçoit que ce que vous saisissez dans le chat, et non les données de vos drones. Les messages sont envoyés au modèle d’IA Claude d’Anthropic pour générer la réponse. Ne collez ni clés d’authentification, ni mots de passe, ni clés de licence.

## Ouvrir un ticket d’assistance

1. Ouvrez le panneau d’assistance et choisissez l’onglet **Ticket**.
2. Choisissez une **Catégorie** : **Signalement de bug**, **Demande de fonctionnalité**, **Demande générale** ou **Question**.
3. Saisissez un **Objet** (5 à 200 caractères) et un **Message** (20 à 5 000 caractères). Indiquez quel drone, ce que vous avez fait et ce que vous attendiez.
4. Facultatif : ajoutez une capture d’écran. **Capturer** prend l’écran via votre navigateur (vous choisissez la fenêtre), **Envoyer** joint un fichier image de 5 Mo maximum.
5. Sélectionnez **Envoyer le ticket**.

![Panneau d’assistance sur l’onglet Ticket, avec les champs catégorie, objet, message et capture d’écran](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Onglet Ticket rempli comme un signalement de bug concernant un drone bloqué sur APPAIRAGE, avec Capturer et Envoyer pour une capture d’écran facultative.*

Vous recevez un numéro de ticket, par exemple `SUP-7KQ2XA`. Fleet Manager enregistre aussi la page où vous étiez et votre navigateur, afin que l’assistance puisse reproduire le problème.

> **Joignez les journaux pour les problèmes liés au drone**
>
> Pour les problèmes côté drone, les journaux sont les plus utiles. Un ticket n’accepte qu’une image : envoyez donc par e-mail l’archive des journaux UAVcast-Pro (un fichier ZIP, voir [Collecter les journaux](https://docs.uavmatrix.com/fr/troubleshooting/collect-logs/)), ou le fichier **Télécharger les journaux** depuis l’onglet **Journaux** du drone, à **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, avec votre numéro de ticket (par exemple `SUP-7KQ2XA`) dans l’objet.

## Suivre vos tickets

**Paramètres → Assistance** liste vos tickets avec leur état : **Ouvert**, **En cours**, **Résolu** ou **Fermé**. Ouvrez-en un pour voir les détails et la capture d’écran jointe. Sélectionnez **Fermer le ticket** lorsque votre problème est résolu. Vous pouvez aussi créer un ticket depuis cet onglet avec **Créer un ticket d’assistance**.

## Masquer le bouton d’assistance

Sélectionnez l’icône de masquage (**Masquer la bulle d’assistance**) dans l’en-tête du panneau, ou désactivez **Bulle de discussion d’assistance** dans **Paramètres → Assistance**. Réactivez-la au même endroit. Vous pouvez toujours ouvrir des tickets depuis **Paramètres → Assistance**.

## Autres moyens d’obtenir de l’aide

- **État du système :** **Système → État** affiche les incidents en cours et passés. Si de nombreux drones passent hors ligne en même temps, consultez-le en premier. Voir [Indicateurs d’état et notifications](https://docs.uavmatrix.com/fr/fleet-manager/alerts-and-status/#status-page).
- **E-mail :** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Communauté :** le [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/fr/fleet-manager/support/
