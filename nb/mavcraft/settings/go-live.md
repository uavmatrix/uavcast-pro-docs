# Gå direkte

> Hvor du finner strømnøkkelen din på YouTube, hvor du limer den inn i MavCraft GCS, og hvordan du går direkte med HUD-en over videoen. Også Twitch, Facebook, en hvilken som helst RTMP-server og SRT.

**Gå direkte** sender dronens video, med HUD-en tegnet over, rett fra MavCraft til YouTube, Twitch, Facebook, din egen server eller en kringkastingsmottaker. Du trenger ikke OBS eller et annet program.

Åpne **Video**-fanen på høyre kant og åpne seksjonen **Gå direkte**.

## Strøm til YouTube

Du trenger én ting fra YouTube: **strømnøkkelen** din. Den forteller YouTube hvilken kanal videoen hører til.

### 1. Kopier strømnøkkelen

*Illustrasjon av YouTube Studio: 1 knappen Create øverst til høyre med Go live i menyen, 2 Stream i menyen til venstre, 3 feltet Stream key med en Copy-knapp ved siden av.*

*Illustrasjon Der strømnøkkelen står i YouTube Studio.*

1. I MavCraft klikker du på **Åpne YouTube Studio** i seksjonen Gå direkte, og logger inn på kanalen din.
2. Klikk på **Opprett** øverst til høyre, og deretter på **Gå direkte**.
3. Klikk på **Strøm** i menyen til venstre. Første gang klikker du på **Opprett strøm** og gir den en tittel.
4. Ved siden av **Strømnøkkel** klikker du på **Kopier**.

Du trenger ikke strøm-URL-en på den siden. MavCraft kjenner allerede YouTubes adresse og sender videoen kryptert.

> **Første gang på denne kanalen?**
>
> YouTube kan bruke **opptil 24 timer** på å slå på direktesending, og kanalen må være verifisert. Gjør dette dagen før du trenger det. Se [Kom i gang med direktesending](https://support.google.com/youtube/answer/2474026) i YouTube-hjelpen.

### 2. Lim den inn i MavCraft og gå direkte

![Seksjonen Gå direkte med fem nummererte merker: Strøm til satt til YouTube, feltet Strømnøkkel fylt med prikker, Send satt til Video + HUD, bitraten, og den oransje knappen Gå direkte](https://docs.uavmatrix.com/nb/img/mavcraft/settings/golive-youtube.webp)

1. Sett **Strøm til** til **YouTube**.
2. Lim inn nøkkelen i **Strømnøkkel** og trykk **Enter**. Den lagres i denne datamaskinens nøkkelring, så du gjør dette bare én gang.
3. Velg hva du vil **Send**. **Video + HUD** er den vanlige.
4. Behold størrelsen og bitraten som de er til en første prøve. Se [Bildekvalitet](https://docs.uavmatrix.com/nb/mavcraft/settings/go-live/#quality).
5. Klikk på **Gå direkte**.

### 3. Sjekk at du er direkte

![Bunnen av Gå direkte-seksjonen mens det strømmes: en knapp Stopp strømmingen og en linje med en rød prikk, Live, 1280×720, 30 fps, 4,1 Mbit/s, GPU-koder, lyd på](https://docs.uavmatrix.com/nb/img/mavcraft/settings/golive-live.webp)

Linjen under knappen viser **Live** når YouTube har godtatt videoen. Det tar noen sekunder.

En rød **LIVE**-brikke med sendetiden står i topplinjen på alle sider, så du aldri glemmer at den er på. Klikk på den for å komme tilbake til innstillingene.

![Brikken LIVE med sendetiden i topplinjen](data:image/webp;base64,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)

YouTube Studio viser bildet noen sekunder senere. Er **automatisk start** av for strømmen din, trykk også på **Gå direkte** i YouTube Studio.

Klikk på **Stopp strømmingen** i MavCraft når du er ferdig.

> **Prøv privat først**
>
> Sett strømmen til **Privat** eller **Ikke oppført** i YouTube Studio før en test. Seerne ser alt HUD-en viser.

> **Hold strømnøkkelen hemmelig**
>
> Alle som har nøkkelen din, kan strømme til kanalen din. MavCraft viser aldri en lagret nøkkel, og den skrives aldri til innstillingsfiler eller logger. Har en nøkkel lekket, for eksempel i et skjermbilde, klikk på **Reset** ved siden av den i YouTube Studio, og lim inn den nye i MavCraft.

## Twitch, Facebook og andre RTMP-servere

![Seksjonen Gå direkte med Strøm til satt til RTMP, en serveradresse som starter med rtmps://live.example.com/app, og en strømnøkkel vist som prikker](https://docs.uavmatrix.com/nb/img/mavcraft/settings/golive-rtmp.webp)

1. Sett **Strøm til** til **RTMP**.
2. Skriv inn **Server**-adressen fra tabellen under.
3. Lim inn **Strømnøkkel** og trykk **Enter**.
4. Klikk på **Gå direkte**.

Har du fått én lang adresse med nøkkelen på slutten, lim hele den inn i **Server**. MavCraft flytter nøkkelen over i sitt eget felt.

| Tjeneste | Server | Hvor du finner nøkkelen |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL** som vises ved siden av nøkkelen | Live Producer › Streaming software |
| Vimeo, Wowza og andre | RTMP- eller RTMPS-adressen i innstillingene for arrangementet | Samme side |
| Din egen MediaMTX- eller nginx-rtmp-server | `rtmp://192.168.1.10/live` | Et hvilket som helst navn du vil ha, for eksempel `drone` |

Velg en adresse som starter med `rtmps://` når tjenesten tilbyr en. Videoen blir da kryptert underveis.

## SRT, for en kommandosentral eller kringkaster

SRT sender tapt video på nytt, så den tåler et dårlig nett bedre enn RTMP. Bruk den når mottakeren ber om det.

![Seksjonen Gå direkte med Strøm til satt til SRT: server 203.0.113.5:9000, strøm-ID og passordfrase vist som prikker, og forsinkelse på 200 ms](https://docs.uavmatrix.com/nb/img/mavcraft/settings/golive-srt.webp)

1. Sett **Strøm til** til **SRT**.
2. I **Server** skriver du mottakerens vert og port, for eksempel `203.0.113.5:9000`.
3. Fyll inn **Strøm-ID** og **Passordfrase** hvis du har fått dem. En passordfrase har 10 til 79 tegn og krypterer strømmen.
4. Sett **Forsinkelse**. Bruk omtrent fire ganger rundetiden til mottakeren, og mer på et dårlig nett. 200 ms er et godt utgangspunkt.
5. Klikk på **Gå direkte**.

Du kan også lime inn en hel SRT-adresse i **Server**. MavCraft fyller ut de andre feltene ut fra den:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

For å teste med [MediaMTX](https://mediamtx.org/) på ditt eget nettverk, bruk server `192.168.1.10:8890` og strøm-ID `publish:drone`. Åpne deretter `http://192.168.1.10:8888/drone` i en nettleser for å se på.

## Bildekvalitet

| Din internettforbindelse | Størrelse | Bildefrekvens | Bitrate |
| --- | --- | --- | --- |
| Svakt 4G, ca. 3 Mbit/s opp | 480p | 25 | 1500 kbit/s |
| Vanlig 4G eller 5G, 6 Mbit/s opp eller mer | 720p | 30 | 4000 kbit/s (standarden) |
| Rask, 12 Mbit/s opp eller mer | 1080p | 30 | 8000 kbit/s |

Dette er gode utgangspunkter. Opplastingshastigheten din bør være omtrent halvannen gang bitraten, fordi en forbindelse aldri er helt stabil. YouTube har sin egen liste over [anbefalte bitrater](https://support.google.com/youtube/answer/2853702).

- **Send:** **Video + HUD** tegner instrumentene på videoen. **Bare HUD** sender instrumentene uten kamerabildet. **Bare video** sender kameraets egen strøm videre slik den er, og bruker nesten ingen CPU.
- **HUD:** **Full** eller **Minimal** instrumenter i strømmen. Dette endrer ikke din egen skjerm.
- **Lyd:** sender lyden fra hovedvideoen, selv når høyttalerne dine er av. Du kan endre den mens du er direkte.

De andre innstillingene er låst mens du er direkte. Stopp strømmen for å endre dem.

## Hvis det ikke virker

| Melding | Hva du gjør |
| --- | --- |
| **Venter på video** | Hovedvideoen spiller ikke ennå. Start den under [Video › Kilde](https://docs.uavmatrix.com/nb/mavcraft/settings/video/#source). |
| **Serveren avviste strømmen. Sjekk strømnøkkelen** | Kopier nøkkelen på nytt. Sjekk at det er nøkkelen for denne kanalen, og at den ikke er tilbakestilt. |
| **Serveren stenger forbindelsen hele tiden** | Nøkkelen er feil, eller direktesending er ikke slått på for kanalen ennå. |
| **Fant ikke serverens navn** eller **Kan ikke nå serveren** | Sjekk serveradressen og datamaskinens internettforbindelse. Noen bedriftsnett blokkerer port 1935 (RTMP). Prøv en `rtmps://`-adresse. |
| **Internettforbindelsen henger ikke med** | Senk **Bitrate**, deretter **Størrelse**. |
| **Denne datamaskinen rekker ikke å tegne strømmen raskt nok** | Senk **Størrelse** eller **Bildefrekvens**, eller bruk **Bare video**. |
| **Mottakeren svarer ikke** (SRT) | Sjekk adressen, og at mottakeren kjører og lytter på den UDP-porten. |
| **Feil passordfrase, eller bare én side bruker en** (SRT) | Skriv samme passordfrase på begge sider, eller la den stå tom på begge. |
| **Kobler til på nytt** | Forbindelsen ble brutt. MavCraft prøver igjen av seg selv. |

Når du strømmer [demoen](https://docs.uavmatrix.com/nb/mavcraft/connections/#demo), står det **DEMO** over HUD-en, så ingen tar det for en ekte flyging.

Vil du i stedet sende bildet til et program på ditt eget nettverk, se [HUD-utgang](https://docs.uavmatrix.com/nb/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/go-live/
