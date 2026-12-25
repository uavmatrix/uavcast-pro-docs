# Live gaan

> Waar u uw YouTube-streamsleutel vindt, waar u die in MavCraft GCS plakt, en hoe u live gaat met de HUD over de video. Ook Twitch, Facebook, elke RTMP-server en SRT.

Met **Live gaan** stuurt u de video van de drone, met de HUD eroverheen, rechtstreeks vanuit MavCraft naar YouTube, Twitch, Facebook, uw eigen server of een uitzendontvanger. U hebt OBS of een ander programma niet nodig.

Open het tabblad **Video** aan de rechterrand en open de sectie **Live gaan**.

## Streamen naar YouTube

U hebt één ding van YouTube nodig: uw **streamsleutel**. Daarmee weet YouTube bij welk kanaal de video hoort.

### 1. Kopieer de streamsleutel

*Illustratie van YouTube Studio: 1 de knop Create rechtsboven met Go live in het menu, 2 Stream in het menu links, 3 het veld Stream key met een knop Copy ernaast.*

*Illustratie Waar de streamsleutel staat in YouTube Studio.*

1. Klik in MavCraft in de sectie Live gaan op **YouTube Studio openen** en log in op uw kanaal.
2. Klik rechtsboven op **Create** en daarna op **Go live**.
3. Klik in het menu links op **Stream**. Klik de eerste keer op **Create stream** en geef de stream een titel.
4. Klik naast **Stream key** op **Copy**.

U hebt de stream-URL op die pagina niet nodig. MavCraft kent het adres van YouTube al en verstuurt de video versleuteld.

> **Voor het eerst op dit kanaal?**
>
> YouTube kan **tot 24 uur** nodig hebben om livestreaming aan te zetten, en het kanaal moet geverifieerd zijn. Doe dit een dag voordat u het nodig hebt. Zie [Aan de slag met livestreaming](https://support.google.com/youtube/answer/2474026) in het YouTube-Help-centrum.

### 2. Plak hem in MavCraft en ga live

![De sectie Live gaan met vijf genummerde markeringen: Stream naar ingesteld op YouTube, het veld Streamsleutel gevuld met puntjes, Verzenden ingesteld op Video + HUD, de bitrate, en de oranje knop Live gaan](https://docs.uavmatrix.com/nl/img/mavcraft/settings/golive-youtube.webp)

1. Zet **Stream naar** op **YouTube**.
2. Plak de sleutel in **Streamsleutel** en druk op **Enter**. De sleutel wordt opgeslagen in de sleutelhanger van deze computer, dus u hoeft dit maar één keer te doen.
3. Kies wat u wilt **Verzenden**. **Video + HUD** is de gebruikelijke keuze.
4. Laat de grootte en bitrate voor een eerste poging zoals ze zijn. Zie [Beeldkwaliteit](https://docs.uavmatrix.com/nl/mavcraft/settings/go-live/#quality).
5. Klik op **Live gaan**.

### 3. Controleer of u live bent

![Het onderste deel van de sectie Live gaan tijdens een stream: een knop Stream stoppen en een regel met een rode stip, Live, 1280×720, 30 fps, 4,1 Mbit/s, GPU-encoder, geluid aan](https://docs.uavmatrix.com/nl/img/mavcraft/settings/golive-live.webp)

De regel onder de knop toont **Live** zodra YouTube de video heeft geaccepteerd. Dat duurt een paar seconden.

Een rood **LIVE**-chipje met de zendtijd blijft op elke pagina in de bovenbalk staan, zodat u nooit vergeet dat het aan staat. Klik erop om terug te gaan naar deze instellingen.

![Het LIVE-chipje met de zendtijd in de bovenbalk](data:image/webp;base64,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)

YouTube Studio toont het beeld enkele seconden later. Als **auto-start** voor uw stream uit staat, drukt u ook op **Go live** in YouTube Studio.

Klik in MavCraft op **Stream stoppen** als u klaar bent.

> **Probeer het eerst privé**
>
> Zet de stream vóór een test in YouTube Studio op **Private** of **Unlisted**. Kijkers zien alles wat de HUD toont.

> **Houd de streamsleutel geheim**
>
> Iedereen met uw sleutel kan naar uw kanaal streamen. MavCraft toont nooit een opgeslagen sleutel, en die wordt nooit in instellingenbestanden of logs geschreven. Als een sleutel is uitgelekt, bijvoorbeeld in een screenshot, klik dan naast de sleutel in YouTube Studio op **Reset** en plak de nieuwe in MavCraft.

## Twitch, Facebook en andere RTMP-servers

![De sectie Live gaan met Stream naar ingesteld op RTMP, een serveradres dat begint met rtmps://live.example.com/app, en een streamsleutel die als puntjes wordt getoond](https://docs.uavmatrix.com/nl/img/mavcraft/settings/golive-rtmp.webp)

1. Zet **Stream naar** op **RTMP**.
2. Typ het adres uit de tabel hieronder in het veld **Server**.
3. Plak de **Streamsleutel** en druk op **Enter**.
4. Klik op **Live gaan**.

Als u één lang adres hebt gekregen met de sleutel aan het eind, plak dan alles in **Server**. MavCraft zet de sleutel in zijn eigen veld.

| Dienst | Server | Waar u de sleutel vindt |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | De **Server URL** naast de sleutel | Live Producer › Streaming software |
| Vimeo, Wowza en andere | Het RTMP- of RTMPS-adres in de instellingen van het evenement | Dezelfde pagina |
| Uw eigen MediaMTX- of nginx-rtmp-server | `rtmp://192.168.1.10/live` | Elke naam die u wilt, bijvoorbeeld `drone` |

Kies een adres dat begint met `rtmps://` als de dienst dat aanbiedt. De video wordt dan onderweg versleuteld.

## SRT, voor een commandocentrum of omroep

SRT stuurt verloren video opnieuw, daardoor gaat het beter om met een slecht netwerk dan RTMP. Gebruik het als de ontvanger erom vraagt.

![De sectie Live gaan met Stream naar ingesteld op SRT: server 203.0.113.5:9000, stream-ID en wachtwoordzin als puntjes, en een vertraging van 200 ms](https://docs.uavmatrix.com/nl/img/mavcraft/settings/golive-srt.webp)

1. Zet **Stream naar** op **SRT**.
2. Typ in **Server** de host en poort van de ontvanger, bijvoorbeeld `203.0.113.5:9000`.
3. Vul de **Stream-ID** en **Wachtwoordzin** in als u die hebt gekregen. Een wachtwoordzin heeft 10 tot 79 tekens en versleutelt de stream.
4. Stel de **Vertraging** in. Gebruik ongeveer vier keer de round-trip-tijd naar de ontvanger, en meer bij een slecht netwerk. 200 ms is een goed begin.
5. Klik op **Live gaan**.

U kunt ook een volledig SRT-adres in **Server** plakken. MavCraft vult de andere velden daaruit in:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Om te testen met [MediaMTX](https://mediamtx.org/) op uw eigen netwerk, gebruikt u server `192.168.1.10:8890` en stream-ID `publish:drone`. Open daarna `http://192.168.1.10:8888/drone` in een browser om mee te kijken.

## Beeldkwaliteit

| Uw internetverbinding | Grootte | Beeldfrequentie | Bitrate |
| --- | --- | --- | --- |
| Zwakke 4G, ongeveer 3 Mbit/s omhoog | 480p | 25 | 1500 kbit/s |
| Normale 4G of 5G, 6 Mbit/s omhoog of meer | 720p | 30 | 4000 kbit/s (de standaard) |
| Snel, 12 Mbit/s omhoog of meer | 1080p | 30 | 8000 kbit/s |

Dit zijn goede startpunten. Uw uploadsnelheid moet ongeveer anderhalf keer de bitrate zijn, omdat een verbinding nooit stabiel is. YouTube heeft een eigen lijst met [aanbevolen bitrates](https://support.google.com/youtube/answer/2853702).

- **Verzenden:** **Video + HUD** tekent de instrumenten op de video. **Alleen HUD** stuurt de instrumenten zonder camerabeeld. **Alleen video** geeft de eigen stream van de camera ongewijzigd door, en dat kost bijna geen CPU.
- **HUD:** **Volledig** of **Minimaal** instrumenten in de stream. Dit verandert uw eigen scherm niet.
- **Geluid:** stuurt het geluid van de hoofdvideo, ook als uw eigen speakers uit staan. U kunt het wisselen terwijl u live bent.

De andere instellingen zijn vergrendeld terwijl u live bent. Stop de stream om ze te wijzigen.

## Als het niet werkt

| Melding | Wat u moet doen |
| --- | --- |
| **Wachten op video** | De hoofdvideo speelt nog niet. Start die onder [Video › Bron](https://docs.uavmatrix.com/nl/mavcraft/settings/video/#source). |
| **De server weigerde de stream. Controleer de streamsleutel** | Kopieer de sleutel opnieuw. Controleer of het de sleutel voor dit kanaal is en dat hij niet is gereset. |
| **De server sluit de verbinding steeds** | De sleutel is onjuist, of livestreaming is voor het kanaal nog niet aangezet. |
| **De servernaam is niet gevonden** of **De server is niet bereikbaar** | Controleer het serveradres en de internetverbinding van deze computer. Sommige bedrijfsnetwerken blokkeren poort 1935 (RTMP). Probeer een `rtmps://`-adres. |
| **De internetverbinding kan het niet bijhouden** | Verlaag eerst de **Bitrate**, en daarna de **Grootte**. |
| **Deze computer kan de stream niet snel genoeg tekenen** | Verlaag de **Grootte** of de **Beeldfrequentie**, of gebruik **Alleen video**. |
| **De ontvanger reageert niet** (SRT) | Controleer het adres, en of de ontvanger draait en op die UDP-poort luistert. |
| **Verkeerde wachtwoordzin, of maar één kant gebruikt er een** (SRT) | Typ aan beide kanten dezelfde wachtwoordzin, of laat hem aan beide kanten leeg. |
| **Opnieuw verbinden** | De verbinding is verbroken. MavCraft probeert het zelf steeds opnieuw. |

Als u de [demo](https://docs.uavmatrix.com/nl/mavcraft/connections/#demo) streamt, staat op de HUD **DEMO**, zodat niemand het voor een echte vlucht aanziet.

Wilt u het beeld in plaats daarvan naar een programma op uw eigen netwerk sturen, zie dan [HUD-uitvoer](https://docs.uavmatrix.com/nl/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/go-live/
