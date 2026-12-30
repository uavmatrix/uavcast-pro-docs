# Vanliga frågor om Fleet Manager

> Svar på vanliga frågor om Fleet Manager: gränser för antal drönare, licenser, VPN, markstationer, ArduPilot och PX4, datalagring och flytt av drönare.

### Vad behöver jag för att använda Fleet Manager?

Ett UAVmatrix-konto och drönare med UAVcast-Pro och en aktiverad licens. Varje drönares licens måste ägas av en medlem i din organisation. Se [Licenser och platser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/).

### Kostar Fleet Manager extra?

Nej. Fleet Manager ingår i din UAVcast-Pro-licens. Det finns inget separat abonnemang, och teammedlemmar är gratis.

### Hur många drönare kan jag hantera?

Fleet Manager själv sätter ingen gräns. Varje drönare behöver sin egen licensaktivering i UAVcast-Pro, så antalet drönare följer de licenser och enhetsplatser du äger.

### Behöver teammedlemmar en licens?

Nej. Bjud in så många Admin och Betraktare som du behöver. Se [Bjud in ditt team](https://docs.uavmatrix.com/sv/fleet-manager/team/).

### Vilka roller finns?

**Ägare**, **Admin** och **Betraktare**. Det finns ingen roll som heter ”Member”. Se [Roller och behörigheter](https://docs.uavmatrix.com/sv/fleet-manager/team/roles-and-permissions/).

### Var kommer parkopplingskoden ifrån?

Från drönaren. I UAVcast-Pro öppnar du **Flotthantering → Anslut till Fleet Manager**. Då visas en 8-siffrig kod som gäller i 5 minuter. Du skriver in den i Fleet Manager under **Flotta → Parkoppla enhet**. Se [Lägg till din första drönare](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/).

### Fungerar Fleet Manager över 4G/LTE?

Ja. Drönaren ansluter utåt till Fleet Manager på TCP 8883, så den fungerar bakom operatörens NAT utan publik IP-adress. Operatören får inte blockera port 8883.

### Behöver jag en VPN?

Nej. Fleet Manager kör inte längre sin egen VPN. Den visar, kartlägger och styr drönare över deras krypterade anslutning, utan något att konfigurera. För att flyga från MavCraft ansluter du över drönarens direkta länk, som inte kräver någon VPN. Endast QGroundControl och Mission Planner behöver ett nätverk till drönaren, och för det använder du drönarens egna Tailscale- eller ZeroTier-VPN. Se [Anslut en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/).

### Kan en markstation ta emot flera drönare?

Ja. I MavCraft ansluter du varje drönare med dess Connect ID. För QGroundControl eller Mission Planner över din egen VPN lägger du till en måladress i UAVcast-Pro för varje drönare, var och en med egna portar. Se [Strömma till flera markstationer](https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/).

### Kan jag använda mitt eget ZeroTier- eller Tailscale-nätverk?

Ja. Konfigurera Tailscale eller ZeroTier i UAVcast-Pro, så rör inte Fleet Manager det. Parkopplingen har inget VPN-steg längre, och Fleet Manager kör inte längre sin egen VPN, så ditt eget nätverk är hur QGroundControl eller Mission Planner når drönaren.

### Fungerar det med ArduPilot och PX4?

Fleet Manager fungerar med alla MAVLink-flygkontroller som UAVcast-Pro kommunicerar med, ArduPilot eller PX4: kartan i realtid, telemetri, status och terminalen är desamma. Lägeskontrollerna använder ArduPilots lägen för Copter, Plane, Rover och Sub, och kommandolistan för uppdrag följer ArduPilots namngivning. På PX4 byter du läge och planerar uppdrag från din markstation.

### Kan jag flyga en drönare enbart från Fleet Manager?

Fleet Manager kan byta läge, armera och starta, pausa och stoppa uppdrag. Den är inte byggd för manuell styrning med spakar. Ha alltid en pilot med markstation eller RC-sändare i kontroll, och följ lokala regler.

### Hur länge sparas flyghistoriken?

Som standard upp till 1 år. Ägare och Admin kan förkorta det till 7, 14, 30, 60 eller 90 dagar eller 6 månader. Se [Flyghistorik](https://docs.uavmatrix.com/sv/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Kan jag exportera flyglogg?

Inte idag. Fleet Manager spelar upp flygningar på kartan men exporterar inga filer och lagrar inte `.tlog`, DataFlash eller video.

### Skickar Fleet Manager larm via e-post?

Inte ännu. Statusen visas i realtid på kartan, i flottlistan och på drönarsidorna. Se [Statusindikatorer och notiser](https://docs.uavmatrix.com/sv/fleet-manager/alerts-and-status/).

### Vad händer när en drönare tappar anslutningen?

Efter 20 sekunder utan data visas den som **OFFLINE**, och den ansluter automatiskt igen när datalänken kommer tillbaka. Flygkontrollens egna failsafes avgör vad farkosten gör. Fleet Manager skickar inga kommandon när anslutningen bryts.

### Hur flyttar jag en drönare till en annan organisation?

Ta bort den från den nuvarande organisationen (då raderas dess historik där), och parkoppla den sedan i den nya. Se [Ta bort eller överför en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/).

### Jag köpte licenser med en annan e-postadress. Vad gör jag nu?

Bjud in den e-postadressen till organisationen, eller be supporten lägga till den som extra licens-e-post på ditt konto. Se [Licenser köpta med en annan e-postadress](https://docs.uavmatrix.com/sv/fleet-manager/licenses/#licenses-bought-with-another-email).

### Finns det en mobilapp?

Det finns en mobilanpassad [Enkel vy](https://docs.uavmatrix.com/sv/fleet-manager/lite-view/) i webbläsaren.

### Är mina data säkra?

Varje drönare har sitt eget TLS-klientcertifikat, talar med Fleet Manager över sin egen krypterade anslutning och roller upprätthålls på servern. Se [Säkerhet och integritet](https://docs.uavmatrix.com/sv/fleet-manager/security/).

Source: https://docs.uavmatrix.com/sv/fleet-manager/faq/
