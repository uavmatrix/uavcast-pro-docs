# Feilsøking i Fleet Manager

> Løs vanlige problemer i Fleet Manager: feil ved paring, droner som står fast på PARING eller er frakoblet, må pares på nytt, manglende strømmer og kommandoer som feiler.

Start med det du ser. Hver rad lenker til løsningen, enten nedenfor eller på de felles [feilsøkingssidene](https://docs.uavmatrix.com/nb/troubleshooting/).

| Det du ser | Sannsynlig årsak | Gå til |
| --- | --- | --- |
| **Ugyldig paringskode**, **Denne paringskoden er utløpt**, **Denne paringskoden er allerede brukt** | Skrivefeil, kode eldre enn 5 minutter, eller koden er allerede brukt | [Paringskode ugyldig eller utløpt](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/) |
| **Lisensen eies ikke av noen medlemmer i denne organisasjonen** | Lisensen er kjøpt med en e-post som ikke er medlem | [Lisenser kjøpt med en annen e-post](https://docs.uavmatrix.com/nb/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Denne UAV-en er allerede paret til en organisasjon** | Dronen tilhører fortsatt en annen organisasjon | [Flytt en drone](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro viser **Fant ingen gyldig lisens** eller **Ugyldig eller inaktiv lisens** | Lisensen er ikke aktivert på dronen, eller den er utløpt eller refundert | [Lisensen aktiveres ikke](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/) |
| Ingen knapp for **Par enhet** | Du er Observatør | [Roller og tillatelser](https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/) |
| Drone står fast på **PARING** | Dronen har ikke koblet seg til megleren ennå | [Står fast på PARING](https://docs.uavmatrix.com/nb/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drone **FRAKOBLET** | Ingen internett, port 8883 blokkert, eller UAVcast-Pro kjører ikke | [Drone frakoblet i Fleet Manager](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/) |
| **Må pares på nytt** | Dronen har et gammelt tilkoblingssertifikat | [Par en drone på nytt](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **INGEN MAVLINK** på kartet | UAVcast-Pro har ingen data fra flykontrolleren | [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/) |
| Binding mislykkes: **Kunne ikke sende konfigurasjonen til dronen – den kan være frakoblet** | Dronen er frakoblet, eller den bekreftet ikke innen 15 sekunder | [Binding lagres ikke](https://docs.uavmatrix.com/nb/fleet-manager/troubleshooting/#binding-wont-save) |
| Binding finnes, men ingen telemetri eller video i bakkestasjonen | Brannmur, feil port, eller strømmen er slått av | [Ingen strøm i bakkestasjonen](https://docs.uavmatrix.com/nb/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Bakkestasjonen er med i VPN-et, men kan ikke nå dronen | Enhetstype, dronen er ikke på VPN-et, eller UDP er blokkert | [VPN tilkoblet, men kan ikke nå dronen](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/) |
| Kommandoer virker ikke, **UAVcast må oppgraderes** | Dronen er frakoblet, du er Observatør, eller UAVcast-Pro er gammel | [Kommandoer feiler](https://docs.uavmatrix.com/nb/fleet-manager/troubleshooting/#commands-fail) |
| **Forespørselen tidsavbrutt. UAVcast er kanskje ikke tilgjengelig.** ved åpning av UAVcast-Pro eksternt | Treg forbindelse gjennom proxyen | [Proxyen er treg eller ufullstendig](https://docs.uavmatrix.com/nb/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Invitasjons-e-posten kom aldri frem | Spamfilter, eller feil adresse | [Invitasjonen kom ikke frem](https://docs.uavmatrix.com/nb/fleet-manager/troubleshooting/#invitation-not-received) |

## Står fast på PARING

**PARING** betyr at Fleet Manager har godtatt koden og venter på dronens første heartbeat over MQTT.

1. Se på siden **Flåtestyring** i UAVcast-Pro. Hvis den fortsatt sier **Venter på at Manager bekrefter paringen...**, har dronen ikke hentet sertifikatet sitt. Sjekk at den har internett.

2. Sjekk utgående TCP 8883 fra dronen:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Hvis du skrev inn en **eldre** kode fra samme drone (for eksempel etter at du valgte **Koble til Fleet Manager** to ganger), venter ikke UAVcast-Pro på den. Velg **Koble fra Fleet** hvis det vises, hent en ny kode, og par på nytt inn i samme organisasjon. Dronen beholder posten sin.

Dronen har 15 minutter etter at koden utløp til å hente sertifikatet sitt. Etter det må du pare på nytt.

## Binding lagres ikke

Fleet Manager lagrer bare en binding etter at dronen har bekreftet den. Sjekk at dronen viser **TILKOBLET**, og prøv igjen. Hvis dronen er tilkoblet, men bindingene fortsatt mislykkes, er dronen kanskje ikke på VPN-et. Sjekk under **Nettverk → Tilkoblede enheter** at den finnes med typen **UAV**, eller bruk **Send til drone**.

## Ingen strøm i bakkestasjonen

1. Under **Nettverk → Strømbindinger** sjekker du at **Video** og **Telemetri** er slått på, og noterer deg **Porter**.
2. Sjekk at bakkestasjonsprogramvaren lytter på nøyaktig disse portene. Bare den første dronen på en laptop bruker 5600 / 14550. Hver ny drone har egne porter.
3. Tillat innkommende UDP på disse portene i brannmuren på laptopen. På Windows tillater du QGroundControl eller Mission Planner på både **Private** og **Public** nettverk.
4. Kjør `tailscale status` på laptopen, og sjekk at dronen står i listen.

Mer om dette: [Ingen telemetri i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-telemetry-in-gcs/) og [Ingen video i bakkestasjonen](https://docs.uavmatrix.com/nb/troubleshooting/no-video-in-gcs/).

## Kommandoer feiler

- Dronen må være **TILKOBLET**.
- Bare Eiere og Administratorer kan sende kommandoer. Observatører får ikke kommandoknappene, og serveren avviser kommandoer fra dem.
- Armering, avarmering og kalibrering før flyging krever UAVcast-Pro 6.3.0_rc13 eller nyere. [Oppdater UAVcast-Pro](https://docs.uavmatrix.com/nb/get-started/updating/).
- Flykontrolleren kan nekte en kommando, for eksempel å armere når kontrollene før flyging mislykkes. Les meldingen i kartpopupen, eller under fanen **Logger**.

## Proxyen er treg eller ufullstendig

**Åpne via proxy** sender hver sideforespørsel over dronens forbindelse, med 30 sekunder per forespørsel, og støtter ikke direkte funksjoner (WebSocket). På en svak mobilforbindelse venter du til siden er ferdig lastet, eller du blir med i VPN-et og bruker **Åpne via VPN**. Se [Åpne UAVcast-Pro eksternt](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-uavcast/).

## Invitasjonen kom ikke frem

Be personen sjekke søppelpost. Under **Team** sjekker du e-posten under **Ventende invitasjoner**. Hvis den er feil, velger du **Trekk tilbake** og inviterer på nytt. Invitasjoner utløper etter 7 dager.

## Fortsatt fast

Åpne en sak fra supportknappen med et skjermbilde, eller send e-post til [support@uavmatrix.com](mailto:support@uavmatrix.com). Oppgi dronens navn og enhets-ID (på siden for dronen). Send UAVcast-Pro-loggpakken (en ZIP-fil) til [support@uavmatrix.com](mailto:support@uavmatrix.com) med saksnummeret ditt, siden saker bare tar imot et bilde. Se [Support](https://docs.uavmatrix.com/nb/fleet-manager/support/) og [Samle inn logger](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/nb/fleet-manager/troubleshooting/
