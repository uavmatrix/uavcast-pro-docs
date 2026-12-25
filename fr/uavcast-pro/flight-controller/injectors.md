# Injecteurs

> Utilisez les injecteurs d’UAVcast-Pro pour envoyer des relevés de capteurs, depuis des scripts, des Arduino ou le modem LTE, dans le flux MAVLink en HTTP, UDP ou série, pour que QGC et Mission Planner les voient.

Un injecteur transmet au flux MAVLink des données venant de l’extérieur d’UAVcast-Pro, comme un script Python, un Arduino ou un capteur du réseau, sous forme de messages `NAMED_VALUE_FLOAT` (ou `NAMED_VALUE_INT`). Chaque station sol connectée reçoit les valeurs comme une télémétrie normale : Mission Planner les affiche dans l’onglet **Status**, et QGroundControl dans l’Inspecteur MAVLink. Elles apparaissent aussi automatiquement dans les tableaux de bord [Flux de données](https://docs.uavmatrix.com/fr/uavcast-pro/data-streams/). Ouvrez **Contrôleur de vol → Injecteurs**.

Usages typiques : capteurs de radiation, de gaz ou de météo sur l’ordinateur compagnon, valeurs LTE (RSRP, SINR) pour suivre la liaison, ou valeurs calculées par vos propres scripts.

## Choisir un mode de transport

| Type | Arrivée des données | Idéal pour |
| --- | --- | --- |
| **HTTP** | Envoi de JSON en POST vers une URL unique, avec un jeton secret | Le plus simple. Tout ce qui peut faire une requête HTTP. |
| **UDP** | Paquets vers un port du drone, au format `NAME=VALUE` ou JSON | Le plus léger, sur des réseaux locaux de confiance. Aucune authentification. |
| **Série** | Lignes lues depuis un périphérique `/dev/tty*` | Capteurs câblés en direct, comme un Arduino en USB. |

Le type ne peut plus être modifié après la création de l’injecteur.

## Créer un injecteur

1. Allez dans **Contrôleur de vol → Injecteurs** et sélectionnez **Ajouter un injecteur**.
2. Saisissez un **Nom** (affiché seulement dans l’interface) et choisissez le **Type d'entrée**.
3. Gardez **sysid MAVLink** à `1`, pour que les valeurs appartiennent au même véhicule que le contrôleur de vol, et **compid MAVLink** à `194` (charge utile utilisateur), sauf besoin particulier.
4. Facultatif : définissez un **Préfixe de nom**, par exemple `BAL_`, pour que `RAD1` soit envoyé sous le nom `BAL_RAD1`.
5. Pour UDP ou série, renseignez les réglages d’écoute. Puis sélectionnez **Créer**.
6. Sélectionnez **Envoyer un signal de test** sur la carte de l’injecteur pour envoyer une valeur et la vérifier dans votre station sol.

![Onglet Injecteurs sans injecteur pour l’instant, avec les usages typiques, les transports HTTP, UDP et Série et le bouton Ajouter un injecteur](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Contrôleur de vol → Injecteurs avant le premier injecteur : usages typiques et les trois transports.*

## Envoyer des données

**HTTP**

Après avoir créé un injecteur HTTP, sa carte affiche le **Point de terminaison HTTP**. L’URL a la forme `http://<drone-ip>/api/inject/<token>` et passe par le port normal de l’interface web. **Copier l'URL** la copie dans le presse-papiers.

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"name":"RAD1","value":0.077}'
```

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"samples":[{"name":"TEMP","value":21.4},{"name":"HUM","value":48}]}'
```

La réponse indique ce qui s’est passé : `{"accepted":2,"rateLimited":0,"rejected":0}`. Le jeton est la seule protection. S’il fuit, sélectionnez **Renouveler le jeton** et mettez à jour votre client.

**UDP**

L’injecteur écoute par défaut sur le **Port** `14600` et sur l’**Adresse d'écoute** `0.0.0.0` (toutes les interfaces). Utilisez `127.0.0.1` si l’émetteur tourne sur le drone lui-même.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Série**

L’injecteur lit des lignes terminées par un saut de ligne depuis le **Chemin du périphérique** (par défaut `/dev/ttyUSB0`) au **Débit** (par défaut `115200`). Chaque ligne correspond à un échantillon : `NAME=VALUE` pour le protocole Key=Value, ou un objet JSON. Il se reconnecte seul si le périphérique est débranché.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Les noms MAVLink font 10 caractères**
>
> Les noms `NAMED_VALUE_FLOAT` sont limités à 10 caractères, préfixe compris. Gardez le préfixe court (8 caractères au maximum) et les noms compacts.

## Référence des réglages

| Réglage | Par défaut | Valeurs | Remarques |
| --- | --- | --- | --- |
| **Nom** | vide | texte | Étiquette affichée dans l’interface uniquement. |
| **Type d'entrée** | **HTTP** | **HTTP**, **UDP**, **Série** | Fixé après la création. |
| **Activé** | Activé | Activé, désactivé | Désactivé conserve la configuration mais arrête l’écoute. |
| **sysid MAVLink** | `1` | 1–255 | Regroupe les valeurs avec ce véhicule, comme le contrôleur de vol. |
| **compid MAVLink** | `194` | 0–255 | 194 est courant pour les capteurs de charge utile utilisateur. |
| **Préfixe de nom** | vide | jusqu’à 8 caractères ASCII | Ajouté devant chaque nom de signal. |
| **Limite de débit (Hz par signal)** | `10` | échantillons par seconde | Les échantillons en trop sont ignorés et comptés comme **Limités en débit**. Protège la liaison contre un émetteur incontrôlé. |
| **Protocole** (UDP, série) | **Key=Value (ligne par ligne)** | **Key=Value (ligne par ligne)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Adresse d'écoute** (UDP) | `0.0.0.0` | Adresse IP | `127.0.0.1` n’accepte que les émetteurs locaux. |
| **Chemin du périphérique** (série) | `/dev/ttyUSB0` | chemin de périphérique | Lancez `ls /dev/tty*` pour le trouver. |
| **Débit** (série) | `115200` |  | Doit correspondre à l’émetteur. |

Chaque carte affiche les compteurs **Acceptés**, **Limités en débit** et **Rejetés**, pour voir si les données arrivent et si elles sont valides.

Les injecteurs tournent dans les services d’UAVcast-Pro et démarrent au démarrage : les valeurs continuent d’arriver sans que l’interface web soit ouverte.

Source: https://docs.uavmatrix.com/fr/uavcast-pro/flight-controller/injectors/
