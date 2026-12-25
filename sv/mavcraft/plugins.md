# Tillägg

> Vad ett MavCraft GCS-tillägg är och hur du använder ett: installera från registret, etiketterna Officiell, Gemenskap, Granskad och Overifierad, vad ett tillägg lägger till (teman, HUD-layouter, kartskikt, checklistor, Lua-skript, kommandon, ersatta vyer, enhetsdrivrutiner), förslag på parametrar och uppdrag, märket Flyger drönaren och Flygåtkomst, tillägg med full åtkomst, säkerhetsraden, signering och säker start.

Tillägg lägger till gadgets, teman, kartdata, kommandon, enhetsdrivrutiner och andra funktioner i MavCraft GCS utan att appen ändras. Du installerar dem från sidan **Tillägg**. UAVmatrix egna tillägg, till exempel **Agent MCP** (se [Agentstyrning (MCP)](https://docs.uavmatrix.com/sv/mavcraft/plugins/agent-control/)), finns under **Av UAVmatrix**.

## Typer av tillägg

Tilläggets sida visar vilken typ det är.

| Typ | Vad det är | Vad som körs |
| --- | --- | --- |
| **Enbart data** (paket) | Färgteman, HUD-layouter, kartskikt, förflygningschecklistor och Lua-skript för drönaren. | Ingenting. MavCraft använder själva datan. |
| **Gadgets och sidor** (UI-tillägg) | En liten webbsida: gadgets, kommandon, en sida som körs i bakgrunden, eller en sida som ersätter en inbyggd vy. | Dess kod körs i en sandlåda. Den når MavCraft bara via SDK:t. Se [Sandlådan](https://docs.uavmatrix.com/sv/mavcraft/plugins/#the-sandbox). |
| **Enhetsdrivrutin** | Läser en enhet, till exempel en sonar eller en gassensor, på en port du väljer, och visar dess värden. | I en sandlåda inne i MavCraft, med begränsad CPU och minne. Den får bara den porten. Endast på datorer. |
| **Program med full åtkomst** | Ett eget program på din dator, för sådant som en sandlåda inte klarar, till exempel en tillverkares kamera- eller radioprogram. | Ett separat program med din användares fulla rättigheter. Se [Full åtkomst](https://docs.uavmatrix.com/sv/mavcraft/plugins/#full-access-to-this-computer). Endast på datorer. |

## Installera ett tillägg

1. Öppna **Tillägg** från vänster list. Använd brickorna för att visa bara **Paket**, **Granskade** tillägg, **Uppdateringar** eller tillägg som **Fungerar med den här drönaren**.

2. Välj ett tillägg. Panelen listar vad det får göra, med det mest riskfyllda först.

3. Klicka på **Installera**. Dialogen ber dig godkänna varje behörighet som tillägget listar.

   - Tillägg från gemenskapen ber dig bocka i en riskruta.
   - Ett tillägg som kan flyga drönaren ber om en egen bockning. Se [Flyger drönaren](https://docs.uavmatrix.com/sv/mavcraft/plugins/#flies-the-drone).
   - Ett tillägg med full åtkomst ber dig bocka i **Jag förstår att det här programmet kan göra allt mitt användarkonto kan**, vid varje installation och varje uppdatering.

4. Använd det som tillägget lägger till från sin sida. Se [Vad det lägger till](https://docs.uavmatrix.com/sv/mavcraft/plugins/#what-it-adds).

Om du vill hantera installerade tillägg öppnar du **App › Tillägg**. Där kan du slå på eller av ett tillägg, rulla tillbaka en uppdatering, ta bort det eller stänga av **Alla tillägg av** på en gång.

Inget installeras eller uppdateras av sig självt. En uppdatering som lägger till en behörighet frågar dig igen. Uppdateringar väntar tills varje drönare är avarmerad.

## Vad det lägger till

Tilläggets sida har en lista som heter **Vad den lägger till**. Varje post har en knapp som använder den, så att du slipper leta i appen. Knapparna fungerar medan tillägget är påslaget.

| Post | Knapp | Vad som händer |
| --- | --- | --- |
| Gadget | **Lägg till i Flyg** eller **Visa** | Lägger till gadgeten i vyn Flyg, eller visar den som redan finns där. |
| Färgtema | **Använd** | Byter appen till temat. Du kan också välja det under **App › Utseende › Tilläggstema**. |
| HUD-layout | **Använd på HUD** | Ersätter din HUD-layout för den farkosttypen. **Återställ** i HUD-layoutredigeraren återställer standarden. |
| Kartskikt | **Visa** eller **Dölj** | Visar skiktet på varje karta. Du hittar också tilläggsskikt under **Karta › Tilläggsskikt**. |
| Förflygningschecklista | **Lägg till i förflygning** | Lägger till posterna i din förflygningschecklista. De blir dina, så de finns kvar om du tar bort tillägget. |
| Lua-skript | **Installera på drönare** | Kopierar skriptet till flygkontrollen (bara ArduPilot). Bara när varje drönare är avarmerad, efter en bekräftelse. |
| Kommando | **Kör** | Kör ett Ctrl+K-kommando. Se [Kommandon](https://docs.uavmatrix.com/sv/mavcraft/plugins/#commands). |
| Ersätter en vy | **Använd i stället för Flyg** (eller en annan vy) | Se [Vyer som visas av ett tillägg](https://docs.uavmatrix.com/sv/mavcraft/plugins/#views-shown-by-a-plugin). |
| Värde | (ingen) | Ett värde från en enhetsdrivrutin. Se [Enhetsdrivrutiner](https://docs.uavmatrix.com/sv/mavcraft/plugins/#device-drivers). |

### Teman

Ett tilläggstema ändrar färgerna, och kan också ändra typsnitt, storlekar och former i hela appen. Det gäller bara medan tillägget är påslaget. I säker start, när tillägget är avslaget och efter **Alla tillägg av**, går appen tillbaka till sitt vanliga utseende.

Medan ett tilläggstema är påslaget visas [säkerhetsraden](https://docs.uavmatrix.com/sv/mavcraft/plugins/#the-safety-strip) längst ned i fönstret.

### Kommandon

Tillägg kan lägga till kommandon på tre ställen:

- **Ctrl+K**, kommandopaletten;
- **högerklicksmenyn för varje karta**, med platsen du klickade på;
- **en farkosts meny**, med den farkosten.

Varje kommando visas med tilläggets namn. Ett kommando kan inte göra något som tillägget inte redan får göra: varje anrop det gör kontrolleras mot dess behörigheter. Om ett kommando behöver tilläggets gadget och ingen visas, säger MavCraft att du ska visa gadgeten först.

Vissa tillägg kör en sida utan fönster medan de är påslagna, så deras kommandon fungerar utan gadget. Det är behörigheten **Kör i bakgrunden**.

### Förslag

Ett tillägg kan föreslå ändringar av parametrar eller ett uppdrag. Det skriver aldrig dem. Du får ett kort som säger vad tillägget föreslår:

1. Tryck på **Granska**. Ändringarna läggs i **Parametrar**, eller uppdraget i **Planera**, som osparade ändringar märkta med tilläggets namn.
2. Titta på dem. Ändra eller släpp dem som du vill.
3. Bara din **Skriv** skickar något till drönaren.

Tryck på **Avfärda** för att kasta förslaget.

### Vyer som visas av ett tillägg

Ett tillägg med behörigheten **Ersätta inbyggda vyer** kan visa sin egen sida i stället för Flyg, Planera, Inställning, Parametrar eller Verktyg. Inget ändras förrän du trycker på **Använd i stället för Flyg** (eller vyn den nämner) på tilläggets sida.

Vyn visar sedan en rad överst: **Visas av** tillägget, och **Använd inbyggd vy**. Ett klick tar dig tillbaka, och MavCraft minns ditt val för den vyn. [Säkerhetsraden](https://docs.uavmatrix.com/sv/mavcraft/plugins/#the-safety-strip) finns kvar längst ned. Inget ersätts i säker start eller när tillägget är avslaget.

### Enhetsdrivrutiner

En drivrutin läser en enhet på en seriell port på den här datorn, en UDP-socket eller en TCP-anslutning. På tilläggets sida, under **Enhetsport**:

1. Välj porten (och hastigheten för en seriell port), eller skriv enhetens adress.
2. Tryck på **Starta**.

Sidan visar om den körs, hur många värden per sekund den läser, sina värden och sitt senaste fel. Siffervärden visas också under **Status** under **Pluginvärden**, i värdväljaren för gadgets (Snabbvärden, mätare, staplar) och i varningsregler, med namn som "Distance (Line sensor)".

En drivrutin kan inte ta en seriell port som en drönarlänk använder. Om den misslyckas försöker den igen tre gånger och står sedan still tills du trycker på **Starta**. Drivrutiner körs bara på datorer.

## Etiketter

Varje tillägg har en av dessa etiketter.

| Etikett | Betydelse |
| --- | --- |
| **Officiell** | Byggd av UAVmatrix. |
| **Gemenskap** | Gjord av någon annan och listad i registret via en pull request. UAVmatrix har inte testat den fullt ut. Dess installationsprogram ber dig bocka i en riskruta. Testa den i simulatorn först. |
| **Granskad** | Ett tillägg från gemenskapen vars aktuella version en underhållare har läst. Det är inte ett löfte om att det är säkert att flyga med. |
| **Overifierad** | Läst från en mapp på din dator, inte från registret. Se [Overifierade tillägg](https://docs.uavmatrix.com/sv/mavcraft/plugins/#unverified-plugins). |

Två röda etiketter varnar dig för vad ett tillägg kan göra:

- **Flyger drönaren**: det kan skicka flygkommandon. Se [Flyger drönaren](https://docs.uavmatrix.com/sv/mavcraft/plugins/#flies-the-drone).
- **Full åtkomst till den här datorn**: det kör sitt eget program. Se [Full åtkomst](https://docs.uavmatrix.com/sv/mavcraft/plugins/#full-access-to-this-computer).

## Behörigheter

Installationsdialogen listar varje behörighet innan du godkänner. En uppdatering som lägger till en behörighet frågar igen.

| Behörighet | I dialogen | Vad det låter tillägget göra | Risk |
| --- | --- | --- | --- |
| `telemetry.read` | Läs telemetri | Läsa position, höjd, hastighet, batteri och läge för dina drönare, och värdena från körande enhetsdrivrutiner. | Låg |
| `gadget` | Lägg till gadgets | Lägga till gadgets i vyn Flyg och spara deras inställningar med din layout. | Låg |
| `notify` | Visa meddelanden | Visa korta popup-fönster med dess namn, upp till 6 per minut. | Låg |
| `storage` | Behåll egna inställningar | Behålla ett litet lager på den här datorn, upp till 256 KB. | Låg |
| `net` | Nå internet | Hämta https-adresser, bara på de värdar den listar. Ett paket använder den för kartrutor. | Medel |
| `service` | Kör i bakgrunden | Köra en sida utan fönster medan tillägget är påslaget. | Medel |
| `params.propose` | Föreslå parameterändringar | Läsa drönarens parametrar och föreslå nya värden. Inget skrivs förrän du trycker på Skriv. | Medel |
| `mission.propose` | Föreslå uppdrag | Läsa planen och föreslå ett uppdrag. Inget skickas förrän du trycker på Skriv. | Medel |
| `ui.replace` | Ersätta inbyggda vyer | Visa sin egen sida i stället för en inbyggd vy, bara efter att du slagit på det. | Medel |
| `local.server` | Lyssna på den här datorn | Lyssna på 127.0.0.1, bara för program på den här datorn. Agent MCP använder den. | Medel |
| `device.port` | Använda en enhetsport | Läsa och skriva på den enda port du väljer på sin sida. Inga drönare, filer eller internet. Bara drivrutiner. | Hög |
| `vehicle.scripts` | Lägga Lua-skript på drönaren | Erbjuda Lua-skript du kan installera på flygkontrollen, bara när du trycker på Installera med varje drönare avarmerad. | Hög |
| `flight.command` | Flyga drönaren | Skicka flygkommandon genom kommandokontrollen, bara till drönare du tillåter. Visas med det röda märket **Flyger drönaren**. | Hög |
| `system.full` | Full åtkomst till den här datorn | Köra sitt eget program med din användares rättigheter. MavCraft kan inte begränsa vad det gör. | Full (över hög) |

Det finns ingen behörighet för råa MAVLink-meddelanden, armering utanför kommandokontrollen, skrivning av parametrar utan dig, länkar eller filer. En drivrutins port är en du väljer, aldrig en drönarlänk.

## Flyger drönaren

Ett tillägg med behörigheten `flight.command` har ett rött märke **Flyger drönaren** på sin listning, i sin installationsdialog och i listan över tillägg. Dess installationsdialog ber om en extra bockning.

- **Bara genom kommandokontrollen.** Tillägget skickar typade förfrågningar, till exempel starta, flyg till, kretsa, återvänd eller landa. MavCraft kontrollerar varje förfrågan mot drönarens typ, dess tillstånd och dina gränser, och dess övervakare följer jobbet. Tillägget skickar aldrig kommandon direkt till drönaren.
- **Inget flyger förrän du tillåter det.** Installation ger ingenting. På tilläggets sida, under **Flygåtkomst**, väljer du för varje drönare: **Nej (bara se)**, **Fråga vid varje jobb** (varje jobb väntar på att du godkänner det i toppraden) eller **Utan att fråga**. Välj **Den här sessionen** eller **Alltid**.
- **Stoppa när som helst.** **Återkalla** (per drönare, eller **Återkalla alla**) stoppar tilläggets jobb på en gång; drönarna håller position. **Stoppa** i toppraden eller på säkerhetsraden gör samma sak. Att stänga av tillägget, ta bort det, uppdatera det och **Alla tillägg av** stoppar också dess jobb.
- **Du tar alltid över.** Om du ändrar läget, rör spakarna eller trycker på Retur, släpper jobbet taget om den drönaren på en gång.
- **Bara simulatorer.** I den här versionen avvisas varje riktig drönare, oavsett vad du tillåter. Ett overifierat tillägg får bara flyga simulatorer.

Gränserna som ett tillägg måste hålla sig inom, till exempel högsta höjd och längsta avstånd, är de under **App › Tillägg › Gränser för flygande tillägg**. De gäller alla flygande tillägg, även Agent MCP. Varje förfrågan, avslag och kommando skrivs till `plugin-flight-audit.jsonl` i loggmappen.

Om Agent MCP, se [Agentstyrning (MCP)](https://docs.uavmatrix.com/sv/mavcraft/plugins/agent-control/).

## Full åtkomst till den här datorn

Ett tillägg med full åtkomst kör sitt eget program på din dator, med din användares rättigheter. Det kan läsa, ändra och skicka dina filer, använda nätverket och enheterna, och göra allt du kan göra. MavCraft kan inte lägga det i en sandlåda. Därför:

- det har den största röda etiketten, **Full åtkomst till den här datorn**, på sitt kort, sin sida och i **App › Tillägg**;
- installationsdialogen ber dig bocka i **Jag förstår att det här programmet kan göra allt mitt användarkonto kan**, vid varje installation och varje uppdatering;
- i registret måste det vara **öppen källkod**, dess program är **byggt från källkod av registret**, och **varje version granskas** av en underhållare. MavCraft vägrar installera ett som inte är granskat;
- MavCraft kontrollerar att programmet är det som registret signerade innan varje start. Om det har ändrats startar det inte.

Dess flygkommandon går fortfarande bara genom kommandokontrollen, till drönare du tillåter.

På tilläggets sida, under **Program**, ser du om det körs, hur ofta det har startat om efter en krasch, och dess logg. **Stoppa** håller det stoppat tills du trycker på **Starta**. Om det kraschar tre gånger i rad står det stilla tills du trycker på **Starta**.

Det körs aldrig i säker start. **Alla tillägg av**, att stänga av det, ta bort, uppdatera eller rulla tillbaka det, en spärr från registret och att stänga MavCraft stoppar det och allt det har startat. Tillägg med full åtkomst körs bara på datorer.

Installera bara ett sådant när du litar på upphovsmannen och behöver det som programmet gör.

## Säkerhetsraden

Medan ett tilläggstema är påslaget, en vy visas av ett tillägg, eller ett tillägg flyger, håller MavCraft en smal rad längst ned i fönstret. Inget tillägg kan täcka eller ändra utseendet på den. Den visar:

- hur många drönare som är armerade;
- det senaste kritiska larmet eller failsafen;
- vilket tillägg som flyger, med **Stoppa**;
- **Använd inbyggd vy** när ett tillägg visar en vy;
- **Alla tillägg av**, som ber dig bekräfta i själva raden.

## Signering och kontroller

Tillägg från registret kontrolleras innan de installeras.

- **Signerad lista.** Registret publicerar sin lista över tillägg (`index.json`) med en Ed25519-signatur. MavCraft levererar registrets publika nycklar. En lista som ingen av nycklarna verifierar avvisas, även en cachad kopia.
- **Paketkontroll.** Ett nedladdat paket måste matcha storleken och SHA-256-hashen som den signerade listan anger. Om det inte gör det packar MavCraft inte upp det.
- **Filkontroll.** Den signerade listan innehåller också SHA-256 för varje fil i paketet. Efter upppackning får inget saknas, ändras eller finnas extra. Ett tillägg med full åtkomst kan inte installeras utan den här listan.
- **Manifestkontroll.** Paketets `plugin.toml` måste matcha den signerade posten exakt, inklusive dess behörigheter, de värdar den får nå och dess gadgets.
- **Säker upppackning.** Filer packas upp i en ny mapp. Sökvägar som hamnar utanför den mappen, och länkar, avvisas.
- **Spärrlista.** Registret kan spärra ett tillägg. MavCraft stänger då av det: ett tillägg som kan flyga stoppas på en gång, och andra vid nästa avarmering. Ett spärrat tillägg kan inte slås på igen.

Tillägg som läses in från en mapp är inte signerade av registret, så de är alltid **Overifierade**.

## Overifierade tillägg

Ett tillägg som läses in från en mapp på din dator körs bara med en simulator, demon eller en uppspelning av en logg. För att låta det köras med riktiga drönare slår du på **Overifierade tillägg på riktiga drönare** i **App › Tillägg**. Stäng av det igen när du inte behöver det längre.

Två saker ändras aldrig med den brytaren:

- Ett overifierat tillägg får bara någonsin flyga simulatorer.
- Programmet i ett overifierat tillägg med full åtkomst startar bara när du slår på **Kör overifierade tillägg med full åtkomst** i **App › Tillägg**, och aldrig medan en riktig drönare är ansluten. Brytaren är till för tilläggsutvecklare.

## Sandlådan

Tilläggskod körs inte i MavCrafts huvudfönster.

- Sidan för ett UI-tillägg visas i en sandlåderam. Den har inga cookies, ingen lokal lagring, ingen åtkomst till appens inre delar och ingen åtkomst till MavCraft-fönstret.
- Den kan bara läsa in sina egna filer. Den kan inte öppna nätverksanslutningar eller ramar på egen hand.
- Varje anrop till MavCraft går genom en mellanhand, som kontrollerar det mot de behörigheter du godkände. Ett tillägg som är avslaget får ingenting.
- Nätverksåtkomst går bara genom MavCraft, bara till de värdar tillägget listar, över https.
- En enhetsdrivrutin körs i en tolk inne i MavCraft med gränser för CPU och minne. Den får bara sin port.

## Säker start

För att köra MavCraft med alla tillägg avslagna startar du det med alternativet `--no-plugins`. Du kan också trycka på **App › Tillägg › Alla tillägg av** medan MavCraft körs. Inget körs förrän du slår på tilläggen igen: inga gadgets, teman, ersatta vyer, drivrutiner, program eller flygjobb. Sidan Tillägg visar ett meddelande när MavCraft startades i säkert läge.

## Goda vanor

- Installera bara det du behöver, och läs behörigheterna innan du godkänner.
- Välj ett paket eller ett granskat tillägg när du har ett val.
- Testa ett tillägg från gemenskapen eller ett overifierat tillägg i simulatorn eller demon först.
- Låt **Overifierade tillägg på riktiga drönare** och **Kör overifierade tillägg med full åtkomst** vara avslagna om du inte har en anledning att slå på dem.
- Anmäl ett skadligt tillägg till [tilläggsregistret](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Exempeltillägg

[Tilläggsregistret](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) har ett exempel av varje typ. Läs in ett med **Tillägg › Läs in från mapp…** för att se vad det gör.

| Exempel | Visar |
| --- | --- |
| Rain watch | En gadget med en regnprognos och en varning. Se [Rain watch](https://docs.uavmatrix.com/sv/mavcraft/plugins/rain-watch/). |
| Field pack | Ett tema, en HUD-layout, kartskikt, en checklista och ett Lua-skript. |
| Quick commands | Kommandon i Ctrl+K och i kartans och farkostens menyer, med förslag på parametrar och uppdrag. |
| Simple cockpit | En stor sifferkockpit som du kan använda i stället för vyn Flyg. |
| Orbit here | Ett flygande tillägg: kretsar en simulator runt där den är. |
| Line sensor | En enhetsdrivrutin för en seriell avståndssensor. |
| Hello (full access) | Ett program med full åtkomst som visar en popup när en drönare stiger över 10 m. |

## Sidor i det här avsnittet

- [Agentstyrning (MCP)](https://docs.uavmatrix.com/sv/mavcraft/plugins/agent-control/): tillägget Agent MCP, som låter AI-agenter flyga simulatorer.
- [Rain watch](https://docs.uavmatrix.com/sv/mavcraft/plugins/rain-watch/): det officiella exempeltillägget.
- [Bygg ett tillägg](https://docs.uavmatrix.com/sv/mavcraft/plugins/developers/): hur du skriver ett tillägg av varje typ, testar det och listar det i registret.

Source: https://docs.uavmatrix.com/sv/mavcraft/plugins/
