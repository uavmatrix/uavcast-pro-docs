# VPN forbundet, men kan ikke nå dronen

> Fleet Manager-VPN, Tailscale eller ZeroTier siger forbundet, men du kan ikke pinge dronen? Tjek godkendelse, netværk eller tailnet, internet og jordstationens IP.

Både dronen og din laptop siger, at de er på VPN'et, men `ping` til dronens VPN-adresse time out, webgrænsefladen åbner ikke over VPN'et, eller telemetri og video kommer ikke frem.

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| ZeroTier-netværket viser ACCESS_DENIED, eller ingen IP-adresse | Dronen er ikke godkendt på netværket | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Dronen er fin, men laptoppen får ingen adresse eller en forkert | Laptoppen er sluttet til et andet netværk eller tailnet | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale virkede i flere uger og stoppede så | Enhedsnøglen er udløbet | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN’et på dronen forbinder aldrig i felten | Dronen har intet internet over modemmet | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping virker, men ingen telemetri eller video | Jordstationens destination bruger den forkerte IP | [Tjek 5](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Tjek 1: Godkend dronen på netværket

**ZeroTier:**

1. I UAVcast-Pro åbner du **Virtuelt privat netværk**. Tjek, at **Aktivér VPN** er **Ja**, at **Tjenester** er **ZeroTier**, og at **Netværks-ID** er det fra din ZeroTier-controller.
2. Kig på dit netværk under **Forbundne netværk**. Står statusmærket på **ACCESS_DENIED**, er dronen kommet med, men er ikke godkendt.
3. I din ZeroTier-controller åbner du netværket og godkender medlemmet med dronens node-ID.
4. Tilbage i UAVcast-Pro venter du, til netværket viser status `OK` og en IP-adresse. Det er den adresse, du bruger fra laptoppen.

På et privat ZeroTier-netværk skal hver enhed, der tilslutter sig (drone, laptop, tablet), godkendes én gang i controlleren, før den får en adresse. (UAVnet-netværk er også private; UAVnet udfases, så flyt til Fleet Manager-VPN'et.)

**Tailscale:** Dronen viser **Forbundet** med en **IPv4-adresse** (100.x.y.z), når den er med. Står der **Ikke forbundet**, så brug **Weblogin → Generér login-URL**, eller fanen **Auth-nøgle** med en nøgle fra din Tailscale-adminkonsol.

## Tjek 2: Sæt laptoppen på samme netværk

Begge ender skal være på samme ZeroTier-netværk eller samme tailnet.

- **ZeroTier**: På laptoppen tilslutter du det samme Netværks-ID, og godkender også laptoppen i din controller. På Windows tjekker du ZeroTier-ikonet i systembakken; på Linux kører du `sudo zerotier-cli listnetworks`. Status skal være `OK`.
- **Tailscale**: En Tailscale-klient er på ét tailnet ad gangen. På laptoppen kører du `tailscale status`. Dronen skal stå på listen. Hvis ikke, er laptoppen logget ind på en anden konto eller et andet tailnet.
- **Fleet Manager-VPN**: Er dronen parret med Fleet Manager og VPN, er den på din organisations netværk, ikke på dit personlige Tailscale. Tilslut laptoppen med den kommando, Fleet Manager giver under **Netværk** (`tailscale up --login-server=… --authkey=…`), og kør den **på laptoppen, aldrig på dronen**. Se [Tilslut en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).

> **Parring kan erstatte dronens VPN**
>
> Parrer du en drone i Fleet Manager med **Erstat eksisterende VPN med Fleet Manager-netværket**, forlader dronen sit nuværende Tailscale-netværk og tilslutter sig organisationens netværk. Laptops på det gamle tailnet kan ikke længere nå den.

## Tjek 3: Udløbet Tailscale-nøgle

Tailscale-enhedsnøgler udløber. Når dronens nøgle udløber, falder den af tailnet, indtil den logger ind igen. Feltet **Udløber** på siden **Virtuelt privat netværk** viser datoen. I Tailscale-adminkonsollen kan du slå nøgleudløb fra for dronen, så den ikke falder af midt i et projekt.

## Tjek 4: Dronen skal have internet først

VPN'et kører over dronens egen internetforbindelse. Har modemmet intet internet, viser VPN'et som afbrudt, eller får aldrig en adresse. Ret forbindelsen først: [4G-modem tilsluttet, men intet internet](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/).

## Tjek 5: Kan nås, men ingen data

Virker `ping <drone-vpn-ip>`:

- **Webgrænseflade**: Åbn `http://<drone-vpn-ip>/`. Live-forhåndsvisningen kræver også, at port 8889 kan nås over VPN'et.
- **Telemetri og video**: Disse sendes *fra* dronen *til* adressen under **Jordstationer → Destinations-IP eller vært**. Det skal være laptoppens VPN-adresse, ikke dronens og ikke laptoppens Wi-Fi-adresse. Se derefter [Ingen telemetri](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/) eller [Ingen video](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/).
- **Langsom, men virker**: Tailscale viser, at **Relæ** bruges. En forbindelse via relæ virker, men giver forsinkelse. Nogle mobilnet tillader ikke direkte forbindelser, så et relæ er måske det bedste, du kan få hos det teleselskab.

## Stadig ikke nået?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **VPN-manager** valgt, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med outputtet af `zerotier-cli listnetworks` eller `tailscale status` fra både dronen og laptoppen.

Relateret: [VPN-indstillinger](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/) · [Fleet Manager-netværk](https://docs.uavmatrix.com/da/fleet-manager/network/)

Source: https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/
