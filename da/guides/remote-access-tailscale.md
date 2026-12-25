# Fjernadgang med Tailscale

> Nå din drone over LTE med Tailscale og UAVcast-Pro, uden portvideresendelse: log ind med URL eller auth-nøgle, tilføj laptoppen som jordstation og slå nøgleudløb fra.

Tailscale er et VPN baseret på WireGuard. Hvis dit team allerede bruger det, er det den hurtigste måde at nå en drone over 4G på: dronen og din laptop kommer på samme tailnet og taler med hinanden via deres `100.x.y.z`-adresser.

Har du ikke et tailnet? Fleet Manager-VPN’et, der er inkluderet i din licens, gør det samme uden en Tailscale-konto. Se [Flyv uden for synsvidde over 4G](https://docs.uavmatrix.com/da/guides/bvlos-4g/) og [Onboarding af en flåde](https://docs.uavmatrix.com/da/guides/fleet-onboarding/).

**Du skal bruge:** UAVcast-Pro med internet på dronen (Wi-Fi eller modem), en Tailscale-konto og Tailscale-klienten på din laptop.

## 1. Log dronen ind på Tailscale

1. I UAVcast-Pro skal du åbne **Virtuelt privat netværk**.

2. Sæt **Aktivér VPN** til **Ja** og **Tjenester** til **Tailscale**.

3. Vælg, hvordan du vil logge ind:

   - **Weblogin**: Tryk på **Generér login-URL**, og klik derefter på **Godkend denne enhed**. Log ind med din Tailscale-konto på siden, der åbner.
   - **Auth-nøgle**: Opret en auth-nøgle i admin-konsollen i Tailscale, indsæt den i **Auth-nøgle**, angiv evt. **Værtsnavn (valgfrit)**, og tryk på **Forbind med auth-nøgle**. Brug denne metode, når du opsætter droner til andre eller mange på én gang.

4. Vent på **Forbundet**. Notér **IPv4-adresse** (100.x.y.z).

![Siden Virtuelt privat netværk med Aktivér VPN sat til Ja, Tjenester sat til Tailscale, fanerne Fleet Manager, Weblogin og Auth-nøgle, og VPN-oplysninger der viser Ikke forbundet](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuelt privat netværk med Tjenester sat til Tailscale, før dronen er logget ind (Ikke forbundet). Efter login viser VPN-oplysninger forbindelsesdetaljerne.*

> **Slå nøgleudløb fra for droner**
>
> Tailscale-enhedsnøgler udløber, og en drone med en udløbet nøgle falder ud af tailnet, indtil nogen logger den ind igen. Feltet **Udløber** viser, hvornår. Slå nøgleudløb fra for de droner, du sætter i drift, i admin-konsollen i Tailscale.

## 2. Sæt laptoppen på samme tailnet

Installér Tailscale på laptoppen, og log ind med samme konto eller tailnet. Kør `tailscale status`: dronen skal stå på listen. Derefter:

```bash
ping <drone tailscale ip>
```

Åbn dronens webgrænseflade på `http://<drone tailscale ip>/`.

## 3. Send telemetri og video til laptoppen

1. I UAVcast-Pro går du til **Jordstationer** og trykker på **Tilføj destination**.
2. I **Destinations-IP eller vært** indtaster du **laptoppens** Tailscale-IPv4-adresse (kør `tailscale ip -4` på laptoppen).
3. Slå **Aktivér telemetri** og **Aktivér video** til.
4. Tillad indgående UDP 14550 og 5600 i firewallen på laptoppen. Windows behandler ofte Tailscale-adapteren som et offentligt netværk.

Åbn QGroundControl eller Mission Planner. Telemetri kommer ind på UDP 14550, og video kommer ind på UDP 5600.

## 4. Tjek forbindelseskvaliteten

Feltet **Relæ** på siden **Virtuelt privat netværk** viser, om trafikken går gennem et Tailscale-relæ. En forbindelse via relæ virker, men giver forsinkelse. Nogle mobiloperatører tillader ikke direkte forbindelser, så test på den operatør, du flyver med.

## Fejlfinding

- Ping til dronen virker ikke: [VPN er forbundet, men dronen kan ikke nås](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/)
- Ping virker, men ingen telemetri: [Ingen telemetri i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/)
- Hvis dronen senere parres med Fleet Manager, og du vælger **Erstat eksisterende VPN med Fleet Manager-netværket**, forlader den dit tailnet og kommer på organisationens netværk.

Source: https://docs.uavmatrix.com/da/guides/remote-access-tailscale/
