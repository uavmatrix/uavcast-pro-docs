# Användare och åtkomst

> Skydda UAVcast-Pros webbgränssnitt med en administratörsinloggning, lägg till användare med endast läsning som kan se telemetri och video men inte styra drönaren, och byt eller återställ lösenord.

En ny installation av UAVcast-Pro har inga användare och ingen inloggning: vem som helst som kan öppna webbgränssnittet har fulla adminrättigheter. Lägg till en adminanvändare för att slå på inloggningen. Därefter kan du lägga till användare med **Endast läsning** för observatörer, kunder eller nyttolastoperatörer som ska se allt men inte ändra något. Öppna **Hantering → Användare**.

![Sidan Användare med dialogen Lägg till ny användare öppen, med fält för användarnamn, lösenord, bekräfta lösenord och roll](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Hantering → Användare med dialogen Lägg till ny användare öppen.*

## Slå på inloggningen

1. Gå till **Användare** och välj **Lägg till användare**.
2. Ange ett **Användarnamn** (minst 3 tecken), ett **Lösenord** (minst 6 tecken) och **Bekräfta lösenord**.
3. Välj **Skapa användare**. Den första användaren är alltid en **Admin** (*Första användaren måste vara admin*).

Från och med nu får alla besökare en inloggningssida. En inloggning gäller i 7 dagar i den webbläsaren, eller tills du väljer **Logga ut** i användarmenyn längst ned i sidofältet.

> **Webbgränssnittet använder vanlig HTTP**
>
> Inloggningar och inställningar skickas okrypterade. Det är okej på ditt eget LAN eller inne i en [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/), men vidarebefordra aldrig webbgränssnittets port till internet.

## Roller

| Kan… | **Admin** | **Endast läsning** |
| --- | --- | --- |
| Se sidorna Översikt, Dataströmmar, Flygkontroller, Flygkarta, Markstationer och Kamera | Ja | Ja |
| Se live-video och telemetri, visa paneler och inspelningar | Ja | Ja |
| Ändra valfri inställning | Ja | Nej |
| Armera, avarmera, ändra läge, starta eller rensa uppdrag | Ja | Nej |
| Starta eller stoppa inspelningar | Ja | Nej |
| Öppna Modem, Virtuellt privat nätverk, Dynamisk DNS, Nätverk, Flotthantering, Användare och Applikation | Ja | Nej (dold) |

Du kan inte skapa en användare med **Endast läsning** innan det finns en admin (*Skapa en adminanvändare först innan du lägger till användare med endast läsning*).

Webbanvändare med endast läsning är något annat än reglaget **Endast läsning** på ett markstationsmål, som blockerar kommandon från ett markstationsprogram. Se [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/).

## Byt lösenord

Välj **Byt lösenord**, ange **Nuvarande lösenord** och **Nytt lösenord** två gånger och välj **Uppdatera lösenord**. Lösenorden lagras som bcrypt-hashvärden.

## Ta bort en användare

Välj **Ta bort** på användarens rad och bekräfta.

- Du kan inte ta bort ditt eget konto medan det finns andra användare.
- Om du tar bort den **sista** användaren stängs inloggningen av igen: *Efter borttagningen är applikationen öppen utan autentisering tills en ny användare skapas.*

## Glömt adminlösenordet

Det finns ingen länk för återställning, eftersom drönaren inte har någon e-post och lösenordsåterställning inte går att sköta själv.

- Om en annan admin fortfarande kan logga in kan den ta bort din användare under **Användare** och skapa den igen.
- Om ingen med adminroll kan logga in kontaktar du supporten på **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Ange din licensnyckel (eller e-postadressen du köpte den med), enhetens värdnamn eller namn enligt det som visas under **Applikation → Licenshantering → Aktiverade enheter**, UAVcast-Pro-versionen och om du kan nå enheten via SSH.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/users/
