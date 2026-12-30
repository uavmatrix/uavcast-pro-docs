# VPN

> Sæt din drone og jordstation på et privat netværk med dit eget Tailscale- eller ZeroTier-netværk, så telemetri og video virker over 4G/LTE.

Over 4G/LTE får din drone en adresse fra mobiloperatøren, som din jordstation ikke kan nå. En VPN løser det: Dronen og jordstationen går ind i det samme private netværk og får faste adresser på det, uanset hvor de er, og hvilket netværk de bruger. Åbn **Virtuelt privat netværk** i sidepanelet.

UAVcast-Pro forbinder dronen til dit eget **Tailscale**-tailnet eller **ZeroTier**-netværk. Vælg det, du allerede bruger, eller det, der er nemmest at opsætte for dit team.

![Siden Virtuelt privat netværk med VPN aktiveret, Tailscale valgt, og VPN-oplysninger der viser Ikke forbundet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelt privat netværk med Tailscale valgt på en drone, der endnu ikke er logget ind.*

> **Fleet Manager kører ikke længere sin egen VPN**
>
> Fleet Manager viser dine droner på det live kort og styrer dem over hver drones egen krypterede forbindelse, uden noget VPN at opsætte. En VPN på denne side er kun til at sende telemetri og video direkte til en jordstation som QGroundControl eller Mission Planner. For at flyve en parret drone fra en jordstation, se [Forbind en jordstation til Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).

## Hvilken skal jeg bruge?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Konto | Din egen Tailscale-konto | Dit eget ZeroTier-netværk (selvadministreret) |
| Opsætning på dronen | Log ind med et browserlink eller en auth-nøgle | Indsæt et netværks-ID |
| Jordstationer | Tilslut dit tailnet | Tilslut dit netværk |
| Bedst til | Teams, der allerede bruger Tailscale | Teams, der allerede bruger ZeroTier |

Dronen kan kun være på ét VPN ad gangen via denne side.

> **UAVnet udfases**
>
> UAVnet, den hostede ZeroTier-controller fra UAVmatrix på uavnet.uavmatrix.com, udfases. Bruger dine droner et UAVnet-netværk, skal du flytte dem til dit eget Tailscale- eller ZeroTier-netværk. Knappen **Åbn UAVNet-controller** på denne side åbner UAVnet.

## Tailscale

UAVcast-Pro installerer Tailscale. Vælg, hvordan dronen logger ind, på en af de to faner.

**Weblogin**

1. Sæt **Aktivér VPN** til **Ja**, og vælg **Tailscale** under **Tjenester**.
2. Under **Weblogin** vælger du **Generér login-URL** og derefter **Godkend denne enhed**.
3. Log ind på Tailscale i den nye fane, og godkend enheden.
4. Tilbage i UAVcast-Pro skifter status til **Forbundet**, og den viser **IPv4-adresse**, **Værtsnavn** og **Tailnet**.

**Auth-nøgle**

1. I [Tailscale-administrationskonsollen](https://login.tailscale.com/admin/settings/keys) genererer du en auth-nøgle. Gør den forhåndsgodkendt, og gør den genbrugelig, hvis du opsætter flere droner.
2. I UAVcast-Pro vælger du **Tailscale**, åbner **Auth-nøgle**, indsætter nøglen (`tskey-auth-…`) og sætter evt. **Værtsnavn (valgfrit)**.
3. Vælg **Forbind med auth-nøgle**.

Brug dette til droner uden en browser ved hånden, eller når du opsætter mange droner ens.

Installér Tailscale på jordstationen, log ind på det samme tailnet, og brug dens Tailscale-IP (`100.x.y.z`) som destination på Ground Control Stations.

Når den er forbundet, slår **Slå grænseflade fra** Tailscale-grænsefladen fra uden at logge ud, **Slå grænseflade til** bringer den tilbage, og **Log ud** fjerner enheden fra tailnet.

## ZeroTier

Brug dette, hvis du kører dit eget ZeroTier-netværk, for eksempel i ZeroTier Central eller på din egen controller.

### Tilslut dronen

1. I UAVcast-Pro går du til **Virtuelt privat netværk**.
2. Sæt **Aktivér VPN** til **Ja**.
3. Under **Tjenester** vælger du **ZeroTier**.
4. Indsæt dit 16-tegns netværks-ID i **Netværks-ID**, og vælg **Tilslut netværk**.
5. Godkend dronen i din ZeroTier-controller, hvis netværket er privat. Panelet **ZeroTier-netværk** viser derefter **Forbundet** og **Enheds-IP**.

**ACCESS_DENIED** betyder, at medlemmet endnu ikke er godkendt.

### Tilslut jordstationen

1. Installér [ZeroTier One](https://www.zerotier.com/download/) på jordstationens computer.
2. Tilslut det samme netværks-ID: På Windows og macOS fra ZeroTier-ikonet i statusfeltet eller menulinjen (**Join New Network**); på Linux med `sudo zerotier-cli join <network-id>`.
3. Godkend den i din controller, og notér den IP-adresse, den får.

På [Ground Control Stations](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) sætter du **Destinations-IP eller vært** til jordstationens **ZeroTier**-IP. Telemetri og video går nu gennem VPN’et.

> **Skift mellem Wi-Fi og 4G**
>
> ZeroTier og Tailscale følger det bedste tilgængelige netværk. Du kan starte på Wi-Fi ude på marken, og forbindelsen flytter sig til modemmet, når Wi-Fi går uden for rækkevidde, uden at nogen adresse ændres.

## Oversigt over indstillinger

| Indstilling | Standard | Værdier | Bemærkninger |
| --- | --- | --- | --- |
| **Aktivér VPN** | **Nej** | **Ja**, **Nej** |  |
| **Tjenester** | **ZeroTier** | **ZeroTier**, **Tailscale** | Deaktiveret, indtil VPN er aktiveret. |
| **Netværks-ID** (ZeroTier) | tom | 16-tegns ZeroTier-netværks-ID | Fra din egen ZeroTier-controller. |
| **Auth-nøgle** (Tailscale) | tom | `tskey-auth-…` |  |
| **Værtsnavn (valgfrit)** (Tailscale) | systemets værtsnavn | tekst | Navnet, der vises i Tailscale-administrationskonsollen. |

## Fejlfinding

| Symptom | Tjek |
| --- | --- |
| ZeroTier viser **ACCESS_DENIED** | Godkend medlemmet i din ZeroTier-controller. |
| Forbundet, men ingen telemetri på jordstationen | Destinationen bruger stadig LAN-IP’en. Brug jordstationens VPN-IP, og tillad UDP 14550 og 5600 i dens firewall. |
| *Ingen VPN-oplysninger tilgængelige* | VPN er deaktiveret, eller tjenesten kører ikke. Tjek **Aktivér VPN** og **Handlingslogfiler**. |
| Tailscale-weblogin viser *Ingen godkendelses-URL* | Brug fanen **Auth-nøgle** i stedet. |

Grænsefladerne vises på siden [Netværk](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/networks/) som `zt…` (ZeroTier) eller `tailscale0`, markeret **VPN**.

Stadig fast? Se [VPN forbundet, men dronen kan ikke nås](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/
