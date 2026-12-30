# Fleet Manager FAQ

> Svar på almindelige spørgsmål om Fleet Manager: droner pr. organisation, licenser, VPN, jordstationer, ArduPilot og PX4, datalagring og flytning af droner.

### Hvad skal jeg bruge for at bruge Fleet Manager?

En UAVmatrix-konto og droner med UAVcast-Pro og en aktiveret licens. Hver drones licens skal ejes af et medlem af din organisation. Se [Licenser og pladser](https://docs.uavmatrix.com/da/fleet-manager/licenses/).

### Koster Fleet Manager ekstra?

Nej. Fleet Manager er inkluderet i din UAVcast-Pro-licens. Der er intet særskilt abonnement, og teammedlemmer er gratis.

### Hvor mange droner kan jeg administrere?

Fleet Manager selv sætter ingen grænse. Hver drone skal have sin egen UAVcast-Pro-licensaktivering, så antallet af droner følger de licenser og enhedspladser, du ejer.

### Skal teammedlemmer have en licens?

Nej. Inviter så mange administratorer og læsere, som du har brug for. Se [Inviter dit team](https://docs.uavmatrix.com/da/fleet-manager/team/).

### Hvilke roller findes der?

**Ejer**, **Admin** og **Læser**. Der findes ingen rolle, der hedder „Medlem“. Se [Roller og rettigheder](https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/).

### Hvor kommer parringskoden fra?

Fra dronen. I UAVcast-Pro åbner du **Flådestyring → Forbind til Fleet Manager**. Den viser en 8-cifret kode, der er gyldig i 5 minutter. Du indtaster den i Fleet Manager under **Flåde → Par enhed**. Se [Tilføj din første drone](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/).

### Virker Fleet Manager over 4G/LTE?

Ja. Dronen forbinder sig udad til Fleet Manager på TCP 8883, så den virker bag mobiludbyderens NAT uden en offentlig IP-adresse. Mobiludbyderen må ikke blokere port 8883.

### Har jeg brug for en VPN?

Nej. Fleet Manager kører ikke længere sin egen VPN. Den viser, kortlægger og styrer droner over deres krypterede forbindelse, uden noget at opsætte. For at flyve fra MavCraft forbinder du over droneens direkte link, som ikke kræver VPN. Kun QGroundControl og Mission Planner har brug for et netværk til dronen, og til det bruger du droneens egen Tailscale- eller ZeroTier-VPN. Se [Forbind en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).

### Kan én jordstation modtage flere droner?

Ja. I MavCraft forbinder du hver drone med dens Connect ID. Til QGroundControl eller Mission Planner over din egen VPN tilføjer du en destination i UAVcast-Pro for hver drone, hver med sine egne porte. Se [Stream til flere jordstationer](https://docs.uavmatrix.com/da/guides/multiple-ground-stations/).

### Kan jeg bruge mit eget ZeroTier- eller Tailscale-netværk?

Ja. Opsæt Tailscale eller ZeroTier i UAVcast-Pro, og Fleet Manager lader det være. Parring har ikke længere et VPN-trin, og Fleet Manager kører ikke længere sin egen VPN, så dit eget netværk er den måde, QGroundControl eller Mission Planner når dronen på.

### Virker det med ArduPilot og PX4?

Fleet Manager virker med enhver MAVLink-flycontroller, som UAVcast-Pro kan tale med, ArduPilot eller PX4. Kortet i realtid, telemetri, status og terminalen er de samme. Flyvetilstandsstyringen bruger ArduPilots tilstande for Copter, Plane, Rover og Sub, og missionskommandolisten følger ArduPilots navngivning. På PX4 skal du derfor skifte tilstande og planlægge missioner i din jordstation.

### Kan jeg flyve en drone alene fra Fleet Manager?

Fleet Manager kan skifte tilstand, armere og starte, sætte på pause og stoppe missioner. Det er ikke lavet til manuel styring med styrepinde. Hold altid en pilot med en jordstation eller en RC-sender i kontrol, og følg de lokale regler.

### Hvor længe gemmes flyvehistorikken?

Op til 1 år som standard. Ejere og administratorer kan forkorte den til 7, 14, 30, 60 eller 90 dage eller 6 måneder. Se [Flyvehistorik](https://docs.uavmatrix.com/da/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Kan jeg eksportere flyvelogs?

Ikke i dag. Fleet Manager afspiller flyvninger på kortet, men den eksporterer ikke filer og gemmer ikke `.tlog`, DataFlash eller video.

### Sender Fleet Manager alarmer på e-mail?

Ikke endnu. Status vises live på kortet, i flådelisten og på UAV-siderne. Se [Statusindikatorer og notifikationer](https://docs.uavmatrix.com/da/fleet-manager/alerts-and-status/).

### Hvad sker der, når en drone mister forbindelsen?

Efter 20 sekunder uden data vises den som **OFFLINE**, og den forbinder sig selv igen, når forbindelsen er tilbage. Flycontrollerens egne failsafes bestemmer, hvad flyet gør. Fleet Manager sender ingen kommando ved tab af forbindelse.

### Hvordan flytter jeg en drone til en anden organisation?

Fjern den fra den nuværende organisation (det sletter dens historik dér), og par den derefter ind i den nye. Se [Fjern eller overfør en drone](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/).

### Jeg har købt licenser med en anden e-mail. Hvad nu?

Inviter den e-mail til organisationen, eller bed support om at tilføje den som ekstra licens-e-mail på din konto. Se [Licenser købt med en anden e-mail](https://docs.uavmatrix.com/da/fleet-manager/licenses/#licenses-bought-with-another-email).

### Findes der en mobilapp?

Der findes en telefonvenlig [letvisning](https://docs.uavmatrix.com/da/fleet-manager/lite-view/) i browseren.

### Er mine data sikre?

Hver drone har sit eget TLS-klientcertifikat, forbinder sig til Fleet Manager over sin egen krypterede forbindelse, og roller håndhæves på serveren. Se [Sikkerhed og privatliv](https://docs.uavmatrix.com/da/fleet-manager/security/).

Source: https://docs.uavmatrix.com/da/fleet-manager/faq/
