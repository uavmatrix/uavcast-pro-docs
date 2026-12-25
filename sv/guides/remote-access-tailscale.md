# Fjärråtkomst med Tailscale

> Nå din drönare över LTE med Tailscale och UAVcast-Pro, utan portvidarebefordran: logga in med webbadress eller autentiseringsnyckel, lägg till datorn som GCS och stoppa nyckelutgång.

Tailscale är ett VPN baserat på WireGuard. Om ditt team redan använder det är det snabbaste sättet att nå en drönare över 4G: drönaren och din bärbara dator ansluter till samma tailnet och pratar med varandra på sina `100.x.y.z`-adresser.

Har du inget tailnet? Fleet Manager-VPN:et, som ingår i din licens, gör samma sak utan Tailscale-konto. Se [Flyg bortom synhåll över 4G](https://docs.uavmatrix.com/sv/guides/bvlos-4g/) och [Lägg till en flotta](https://docs.uavmatrix.com/sv/guides/fleet-onboarding/).

**Du behöver:** UAVcast-Pro med internet på drönaren (Wi-Fi eller modem), ett Tailscale-konto och Tailscale-klienten på din bärbara dator.

## 1. Logga in drönaren i Tailscale

1. I UAVcast-Pro öppnar du **Virtuellt privat nätverk**.

2. Ställ in **Aktivera VPN** på **Ja** och **Tjänster** på **Tailscale**.

3. Välj hur du loggar in:

   - **Webbinloggning**: klicka på **Skapa inloggnings-URL** och sedan på **Autentisera den här enheten**, och logga in med ditt Tailscale-konto på sidan som öppnas.
   - **Autentiseringsnyckel**: skapa en autentiseringsnyckel i Tailscales adminkonsol, klistra in den i **Autentiseringsnyckel**, ange eventuellt **Värdnamn (valfritt)** och klicka på **Anslut med autentiseringsnyckel**. Använd detta när du ställer in drönare åt någon annan, eller många på en gång.

4. Vänta tills **Ansluten** visas. Notera **IPv4-adress** (100.x.y.z).

![Sidan Virtuellt privat nätverk med Aktivera VPN Ja, Tjänster Tailscale, flikarna Fleet Manager, Webbinloggning och Autentiseringsnyckel, och VPN-information som visar Inte ansluten](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuellt privat nätverk med Tjänster inställd på Tailscale, innan drönaren har loggats in (Inte ansluten). Efter inloggningen visar VPN-information anslutningsdetaljerna.*

> **Stäng av nyckelutgång för drönare**
>
> Tailscale-enhetsnycklar går ut, och en drönare med en utgången nyckel faller ut ur tailnet tills någon loggar in den igen. Fältet **Går ut** visar när. Inaktivera nyckelutgång för de drönare du driftsätter i Tailscales adminkonsol.

## 2. Lägg den bärbara datorn på samma tailnet

Installera Tailscale på den bärbara datorn och logga in med samma konto eller tailnet. Kör `tailscale status`: drönaren måste finnas i listan. Kör sedan:

```bash
ping <drone tailscale ip>
```

Öppna drönarens webbgränssnitt på `http://<drone tailscale ip>/`.

## 3. Skicka telemetri och video till den bärbara datorn

1. I UAVcast-Pro går du till **Markstationer** och klickar på **Lägg till mål**.
2. I **Mål-IP eller värd** anger du **den bärbara datorns** Tailscale-IPv4-adress (kör `tailscale ip -4` på den bärbara datorn).
3. Slå på **Aktivera telemetri** och **Aktivera video**.
4. Tillåt inkommande UDP 14550 och 5600 i den bärbara datorns brandvägg. Windows behandlar ofta Tailscale-adaptern som ett publikt nätverk.

Öppna QGroundControl eller Mission Planner. Telemetrin kommer in på UDP 14550 och videon på UDP 5600.

## 4. Kontrollera anslutningens kvalitet

Fältet **Relä** på sidan **Virtuellt privat nätverk** visar om trafiken går genom ett Tailscale-relä. En väg via relä fungerar men lägger till fördröjning. Vissa mobiloperatörer tillåter inte direkta anslutningar, så testa med den operatör du flyger med.

## Felsökning

- Kan inte pinga drönaren: [VPN är anslutet men kan inte nå drönaren](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/)
- Ping fungerar men ingen telemetri: [Ingen telemetri i markstationen](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/)
- Om drönaren senare parkopplas med Fleet Manager och du väljer **Ersätt befintligt VPN med Fleet Managers nätverk**, lämnar den ditt tailnet och ansluter till organisationens nätverk.

Source: https://docs.uavmatrix.com/sv/guides/remote-access-tailscale/
