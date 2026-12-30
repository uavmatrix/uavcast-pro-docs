# VPN

> Lägg drönaren och markstationen på ett och samma privata nätverk med ditt eget Tailscale- eller ZeroTier-nätverk, så att telemetri och video fungerar över 4G/LTE.

Över 4G/LTE får din drönare en adress från mobiloperatören som din markstation inte kan nå. En VPN löser det: drönaren och markstationen går med i samma privata nätverk och får fasta adresser där, oavsett var de är och vilket nätverk de använder. Öppna **Virtuellt privat nätverk** i sidofältet.

UAVcast-Pro ansluter drönaren till ditt eget **Tailscale**-tailnet eller **ZeroTier**-nätverk. Välj det du redan använder, eller det som är enklast att ställa in för ditt team.

![Sidan Virtuellt privat nätverk med VPN aktiverat, Tailscale valt och VPN-information som visar Inte ansluten](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuellt privat nätverk med Tailscale valt på en drönare som ännu inte är inloggad.*

> **Fleet Manager kör inte längre sin egen VPN**
>
> Fleet Manager visar dina drönare på kartan i realtid och styr dem över varje drönares egna krypterade anslutning, utan någon VPN att ställa in. En VPN på den här sidan är bara till för att skicka telemetri och video direkt till en markstation som QGroundControl eller Mission Planner. För att flyga en parkopplad drönare från en markstation, se [Anslut en markstation till Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/).

## Vilken ska jag använda?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Konto | Ditt eget Tailscale-konto | Ditt eget ZeroTier-nätverk (självhanterat) |
| Inställning på drönaren | Logga in med en webblänk eller en autentiseringsnyckel | Klistra in ett nätverks-ID |
| Markstationer | Anslut till ditt tailnet | Anslut till ditt nätverk |
| Bäst för | Team som redan använder Tailscale | Team som redan använder ZeroTier |

Drönaren kan vara i ett VPN i taget via den här sidan.

> **UAVnet fasas ut**
>
> UAVnet, UAVmatrix värdbaserade ZeroTier-kontroller på uavnet.uavmatrix.com, avvecklas. Om dina drönare använder ett UAVnet-nätverk, flytta dem till ditt eget Tailscale- eller ZeroTier-nätverk. Knappen **Öppna UAVNet-kontrollern** på den här sidan öppnar UAVnet.

## Tailscale

UAVcast-Pro installerar Tailscale. Välj hur drönaren loggar in på en av de två flikarna.

**Webbinloggning**

1. Sätt **Aktivera VPN** till **Ja** och välj **Tailscale** i **Tjänster**.
2. Under **Webbinloggning** väljer du **Skapa inloggnings-URL** och sedan **Autentisera den här enheten**.
3. Logga in på Tailscale i den nya fliken och godkänn enheten.
4. Tillbaka i UAVcast-Pro ändras statusen till **Ansluten** och visar **IPv4-adress**, **Värdnamn** och **Tailnet**.

**Autentiseringsnyckel**

1. I [Tailscales adminkonsol](https://login.tailscale.com/admin/settings/keys) skapar du en autentiseringsnyckel. Gör den förhandsgodkänd, och återanvändbar om du ställer in flera drönare.
2. I UAVcast-Pro väljer du **Tailscale**, öppnar **Autentiseringsnyckel**, klistrar in nyckeln (`tskey-auth-…`) och anger vid behov **Värdnamn (valfritt)**.
3. Välj **Anslut med autentiseringsnyckel**.

Använd det här för drönare utan webbläsare till hands, eller när du ställer in många drönare på samma sätt.

Installera Tailscale på markstationen, logga in i samma tailnet och använd dess Tailscale-IP (`100.x.y.z`) som mål på sidan Markstationer.

När du är ansluten tar **Stäng av gränssnitt** ner Tailscale-gränssnittet utan att logga ut, **Slå på gränssnitt** startar det igen, och **Logga ut** tar bort enheten från tailnet.

## ZeroTier

Använd det här om du kör ditt eget ZeroTier-nätverk, till exempel i ZeroTier Central eller på en egen kontroller.

### Anslut drönaren

1. I UAVcast-Pro går du till **Virtuellt privat nätverk**.
2. Sätt **Aktivera VPN** till **Ja**.
3. Välj **ZeroTier** i **Tjänster**.
4. Klistra in ditt 16-teckens nätverks-ID i **Nätverks-ID** och välj **Anslut till nätverk**.
5. Auktorisera drönaren i din ZeroTier-kontroller om nätverket är privat. Panelen **ZeroTier-nätverk** visar sedan **Ansluten** och **Enhets-IP**.

**ACCESS_DENIED** betyder att medlemmen ännu inte är auktoriserad.

### Anslut markstationen

1. Installera [ZeroTier One](https://www.zerotier.com/download/) på markstationens dator.
2. Gå med i samma nätverks-ID: på Windows och macOS via ZeroTier-ikonen i aktivitetsfältet eller menyraden (**Join New Network**); på Linux med `sudo zerotier-cli join <network-id>`.
3. Auktorisera den i din kontroller och notera IP-adressen den får.

På [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) sätter du **Mål-IP eller värd** till markstationens **ZeroTier**-IP. Telemetri och video går nu via VPN:en.

> **Byte mellan Wi-Fi och 4G**
>
> ZeroTier och Tailscale följer det bästa tillgängliga nätverket. Du kan börja på Wi-Fi på fältet, och länken flyttar sig till modemet när Wi-Fi går utom räckhåll, utan att någon adress ändras.

## Inställningsreferens

| Inställning | Standard | Värden | Anmärkning |
| --- | --- | --- | --- |
| **Aktivera VPN** | **Nej** | **Ja**, **Nej** |  |
| **Tjänster** | **ZeroTier** | **ZeroTier**, **Tailscale** | Inaktiverad tills VPN är aktiverat. |
| **Nätverks-ID** (ZeroTier) | tomt | 16-teckens ZeroTier-nätverks-ID | Från din egen ZeroTier-kontroller. |
| **Autentiseringsnyckel** (Tailscale) | tomt | `tskey-auth-…` |  |
| **Värdnamn (valfritt)** (Tailscale) | systemets värdnamn | text | Namnet som visas i Tailscales adminkonsol. |

## Felsökning

| Symptom | Kontrollera |
| --- | --- |
| ZeroTier visar **ACCESS_DENIED** | Auktorisera medlemmen i din ZeroTier-kontroller. |
| Ansluten, men ingen telemetri på markstationen | Målet använder fortfarande LAN-IP. Använd markstationens VPN-IP, och tillåt UDP 14550 och 5600 i dess brandvägg. |
| *Ingen VPN-information tillgänglig* | VPN är inaktiverat eller tjänsten körs inte. Kontrollera **Aktivera VPN** och **Åtgärdsloggarna**. |
| Tailscale-webbinloggningen visar *No Authentication URL* | Använd fliken **Autentiseringsnyckel** i stället. |

Gränssnitten syns på sidan [Nätverk](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/networks/) som `zt…` (ZeroTier) eller `tailscale0`, markerade **VPN**.

Fortfarande problem? Se [VPN ansluten men drönaren kan inte nås](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/
