# VPN

> Sæt din drone og jordstation på et privat netværk med Fleet Manager VPN eller dit eget Tailscale- eller ZeroTier-netværk, så telemetri og video virker over 4G/LTE.

Over 4G/LTE får din drone en adresse fra mobiloperatøren, som din jordstation ikke kan nå. En VPN løser det: Dronen og jordstationen går ind i det samme private netværk og får faste adresser på det, uanset hvor de er, og hvilket netværk de bruger. Åbn **Virtuelt privat netværk** i sidepanelet.

Den hurtigste vej er **Fleet Manager VPN**, som er inkluderet i din UAVcast-Pro-licens. Kører du allerede dit eget Tailscale-tailnet eller ZeroTier-netværk, kan UAVcast-Pro i stedet forbinde til det.

![Siden Virtuelt privat netværk med VPN aktiveret, Tailscale valgt, fanen Fleet Manager, og VPN-oplysninger der viser Ikke forbundet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelt privat netværk med Tailscale valgt på en drone, der endnu ikke er parret eller logget ind.*

## Hvilken skal jeg bruge?

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Konto | Din Fleet Manager-organisation (inkluderet i din licens) | Din egen Tailscale-konto | Dit eget ZeroTier-netværk (selvadministreret) |
| Opsætning på dronen | Et klik under eller efter parring | Log ind med et browserlink eller en auth-nøgle | Indsæt et netværks-ID |
| Jordstationer | Tilsluttes fra Fleet Managers side **Netværk**, streams sat op med stream-bindinger | Tilslut dit tailnet | Tilslut dit netværk |
| Bedst til | De fleste operatører og alle flåder | Teams, der allerede bruger Tailscale | Teams, der allerede bruger ZeroTier |

Dronen kan kun være på ét VPN ad gangen via denne side.

> **UAVnet udfases**
>
> UAVnet, den hostede ZeroTier-controller fra UAVmatrix på uavnet.uavmatrix.com, udfases til fordel for Fleet Manager. Bruger dine droner et UAVnet-netværk, skal du flytte dem til Fleet Manager VPN. Knappen **Åbn UAVNet-controller** på denne side åbner UAVnet.

## Fleet Manager VPN

Fleet Manager VPN er din organisations private netværk, som Fleet Manager kører på Tailscale-klienten. Du behøver ikke en Tailscale-konto.

1. I Fleet Manager åbner du **Netværk** og vælger **Aktivér VPN-netværk**, hvis det ikke er slået til endnu. Se [Netværk og VPN](https://docs.uavmatrix.com/da/fleet-manager/network/).
2. [Par dronen](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/), og lad **Aktivér VPN for denne UAV** være markeret i parringsguiden. En drone, der allerede er parret, forbinder via fanen **Fleet Manager** på denne side (se nedenfor), eller med **Send til drone** på Fleet Managers side **Netværk**.
3. Tilslut hver jordstation til netværket fra Fleet Managers side **Netværk**: [Tilslut en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).
4. Send streams til den med en [stream-binding](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/). Fleet Manager tilføjer destinationen på dronens [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/)-side for dig.

En trin-for-trin-opsætning til flyvning over 4G findes i [Flyv uden for synsvidde over 4G](https://docs.uavmatrix.com/da/guides/bvlos-4g/).

## Tailscale

Brug dette til dit eget tailnet, eller til Fleet Manager VPN på en drone, der allerede er parret. UAVcast-Pro installerer Tailscale. Vælg, hvordan dronen logger ind, på en af de tre faner.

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

**Fleet Manager**

Hvis dronen er [parret med Fleet Manager](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/), og din organisation har VPN slået til, vælger du **Forbind til Fleet Manager VPN**. Forbindelsen kan tage op til 30 sekunder. Status viser derefter **Forbundet til Fleet Manager**.

Ikke parret endnu? Fanen siger **Ikke parret med Fleet Manager** og linker til **Gå til parring med Fleet Manager**.

Installér Tailscale på jordstationen, log ind på det samme tailnet, og brug dens Tailscale-IP (`100.x.y.z`) som destination på Jordstationer.

Når den er forbundet, slår **Slå grænseflade fra** Tailscale-grænsefladen fra uden at logge ud, **Slå grænseflade til** bringer den tilbage, og **Log ud** fjerner enheden fra tailnet.

> **Fleet Manager VPN erstatter dit eget Tailscale-login**
>
> Fleet Manager VPN kører på Tailscale med Fleet Managers egen login-server. Når du forbinder til det, logger dronen ud af dit eget tailnet. Kører din SSH-session over det tailnet, bliver den afbrudt. Gør det fra det lokale netværk.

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

På [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) sætter du **Destinations-IP eller vært** til jordstationens **ZeroTier**-IP. Telemetri og video går nu gennem VPN’et.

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
