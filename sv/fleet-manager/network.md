# Nätverk och VPN

> Aktivera din organisations privata WireGuard-VPN i Fleet Manager, anslut drönare och markstationsdatorer och hantera tabellen över enheter.

Varje organisation kan ha ett eget privat VPN: ett WireGuard-meshnätverk mellan dina drönare och dina markstationer, drivet av Fleet Manager. I det får varje enhet en fast adress `100.x.y.z` och kan nå de andra direkt, oavsett om den är på 4G, Wi-Fi eller satellit, utan portvidarebefordran eller publika IP-adresser.

Fleet Manager använder det här nätverket för att dirigera [strömbindningar](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/): video och MAVLink från en drönare till de bärbara datorer där piloterna kör QGroundControl eller Mission Planner.

Allt detta finns under **Nätverk** (sidofältet **Flotthantering → Nätverk**).

## När behöver jag VPN?

VPN är **valfritt**: Fleet Manager visar drönare på kartan, och styr dem, utan det, över drönarens egna krypterade anslutning. Slå på det när du vill att strömmarna ska nå markstationerna.

| VPN rekommenderas | VPN krävs inte |
| --- | --- |
| Drönare och markstation på olika nätverk (4G, avlägsna platser) | Drönare och markstation på samma lokala Wi-Fi |
| Du vill ha direkt video- och telemetriströmning | Du använder en direkt USB- eller seriell telemetrilänk |
| Du behöver krypterade länkar mellan platser | Du testar i en kontrollerad miljö |
| Du verkar på flera platser |  |

## Aktivera VPN

Endast ägare och admins.

1. Öppna **Nätverk**. Om VPN är avstängt visar sidan **Aktivera VPN-nätverk** med vad du får: säkra WireGuard-baserade anslutningar, video- och telemetriströmning med låg latens, och att det fungerar på alla nätverk.
2. Välj **Aktivera VPN-nätverk**.

![Nätverkssidan innan VPN är aktiverat, med kortet Aktivera VPN-nätverk för en organisation utan VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Nätverkssidan innan VPN är aktiverat, med de tre fördelarna och knappen Aktivera VPN-nätverk.*

När VPN är på visar sidan fyra räknare (**Enheter totalt**, **Online**, **Drönare**, **Markstationer**) och tre flikar: **Enheter**, **Strömbindningar** och **Inställningar**.

![Nätverkssidans flik Enheter med statusräknare och en tabell över anslutna enheter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Nätverk → Enheter för en stor operatör: Enheter totalt 51, Online 39, Drönare 44, Markstationer 7, och tabellen Anslutna enheter.*

## Lägg drönare på VPN:et

Drönare behöver aldrig ett manuellt kommando. Det finns två sätt:

- **Vid parkoppling.** Om VPN är aktiverat innan du parkopplar ansluter steget **VPN-anslutning** i guiden drönaren till VPN:et. Se [Parkoppla din första drönare](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/).
- **Skicka till drönaren.** För drönare som parkopplades innan VPN aktiverades listar kortet **Skicka till drönaren** på fliken **Enheter** varje drönare som inte finns på ditt nätverk. Välj **Anslut** bredvid en drönare för att skicka VPN-inställningarna till den. Drönaren måste vara online.

Om en drönare redan är på ett annat Tailscale-nätverk har den ett märke **Befintligt VPN**. **Anslut** ber då om bekräftelse (**Befintlig VPN-anslutning upptäckt**) och **Ersätt och anslut** flyttar den till din organisations nätverk.

Drönaren visas under **Anslutna enheter** med typen **UAV** och sin VPN-adress, och drönarsidan får knappen **Öppna via VPN**.

## Lägg markstationer på VPN:et

Markstationer ansluter sig med ett Tailscale-kommando från **Anslut en enhet**. Följ [Anslut en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/).

## Anslutna enheter

Tabellen listar alla enheter på nätverket:

| Kolumn | Visar |
| --- | --- |
| **Status** | Online eller offline på VPN:et |
| **Enhet** | Namn och värdnamn |
| **Typ** | **UAV**, **GCS** eller **Okänd**. Okända enheter har knappen **Konfigurera**. |
| **IP-adress** | Enhetens VPN-adress (`100.x.y.z`) |
| **Senaste incheckning** | När enheten senast syntes på nätverket |

Välj **Synka** för att uppdatera listan från VPN-servern. Varje rads åtgärdsmeny har:

- **Byt namn**: ett läsbart namn, till exempel ”Fältdator – Team Nord”.
- **Byt typ**: växla mellan **UAV**, **GCS** och **Okänd**. För en UAV väljer du vilken parkopplad drönare det är.
- **Ta bort enhet**: tar enheten från nätverket. För en drönare säger Fleet Manager åt den att lämna VPN:et, och dess strömbindningar tas bort.

### Konfigurera en okänd enhet

Nya markstationer visas som **Okänd**, och en banderoll räknar enheterna som behöver konfigureras. Välj **Konfigurera** och svara på **Vilken typ av enhet är det här?**

- **Markstation (GCS):** en dator som kör QGroundControl, Mission Planner eller liknande. Den **tar emot** video och telemetri och blir tillgänglig för strömbindningar.
- **Drönare / UAV:** en drönare med UAVcast-Pro. Välj vilken parkopplad drönare det är, så att du kan hantera dess strömning.

Välj **Fortsätt** och sedan **Slutför konfigurationen**.

## Fliken Inställningar

**Riskzon → Ta bort nätverk** raderar VPN-nätverket permanent, alla anslutna enheter, alla autentiseringsnycklar och alla strömbindningar. Enheterna faller bort från nätverket, och du måste ansluta varje markstation och drönare igen.

Om du tar bort nätverket stängs även VPN av för organisationen, och drönare som är online får besked om att lämna VPN:et. Nätverkssidan visar sedan **Aktivera VPN-nätverk** igen, vilket skapar ett nytt, tomt nätverk. Det finns ingen separat omkopplare för att stänga av VPN: **Ta bort nätverk** är sättet att göra det.

## Nätverkskrav

| Enhet | Behöver utgående |
| --- | --- |
| Drönare (anslutning till Fleet Manager) | HTTPS (TCP 443) till `fleet-manager.uavmatrix.com`, TCP 8883 för MQTT över TLS |
| Drönare och markstation (VPN) | HTTPS (TCP 443) till `vpn-connect.uavmatrix.com`, samt UDP för WireGuard. Tailscale använder UDP 41641 som standard. |

De flesta mobilnät och kontorsnät tillåter detta. Om enheterna ansluter till VPN:et men inte når varandra, se [VPN anslutet men kan inte nå drönaren](https://docs.uavmatrix.com/sv/troubleshooting/vpn-cant-reach-drone/).

När två enheter inte kan nå varandra direkt över UDP skickas deras trafik vidare via Tailscales publika DERP-reläservrar över HTTPS (TCP 443). Den förblir krypterad från ände till ände, men reläet ger extra fördröjning, så tillåt utgående UDP där det går.

Source: https://docs.uavmatrix.com/sv/fleet-manager/network/
