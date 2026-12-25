# Gå live

> Hvor du finder din YouTube-streamnøgle, hvor du indsætter den i MavCraft GCS, og hvordan du går live med HUD'et over videoen. Også Twitch, Facebook, enhver RTMP-server og SRT.

**Gå live** sender dronens video, med HUD'et tegnet ovenpå, direkte fra MavCraft til YouTube, Twitch, Facebook, din egen server eller en udsendelsesmodtager. Du skal ikke bruge OBS eller et andet program.

Åbn fanen **Video** på højre kant, og åbn afsnittet **Gå live**.

## Stream til YouTube

Du skal bruge én ting fra YouTube: din **streamnøgle**. Den fortæller YouTube, hvilken kanal videoen hører til.

### 1. Kopiér streamnøglen

*Illustration af YouTube Studio: 1 knappen Create øverst til højre med Go live i menuen, 2 Stream i menuen til venstre, 3 feltet Stream key med en knap Copy ved siden af.*

*Illustration Her står streamnøglen i YouTube Studio.*

1. Klik i MavCraft på **Åbn YouTube Studio** i afsnittet Gå live, og log ind på din kanal.
2. Klik på **Create** øverst til højre, og derefter på **Go live**.
3. Klik på **Stream** i menuen til venstre. Første gang klikker du på **Create stream** og giver den en titel.
4. Ved siden af **Stream key** klikker du på **Copy**.

Du har ikke brug for stream-URL'en på den side. MavCraft kender allerede YouTubes adresse og sender videoen krypteret.

> **Første gang på denne kanal?**
>
> YouTube kan bruge **op til 24 timer** på at slå livestreaming til, og kanalen skal være verificeret. Gør det dagen før, du har brug for det. Se [Kom i gang med livestreaming](https://support.google.com/youtube/answer/2474026) i YouTube-hjælpen.

### 2. Indsæt den i MavCraft, og gå live

![Afsnittet Gå live med fem nummererede mærker: Stream til sat til YouTube, feltet Streamnøgle udfyldt med prikker, Send sat til Video + HUD, bitraten og den orange knap Gå live](https://docs.uavmatrix.com/da/img/mavcraft/settings/golive-youtube.webp)

1. Sæt **Stream til** til **YouTube**.
2. Indsæt nøglen i **Streamnøgle**, og tryk på **Enter**. Den gemmes i denne computers nøglering, så du gør det kun én gang.
3. Vælg hvad du vil **Send**. **Video + HUD** er den almindelige.
4. Behold størrelsen og bitraten, som de er, til et første forsøg. Se [Billedkvalitet](https://docs.uavmatrix.com/da/mavcraft/settings/go-live/#quality).
5. Klik på **Gå live**.

### 3. Tjek, at du er live

![Den nederste del af Gå live-afsnittet, mens der streames: knappen Stop streaming og en linje med en rød prik, Live, 1280×720, 30 fps, 4,1 Mbit/s, GPU-encoder, lyd slået til](https://docs.uavmatrix.com/da/img/mavcraft/settings/golive-live.webp)

Linjen under knappen viser **Live**, når YouTube har accepteret videoen. Det tager nogle sekunder.

Et rødt **LIVE**-mærke med tiden på luften bliver i topbjælken på alle sider, så du aldrig glemmer, at den er tændt. Klik på det for at komme tilbage til disse indstillinger.

![Det røde LIVE-mærke med tiden på luften i topbjælken](data:image/webp;base64,UklGRvIKAABXRUJQVlA4IOYKAADQRACdASpYAkwAPm00lkikIqUiJHHaSKANiWVu/E7IJaZn+A/EDZjfOfi57OV1dubtOjzds+eH/OeoDzAP1a6RnmG/aH9mfdw/1XrG9AD9c+tL9BPy0/3L+D/+z/7P9sPaJ//+s2ebf75+KHhP/lfyV67Hz/7EaB/8j+vv5L7Yfan/I+DvAC9Zf4zevQBfnP9f72f+19EO5a/4fHM0A/5T/dfQz/6/8n/XfTv9Rf973C/1c/6/rve0oidr/XnTtf686dr/XnTtf686dCZYnDPosYlkxuarEgFkk1hRDf+pR8Kl7pc8wu0/TvBJjy3QoZfammO9g1SNQzBR0qbYdFC0wa+64p+ho9RdmqrR4Ikk962UW6Qw36YPyyhWz0v5MiEEDCF2bmN/lVacxz0uT8zsHtBv+W7k05rPeIpWaqht9vXPeoPaoyKQeR1E71Svg9Vn+6Cuh1gePpFHezo8v/0cLJYfxeZ9FQR8kwuQmfh96fb+0484LgkIDdY4QNGV6q6I01c+dNIwD8pSex8HO9vQXqKGm5AS8Ku6LFzKDVznkBVuHfNoyYfFKMt5h7HOAxdNuuljTSNnyXocikqYy4KK2zORnSEqwDTrVmi34uU8suVkohmBIGIGNm0WQM0rdNAod/myImU68y64MgIzKcx7LnCzklxW3ga0riZ35qJN/7Uf87EHaE0IpdVagpbUDSXZTWLEDnxJe/6eW+yKNuI16pQSqGgERxon6aABrHRAAP77eMAAAhgg2BjpTy1W8UHhORsruoukwQY+guVWIVeXLV3vNgCanAw8YhLczc/wjNy6GbGmdmzjcr6WPD9VKVs+FrJePPuyP897x3y+/T23hK+1U6Fh0FgT+B8HisQ3Z8ZiPR8LPdJ3ZZzUBNDG4HVuM07+6ax8jy1HlptqtfCT1PyOmuGjEjwdBvnMTRSws+Cx10e0qs4d8OdGaHDtnFrTniauOVEgHUmnPVAv/zFpY3NdbfF9cILp/CnNtj836AzfiddUBKM5eSfQYG41/Jye+VUmIW48x/Sy57RqombcGUf8vCe1ht3kQTTu10FIn8/sxgPQ4F6+NOxwd8e7OYaoChx89y3YNew+1V0EdJjY66Q6ofoe1rTSueESWCbNHAZ22ZGvf8j4Jwf7RviUtTlKZ3zjXHMUhuNpIYIMu2bbjIVW3Vi6ppzj2yAxLurZR0ZKwczIhN5IEeDWcqxrm1z4xVfkkiNtPQBpQ0xbSACrQJTvs1q4cGlLA2omaFOj76DdBfLs9V02qdHliYrJNDOSFtgqSJdJltoEdKNupCfzEuQm1uCR8h8fxHVAoGYo14Q9U+koGJzLuFcHO4BBJm693goiq+68iNzPXQC9Oyp9h0TEMFHrwJ305/5cqtIXk819RREifiNtPmv8QJI9wD60UFUSVg+2Z0EqOEjVin9iMM4e557JBSEuZAnf1gVqiU+IyPp6jyuYtpCg3LO5+hbNGeBerdNowAjS01NGMFpeuGnK2qg/i4t/VTSWt9PMcXdc7sdo9hbOqF9grkTDcfK/YqNgu8sYZwbwm1rAR9Wv0y/D/u9XNZvd+BV27+2SKVaokT9p3jZIRWD9MZb313O+MS8NfgnNTdI0PIrr90gKGezvlqLNeYVIWZT5GY2DoXS5So7bcv0RAx02snfC1H2/d76sJ+CLt+LUvL5QnNcrm4jXWc2iZzQmTg6X8DwyoagG670sHE/cfxC6zCIpV/Vly2ruidRZVOn8KvfCFTAPjypoNbPDqhwq+w9Rvjkgo/dErgPmY3df3EpkMlR7CzdwMKoW8NH5BC0J6/RWrDVS4cWuayEJj3+1QM08mIzGcnvu+uG63zHs6fhpRGW3dwb/DjFyaQLvezuoqnMe4X+D3w+uBmEaKp6coUzTqA7NGk/EHQM2excFPNmRgowyuaSsYS5ReouUwb76YzXo8LE6Ic7t8hbQJshP55gK82lqvaKuNUmTmAuw0krDfu9+OYHN0jwMX8ezSh6ZD8vb17pvj4JoRm2MdcKa9AKrz4m0MkOGebyb368uIafsynxYFsBGYNDAcGQWveKeFffaN0JG+ZTRPBJ9GkdtNEFgmzyPSn7sx7lsXd8NIApeu9koXibM3CQEyayUQlv9PDyNQnARfsjS9v8k7WtP4UH0djpOTUyzsF5iJhNDiohImLAfN7m7Ub3dUpG2suLja08TCe/81l34BZ1pnOthtXHzy2lU03fIp97d5WedUHf/RAijpBYQefiqHEiGrfigpdVp7hZo1JA/XqS2IyPtaKf+fKjrWuwPKSTP4IaEQXOf+y13BecKy2NXeRgngVGkdzL+Wn48P4a0JdewkxPBhuNfqeTPr1YlOkjcPHqPrxUdH/E+xzU7sf8HNaxDwaMadO1i1LQMk16hZBhNFyYIs6pLVEA/4cfzS8X2Tnh6Y2UTVLt9C3wqIfJMPqMbYbwTHQDsDwfGk8vW9tdpuZv20xdlxA7okHnl3Wd69aJMPu1KQF3gEQ0VXgi8G80Rjw34wEkxljdvYpMW4TiBqykDULBJ6ZIVTH5UUcz9JcU+Wj1GYAIbzh+8/s9cKvowU/GnrZwh/QoXlnQo58bRmGxWq7Bfpvqx9pj/30Yfuvq5+OkFiWRjaMD5PobJ8shJC4RCOxL/Pm/ESynjTexsgOhedF0bFbW7rKgMVZuVmnA0D/pTtQl47Z2c11ELPlPvKHSkac7hcfQgedczl2lfol7Q6B11ur1xMCsU1531rmhhiGorj3PqrLdm6aNdctPzYBjVe8wDdWDga2N1rdzhZ7NPOUASS6x9veZJf7jbPY+vEL7ocgKDiMSU/4LrD++gRxETUuVqZBU0WM1Bze0WJvIQhzapM9LqI9ZsSqm7yU9AW+8h9mCC2ydHKZKYqBxtBUqZxTPmkjs96gTgEeTWu47b/BD9cedmLJvjJ7mvgll4mA/71UIJWdcgk/XAsp1mh/gHnshK/Gbw7k2w3LwbvxyC0rpNUnVZnqxDhvVtkBrO/6vkUzxlu666QVi2zkzg/QUZxygL0/Sa9vInz/CoO3ta6+Ju6OD8AVKbItzlZMduWNdUIkYJLZkBy7MYwqMAyeKb9oGUUs2fL4LzwrxuIOCpSnvcLqzt9hU8XdgKsQX51XFLcKUc2DG9PrEA5u5hzL9DH0ykwVUAnRDQV1iiWxPUJvoM5b8cPIqVA+BL0Dgeb/2tfIPAr38UXZ96VMbXY6Ru4ws1NDtsof4qgdKmY9/GCARbT+e2TcjkysbBaDk3RxBntwIaPWHsu5IbCP3fdrNIQRBNIku5Hf8ymYpsmf2nc61Gm9EEvKNYwvyQSjjdU6MGuNLg+X2HfgsTYycv1kmHx7HaqeTqhui/KG0s8Tbz5ct9nVp4tWHqS01bREIg3nUWqd16PWBdL2Utrnt8HmazQYpCeqz/LxPjyuYHonFzpEUw0ik2+TPDQnHWX97a60N7rAFkq8GCzfiq+lcXzRS4OIuODZujN9VKyK0P/826mKifwkp9yPti++utXNGJF7hhNTJcl/XnhoHgmONboqQfEE2DAVEvuQqzUm8um5ZcrHeAwANALJ1YmyjXVwy4Evb5SC26/QolOf9YmVMmeI9ww4ipVL09XkW0v3TnihgOxE/aI3KEDZkX5BNmfqbEJ0WcXhjrWTJeIwo/rgHeF602CnrSN7iAQvZyLPpEDJsxTLrSc4Ml90fQAAAAc3gvOvC3KjmM9fpgLxMwAAA=)

YouTube Studio viser billedet et par sekunder senere. Er **auto-start** slået fra for din stream, skal du også trykke på **Gå live** i YouTube Studio.

Klik på **Stop streaming** i MavCraft, når du er færdig.

> **Prøv det privat først**
>
> Sæt streamen til **Privat** eller **Ikke vist på listen** i YouTube Studio før en test. Seerne ser alt, som HUD'et viser.

> **Hold streamnøglen hemmelig**
>
> Enhver, der har din nøgle, kan streame til din kanal. MavCraft viser aldrig en gemt nøgle, og den skrives aldrig til indstillingsfiler eller logs. Hvis en nøgle er lækket, fx på et skærmbillede, klik på **Reset** ved siden af den i YouTube Studio, og indsæt den nye i MavCraft.

## Twitch, Facebook og andre RTMP-servere

![Afsnittet Gå live med Stream til sat til RTMP, en serveradresse, der starter med rtmps://live.example.com/app, og en streamnøgle vist som prikker](https://docs.uavmatrix.com/da/img/mavcraft/settings/golive-rtmp.webp)

1. Sæt **Stream til** til **RTMP**.
2. Skriv **Server**-adressen fra tabellen nedenfor.
3. Indsæt **Stream key**, og tryk på **Enter**.
4. Klik på **Gå live**.

Har du fået én lang adresse med nøglen til sidst, så indsæt den hele i **Server**. MavCraft flytter nøglen over i sit eget felt.

| Tjeneste | Server | Hvor du finder nøglen |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL**, som vises ved siden af nøglen | Live Producer › Streaming software |
| Vimeo, Wowza og andre | RTMP- eller RTMPS-adressen i begivenhedens indstillinger | Samme side |
| Din egen MediaMTX- eller nginx-rtmp-server | `rtmp://192.168.1.10/live` | Et navn du selv vælger, fx `drone` |

Vælg en adresse, der starter med `rtmps://`, når tjenesten tilbyder en. Videoen er så krypteret undervejs.

## SRT, til en kommandocentral eller en udsender

SRT sender tabt video om igen, så den klarer et dårligt netværk bedre end RTMP. Brug den, når modtageren beder om det.

![Afsnittet Gå live med Stream til sat til SRT: server 203.0.113.5:9000, stream-ID og adgangsfrase vist som prikker, og en latens på 200 ms](https://docs.uavmatrix.com/da/img/mavcraft/settings/golive-srt.webp)

1. Sæt **Stream til** til **SRT**.
2. Skriv modtagerens vært og port i **Server**, fx `203.0.113.5:9000`.
3. Udfyld **Stream-ID** og **Adgangsfrase**, hvis du har fået dem. En adgangsfrase har 10 til 79 tegn og krypterer streamen.
4. Sæt **Latens**. Brug cirka fire gange rundturstiden til modtageren, og mere på et dårligt netværk. 200 ms er et godt udgangspunkt.
5. Klik på **Gå live**.

Du kan også indsætte en hel SRT-adresse i **Server**. MavCraft udfylder de andre felter ud fra den:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Til at teste med [MediaMTX](https://mediamtx.org/) på dit eget netværk bruger du server `192.168.1.10:8890` og stream-ID `publish:drone`. Åbn derefter `http://192.168.1.10:8888/drone` i en browser for at se med.

## Billedkvalitet

| Din internetforbindelse | Størrelse | Billedhastighed | Bitrate |
| --- | --- | --- | --- |
| Svagt 4G, cirka 3 Mbit/s op | 480p | 25 | 1500 kbit/s |
| Normalt 4G eller 5G, 6 Mbit/s op eller mere | 720p | 30 | 4000 kbit/s (standard) |
| Hurtigt, 12 Mbit/s op eller mere | 1080p | 30 | 8000 kbit/s |

Det er gode udgangspunkter. Din upload-hastighed bør være cirka halvanden gange bitraten, fordi en forbindelse aldrig er helt stabil. YouTube har sin egen liste over [anbefalede bitrater](https://support.google.com/youtube/answer/2853702).

- **Send:** **Video + HUD** tegner instrumenterne på videoen. **Kun HUD** sender instrumenterne uden kamerabilledet. **Kun video** videresender kameraets egen stream, som den er, og bruger næsten ingen CPU.
- **HUD:** **Fuld** eller **Minimal** instrumenter i streamen. Det ændrer ikke din egen skærm.
- **Lyd:** sender lyden fra hovedvideoen, også når dine egne højttalere er slukket. Du kan skifte den, mens du er live.

Resten af indstillingerne er låst, mens du er live. Stop streamen for at ændre dem.

## Hvis det ikke virker

| Besked | Hvad du gør |
| --- | --- |
| **Venter på video** | Hovedvideoen spiller ikke endnu. Start den under [Video › Kilde](https://docs.uavmatrix.com/da/mavcraft/settings/video/#source). |
| **Serveren afviste streamen. Tjek streamnøglen** | Kopiér nøglen igen. Kontrollér, at det er nøglen til denne kanal, og at den ikke er nulstillet. |
| **Serveren lukker forbindelsen igen og igen** | Nøglen er forkert, eller livestreaming er ikke slået til for kanalen endnu. |
| **Serverens navn blev ikke fundet** eller **Serveren kan ikke nås** | Kontrollér serveradressen og denne computers internetforbindelse. Nogle firmanetværk blokerer port 1935 (RTMP). Prøv en `rtmps://`-adresse. |
| **Internetforbindelsen kan ikke følge med** | Sænk **Bitrate**, og derefter **Størrelse**. |
| **Denne computer kan ikke tegne streamen hurtigt nok** | Sænk **Størrelse** eller **Billedhastighed**, eller brug **Kun video**. |
| **Modtageren svarer ikke** (SRT) | Kontrollér adressen, og at modtageren kører og lytter på den UDP-port. |
| **Forkert adgangsfrase, eller kun den ene side bruger en** (SRT) | Skriv den samme adgangsfrase på begge sider, eller lad den være tom på begge. |
| **Genopretter forbindelsen** | Forbindelsen er tabt. MavCraft prøver selv igen. |

Når du streamer [demoen](https://docs.uavmatrix.com/da/mavcraft/connections/#demo), er HUD'et stemplet **DEMO**, så ingen tager det for en rigtig flyvning.

For at sende billedet til et program på dit eget netværk i stedet, se [HUD-udgang](https://docs.uavmatrix.com/da/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/da/mavcraft/settings/go-live/
