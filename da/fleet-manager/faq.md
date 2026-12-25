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

### Har jeg brug for VPN’en?

Kun for at sende video og telemetri fra droner til jordstationer gennem Fleet Manager. Kortet, telemetrien, kommandoerne, missionerne, terminalen og fjernadgang til UAVcast-Pro virker alle uden den. Se [Netværk og VPN](https://docs.uavmatrix.com/da/fleet-manager/network/).

### Kan én jordstation modtage flere droner?

Ja. Hver [stream-binding](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/) får sit eget sæt porte på jordstationen, med plads til et andet kamera og lyd. Den første drone bruger 5600 / 14550.

### Kan jeg blive ved med at bruge mit eget ZeroTier- eller Tailscale-netværk?

Ja, hvis du ikke har brug for Fleet Managers stream-bindinger. Du kan fravælge VPN ved parringen. Hvis du accepterer, flyttes en drone, der allerede er på et Tailscale-netværk, over til din organisations netværk. En drone på ZeroTier beholder sit ZeroTier-netværk og tilslutter sig organisationens netværk sammen med det. ZeroTier forlades først, når du fjerner parringen af dronen.

### Virker det med ArduPilot og PX4?

Fleet Manager virker med enhver MAVLink-flycontroller, som UAVcast-Pro kan tale med, ArduPilot eller PX4. Kortet i realtid, telemetri, status, terminalen og stream-bindinger er de samme. Flyvetilstandsstyringen bruger ArduPilots tilstande for Copter, Plane, Rover og Sub, og missionskommandolisten følger ArduPilots navngivning. På PX4 skal du derfor skifte tilstande og planlægge missioner i din jordstation.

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

Hver drone har sit eget TLS-klientcertifikat, hver organisation har sit eget krypterede VPN, og roller håndhæves på serveren. Se [Sikkerhed og privatliv](https://docs.uavmatrix.com/da/fleet-manager/security/).

Source: https://docs.uavmatrix.com/da/fleet-manager/faq/
