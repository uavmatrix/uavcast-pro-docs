# Support och FleetBot

> Få hjälp i Fleet Manager: fråga AI-assistenten FleetBot, öppna ett supportärende med skärmbild, följ dess status och kontrollera systemstatus.

Hjälpen är ett klick bort på varje sida i Fleet Manager: den runda supportknappen nere till höger öppnar en panel med två flikar, **FleetBot** och **Ärende**.

## Fråga FleetBot

**FleetBot** är en AI-assistent som känner till Fleet Managers sidor och funktioner. Fråga den till exempel ”Hur ansluter jag en andra markstation?” så svarar den med länkar till rätt sida.

![Supportpanelen på fliken FleetBot med en fråga och ett svar som länkar till sidan Nätverk](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Supportpanelen, fliken FleetBot, som svarar på hur man lägger till en strömbindning med en länk till Nätverk → Strömbindningar.*

- Skriv din fråga i **Fråga FleetBot...** och skicka den.
- En konversation innehåller upp till 20 meddelanden, vart och ett högst 2 000 tecken. Om du når gränsen startar du en ny konversation.
- FleetBot kan ha fel, särskilt i siffror. Där den inte stämmer med dessa dokument gäller dokumenten.

> **Vad FleetBot ser**
>
> FleetBot får bara det du skriver i chatten, inte dina drönares data. Meddelandena skickas till Anthropics AI-modell Claude för att generera svaret. Skriv inte in autentiseringsnycklar, lösenord eller licensnycklar.

## Öppna ett supportärende

1. Öppna supportpanelen och välj fliken **Ärende**.
2. Välj en **Kategori**: **Felrapport**, **Funktionsönskemål**, **Allmän förfrågan** eller **Fråga**.
3. Skriv ett **Ämne** (5 till 200 tecken) och ett **Meddelande** (20 till 5 000 tecken). Ange vilken drönare, vad du gjorde och vad du väntade dig.
4. Valfritt: lägg till en skärmbild. **Ta bild** tar en bild av skärmen via webbläsaren (du väljer fönster), **Ladda upp** bifogar en bildfil på upp till 5 MB.
5. Välj **Skicka ärende**.

![Supportpanelen på fliken Ärende med fält för kategori, ämne, meddelande och skärmbild](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Fliken Ärende ifylld som en felrapport om en drönare som fastnat på PARKOPPLAR, med Ta bild och Ladda upp för en valfri skärmbild.*

Du får ett ärendenummer, till exempel `SUP-7KQ2XA`. Fleet Manager registrerar också sidan du var på och din webbläsare, så att supporten kan återskapa problemet.

> **Bifoga loggar vid drönarproblem**
>
> För problem på drönarsidan hjälper loggar mest. Ett ärende accepterar bara en bild, så mejla UAVcast-Pro-loggpaketet (en ZIP-fil, se [Samla in loggar](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/)) eller filen **Ladda ner loggar** från drönarens flik **Loggar** till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, med ditt ärendenummer (till exempel `SUP-7KQ2XA`) i ämnesraden.

## Följ dina ärenden

**Inställningar → Support** listar dina ärenden med deras status: **Öppet**, **Pågår**, **Löst** eller **Stängt**. Öppna ett för att se detaljerna och den bifogade skärmbilden. Välj **Stäng ärende** när ditt problem är löst. Du kan också skapa ett ärende där med **Skapa supportärende**.

## Dölj supportknappen

Välj dölj-ikonen (**Dölj supportbubblan**) i panelens rubrik, eller stäng av **Chattbubbla för support** i **Inställningar → Support**. Slå på den igen på samma ställe. Du kan alltid öppna ärenden från **Inställningar → Support**.

## Andra sätt att få hjälp

- **Systemstatus:** **System → Status** visar aktiva och tidigare incidenter. Om många drönare blir offline samtidigt kontrollerar du den först. Se [Statusindikatorer och notiser](https://docs.uavmatrix.com/sv/fleet-manager/alerts-and-status/#status-page).
- **E-post:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Gemenskap:** [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/sv/fleet-manager/support/
