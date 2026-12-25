# Parkoppla med Fleet Manager

> Anslut en drönare med UAVcast-Pro till UAVmatrix Fleet Manager: hämta parkopplingskoden på drönaren, ange den i Fleet Manager, kontrollera anslutningen, byt namn eller ta bort parkopplingen.

Parkoppling ansluter en drönare med UAVcast-Pro till din organisation i [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/), molnpanelen för din flotta. När den är parkopplad håller drönaren en krypterad anslutning till Fleet Manager, autentiserad med certifikat, och den återansluter av sig själv efter en omstart eller en nätverksändring. Du börjar parkopplingen på drönaren och avslutar den i Fleet Manager. Det tar ungefär två minuter.

## Innan du börjar

- UAVcast-Pro med en **aktiverad licens** på drönaren. Parkoppling nekas utan en (*Ingen giltig licens hittades. Aktivera din licens först.*).
- En **administratör** i UAVcast-Pro. **Flotthantering** är dold för användare med endast läsning.
- Ett Fleet Manager-konto med rollen **Ägare** eller **Admin** i organisationen. Drönarens licens måste tillhöra en medlem i organisationen.
- Internetåtkomst på drönaren, med utgående TCP **8883** (MQTT över TLS) och HTTPS (443) tillåtna.

## Parkoppla drönaren

1. På drönarens webbgränssnitt går du till **Hantering → Flotthantering**.
2. Välj **Anslut till Fleet Manager**. Drönaren begär en kod från Fleet Manager och visar en **Parkopplingskod** med nedräkningen **Går ut om**, och sedan *Väntar på att Manager ska bekräfta parkopplingen...*.
3. I en annan flik loggar du in på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) och går till **Flotta → Parkoppla enhet**.
4. Ange koden från drönaren och kontrollera att enhetsuppgifterna (värdnamn, arkitektur, UAVcast-Pro-version) stämmer med drönaren framför dig.
5. Slutför stegen i Fleet Manager (val av VPN och namn).
6. Tillbaka på drönaren byter sidan till **Fleet-anslutning** med status **Ansluten**.

![Kortet Anslut till Fleet Manager med knappen Anslut till Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Hantering → Flotthantering på en drönare som inte är parkopplad ännu. Om du väljer Anslut till Fleet Manager ersätts kortet av den 8-siffriga parkopplingskoden och nedräkningen Går ut om.*

> **Koden gäller i 5 minuter**
>
> Om den går ut innan du anger den väljer du **Anslut till Fleet Manager** igen för en ny kod.

Fleet Manager-delen, med organisationer, VPN och vad du gör med drönaren när den väl är i flottan, beskrivs i [Lägg till din första drönare i Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/).

## Efter parkopplingen

Kortet **Fleet-anslutning** visar:

| Fält | Betydelse |
| --- | --- |
| **Ansluten** / **Frånkopplad** | Om drönaren pratar med Fleet Manager just nu. |
| **Enhetsnamn** | Namnet som visas i Fleet Manager. Redigera det här eller i Fleet Manager. *Hanteras av Fleet Manager* betyder att namnet är satt där. |
| **Värdnamn**, **Enhets-ID** | Hur Fleet Manager identifierar den här drönaren. |
| **Manager-URL** | Fleet Manager-instansen som drönaren är parkopplad med. |
| **Senast ansluten** | När drönaren senast nådde Fleet Manager. |

Fleet Manager får från drönaren: live-telemetri (position, batteri, GPS, flygtillstånd), systemstatus för UAVcast-Pro och fjärrstyrning av tjänster. Mål för markstationer som Fleet Manager skapar via strömbindningar visas under [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) med en molnikon.

Om du senare vill ansluta drönaren till din organisations VPN använder du fliken **Fleet Manager** under [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/).

## Koppla bort

1. Gå till **Hantering → Flotthantering**.
2. Välj **Koppla från Fleet** och bekräfta.

Då tas parkopplingen och drönarens certifikat bort. Om du vill använda drönaren i Fleet Manager igen parkopplar du den på nytt med en ny kod. Ta även bort drönaren från din flotta i Fleet Manager, så att den inte står kvar som offline.

## Felsökning

| Symptom | Kontrollera |
| --- | --- |
| *Ingen giltig licens hittades. Aktivera din licens först.* | Aktivera licensen under **Applikation**. Se [Licensiering och aktivering](https://docs.uavmatrix.com/sv/get-started/license-activation/). |
| Fleet Manager säger att licensen inte tillhör en medlem i organisationen | Licensen köptes med en e-postadress som inte är medlem. Lägg till den adressen i Fleet Manager (se [Licenser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/)), eller bjud in det kontot till organisationen. |
| Koden har gått ut | Välj **Anslut till Fleet Manager** igen. |
| Parkopplad, men status står kvar på **Frånkopplad** | Drönaren når inte Fleet Manager på TCP 8883. Vissa nätverk blockerar den. Kontrollera drönarens internetanslutning och brandvägg. |

Mer hjälp: [Ogiltig parkopplingskod](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/) och [Drönaren är offline i Fleet Manager](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/fleet-pairing/
