# Fejlfinding i Fleet Manager

> Løs almindelige Fleet Manager-problemer: parringsfejl, droner der sidder fast på PARRER eller er offline, krav om ny parring, manglende streams og fejlede kommandoer.

Start fra det, du ser. Hver række linker til løsningen, enten længere nede på siden eller på de fælles [fejlfindingssider](https://docs.uavmatrix.com/da/troubleshooting/).

| Det du ser | Sandsynlig årsag | Gå til |
| --- | --- | --- |
| **Ugyldig parringskode**, **Denne parringskode er udløbet**, **Denne parringskode er allerede brugt** | Tastefejl, koden er ældre end 5 minutter, eller den er allerede brugt | [Parringskode ugyldig eller udløbet](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/) |
| **Licensen ejes ikke af nogen medlemmer i denne organisation** | Licensen er købt med en e-mail, der ikke er medlem | [Licenser købt med en anden e-mail](https://docs.uavmatrix.com/da/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Denne UAV er allerede parret med en organisation** | Dronen hører stadig til en anden organisation | [Flyt en drone](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro viser **Ingen gyldig licens fundet** eller **Ugyldig eller inaktiv licens** | Licensen er ikke aktiveret på dronen, udløbet eller refunderet | [Licensen kan ikke aktiveres](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/) |
| Ingen knap **Par enhed** | Du er læser | [Roller og rettigheder](https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/) |
| Drone sidder fast på **PARRER** | Dronen har ikke forbundet sig til brokeren endnu | [Sidder fast på PARRER](https://docs.uavmatrix.com/da/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drone **OFFLINE** | Intet internet, port 8883 blokeret, eller UAVcast-Pro kører ikke | [Drone offline i Fleet Manager](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/) |
| **Ny parring påkrævet** | Gammelt forbindelsescertifikat | [Par en drone igen](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **NO MAVLINK** på kortet | UAVcast-Pro har ingen data fra flycontrolleren | [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/) |
| Binding fejler: **Kunne ikke sende konfigurationen til dronen - den er muligvis offline** | Drone offline, eller den bekræftede ikke inden for 15 s | [Binding kan ikke gemmes](https://docs.uavmatrix.com/da/fleet-manager/troubleshooting/#binding-wont-save) |
| Binding findes, men ingen telemetri eller video i jordstationen | Firewall, forkert port eller stream slået fra | [Ingen stream i jordstationen](https://docs.uavmatrix.com/da/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Jordstationen er forbundet til VPN’en, men kan ikke nå dronen | Enhedstype, drone ikke på VPN, eller UDP blokeret | [VPN er forbundet, men kan ikke nå dronen](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/) |
| Kommandoer virker ikke, **Opgradering af UAVcast påkrævet** | Drone offline, læserrolle, eller gammel UAVcast-Pro | [Kommandoer fejler](https://docs.uavmatrix.com/da/fleet-manager/troubleshooting/#commands-fail) |
| **Anmodningen fik timeout. UAVcast er muligvis ikke tilgængelig.** ved åbning af UAVcast-Pro eksternt | Langsomt link gennem proxyen | [Proxyen er langsom eller ufuldstændig](https://docs.uavmatrix.com/da/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Invitationsmailen er aldrig kommet frem | Spamfilter, eller forkert adresse | [Invitation ikke modtaget](https://docs.uavmatrix.com/da/fleet-manager/troubleshooting/#invitation-not-received) |

## Sidder fast på PARRER

**PARRER** betyder, at Fleet Manager har accepteret koden og venter på dronens første heartbeat over MQTT.

1. Kig på UAVcast-Pros side **Flådestyring**. Hvis der stadig står **Venter på, at Manager bekræfter parringen...**, har dronen ikke hentet sit certifikat. Tjek, at den har internet.

2. Tjek udgående TCP 8883 fra dronen:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Hvis du har indtastet en **ældre** kode fra samme drone (for eksempel efter at have valgt **Forbind til Fleet Manager** to gange), venter UAVcast-Pro ikke på den. Vælg **Afbryd forbindelsen til Fleet**, hvis den vises, hent en ny kode, og par igen til samme organisation. Dronen beholder sin post.

Dronen har 15 minutter efter kodens udløb til at hente sit certifikat. Derefter skal du parre igen.

## Binding kan ikke gemmes

Fleet Manager gemmer kun en binding, efter at dronen har bekræftet den. Tjek, at dronen viser **ONLINE**, og prøv igen. Hvis dronen er online, men bindingerne stadig fejler, er dronen måske ikke på VPN’en. Tjek i så fald **Netværk → Forbundne enheder** for den med typen **UAV**, eller brug **Send til drone**.

## Ingen stream i jordstationen

1. Under **Netværk → Stream-bindinger** tjekker du, at **Video** og **Telemetri** er slået til, og noterer **Porte**.
2. Tjek, at jordstationssoftwaren lytter på præcis disse porte. Kun den første drone på en laptop bruger 5600 / 14550. Hver ekstra drone har sine egne porte.
3. Tillad indgående UDP på de porte i laptoppens firewall. På Windows skal du tillade QGroundControl eller Mission Planner på **Privat** og **Offentlig** netværk.
4. Kør `tailscale status` på laptoppen, og tjek, at dronen står på listen.

Mere detaljer: [Ingen telemetri i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/) og [Ingen video i jordstationen](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/).

## Kommandoer fejler

- Dronen skal være **ONLINE**.
- Kun ejere og administratorer kan sende kommandoer. Læsere får ikke kommandoknapperne, og serveren afviser kommandoer fra dem.
- Armering, afarmering og kalibrering før flyvning kræver UAVcast-Pro 6.3.0_rc13 eller nyere. [Opdater UAVcast-Pro](https://docs.uavmatrix.com/da/get-started/updating/).
- Flycontrolleren kan afvise en kommando, for eksempel armering med fejlende pre-arm-tjek. Læs dens besked i pop-up'en på kortet eller på fanen **Logs**.

## Proxyen er langsom eller ufuldstændig

**Åbn via proxy** sender hver sideanmodning over dronens link med 30 sekunder pr. anmodning, og bærer ikke live-funktioner (WebSocket). På et svagt mobillink skal du vente, til siden er færdig med at indlæse, eller forbinde til VPN’en og bruge **Åbn via VPN**. Se [Åbn UAVcast-Pro eksternt](https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-uavcast/).

## Invitation ikke modtaget

Bed personen om at tjekke spammappen. Under **Team** tjekker du e-mailen under **Afventende invitationer**. Hvis den er forkert, skal du **Tilbagekald** den og invitere igen. Invitationer udløber efter 7 dage.

## Stadig fast

Åbn en sag fra supportknappen med et skærmbillede, eller skriv til [support@uavmatrix.com](mailto:support@uavmatrix.com). Angiv dronens navn og enheds-ID (på dens UAV-side). Send UAVcast-Pro-logpakken (en ZIP-fil) til [support@uavmatrix.com](mailto:support@uavmatrix.com) med dit sagsnummer, da sager kun tager imod et billede. Se [Support](https://docs.uavmatrix.com/da/fleet-manager/support/) og [Indsaml logs](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/da/fleet-manager/troubleshooting/
