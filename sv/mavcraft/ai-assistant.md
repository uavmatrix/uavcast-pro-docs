# AI-assistent

> Så fungerar den valfria AI-assistenten i MavCraft GCS: svar på hur du gör med länkar till rätt sida, felsökning av armering och krascher med hjälp av flyggloggar, parametrar, flyglägen och uppdragsutkast, din egen API-nyckel och varför den aldrig skickar något till flygkontrollen.

AI-assistenten svarar på frågor om MavCraft GCS och din farkost med vanliga ord. Fråga ”Hur gör jag så att en joystickknapp byter flygläge?”, ”Ställ in serial0 baud till 57600”, ”Varför armeras den inte?”, ”Varför kraschade den på förra flygningen?” eller ”Gör en kartering av fältet på kartan på 60 m”. Då letar den upp svaret, läser farkostens hälsa och flyggloggar, pekar ut rätt sida med en knapp, föreslår ändringen eller tar fram ett utkast till uppdraget.

Assistenten är **avstängd som standard**. Du slår på den, väljer AI-leverantör och anger din egen API-nyckel. Inget skickas till en leverantör så länge den är avstängd.

> **Den skickar aldrig kommandon till flygkontrollen**
>
> Assistenten kan bara läsa och föreslå. En föreslagen parameterändring hamnar på sidan Parametrar som en osparad ändring, och den når farkosten först när **du** trycker på **Skriv** där, precis som en ändring du skrivit själv. Ett utkast till uppdrag hamnar i vyn Planera som osparade ändringar, och det når farkosten först när **du** trycker på **Skriv** där. Assistenten kan inte armera, byta läge, skriva parametrar, ladda upp uppdrag eller skicka något annat kommando.

![Assistent-sidopanelen som föreslår ett nytt SERIAL0_BAUD-värde i vyn Flyg](https://docs.uavmatrix.com/sv/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Slå på den

1. Öppna sidopanelen **Assistent**: stjärnfliken längst ner på höger kant i vyn Flyg. Tills en nyckel är sparad öppnas den på fliken **Inställningar**. (**App** › **AI-assistent** har också en knapp som tar dig dit.)

2. Välj en **Leverantör**:

   - **Anthropic** för Claude-modeller. Skapa en nyckel på [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** för GPT-modeller. Skapa en nyckel på [platform.openai.com](https://platform.openai.com/api-keys).
   - **Egen server** för valfri OpenAI-kompatibel server, till exempel Ollama, LM Studio eller vLLM, på din dator eller ditt nätverk.

3. Kontrollera **Modell**. MavCraft fyller i en standard för varje leverantör. **Testa anslutningen** hämtar de modeller din nyckel kan använda, så att du kan välja en annan från listan.

4. Klistra in din **API-nyckel** och tryck på **Spara nyckel**. När du sparar en nyckel slås **Assistent** på. En lokal server behöver ofta ingen nyckel: ställ själv **Assistent** på **På**.

5. För **Egen server** anger du **Serveradress (URL)**, till exempel `http://localhost:11434/v1` för Ollama.

6. Tryck på **Testa anslutningen** för att kontrollera att nyckeln och adressen fungerar.

När nyckeln är sparad växlar sidopanelen till fliken **Chatt**, och du kan börja ställa frågor. Växla mellan **Chatt** och **Inställningar** överst i sidopanelen när du vill. Tryck på **Ctrl+K** (**Cmd+K** på macOS) och skriv ”assistent” eller ”API-nyckel” för att öppna den var du än är.

![Fliken Inställningar i sidopanelen Assistent, med säkerhetsnoten överst](https://docs.uavmatrix.com/sv/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Din API-nyckel

Nyckeln är din, och leverantören debiterar dig för det du frågar. MavCraft lagrar nyckeln i systemets nyckelring: Windows Credential Manager, nyckelringen i macOS eller Linux Secret Service. Om ingen nyckelring finns sparas nyckeln bara tills du stänger MavCraft, och inställningarna säger det. Tryck på **Ta bort nyckel** (**×** bredvid den) för att radera den.

Nyckeln skickas bara till den leverantör du valt, och bara när du ställer en fråga.

## Ställ en fråga

Skriv i rutan längst ner i sidopanelen och tryck på **Enter**. **Skift+Enter** lägger till en ny rad. Exemplen under en tom konversation är en bra början.

Medan den arbetar letar assistenten upp saker i MavCraft: varje sida, sidopanel, gadget och verktyg i vyn Planera och hur var och en används, farkostens egna flyglägen, parameternamn och deras dokumentation, seriella portar, nyliga meddelanden från farkosten och var varje inställning finns. Under varje svar listar **Tittade på** vad den kollat. Tryck på **Stoppa** för att avbryta och på **Ny konversation** för att börja om.

Assistenten svarar på det språk du skriver på. Den känner till ArduPilot- och PX4-parameternamn, även de som ArduPilot 4.7 bytte namn på, och de parametrar MavCraft känner till på ACFLY-flygkontroller.

### Hur gör jag...?

Fråga var något finns eller hur du gör det, så ger svaret sökvägen och stegen, till exempel **Inställning › Radio › Joystick** med hur du ger en knapp åtgärden **Läge**. En knapp under svaret, till exempel **Öppna Inställning › Radio › Joystick**, tar dig dit.

### Flyglägen

Lägena skiljer sig mellan autopiloter: ArduPilot har **Loiter** och på flygplan **Kryssning**, medan PX4 och ACFLY har **Position**. Assistenten läser farkostens egen lista över lägen. Om du frågar efter ett läge som farkosten saknar, till exempel Kryssning på en multikopter, säger den det och nämner det närmaste av sina egna lägen.

## Föreslagna ändringar

När svaret är en ändring visar assistenten den som ett kort med texten **Föreslagen ändring · inte skickad**:

- parametern, dess nuvarande värde och det föreslagna värdet, med vad varje värde betyder
- enheten, och **Omstart krävs** när farkosten bara använder det nya värdet efter en omstart
- varför den föreslår ändringen
- varningar när de spelar roll: farkosten är armerad, värdet är ett kalibreringsresultat, porten är USB-porten, eller ändringen skulle stänga av MAVLink på porten du är ansluten via

MavCraft kontrollerar varje förslag innan kortet visas. Parametern måste finnas på din farkost, får inte vara skrivskyddad, och värdet måste ligga inom intervallet och vara ett av de tillåtna alternativen. ArduPilot har till exempel ingen baudhastighet på 57000, så assistenten föreslår 57600 (lagrat som `57`) och säger varför.

### Granska och skriv

Tryck på **Granska under Parametrar** på kortet. MavCraft öppnar sidan Parametrar filtrerad på parametern, med det föreslagna värdet som en osparad ändring markerad **från assistenten**.

![Sidan Parametrar med det föreslagna värdet som osparad ändring, markerad från assistenten, och knappen Skriv](https://docs.uavmatrix.com/sv/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Kontrollera värdet och tryck sedan på **Skriv** för att skicka det till farkosten. Tryck på **×** i värdet för att ta bort det i stället. Inget skrivs förrän du trycker på **Skriv**. **Avfärda** på kortet ignorerar förslaget.

### MavCraft-inställningar

Vissa frågor gäller MavCraft självt, inte farkosten: ”flytta larmen högst upp i fönstret”, ”visa höjden i fot”, ”satellitkarta”, ”gör texten större”. Assistenten känner till MavCraft-inställningarna, deras aktuella värden och varje val med det namn appen visar, och ändrar dem åt dig på den här datorn:

- Vanliga inställningar (popup-fönstrets position och textstorlek, enheter, tema, språk, gränssnittets storlek, karta, video, standardvärden för planering med mera) ändras direkt. Kortet visar **Ändrad**, med **Ångra** för att återställa det och **Visa** för att öppna sidopanelen vid just den inställningen.
- Inställningar som avgör om du ser eller hör en varning (talade larm, varningssignaler, vilka popup-fönster som visas, nivåer för batteri- och länkvarningar) väntar på dig. Kortet visar **Verkställ**, och inget ändras förrän du trycker på det. **Ångra** fungerar även där.

Inställningar som den inte kan ändra, till exempel kartnycklar eller anslutningsadresser, får en knapp som öppnar sidopanelen där inställningen finns och pekar ut den. Ingen av dessa inställningar når farkosten.

## Felsöka problem

Fråga assistenten vad som gick fel, till exempel:

- ”Varför armeras den inte?”
- ”Varför kraschade den på förra flygningen?”
- ”Varför gick den in i RTL?”
- ”Är vibrationen för hög på min senaste flygning?”
- ”Den cirkulerar i Loiter, vad ska jag kontrollera?”

Den svarar utifrån underlag, inte gissningar. Den nämner tider, värden och meddelanden den hittat, förklarar vad de betyder och föreslår nästa steg med en knapp till rätt sida. När underlaget inte räcker säger den det och talar om vad du ska kontrollera.

### Vad den tittar på

- **Farkostens hälsa:** samma kontroller av armering och sensorer som i listan Preflight och i den översta raden, plus de senaste PreArm-meddelandena, för alla anslutna farkoster.
- **Flyggloggar:** `.bin`- och `.ulg`-loggarna på sidan **Loggar** och loggen som är öppen i **Logggranskning**. Först läser den en sammanfattning av flygningen (lägen, fel, failsafe, händelser, vibrationer, batteri, GPS, EKF, motorutgångar och hur flygningen slutade), och sedan tittar den närmare på det som spelar roll, till exempel sekunderna före en krasch. En `.tlog`-telemetrilogg innehåller bara det som skickades över länken, så den kan säga mindre.
- **Appens logg:** den senaste loggen från MavCraft, för problem med länk, video och anslutning.
- **Ändrade parametrar:** parametrarna som skiljer sig från standardvärdena, där kalibreringsvärden hålls åtskilda.
- **En felsökningsguide** för vanliga problem (armering, kompass, GPS, EKF, vibrationer, krascher, failsafe, batteri, ström, motorer, finjustering, radio, länk, video, uppdrag), med de parametrar och sidor som åtgärdar dem.

För att låta den läsa loggen från en flygning som fortfarande finns på farkosten laddar du ner den först: öppna **Loggar**, sedan **På farkosten**, och ladda ner flygningen. Assistenten läser loggar bara på den här datorn.

Loggpositioner (latitud och longitud) skickas aldrig till leverantören. Den får händelser, fel och mätvärden som höjd, hastighet, attityd, vibrationer och batteri.

## Utkast till ett uppdrag

Be om vägpunkter eller en kartering, till exempel:

- ”Gör en kartering av fältet på kartan på 60 m”
- ”Lägg till 6 vägpunkter i en 40 m stor cirkel runt hem”
- ”Flyg en korridor längs den här vägen, 50 m bred”

Assistenten kan inte se kartan. Den placerar uppdraget där kartan i vyn Planera är centrerad (eller runt hem, eller vid koordinater du anger), och bygger karteringar med samma verktyg som i vyn Planera. Kortet med texten **Utkast till uppdrag · inte skickat** visar antalet rader, sträcka, flygtid, höjd och foton, och varnar för luftrum som rutten går in i eller för flygplatser i närheten, enligt samma kontroll som i verktygsfältet i Planera.

Tryck på **Lägg i Planera**. Raderna visas i vyn Planera som osparade ändringar. En kartering är fortfarande redigerbar: dra dess hörn till det riktiga fältet och tryck på **Uppdatera** i karteringspanelen. Kontrollera uppdraget och tryck sedan på **Skriv** för att skicka det till farkosten.

## Vad den får läsa

Under **Vad den får läsa** på fliken **Inställningar** för assistenten väljer du vad MavCraft får dela med leverantören.

| Post | Standard | Vad som delas |
| --- | --- | --- |
| Farkostens typ, firmware och parametrar | På | Parameternamn, värden och deras dokumentation, seriella portar |
| MavCraft GCS-inställningar | På | Karta, video, enheter, popup-fönster, larm och andra appinställningar med deras aktuella värden, och vilken sidopanel varje inställning finns i. Av stoppar också att den ändrar dem |
| Meddelanden från farkosten, PreArm-orsaker och hälsa | På | Nyliga statustexter och kontrollerna av armering och sensorer, så att den kan förklara ett PreArm-fel |
| Flyggloggar och appens logg | På | Händelser, fel och mätvärden från flyggloggar på den här datorn (aldrig positioner) och den senaste applogg från MavCraft |
| Uppdraget som redigeras och kartområdet | På | Vägpunkter, hem och kartans mittpunkt, så att den kan ta fram utkast till uppdrag |
| Live-telemetri och position | Av | Läge, attityd, hastigheter, höjd, position, GPS, batteri och länkkvalitet |

Assistenten ser bara det du bockat i. Den får en kopia av värdena när du frågar, inte en live-anslutning till farkosten. Dina frågor och de delade värdena går till den leverantör du valt, enligt den leverantörens integritetsvillkor. Med **Egen server** lämnar inget ditt nätverk.

## Så hindrar MavCraft att den flyger din drönare

Regeln att assistenten aldrig skickar något till flygkontrollen är inbyggd i MavCraft, och överlåts inte till AI-modellen:

- Assistenten har två slags verktyg: verktyg som **läser** en kopia av MavCraft:s tillstånd, och verktyg som **föreslår** en ändring som ett kort. Det enda den själv kan ändra är MavCraft:s egna inställningar på den här datorn, en och en, var och en med Ångra. Det finns inget verktyg som skriver en parameter, laddar upp ett uppdrag eller skickar ett kommando.
- Den del av MavCraft som pratar med AI-leverantören har ingen åtkomst till länken till farkosten.
- Ett föreslaget parametervärde blir bara en osparad ändring på sidan Parametrar när du trycker på **Granska under Parametrar**. Att skriva det kräver fortfarande att du trycker på **Skriv**, med samma kontroller som vid alla andra parameterändringar. Ett utkast till uppdrag fungerar på samma sätt i vyn Planera.
- Automatiska tester kontrollerar vid varje utgåva att ingen av assistentens kod kan nå de delar av MavCraft som skickar till en farkost.

Trots det kan AI-svar vara fel. Läs varje förslag innan du skriver det, särskilt för failsafe, seriella portar och kalibreringsvärden, och testa ändringar på marken.

## Felsökning

- **Ingen nyckel sparad:** klistra in din nyckel på fliken **Inställningar** för assistenten och tryck på **Spara nyckel**.
- **Nyckeln avvisades:** kontrollera att du kopierat hela nyckeln och att den hör till den leverantör du valt.
- **Modellen hittades inte:** tryck på **Testa anslutningen** och välj en modell från listan.
- **För många anrop eller slut på krediter:** vänta en stund, eller kontrollera faktureringssidan hos din leverantör.
- **Den hittar inte min logg:** ladda ner flygningen från farkosten under **Loggar** › **På farkosten**, eller öppna den i **Logggranskning**, och fråga sedan igen.
- **Egen server svarar inte:** kontrollera serveradressen, inklusive `/v1` på slutet, och att servern är igång och går att nå från den här datorn.

Source: https://docs.uavmatrix.com/sv/mavcraft/ai-assistant/
