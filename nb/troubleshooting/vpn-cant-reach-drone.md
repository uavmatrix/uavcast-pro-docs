# VPN er tilkoblet, men du når ikke dronen

> Fleet Manager-VPN, Tailscale eller ZeroTier sier tilkoblet, men du får ikke ping til dronen? Sjekk autorisasjon, nettverket eller tailnettet, internett og IP-adressen til bakkestasjonen.

Både dronen og den bærbare datamaskinen din sier at de er på VPN-en, men `ping` til dronens VPN-adresse får tidsavbrudd, nettgrensesnittet åpnes ikke over VPN-en, eller telemetri og video kommer ikke frem.

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| ZeroTier-nettverket viser ACCESS_DENIED, eller ingen IP-adresse | Dronen er ikke autorisert på nettverket | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Dronen er i orden, men den bærbare datamaskinen får ingen adresse eller feil adresse | Den bærbare datamaskinen er koblet til et annet nettverk eller tailnet | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale fungerte i flere uker, og stoppet så | Nøkkelen for enheten er utløpt | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN-en på dronen kobler seg aldri til ute i felten | Dronen har ikke internett over modemet | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping fungerer, men ingen telemetri eller video | Målet for bakkestasjonen bruker feil IP-adresse | [Kontroll 5](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Sjekk 1: Autoriser dronen på nettverket

**ZeroTier:**

1. I UAVcast-Pro åpner du **Virtuelt privat nettverk**. Sjekk at **Aktiver VPN** er **Ja**, at **Tjenester** er **ZeroTier**, og at **Nettverks-ID** er den fra ZeroTier-kontrolleren din.
2. Se på nettverket ditt under **Tilkoblede nettverk**. Hvis statusmerket sier **ACCESS_DENIED**, har dronen blitt med, men er ikke autorisert.
3. I ZeroTier-kontrolleren åpner du nettverket og autoriserer medlemmet med dronens node-ID.
4. Tilbake i UAVcast-Pro venter du til nettverket viser status `OK` og en IP-adresse. Det er adressen du bruker fra den bærbare datamaskinen.

På et privat ZeroTier-nettverk må hver enhet som blir med (drone, bærbar, nettbrett) autoriseres én gang i kontrolleren, før den får en adresse. (UAVnet-nettverk er også private; UAVnet fases ut, så gå over til VPN-en i Fleet Manager.)

**Tailscale:** dronen viser **Tilkoblet** med en **IPv4-adresse** (100.x.y.z) når den er koblet til. Hvis den sier **Ikke tilkoblet**, bruk **Web-innlogging → Lag innloggings-URL**, eller fanen **Autentiseringsnøkkel** med en nøkkel fra Tailscale-administrasjonskonsollen din.

## Sjekk 2: Koble den bærbare datamaskinen til samme nettverk

Begge ender må være på samme ZeroTier-nettverk eller samme tailnet.

- **ZeroTier**: Koble den bærbare datamaskinen til samme nettverks-ID, og autoriser den også i kontrolleren din. På Windows sjekker du ZeroTier-ikonet i systemstatusfeltet. På Linux kjører du `sudo zerotier-cli listnetworks`. Statusen må være `OK`.
- **Tailscale**: En Tailscale-klient er på ett tailnet om gangen. Kjør `tailscale status` på den bærbare datamaskinen. Dronen må stå i listen. Hvis ikke, er den bærbare datamaskinen logget inn med en annen konto eller et annet tailnet.
- **Fleet Manager VPN**: Hvis dronen ble paret med Fleet Manager og VPN, er den på organisasjonens nettverk, ikke din personlige Tailscale. Koble den bærbare datamaskinen til med kommandoen Fleet Manager gir under **Nettverk** (`tailscale up --login-server=… --authkey=…`), og kjør den **på den bærbare datamaskinen, aldri på dronen**. Se [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/).

> **Paring kan erstatte VPN-en til dronen**
>
> Når du parer en drone i Fleet Manager med **Erstatt eksisterende VPN med Fleet Manager-nettverket**, forlater dronen det nåværende Tailscale-nettverket og blir med i organisasjonens nettverk. Bærbare datamaskiner på det gamle tailnettet kan ikke lenger nå den.

## Sjekk 3: Utløpt Tailscale-nøkkel

Tailscale-nøkler for enheter utløper. Når nøkkelen til dronen utløper, faller den av tailnettet til den logger inn igjen. Feltet **Utløper** på siden **Virtuelt privat nettverk** viser datoen. I Tailscale-administrasjonskonsollen kan du slå av utløp av nøkkelen for dronen, slik at den ikke faller av midt i et prosjekt.

## Sjekk 4: Dronen trenger internett først

VPN-en går over dronens egen internettforbindelse. Hvis modemet ikke har internett, viser VPN-en at den er frakoblet, eller den får aldri en adresse. Fiks forbindelsen først: [Modemet har ikke internett](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/).

## Sjekk 5: Kan nås, men ingen data

Hvis `ping <drone-vpn-ip>` fungerer:

- **Nettgrensesnitt**: åpne `http://<drone-vpn-ip>/`. Den direkte forhåndsvisningen trenger også at port 8889 kan nås over VPN-en.
- **Telemetri og video**: dette sendes *fra* dronen *til* adressen under **Bakkestasjoner → Mål-IP eller vert**. Det må være den bærbare datamaskinens VPN-adresse, ikke dronens, og ikke den bærbare datamaskinens Wi-Fi-adresse. Se så [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/) eller [Ingen video i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/).
- **Treg, men den virker**: Tailscale viser **Rele** i bruk. En forbindelse via rele virker, men gir forsinkelse. Noen mobilnett tillater ikke direkte forbindelser, så et rele kan være det beste du får hos den operatøren.

## Fortsatt utilgjengelig?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **VPN-behandler** valgt, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, sammen med utdata fra `zerotier-cli listnetworks` eller `tailscale status` fra både dronen og den bærbare datamaskinen.

Se også: [VPN-innstillinger](https://docs.uavmatrix.com/nb/uavcast-pro/connectivity/vpn/) · [Fleet Manager-nettverket](https://docs.uavmatrix.com/nb/fleet-manager/network/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/
