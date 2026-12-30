# Hackig, fördröjd eller grå video över 4G

> Åtgärda hackningar, grå fläckar och fördröjning i UAVcast-Pro-video över LTE eller VPN genom att anpassa bitrate, upplösning, FPS och återhämtningshastigheten för strömmen till länken.

Bilden kommer fram, men den hackar, fryser, får grå block som smetar ut över skärmen eller ligger flera sekunder efter. Nästan alltid begär strömmen mer än länken klarar av, eller så skickar kodaren nyckelbilder för sällan för att kunna återhämta sig från förlorade paket.

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Grå eller gröna fläckar som försvinner efter en eller två sekunder | Paket förloras och det finns för få nyckelbilder för att återhämta sig | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/choppy-or-delayed-video/#check-2) |
| Jämnt över Wi-Fi, men hackar eller fryser över LTE | Bitraten är högre än vad mobilens upplänk klarar av | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/choppy-or-delayed-video/#check-1) |
| Hackar även på det lokala nätverket | CPU-gränsen är nådd i drönaren, eller så hinner GCS inte avkoda tillräckligt snabbt | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/choppy-or-delayed-video/#check-3) |
| Videon ligger flera sekunder efter drönaren | Du tittar på förhandsvisningen i webbläsaren, eller så buffrar GCS | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/choppy-or-delayed-video/#check-4) |

## Kontroll 1: Sänk bitraten och upplösningen

En mobil upplänk är betydligt långsammare än nedladdningshastigheten och ändras när drönaren rör sig mellan celler. Börja lågt och höj sedan steg för steg.

1. Gå till **Kamera → Kamerainställningar**.
2. Ställ in **Upplösning** till 1280×720 eller lägre.
3. Ställ in **Markera FPS** till 15 eller 20.
4. Flytta reglaget för **Bitrate:** till ungefär 1000–1500 kbps. `0` betyder auto.
5. Inställningarna sparas när du ändrar dem, och kameran använder dem.
6. Flyg eller kör sträckan du bryr dig om. Håller den, höj ett värde i taget.

![Kortet Kamerainställningar med Upplösning, Markera FPS, Bitrate och Återhämtningshastighet för ström](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Kamerainställningar: Upplösning, Markera FPS, Bitrate och Återhämtningshastighet för ström är de värden du justerar efter upplänken.*

> **Hur mycket klarar länken?**
>
> **Översikt → Nätverkstrafik** visar den aktuella sändningshastigheten (TX) per gränssnitt. Om modemgränssnittet ligger på samma tak oavsett vilken bitrate du ställer in, är det taket din upplänk.

## Välj en snabbare återhämtningshastighet för ström

Grå överlägg uppstår av förlorade paket. Avkodaren kan bara reparera bilden vid nästa nyckelbild. **Återhämtningshastighet för ström** styr hur ofta nyckelbilder skickas.

1. Under **Kamera → Kamerainställningar** hittar du **Återhämtningshastighet för ström**.
2. Flytta reglaget från **Auto** mot **Ultrasnabb**: färre bildrutor mellan nyckelbilderna reparerar bilden snabbare men använder mer bandbredd. Mot **Bandbreddsbesparing** sparas bandbredd, men återhämtningen går långsammare. Hjälptexten under reglaget (till exempel *Anpassad för VPN/Wi-Fi*) visar vad varje läge passar för.
3. Spara och jämför. Om länken är mycket långsam kombinerar du en snabbare återhämtning med en lägre bitrate (kontroll 1).

På **Auto** skickar UAVcast-Pro en nyckelbild per sekund (en var *FPS*:e bildruta, eller var 30:e bildruta när FPS står på auto).

## Titta på CPU-belastningen

UAVcast-Pro kodar H.264 i programvara. På en Raspberry Pi Zero 2 W, eller när två kameror strömmar samtidigt, kan CPU:n ta slut.

1. Öppna **Kamera → Kamerainställningar** och titta på kortet **Systemlast**.
2. Om det står **CPU is near its limit. Lower the resolution or bitrate.** så gör du just det.
3. Om **Dubbel ström** är på sänker du upplösningen eller bitraten för en av strömmarna, eller stänger av den andra strömmen.
4. Kontrollera **Översikt** för **Saktad ner (värme eller ström)** under **Strömförsörjning**. En nedstrypt CPU kodar långsammare. Se [Låg spänning och nedstrypning](https://docs.uavmatrix.com/sv/troubleshooting/undervoltage-and-throttling/).

## Ta reda på vilken ström du tittar på

**Live-förhandsvisning** i webbläsaren och videofönstret på **Flygkarta** går via den inbyggda mediaservern, som lägger till fördröjning. De är till för inställning, inte för flygning. Strömmen till din markstation går direkt över UDP och har betydligt lägre latens.

Om markstationen i sig släpar:

- Kontrollera i QGroundControl att låglatensläget är på i videoinställningarna.
- I GStreamer-pipelines använder du `sync=false` på videosinken, som i [testkommandot](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-5).
- Över VPN ska du kontrollera att ZeroTier eller Tailscale når drönaren direkt och inte via en reläserver. Tailscale visar vilken relä som används under **Relä** på sidan **Virtuellt privat nätverk**.

## Kontrollera mobilsignalen

Gå till **Modem** och titta på **Signalkvalitet** och **Teknik** under **Modeminformation**. En svag signal, eller att anslutningen faller tillbaka från LTE till 3G, stryper upplänken. Flytta modemet bort från flygkontrollen, ESC:erna och strömkablarna, eller använd ett modem med externa antenner.

## Fortfarande hackig?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) (**Kameraserver**, senaste 30 minuterna) och skicka dem till **[support@uavmatrix.com](mailto:support@uavmatrix.com)** tillsammans med din kameramodell, upplösning, FPS, bitrate och vilken typ av länk du flyger med.

Relaterat: [Kamerainställningar](https://docs.uavmatrix.com/sv/uavcast-pro/camera/) · [Mobilmodem](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/choppy-or-delayed-video/
