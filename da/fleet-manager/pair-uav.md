# Tilføj din første drone

> Par en UAVcast-Pro-drone med din Fleet Manager-organisation ved hjælp af den 8-cifrede parringskode, vælg VPN-adgang og se dronen live på flådekortet.

Parring kobler én drone med UAVcast-Pro til din organisation. Efter parringen holder dronen en certifikatgodkendt forbindelse til Fleet Manager og forbinder sig selv igen efter en genstart eller et netværksskift. Du parrer hver drone én gang, og det tager cirka to minutter.

Du arbejder i to browserfaner: dronens webgrænseflade for UAVcast-Pro og Fleet Manager. Hold begge åbne.

## Inden du går i gang

- **UAVcast-Pro installeret med en aktiveret licens.** UAVcast-Pro nægter at starte parring uden en og viser **Ingen gyldig licens fundet. Aktivér din licens først.** Se [Aktivér din licens](https://docs.uavmatrix.com/da/get-started/license-activation/).
- **Licensen ejes af et medlem af din organisation.** Fleet Manager sammenligner e-mailen på licensens ejer i UAVmatrix-butikken med e-mailadresserne på dine medlemmer. Se [Licenser](https://docs.uavmatrix.com/da/fleet-manager/licenses/).
- **Rollen Ejer eller Admin** i organisationen. Læsere ser ikke **Par enhed**. Se [Roller og rettigheder](https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/).
- **Internet på dronen** via Ethernet, Wi-Fi eller et mobilmodem, med udgående HTTPS (TCP 443) og TCP **8883** åben. Port 8883 bærer den krypterede MQTT-forbindelse til Fleet Manager.
- **En aktuel UAVcast-Pro 6-udgivelse.** Parring starter under **Administration → Flådestyring** i UAVcast-Pro. Armering, afarmering og kalibrering før flyvning fra Fleet Manager kræver UAVcast-Pro 6.3.0_rc13 eller nyere. Fleet Manager markerer dem med et versionsmærke på ældre droner.

## Par dronen

1. **Hent en parringskode i UAVcast-Pro.** Åbn dronens webgrænseflade. I sidepanelet under **Administration** vælger du **Flådestyring** og derefter **Forbind til Fleet Manager**. UAVcast-Pro viser en 8-cifret **Parringskode**, en nedtælling under **Udløber om** og **Venter på, at Manager bekræfter parringen...**

   ![Kortet Forbind til Fleet Manager i UAVcast-Pro med knappen Forbind til Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Flådestyring før parring. Når du vælger Forbind til Fleet Manager, vises den 8-cifrede kode, nedtællingen Udløber om og Venter på, at Manager bekræfter parringen...*

   > **Koden er gyldig i 5 minutter**
   >
   > Hvis nedtællingen løber ud, før du indtaster koden, skal du vælge **Forbind til Fleet Manager** igen. Indtast altid den kode, der står på skærmen lige nu. UAVcast-Pro venter kun på den nyeste kode.

2. **Åbn Par enhed i Fleet Manager.** Gå til **Flåde**, og vælg **Par enhed**. Guiden **Par UAV** åbnes.

3. **Vælg organisationen.** På trinnet **Organisation** vælger du den organisation, som denne drone skal høre til, og vælger **Fortsæt**. Listen viser kun organisationer, hvor du er Ejer eller Admin. Har du kun én, vælger Fleet Manager den automatisk og springer dette trin over.

4. **Indtast koden.** På trinnet **Parringskode** skriver du de 8 cifre og vælger **Fortsæt**. Fleet Manager slår koden op og går videre til **Bekræft enhed**.

   ![Guiden Par UAV på trinnet Parringskode med en indtastet 8-cifret kode](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flåde → Par enhed, trinnet Parringskode, med fremskridtslinjen der viser Organisation gennemført.*

5. **Bekræft enheden.** Kontrollér de oplysninger, UAVcast-Pro har sendt: **Navn**, **Værtsnavn**, **OS**, **Arkitektur** og **UAVcast-version**. Sørg for, at de passer til den drone, du har foran dig, og vælg derefter **Fuldfør parring**. Hvis organisationen har VPN aktiveret, står der **Fortsæt** på knappen, og næste trin er VPN.

   ![Trinnet Bekræft enhed med navn, værtsnavn, OS, arkitektur og UAVcast-version](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Trinnet Bekræft enhed: kontrollér, at navn, værtsnavn, OS, arkitektur og UAVcast-version passer til den drone, du har foran dig.*

6. **Vælg VPN-adgang (kun hvis VPN er aktiveret).** Trinnet **VPN-forbindelse** vises, når organisationen har [VPN aktiveret](https://docs.uavmatrix.com/da/fleet-manager/network/). Med VPN slået til modtager jordstationer på dit organisationsnetværk denne drones video og telemetri direkte, over 4G, Wi-Fi eller satellit, uden portvideresendelse.

   - **Aktivér VPN for denne UAV** er markeret som standard. UAVcast-Pro forbinder sig til din organisations VPN lige efter parringen.
   - Hvis dronen allerede er på et Tailscale-netværk, viser Fleet Manager **Eksisterende VPN-forbindelse fundet** med netværkets server og IP. Feltet skifter til **Erstat eksisterende VPN med Fleet Manager-netværket** og er ikke markeret. Markér det kun, hvis du vil have dronen til at forlade sit nuværende netværk.

   Vælg **Fuldfør parring**.

   ![Trinnet VPN-forbindelse med afkrydsningsfeltet Aktivér VPN for denne UAV markeret](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Trinnet VPN-forbindelse med de tre fordele listet, og Aktivér VPN for denne UAV markeret.*

   > **Hvis du erstatter VPN’en, kan din SSH-session blive afbrudt**
   >
   > Hvis du erstatter en eksisterende Tailscale-forbindelse, og din nuværende SSH- eller browsersession til dronen kører over den, bliver sessionen afbrudt. Forbind til dronen over det lokale netværk, før du fortsætter, eller brug dens nye VPN-adresse bagefter.

7. **Giv dronen et navn.** **Parringen er fuldført!** vises med et felt til **UAV-navn**. Skriv et navn, dit team kan genkende på kortet, for eksempel flyets halenummer eller "Survey-14", og vælg **Gem**. Navnet synkroniseres til UAVcast-Pro, når dronen er online. Vælg **Vis UAV** for at åbne dens side.

   ![Skærmen Parringen er fuldført! med feltet UAV-navn og knappen Vis UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Parringen er fuldført! med feltet UAV-navn redigeret til et halenummer.*

Samtidig henter UAVcast-Pro, der spørger igen hvert 5. sekund, dronens certifikat og forbindelsesindstillinger (og VPN-nøglen, hvis du valgte VPN). Dens side for flådestyring skifter til **Forbundet**.

## Tjek forbindelsen

Dronen vises under **Flåde** og på **Flådekort** inden for få sekunder. Dens badge viser:

| Badge | Betydning |
| --- | --- |
| **PARRER** | Fleet Manager har udstedt certifikatet og venter på dronens første heartbeat. |
| **ONLINE** | Dronen er forbundet. UAVcast-Pro sender en heartbeat hvert 5. sekund. |
| **OFFLINE** | Der er ikke modtaget noget i 20 sekunder. Kortet viser, hvornår dronen sidst blev set. |

Hvis badgen bliver stående på **PARRER**, eller skifter til **OFFLINE**, kan du fra dronen tjekke, at den kan nå Fleet Manager på port 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

En linje, der ender med `succeeded!`, betyder, at porten er åben. Alt andet peger på en firewall eller en mobiludbyder, der blokerer porten. Se [Drone offline i Fleet Manager](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/).

## Send video og telemetri til en jordstation

Parring starter ikke nogen streams. For at flyve fra QGroundControl eller Mission Planner skal du [forbinde en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/) til VPN’en og tilføje en [stream-binding](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/). Fleet Manager giver hver binding sit eget sæt porte (video, plads til kamera 2 og lyd samt telemetri), så flere droner kan streame til én jordstation på samme tid. Den første drone bruger standardportene, 5600 og 14550. Læs de øvrige fra bindingens kolonne **Porte**.

## Hvis parringen fejler

| Meddelelse | Årsag og løsning |
| --- | --- |
| **Ugyldig parringskode** | Koden findes ikke. Tjek cifrene, eller hent en ny kode i UAVcast-Pro. |
| **Denne parringskode er udløbet** | Der er gået mere end 5 minutter. Vælg **Forbind til Fleet Manager** igen i UAVcast-Pro. |
| **Denne parringskode er allerede brugt** | Koden er allerede blevet brugt, af dig eller en kollega. Tjek **Flåde**, før du parrer igen. |
| **Licensen ejes ikke af nogen medlemmer i denne organisation** | Licensen på dronen tilhører en e-mail, der ikke er medlem. Inviter den person, eller bed support om at tilføje e-mailen til din konto. Se [Licenser](https://docs.uavmatrix.com/da/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Licensen er udløbet** / **Licensen er blevet refunderet** | Licensen på dronen er ikke længere aktiv. Forny den, eller aktiver en anden licens i UAVcast-Pro. |
| **Denne UAV er allerede parret med en organisation** | Dronen hører til en anden organisation og skal først fjernes dér. Se [Fjern eller overfør en drone](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/). |
| **For mange forsøg. Vent et minut, og prøv igen.** | Der er foretaget mere end 10 kodetjek eller 5 parringsforsøg på et minut. Vent et minut. |

Flere årsager og kontroller: [Parringskode ugyldig eller udløbet](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/).

## Par den samme drone igen

Når du parrer en drone igen til **samme** organisation, beholdes dens navn, telemetrihistorik og stream-bindinger, og kun certifikatet fornyes. Det har du brug for, efter du har valgt **Afbryd forbindelsen til Fleet** i UAVcast-Pro, eller når Fleet Manager viser **Ny parring påkrævet**. Se [Par en drone igen](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/da/fleet-manager/pair-uav/
