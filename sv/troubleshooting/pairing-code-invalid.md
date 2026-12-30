# Parkopplingskoden är ogiltig eller har gått ut

> Åtgärda Invalid pairing code, This pairing code has expired och License is not owned by any member of this organization när du parkopplar en drönare med Fleet Manager.

Du angav koden från UAVcast-Pro i guiden **Parkoppla enhet** i Fleet Manager, och den avvisades.

Parkoppling fungerar åt det här hållet: **UAVcast-Pro visar koden, och du skriver in den i Fleet Manager**. Koden har 8 siffror och gäller i 5 minuter.

![Guiden för att parkoppla drönare i Fleet Manager med felmeddelandet Parkopplingskoden har gått ut](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager avvisar en kod: felet visas som en notis på steget Parkopplingskod, här Parkopplingskoden har gått ut.*

| Fel i Fleet Manager | Orsak | Åtgärd |
| --- | --- | --- |
| **Parkopplingskoden måste ha 8 siffror** / **Ange en giltig 8-siffrig kod** | För få siffror, eller bokstäver | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/#check-1) |
| **Ogiltig parkopplingskod** | Ett stavfel, eller en kod som aldrig har funnits | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/#check-1) |
| **Parkopplingskoden har gått ut** | Mer än 5 minuter har gått | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/#check-2) |
| **Parkopplingskoden har redan använts** | Koden har använts en gång | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/#check-2) |
| **Licensen ägs inte av någon medlem i den här organisationen** | Drönarens licens tillhör ett konto utanför organisationen | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/#check-3) |
| **Ogiltig licensnyckel** / **Licensen har gått ut** / **Licensen har återbetalats** | Drönarens licens är inte giltig i butiken | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/#check-4) |
| **Drönaren är redan parkopplad med en organisation** | Parkopplad med en annan organisation | [Kontroll 5](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/#check-5) |
| **För många försök. Vänta en minut och försök igen.** | Begränsning av antal försök efter upprepade försök | Vänta en minut |

## Skriv in den aktuella koden

1. I UAVcast-Pro går du till **Flotthantering** och trycker på **Anslut till Fleet Manager**.
2. Kopiera de 8 siffrorna som visas under **Parkopplingskod**.
3. I Fleet Manager går du till **Flotta → Parkoppla enhet**, väljer organisationen och anger koden under **Ange parkopplingskod**.

## Hämta en ny kod

En kod gäller i 5 minuter och fungerar en gång. När **Går ut om** når noll trycker du på **Anslut till Fleet Manager** igen i UAVcast-Pro för en ny kod. Om UAVcast-Pro inte alls kan hämta en kod visar den *Det går inte att ansluta till Fleet Manager. Kontrollera din internetanslutning.*: åtgärda drönarens internet först.

## Licensen ägs av någon utanför organisationen

Fleet Manager godtar bara en drönare vars UAVcast-Pro-licens har köpts av en medlem i organisationen du parkopplar till. Matchningen görs på e-postadressen till butikskontot som äger licensen.

Åtgärda det på något av dessa sätt:

- Bjud in kontot som köpte licensen till organisationen (**Team**) och parkoppla sedan igen.
- Parkoppla till en organisation där licensägaren är medlem.
- Om licensen köptes med en annan e-postadress som tillhör dig ber du **[support@uavmatrix.com](mailto:support@uavmatrix.com)** att lägga till den adressen som licens-e-post på din användare i Fleet Manager.

Se [Licenser i Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/licenses/).

## Licensen är inte giltig

Öppna **Applikation → Licenshantering** på drönaren och kontrollera **Licensstatus**. En utgången eller återbetald licens måste förnyas på [uavmatrix.com](https://uavmatrix.com/). Om UAVcast-Pro själv saknar en aktiv licens kan den inte begära en kod (*Ingen giltig licens hittades. Aktivera din licens först.*). Se [Licensen aktiveras inte](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/).

## Redan parkopplad på annat håll

En drönare tillhör en organisation. För att flytta den tar du först bort den från den gamla organisationen. Parkoppling igen till samma organisation är tillåten och behåller drönarens historik. Se [Ta bort eller överför en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/).

## Fortfarande avvisad?

Skicka den exakta feltexten, drönarens värdnamn och organisationens namn till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Relaterat: [Parkoppling med Fleet Manager i UAVcast-Pro](https://docs.uavmatrix.com/sv/uavcast-pro/fleet-pairing/) · [Parkoppla din första drönare](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/
