# VPN anslutet men drönaren nås inte

> Fleet Manager VPN, Tailscale eller ZeroTier visar anslutet men du kan inte pinga drönaren? Kontrollera godkännande, nätverk eller tailnet, internet och markstationens IP.

Både drönaren och din bärbara dator säger att de är på VPN:et, men `ping` till drönarens VPN-adress får tidsgräns, webbgränssnittet går inte att öppna över VPN:et, eller så kommer inte telemetri och video fram.

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| ZeroTier-nätverket visar ACCESS_DENIED, eller ingen IP-adress | Drönaren är inte godkänd i nätverket | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Drönaren är okej, men den bärbara datorn får ingen adress eller fel adress | Den bärbara datorn har anslutit till ett annat nätverk eller tailnet | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale fungerade i veckor, och stannade sedan | Enhetsnyckeln har gått ut | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN:et på drönaren ansluter aldrig ute i fält | Drönaren har inget internet över modemet | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping fungerar, men ingen telemetri eller video | Markstationens mål använder fel IP-adress | [Kontroll 5](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Godkänn drönaren i nätverket

**ZeroTier:**

1. I UAVcast-Pro öppnar du **Virtuellt privat nätverk**. Kontrollera att **Aktivera VPN** är **Ja**, att **Tjänster** är **ZeroTier** och att **Nätverks-ID** är det från din ZeroTier-kontroller.
2. Titta på ditt nätverk under **Anslutna nätverk**. Om statusmärket säger **ACCESS_DENIED** har drönaren anslutit men är inte godkänd.
3. I din ZeroTier-kontroller öppnar du nätverket och godkänner medlemmen med drönarens nod-ID.
4. Tillbaka i UAVcast-Pro väntar du tills nätverket visar status `OK` och en IP-adress. Det är den adress du använder från den bärbara datorn.

I ett privat ZeroTier-nätverk måste varje enhet som ansluter (drönare, bärbar dator, surfplatta) godkännas en gång i kontrollern innan den får en adress. (UAVnet-nätverk är också privata; UAVnet fasas ut, så flytta till Fleet Manager VPN.)

**Tailscale:** drönaren visar **Ansluten** med en **IPv4-adress** (100.x.y.z) när den är med. Om den säger **Inte ansluten** använder du **Webbinloggning → Skapa inloggnings-URL**, eller fliken **Autentiseringsnyckel** med en nyckel från din Tailscale-administrationskonsol.

## Lägg den bärbara datorn på samma nätverk

Båda ändarna måste vara på samma ZeroTier-nätverk eller samma tailnet.

- **ZeroTier**: på den bärbara datorn ansluter du till samma Nätverks-ID och godkänner även den bärbara datorn i din kontroller. På Windows kontrollerar du ZeroTier-ikonen i aktivitetsfältet; på Linux kör du `sudo zerotier-cli listnetworks`. Statusen måste vara `OK`.
- **Tailscale**: en Tailscale-klient är på ett tailnet i taget. Kör `tailscale status` på den bärbara datorn. Drönaren måste finnas i listan. Om inte är den bärbara datorn inloggad på ett annat konto eller tailnet.
- **Fleet Manager VPN**: om drönaren parkopplades med Fleet Manager och VPN, är den på din organisations nätverk och inte på ditt privata Tailscale. Anslut den bärbara datorn med kommandot som Fleet Manager ger under **Nätverk** (`tailscale up --login-server=… --authkey=…`) och kör det **på den bärbara datorn, aldrig på drönaren**. Se [Anslut en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/).

> **Parkoppling kan ersätta drönarens VPN**
>
> När du parkopplar en drönare i Fleet Manager med **Ersätt befintligt VPN med Fleet Managers nätverk**, lämnar drönaren sitt nuvarande Tailscale-nätverk och ansluter till organisationens nätverk. Bärbara datorer på det gamla tailnetet når den inte längre.

## Utgången Tailscale-nyckel

Tailscale-enhetsnycklar går ut. När drönarens nyckel går ut faller den bort från tailnetet tills den loggar in igen. Fältet **Går ut** på sidan **Virtuellt privat nätverk** visar datumet. I Tailscales administrationskonsol kan du stänga av utgången för drönarens nyckel, så att den inte faller bort mitt i ett projekt.

## Drönaren behöver internet först

VPN:et går över drönarens egen internetanslutning. Om modemet saknar internet visar VPN:et som frånkopplat eller får aldrig någon adress. Åtgärda anslutningen först: [Modem anslutet, inget internet](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/).

## Går att nå, men ingen data

Om `ping <drone-vpn-ip>` fungerar:

- **Webbgränssnitt**: öppna `http://<drone-vpn-ip>/`. Live-förhandsvisningen behöver också att port 8889 går att nå över VPN:et.
- **Telemetri och video**: de skickas *från* drönaren *till* adressen under **Markstationer → Mål-IP eller värd**. Det måste vara den bärbara datorns VPN-adress, inte drönarens, och inte den bärbara datorns Wi-Fi-adress. Se sedan [Ingen telemetri](https://docs.uavmatrix.com/sv/troubleshooting/no-telemetry-in-gcs/) eller [Ingen video](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/).
- **Långsam men fungerar**: Tailscale visar vilken **Relä** som används. En anslutning via relä fungerar men lägger till fördröjning. Vissa mobilnät tillåter inte direkta anslutningar, så ett relä kan vara det bästa du får på just den operatören.

## Fortfarande inte nåbar?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **VPN-hanterare** valt och skicka dem till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, tillsammans med utdatan från `zerotier-cli listnetworks` eller `tailscale status` från både drönaren och den bärbara datorn.

Relaterat: [VPN-inställningar](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/) · [Fleet Manager-nätverk](https://docs.uavmatrix.com/sv/fleet-manager/network/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/
