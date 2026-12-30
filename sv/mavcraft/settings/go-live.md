# Gå live

> Var du hittar din YouTube-streamnyckel, var du klistrar in den i MavCraft GCS, och hur du går live med HUD över videon. Även Twitch, Facebook, valfri RTMP-server och SRT.

**Gå live** skickar drönarens video, med HUD:en ritad över, direkt från MavCraft till YouTube, Twitch, Facebook, din egen server eller en sändningsmottagare. Du behöver inte OBS eller något annat program.

Öppna fliken **Video** på högerkanten och öppna avsnittet **Gå live**.

## Strömma till YouTube

Du behöver en sak från YouTube: din **streamnyckel**. Den talar om för YouTube vilken kanal videon tillhör.

### 1. Kopiera streamnyckeln

*Illustration av YouTube Studio: 1 knappen Create uppe till höger med Go live i menyn, 2 Stream i menyn till vänster, 3 fältet Stream key med en Copy-knapp bredvid.*

*Illustration Var streamnyckeln finns i YouTube Studio.*

1. I MavCraft klickar du på **Öppna YouTube Studio** i avsnittet Gå live och loggar in på din kanal.
2. Klicka på **Skapa** uppe till höger och sedan på **Gå live**.
3. Klicka på **Ström** i menyn till vänster. Första gången klickar du på **Skapa ström** och ger den en titel.
4. Bredvid **Streamnyckel** klickar du på **Kopiera**.

Du behöver inte stream-URL:en på den sidan. MavCraft känner redan till YouTubes adress och skickar videon krypterad.

> **Första gången på den här kanalen?**
>
> YouTube kan ta **upp till 24 timmar** på sig att aktivera livesändningar, och kanalen måste vara verifierad. Gör detta dagen innan du behöver det. Se [Kom igång med livesändningar](https://support.google.com/youtube/answer/2474026) i YouTube Hjälp.

### 2. Klistra in den i MavCraft och gå live

![Avsnittet Gå live med fem numrerade markeringar: Strömma till satt till YouTube, fältet Streamnyckel fyllt med punkter, Skicka satt till Video + HUD, bitraten och den orangea knappen Gå live](https://docs.uavmatrix.com/sv/img/mavcraft/settings/golive-youtube.webp)

1. Ställ in **Strömma till** till **YouTube**.
2. Klistra in nyckeln i **Streamnyckel** och tryck på **Enter**. Den sparas i den här datorns nyckelring, så du gör det bara en gång.
3. Välj vad du vill **Skicka**. **Video + HUD** är det vanliga.
4. Behåll storlek och bitrate som de är för ett första försök. Se [Bildkvalitet](https://docs.uavmatrix.com/sv/mavcraft/settings/go-live/#quality).
5. Klicka på **Gå live**.

### 3. Kontrollera att du är live

![Den nedre delen av avsnittet Gå live under sändning: knappen Avsluta sändningen och en rad med en röd prick, Live, 1280×720, 30 fps, 4.1 Mbit/s, GPU-kodare, ljud på](https://docs.uavmatrix.com/sv/img/mavcraft/settings/golive-live.webp)

Raden under knappen visar **Live** när YouTube har godtagit videon. Det tar några sekunder.

En röd **LIVE**-bricka med sändningstiden ligger kvar i toppraden på varje sida, så du glömmer aldrig att den är på. Klicka på den för att komma tillbaka till inställningarna.

![Brickan LIVE med sändningstiden i toppraden](data:image/webp;base64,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)

YouTube Studio visar bilden några sekunder senare. Om **Automatisk start** är av för din ström, tryck också på **Gå live** i YouTube Studio.

Klicka på **Avsluta sändningen** i MavCraft när du är klar.

> **Prova privat först**
>
> Ställ in strömmen på **Privat** eller **Olistad** i YouTube Studio före ett test. Tittarna ser allt som HUD:en visar.

> **Håll streamnyckeln hemlig**
>
> Den som har din nyckel kan strömma till din kanal. MavCraft visar aldrig en sparad nyckel, och den skrivs aldrig till inställningsfiler eller loggar. Om en nyckel har läckt, till exempel i en skärmbild, klicka på **Återställ** bredvid den i YouTube Studio och klistra in den nya i MavCraft.

## Twitch, Facebook och andra RTMP-servrar

![Avsnittet Gå live med Strömma till satt till RTMP, en serveradress som börjar med rtmps://live.example.com/app, och en streamnyckel som visas som punkter](https://docs.uavmatrix.com/sv/img/mavcraft/settings/golive-rtmp.webp)

1. Ställ in **Strömma till** till **RTMP**.
2. Skriv **Server**-adressen från tabellen nedan.
3. Klistra in **Streamnyckel** och tryck på **Enter**.
4. Klicka på **Gå live**.

Har du fått en lång adress med nyckeln sist, klistra in allt i **Server**. MavCraft flyttar nyckeln till sitt eget fält.

| Tjänst | Server | Var du hittar nyckeln |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL** som visas bredvid nyckeln | Live Producer › Streaming software |
| Vimeo, Wowza och andra | RTMP- eller RTMPS-adressen i händelsens inställningar | Samma sida |
| Din egen MediaMTX- eller nginx-rtmp-server | `rtmp://192.168.1.10/live` | Valfritt namn, till exempel `drone` |

Välj en adress som börjar med `rtmps://` när tjänsten erbjuder en. Videon är då krypterad på vägen.

## SRT, för en kommandocentral eller sändare

SRT skickar förlorad video igen, så det klarar ett dåligt nätverk bättre än RTMP. Använd det när mottagaren begär det.

![Avsnittet Gå live med Strömma till satt till SRT: server 203.0.113.5:9000, Stream-ID och lösenfras som visas som punkter, och en latens på 200 ms](https://docs.uavmatrix.com/sv/img/mavcraft/settings/golive-srt.webp)

1. Ställ in **Strömma till** till **SRT**.
2. Skriv mottagarens värd och port i **Server**, till exempel `203.0.113.5:9000`.
3. Fyll i **Stream-ID** och **Lösenfras** om du har fått dem. En lösenfras har 10 till 79 tecken och krypterar strömmen.
4. Ställ in **Latens**. Använd ungefär fyra gånger tiden för tur och retur till mottagaren, och mer på ett dåligt nätverk. 200 ms är en bra början.
5. Klicka på **Gå live**.

Du kan också klistra in en hel SRT-adress i **Server**. MavCraft fyller i de andra fälten från den:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Vill du testa med [MediaMTX](https://mediamtx.org/) på ditt eget nätverk använder du servern `192.168.1.10:8890` och Stream-ID:t `publish:drone`. Öppna sedan `http://192.168.1.10:8888/drone` i en webbläsare för att titta.

## Bildkvalitet

| Din internetanslutning | Storlek | Bildfrekvens | Bitrate |
| --- | --- | --- | --- |
| Svag 4G, cirka 3 Mbit/s upp | 480p | 25 | 1500 kbit/s |
| Normal 4G eller 5G, 6 Mbit/s upp eller mer | 720p | 30 | 4000 kbit/s (standard) |
| Snabb, 12 Mbit/s upp eller mer | 1080p | 30 | 8000 kbit/s |

Det här är bra utgångspunkter. Din uppladdningshastighet bör vara ungefär en och en halv gång bitraten, eftersom en anslutning aldrig är stadig. YouTube har en egen lista över [rekommenderade bitrates](https://support.google.com/youtube/answer/2853702).

- **Skicka:** **Video + HUD** ritar instrumenten på videon. **Endast HUD** skickar instrumenten utan kamerabild. **Endast video** skickar kamerans egen ström som den är, vilket använder nästan ingen CPU.
- **HUD:** **Full** eller **Minimal** instrument i strömmen. Detta ändrar inte din egen skärm.
- **Ljud:** skickar ljudet från huvudvideon, även när dina egna högtalare är av. Du kan växla det medan du är live.

De andra inställningarna är låsta medan du är live. Stoppa strömmen för att ändra dem.

## Om det inte fungerar

| Meddelande | Vad du gör |
| --- | --- |
| **Väntar på video** | Huvudvideon spelas inte ännu. Starta den under [Video › Källa](https://docs.uavmatrix.com/sv/mavcraft/settings/video/#source). |
| **Servern nekade strömmen. Kontrollera streamnyckeln** | Kopiera nyckeln igen. Kontrollera att det är nyckeln för den här kanalen och att den inte har återställts. |
| **Servern stänger hela tiden anslutningen** | Nyckeln är fel, eller så är livesändning inte aktiverad för kanalen än. |
| **Serverns namn hittades inte** eller **Servern kan inte nås** | Kontrollera serveradressen och den här datorns internetanslutning. Vissa företagsnätverk blockerar port 1935 (RTMP). Prova en `rtmps://`-adress. |
| **Internetanslutningen hinner inte med** | Sänk **Bitrate**, sedan **Storlek**. |
| **Den här datorn kan inte rita strömmen tillräckligt snabbt** | Sänk **Storlek** eller **Bildfrekvens**, eller använd **Endast video**. |
| **Mottagaren svarar inte** (SRT) | Kontrollera adressen, och att mottagaren körs och lyssnar på den UDP-porten. |
| **Fel lösenfras, eller så använder bara ena sidan en** (SRT) | Skriv samma lösenfras på båda sidorna, eller lämna den tom på båda. |
| **Ansluter om** | Anslutningen bröts. MavCraft försöker igen av sig själv. |

När du strömmar [demon](https://docs.uavmatrix.com/sv/mavcraft/connections/#demo) stämplas HUD:en med **DEMO**, så att ingen tar den för en riktig flygning.

För att skicka bilden till ett program på ditt eget nätverk i stället, se [HUD-utgång](https://docs.uavmatrix.com/sv/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/sv/mavcraft/settings/go-live/
