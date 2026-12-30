# VPN

> Plaats uw drone en grondstation op één privénetwerk met uw eigen Tailscale- of ZeroTier-netwerk, zodat telemetrie en video werken via 4G/LTE.

Via 4G/LTE krijgt uw drone een adres van de mobiele provider dat uw grondstation niet kan bereiken. Een VPN lost dat op: de drone en het grondstation sluiten aan op hetzelfde privénetwerk en krijgen daarop vaste adressen, waar ze ook zijn en welk netwerk ze ook gebruiken. Open **Virtueel Privénetwerk** in de zijbalk.

UAVcast-Pro voegt de drone toe aan uw eigen **Tailscale**-tailnet of **ZeroTier**-netwerk. Kies het netwerk dat u al gebruikt, of het netwerk dat uw team het makkelijkst kan instellen.

![Pagina Virtueel Privénetwerk met VPN ingeschakeld, Tailscale geselecteerd en VPN Informatie met Niet Verbonden](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtueel Privénetwerk met Tailscale geselecteerd op een drone die nog niet is ingelogd.*

> **Fleet Manager draait niet langer een eigen VPN**
>
> Fleet Manager toont uw drones op de live kaart en bedient ze via de eigen versleutelde verbinding van elke drone, zonder VPN die u moet instellen. Een VPN op deze pagina is alleen bedoeld om telemetrie en video rechtstreeks naar een grondstation te sturen, zoals QGroundControl of Mission Planner. Om een gekoppelde drone vanaf een grondstation te vliegen, zie [Een grondstation verbinden met Fleet Manager](https://docs.uavmatrix.com/nl/fleet-manager/connect-gcs/).

## Welke moet ik gebruiken?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Account | Uw eigen Tailscale-account | Uw eigen ZeroTier-netwerk (zelf beheerd) |
| Instellen op de drone | Inloggen met een browserlink of een authenticatiesleutel | Een netwerk-ID plakken |
| Grondstations | Aansluiten op uw tailnet | Aansluiten op uw netwerk |
| Het beste voor | Teams die al Tailscale gebruiken | Teams die al ZeroTier gebruiken |

De drone kan via deze pagina op één VPN tegelijk zitten.

> **UAVnet wordt uitgefaseerd**
>
> UAVnet, de gehoste ZeroTier-controller van UAVmatrix op uavnet.uavmatrix.com, wordt uitgefaseerd. Als uw drones een UAVnet-netwerk gebruiken, verplaats ze dan naar uw eigen Tailscale- of ZeroTier-netwerk. De knop **Open UAVNet Controller** op deze pagina opent UAVnet.

## Tailscale

UAVcast-Pro installeert Tailscale. Kies op een van de twee tabbladen hoe de drone inlogt.

**Web Login**

1. Zet **VPN Inschakelen** op **Ja** en kies **Tailscale** bij **Diensten**.
2. Selecteer op **Web Login** **Login-URL genereren** en daarna **Authenticeer dit apparaat**.
3. Log in op Tailscale in het nieuwe tabblad en keur het apparaat goed.
4. Terug in UAVcast-Pro verandert de status naar **Verbonden** en worden **IPv4 Adres**, **Hostnaam** en **Tailnet** getoond.

**Authenticatiesleutel**

1. Genereer in de [Tailscale-beheerconsole](https://login.tailscale.com/admin/settings/keys) een authenticatiesleutel. Maak die vooraf goedgekeurd; maak hem herbruikbaar als u meerdere drones instelt.
2. Kies in UAVcast-Pro **Tailscale**, open **Authenticatiesleutel**, plak de sleutel (`tskey-auth-…`) en stel optioneel **Hostnaam (Optioneel)** in.
3. Selecteer **Verbind met Authenticatiesleutel**.

Gebruik dit voor drones waar geen browser bij is, of om veel drones op dezelfde manier in te stellen.

Installeer Tailscale op het grondstation, log in op hetzelfde tailnet en gebruik het Tailscale-IP-adres (`100.x.y.z`) als bestemming op Grondcontrolestations.

Wanneer verbonden, zet **Interface Uit** de Tailscale-interface uit zonder uit te loggen, zet **Interface Aan** hem weer aan, en verwijdert **Uitloggen** het apparaat uit het tailnet.

## ZeroTier

Gebruik dit als u een eigen ZeroTier-netwerk beheert, bijvoorbeeld in ZeroTier Central of op uw eigen controller.

### De drone verbinden

1. Ga in UAVcast-Pro naar **Virtueel Privénetwerk**.
2. Zet **VPN Inschakelen** op **Ja**.
3. Kies bij **Diensten** **ZeroTier**.
4. Plak uw netwerk-ID van 16 tekens in **Netwerk ID** en selecteer **Verbinden met Netwerk**.
5. Autoriseer de drone in uw ZeroTier-controller als het netwerk privé is. Het paneel **ZeroTier Netwerk** toont dan **Verbonden** en het **Apparaat IP**.

**TOEGANG_GEWEIGERD** betekent dat het apparaat nog niet is geautoriseerd.

### Het grondstation verbinden

1. Installeer [ZeroTier One](https://www.zerotier.com/download/) op de computer van het grondstation.
2. Verbind met hetzelfde netwerk-ID: op Windows en macOS via het ZeroTier-pictogram in de systeemvak of menubalk (**Join New Network**); op Linux met `sudo zerotier-cli join <network-id>`.
3. Autoriseer het in uw controller en noteer het IP-adres dat het krijgt.

Stel op [Grondcontrolestations](https://docs.uavmatrix.com/nl/uavcast-pro/ground-stations/) de **Bestemmings-IP of Host** in op het **ZeroTier**-IP van het grondstation. Telemetrie en video gaan nu via de VPN.

> **Wisselen tussen Wi-Fi en 4G**
>
> ZeroTier en Tailscale volgen het best beschikbare netwerk. U kunt op het veld beginnen op Wi-Fi, en de verbinding schakelt over naar het modem zodra het Wi-Fi-bereik wegvalt, zonder dat een adres verandert.

## Overzicht van instellingen

| Instelling | Standaard | Waarden | Opmerkingen |
| --- | --- | --- | --- |
| **VPN Inschakelen** | **Nee** | **Ja**, **Nee** |  |
| **Diensten** | **ZeroTier** | **ZeroTier**, **Tailscale** | Uitgeschakeld totdat VPN is ingeschakeld. |
| **Netwerk ID** (ZeroTier) | leeg | 16-tekens ZeroTier-netwerk-ID | Van uw eigen ZeroTier-controller. |
| **Authenticatiesleutel** (Tailscale) | leeg | `tskey-auth-…` |  |
| **Hostnaam (Optioneel)** (Tailscale) | systeemhostnaam | tekst | Naam die in de Tailscale-beheerconsole wordt getoond. |

## Probleemoplossing

| Symptoom | Controleer |
| --- | --- |
| ZeroTier toont **TOEGANG_GEWEIGERD** | Autoriseer het apparaat in uw ZeroTier-controller. |
| Verbonden, maar geen telemetrie op het grondstation | De bestemming gebruikt nog het LAN-IP. Gebruik het VPN-IP van het grondstation en sta UDP 14550 en 5600 toe in de firewall. |
| *Geen VPN-informatie beschikbaar* | VPN is uitgeschakeld of de dienst draait niet. Controleer **VPN Inschakelen** en het **Actielogboek**. |
| Tailscale-webinlog toont *Geen authenticatie-URL* | Gebruik in plaats daarvan het tabblad **Authenticatiesleutel**. |

De interfaces verschijnen op de pagina [Netwerken](https://docs.uavmatrix.com/nl/uavcast-pro/connectivity/networks/) als `zt…` (ZeroTier) of `tailscale0`, gemarkeerd met **VPN**.

Nog steeds vast? Zie [VPN verbonden maar de drone is niet bereikbaar](https://docs.uavmatrix.com/nl/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/nl/uavcast-pro/connectivity/vpn/
