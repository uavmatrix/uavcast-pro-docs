# Dynamisk DNS

> Håll ett värdnamn kopplat till drönarens växlande publika IP-adress med UAVcast-Pro Dynamisk DNS (No-IP, DynDNS, DuckDNS eller en generisk URL), och när en VPN är det bättre valet.

Dynamisk DNS håller ett värdnamn, till exempel `mydrone.ddns.net`, kopplat till drönarens aktuella publika IP-adress. UAVcast-Pro kontrollerar den publika IP-adressen var femte minut och uppdaterar din DNS-leverantör när den ändras. Öppna **Dynamisk DNS** i sidofältet.

> **De flesta mobillänkar kräver en VPN i stället**
>
> Dynamisk DNS hjälper bara om drönarens publika IP-adress kan ta emot inkommande anslutningar. De flesta mobiloperatörer placerar SIM-kort bakom NAT på operatörsnivå, så den publika IP-adressen tillhör operatören, inte din drönare. Använd en [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/) om inte ditt SIM-kort har en publik IP-adress (ofta kallad "statisk" eller "M2M").

Dynamisk DNS ändrar inte vart UAVcast-Pro skickar telemetri och video. Det går alltid till IP-adresserna under [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/). Funktionen används för att nå drönarens webbgränssnitt eller SSH utifrån.

## Ställ in den

1. Skapa ett värdnamn hos din DNS-leverantör (No-IP, DynDNS eller DuckDNS).
2. I UAVcast-Pro går du till **Dynamisk DNS**. Sätt **Aktivera dynamisk DNS?** till **Ja**.
3. Välj ditt **DNS-system**.
4. Ange ditt kontonamn (fältet heter **Konfiguration för dynamisk DNS**), ditt **Lösenord** och värdnamnet i **Alias**. För DuckDNS anger du din token i användarnamnsfältet och valfri text i **Lösenord**. Formuläret kräver det, men DuckDNS ignorerar det. Fälten sparas när du lämnar dem.
5. Välj **Anslut** för att starta uppdateraren. Den skickar den aktuella IP-adressen direkt och kontrollerar sedan var femte minut. **Koppla från** stoppar den.

![Dynamisk DNS-hanterare med Aktivera dynamisk DNS? satt till Nej, tomma fält för användarnamn, lösenord och alias, och DNS-system noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Dynamisk DNS-hanteraren innan den aktiveras.*

## Inställningsreferens

| Inställning | Standard | Värden | Anmärkning |
| --- | --- | --- | --- |
| **Aktivera dynamisk DNS?** | **Nej** | **Ja**, **Nej** |  |
| **DNS-system** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Generisk** |  |
| **DNS URL** | tomt | uppdateringsadress | Endast för **Generisk**. Leverantörens DynDNS-kompatibla uppdateringsadress. |
| **Konfiguration för dynamisk DNS** (användarnamn) | tomt |  | Ditt kontonamn hos DNS-leverantören, eller din token för DuckDNS. Etiketten är otydlig, men fältet är användarnamnet. |
| **Lösenord** | tomt |  | Ditt lösenord hos DNS-leverantören. Formuläret kräver det; DuckDNS ignorerar det. |
| **Alias** | tomt | värdnamn | Värdnamnet som ska uppdateras, till exempel `mydrone.ddns.net`. |
| Uppdateringsintervall | 5 minuter | fast |  |

Raden **Dynamisk DNS** på [Instrumentpanelen](https://docs.uavmatrix.com/sv/uavcast-pro/dashboard/) visar om uppdateraren körs. **Åtgärdsloggarna** visar varje uppdatering och leverantörens svar.

Source: https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/dynamic-dns/
