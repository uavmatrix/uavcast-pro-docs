# Flygkontroller

> Använd gadgeten Flygkontroller i vyn Flyg i MavCraft GCS för att pausa eller fortsätta en farkost, ändra dess höjd eller hastighet, avbryta en landning och återuppta ett stoppat uppdrag.

MavCraft GCS är i alfa. Räkna med buggar, och testa kommandon under flygning noggrant innan du litar på dem.

Gadgeten **Flygkontroller** är en liten rad med knappar under flygning i vyn Flyg. Den styr de farkoster du valt i panelen [Flotta](https://docs.uavmatrix.com/sv/mavcraft/fleet/), eller den aktiva farkosten när ingen är vald.

## Gadgeten Flygkontroller

![Raden Flygkontroller: en orange knapp Pausa, en höjdknapp som visar 42 m med en upp-och-ner-pil och en hastighetsknapp som visar 6.5 m/s med en mätare. Raden har en mörk rundad bakgrund](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Raden är en gadget i vyn Flyg. Den sitter längst upp till höger, precis till vänster om **+ Gadget**, och vyn Flyg startar med den en gång. Dess knappar visar värden i realtid: höjden och hastigheten för den farkost du styr.

- Ta bort den som vilken gadget som helst. För att lägga till den igen väljer du **Gadget** och sedan **Flygkontroller**. Det finns en rad per vy Flyg.
- Flytta den, ge den stil eller lås den som vilken annan gadget som helst. Raden tar sin bredd från sina knappar och kan inte ändras i storlek.
- Högerklicka på raden och välj **Redigera flygkontroller** för att lägga till, ta bort eller dra knappar. Du kan också lägga till egna åtgärdsknappar, som trycks med samma bekräftelse som en kontrollpanel.
- Varje typ av farkost har sin egen lista: multikoptrar, flygplan, VTOL-flygplan, rovers och båtar, ubåtar och andra farkoster. **Återställ för ...** återställer en lista till standardvärdena.

Raden visar de inbyggda kontrollerna nedan. En kontroll visas bara när de valda farkosterna kan använda den.

| Kontroll | Visas när | Fungerar när |
| --- | --- | --- |
| Pausa, sedan Fortsätt | Farkosten har ett Hold-läge | Pausa: den är armerad och inte pausad. Fortsätt: den är pausad |
| Höjd | Farkosten kan ändra höjd | Den är armerad och flygande |
| Hastighet | Farkosten kan ändra hastighet | Den är armerad |
| Radie | Farkosten är ett flygplan | Alltid |
| Avbryt landning | Den aktiva farkosten flyger en landning i ett uppdrag | Alltid |

## Pausa och fortsätt

![Raden Flygkontroller medan en farkost är pausad: knappen Pausa har bytt till en orange knapp Fortsätt med en spelikon, följd av höjdknappen som visar 42 m och hastighetsknappen som visar 6.5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pausa** stoppar de valda farkosterna där de är. I ett uppdrag plockar **Fortsätt** upp uppdraget igen. När en farkost är pausad blir dess knapp Pausa till **Fortsätt**, och knappen förblir markerad.

Där farkostens flygläge kan stanna på plats behåller Pausa det läget. I andra lägen byter Pausa farkosten till dess Hold-läge. Fortsätt begär en förhandsvisning och ett skjut, som de andra kommandona som skickas till farkosten.

Pausa ber om ett andra klick som standard. Du kan ändra det i **Redigera flygkontroller**.

## Ändra höjd

![Panelen Ändra höjd: en avläsning Nu 42 m, en minusknapp, ett fält med 42 och enheten m, en plusknapp, raden Över hem och en orange knapp med texten Gå till 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Klicka på höjdknappen för att öppna **Ändra höjd**. Panelen visar den aktuella höjden som **Nu**, och målhöjden över hem i den enhet du använder. Ställ in den med knapparna **−** och **+** eller skriv in den, och tryck sedan på **Gå till** för den nya höjden. När målet är den aktuella höjden säger panelen det, och knappen är inaktiverad.

När flera farkoster är valda börjar panelen från den högsta. Kommandot går via samma förhandsvisning som de andra flottkommandona, så att du kan kontrollera varje farkost innan du skjuter för att skicka.

Höjden kan också ställas in så att den ändras med ett fast steg för varje klick, i stället för att öppna panelen. Välj **Steg** för den i **Redigera flygkontroller**.

## Ändra hastighet

![Panelen Markhastighet: en avläsning Nu 6.5 m/s, en minusknapp, ett fält med 7 och enheten m/s, en plusknapp och en orange knapp med texten Sätt 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Klicka på hastighetsknappen för att öppna hastighetspanelen. Den heter **Markhastighet** för de flesta farkoster, eller **Lufthastighet** för flygplan, och visar det aktuella värdet som **Nu**. Ställ in målet med **−** och **+**, eller skriv in det, och tryck sedan på **Sätt** med den nya hastigheten.

En hastighetsändring tas bara emot i Auto eller Guided. I andra lägen varnar förhandsvisningen att den *Tas inte emot i ...*, så byt läge först.

## Radie (flygplan)

Knappen **Radie** visas bara för flygplan. Den ställer in cirkelradien som flygplan flyger när de kretsar, i Loiter, Guided, Återvänd och i uppdragets loiter-moment. Ställ in den före start också.

## Kretsa här

**Kretsa här** finns inte på raden. Högerklicka på en punkt på kartan och välj **Kretsa här…**. Ett kort frågar efter radien, riktningen, hastigheten och höjden, och en cirkel på kartan visar banan, som du kan dra för att ändra storlek.

Bara farkoster som kan kretsa kring en punkt erbjuder det. För en multikopter klättrar och sjunker gasspaken fortfarande i Circle-läget, så håll den i mittläge medan farkosten kretsar. Förhandsvisningen visar när en farkost först flyger till mitten i Guided och sedan ut till cirkeln.

## Avbryt landning

**Avbryt landning** visas bara medan den aktiva farkosten flyger landningsdelen av ett uppdrag. Det är ett go-around: farkosten klättrar till landningens avbrytningshöjd och flyger landningen igen. Det ber om ett andra klick som standard.

Knappen visas bara för farkoster som kan gå runt, till exempel ArduPlane och QuadPlane.

## Återuppta uppdrag

**Återuppta uppdrag** är ett kort i vyn Flyg. Det visas efter att ett uppdrag har stoppats, till exempel efter Återvänd, Landa eller en avarmering, och följer var farkosten stannade:

- Medan farkosten fortfarande är armerad erbjuder kortet **Fortsätt uppdrag vid WP** och ett vägpunktsnummer.
- När farkosten är avarmerad väljer du **Återuppta från** en vägpunkt med pilar. Kortet kan då **Ladda upp uppdrag från WP** och säga *Armera fordonet, starta sedan uppdraget*.
- När farkosten har landat efter sista vägpunkten säger kortet *Landad efter sista vägpunkten* och frågar om uppdraget ska tas bort från farkosten. **Behåll** lämnar det kvar där.

Att återuppta hoppar över de vägpunkter som redan flugits och behåller start-, hastighets- och kamerainställningarna från planen.

Source: https://docs.uavmatrix.com/sv/mavcraft/flight-controls/
