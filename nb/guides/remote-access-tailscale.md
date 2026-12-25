# Fjerntilgang med Tailscale

> Nå dronen over LTE med Tailscale og UAVcast-Pro, uten portvideresending: logg inn med URL eller autentiseringsnøkkel, legg til den bærbare PC-en som GCS og slå av utløp av nøkler.

Tailscale er en VPN basert på WireGuard. Hvis teamet ditt allerede bruker den, er den raskeste måten å nå en drone over 4G: dronen og den bærbare PC-en blir med i samme tailnet og snakker med hverandre på adressene sine `100.x.y.z`.

Har du ikke et tailnet? VPN-en fra Fleet Manager, som følger med lisensen din, gjør det samme uten Tailscale-konto. Se [Fly utenfor synsrekkevidde over 4G](https://docs.uavmatrix.com/nb/guides/bvlos-4g/) og [Legg inn en flåte i Fleet Manager](https://docs.uavmatrix.com/nb/guides/fleet-onboarding/).

**Du trenger:** UAVcast-Pro med internett på dronen (Wi-Fi eller modem), en Tailscale-konto og Tailscale-klienten på den bærbare PC-en.

## 1. Logg dronen inn i Tailscale

1. I UAVcast-Pro åpner du **Virtuelt privat nettverk**.

2. Sett **Aktiver VPN** til **Ja**, og **Tjenester** til **Tailscale**.

3. Velg hvordan du vil logge inn:

   - **Web-innlogging**: trykk på **Lag innloggings-URL**, og deretter på **Autentiser denne enheten**, og logg inn med Tailscale-kontoen din på siden som åpnes.
   - **Autentiseringsnøkkel**: lag en autentiseringsnøkkel i Tailscale-administrasjonskonsollen, lim den inn i **Autentiseringsnøkkel**, sett eventuelt **Vertsnavn (valgfritt)**, og trykk på **Koble til med autentiseringsnøkkel**. Bruk dette når du setter opp droner for noen andre, eller mange på én gang.

4. Vent til **Tilkoblet** vises. Noter **IPv4-adresse** (100.x.y.z).

![Siden Virtuelt privat nettverk med Aktiver VPN satt til Ja, Tjenester Tailscale, fanene Fleet Manager, Web-innlogging og Autentiseringsnøkkel, og VPN-informasjon som viser Ikke tilkoblet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelt privat nettverk med Tjenester satt til Tailscale, før dronen er logget inn (Ikke tilkoblet). Etter innlogging viser VPN-informasjon detaljene for forbindelsen.*

> **Slå av utløp av nøkler for droner**
>
> Tailscale-enhetsnøkler utløper, og en drone med en utløpt nøkkel faller ut av tailnettet til noen logger den inn igjen. Feltet **Utløper** viser når. I Tailscale-administrasjonskonsollen slår du av utløp av nøkler for droner du tar i bruk.

## 2. Sett den bærbare PC-en i samme tailnet

Installer Tailscale på den bærbare PC-en og logg inn med samme konto eller tailnet. Kjør `tailscale status`: dronen må stå i listen. Deretter:

```bash
ping <drone tailscale ip>
```

Åpne dronens nettgrensesnitt på `http://<drone tailscale ip>/`.

## 3. Send telemetri og video til den bærbare PC-en

1. I UAVcast-Pro går du til **Bakkestasjoner** og trykker på **Legg til mål**.
2. I **Mål-IP eller vert** skriver du inn **den bærbare PC-ens** Tailscale-IPv4-adresse (kjør `tailscale ip -4` på den bærbare PC-en).
3. Slå på **Aktiver telemetri** og **Aktiver video**.
4. Tillat innkommende UDP 14550 og 5600 i brannmuren på den bærbare PC-en. Windows behandler ofte Tailscale-adapteren som et offentlig nettverk.

Åpne QGroundControl eller Mission Planner. Telemetri kommer på UDP 14550 og video på UDP 5600.

## 4. Sjekk forbindelseskvaliteten

Feltet **Rele** på siden **Virtuelt privat nettverk** viser om trafikken går gjennom et Tailscale-rele. En forbindelse via rele fungerer, men gir mer forsinkelse. Noen mobiloperatører tillater ikke direkte forbindelser, så test med operatøren du flyr med.

## Feilsøking

- Kan ikke pinge dronen: [VPN tilkoblet, men kan ikke nå dronen](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/)
- Ping fungerer, ingen telemetri: [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/)
- Hvis dronen senere blir paret med Fleet Manager, og du velger **Erstatt eksisterende VPN med Fleet Manager-nettverket**, forlater den tailnettet ditt og blir med i nettverket til organisasjonen.

Source: https://docs.uavmatrix.com/nb/guides/remote-access-tailscale/
