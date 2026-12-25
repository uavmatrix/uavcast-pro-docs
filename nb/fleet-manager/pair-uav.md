# Legg til den første dronen

> Par en UAVcast-Pro-drone med organisasjonen din i Fleet Manager med 8-sifret paringskode, velg VPN-tilgang og se dronen live på flåtekartet.

Paring kobler én drone som kjører UAVcast-Pro til organisasjonen din. Etter paringen beholder dronen en sertifikatautentisert forbindelse til Fleet Manager, og den kobler seg til igjen av seg selv etter omstart eller nettverksbytte. Du parer hver drone én gang, og det tar ca. to minutter.

Du jobber i to nettleserfaner: nettgrensesnittet til UAVcast-Pro på dronen, og Fleet Manager. Hold begge åpne.

## Før du begynner

- **UAVcast-Pro installert med en aktivert lisens.** UAVcast-Pro nekter å starte paring uten en, og viser **Fant ingen gyldig lisens. Aktiver lisensen først.** Se [Aktiver lisensen din](https://docs.uavmatrix.com/nb/get-started/license-activation/).
- **Lisensen eies av et medlem av organisasjonen din.** Fleet Manager sammenligner e-posten til lisenseieren i UAVmatrix-butikken med e-postene til medlemmene dine. Se [Lisenser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/).
- **Rollen eier eller administrator** i organisasjonen. Observatører ser ikke **Par enhet**. Se [Roller og tillatelser](https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/).
- **Internett på dronen** via Ethernet, Wi-Fi eller et mobilmodem, med utgående HTTPS (TCP 443) og TCP **8883** åpne. Port 8883 bærer den krypterte MQTT-forbindelsen til Fleet Manager.
- **En oppdatert UAVcast-Pro 6-utgivelse.** Paring starter fra **Administrasjon → Flåtestyring** i UAVcast-Pro. Armering og avarmering, og kalibrering før flyging fra Fleet Manager, krever UAVcast-Pro 6.3.0_rc13 eller nyere. Fleet Manager merker eldre droner med et versjonsmerke.

## Par dronen

1. **Hent en paringskode i UAVcast-Pro.** Åpne nettgrensesnittet til dronen. I sidepanelet under **Administrasjon** velger du **Flåtestyring**, og deretter **Koble til Fleet Manager**. UAVcast-Pro viser en 8-sifret **Paringskode**, en nedtelling **Utløper om** og **Venter på at Manager bekrefter paringen...**

   ![UAVcast-Pro-kortet Koble til Fleet Manager med knappen Koble til Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Flåtestyring før paring. Når du velger Koble til Fleet Manager, vises den 8-sifrede koden, nedtellingen Utløper om og Venter på at Manager bekrefter paringen...*

   > **Koden gjelder i 5 minutter**
   >
   > Hvis nedtellingen går ut før du har skrevet inn koden, velger du **Koble til Fleet Manager** på nytt. Skriv alltid inn koden som vises akkurat nå. UAVcast-Pro venter bare på den nyeste koden.

2. **Åpne Par enhet i Fleet Manager.** Gå til **Flåte** og velg **Par enhet**. Veiviseren **Par drone** åpnes.

3. **Velg organisasjon.** På steget **Organisasjon** velger du organisasjonen dronen skal tilhøre, og velger **Fortsett**. Listen viser bare organisasjoner der du er eier eller administrator. Hvis du bare har én, velger Fleet Manager den og hopper over dette steget.

4. **Skriv inn koden.** På steget **Paringskode** skriver du inn de 8 sifrene og velger **Fortsett**. Fleet Manager slår opp koden og går videre til **Bekreft enhet**.

   ![Veiviseren Par drone på steget Paringskode med en 8-sifret kode skrevet inn](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flåte → Par enhet, steget Paringskode, med fremdriftslinjen som viser at Organisasjon er fullført.*

5. **Bekreft enheten.** Sjekk detaljene UAVcast-Pro sendte: **Navn**, **Vertsnavn**, **OS**, **Arkitektur** og **UAVcast-versjon**. Kontroller at de stemmer med dronen foran deg, og velg deretter **Fullfør paringen**. Hvis organisasjonen din har VPN aktivert, står det **Fortsett** på knappen, og neste steg er VPN.

   ![Steget Bekreft enhet med navn, vertsnavn, OS, arkitektur og UAVcast-versjon](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Steget Bekreft enhet: kontroller at navn, vertsnavn, OS, arkitektur og UAVcast-versjon stemmer med dronen foran deg.*

6. **Velg VPN-tilgang (bare hvis VPN er aktivert).** Steget **VPN-tilkobling** vises når organisasjonen har [VPN aktivert](https://docs.uavmatrix.com/nb/fleet-manager/network/). Med VPN på mottar bakkestasjoner på organisasjonens nettverk denne dronens video og telemetri direkte, over 4G, Wi-Fi eller satellitt, uten portvideresending.

   - **Aktiver VPN for denne dronen** er avkrysset som standard. UAVcast-Pro blir med i organisasjonens VPN rett etter paringen.
   - Hvis dronen allerede er på et Tailscale-nettverk, viser Fleet Manager **Fant en eksisterende VPN-tilkobling** med det nettverkets server og IP. Boksen endres til **Erstatt eksisterende VPN med Fleet Manager-nettverket**, og den er ikke avkrysset. Kryss av for den bare hvis du vil at dronen skal forlate det nåværende nettverket.

   Velg **Fullfør paringen**.

   ![Steget VPN-tilkobling med avkrysningsboksen Aktiver VPN for denne dronen avkrysset](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Steget VPN-tilkobling, med de tre fordelene listet og Aktiver VPN for denne dronen avkrysset.*

   > **Bytte av VPN kan koble fra SSH-økten din**
   >
   > Hvis du erstatter en eksisterende Tailscale-tilkobling, og den SSH- eller nettleserøkten du har til dronen går over den, kobles økten fra. Koble til dronen over det lokale nettverket før du fortsetter, eller bruk den nye VPN-adressen etterpå.

7. **Gi dronen et navn.** **Paringen er fullført!** vises med feltet **Dronens navn**. Skriv inn et navn teamet ditt kjenner igjen på kartet, for eksempel flyets registreringsnummer eller «Survey-14», og velg **Lagre**. Navnet synkroniseres til UAVcast-Pro når dronen er tilkoblet. Velg **Vis dronen** for å åpne siden for dronen.

   ![Skjermen Paringen er fullført! med feltet Dronens navn og knappen Vis dronen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Paringen er fullført!, med feltet Dronens navn redigert til et registreringsnummer.*

Imens henter UAVcast-Pro, som sjekker tilbake hvert 5. sekund, dronens sertifikat og tilkoblingsinnstillinger (og VPN-nøkkelen, hvis du valgte VPN). Siden **Flåtestyring** i UAVcast-Pro bytter til **Tilkoblet**.

## Sjekk tilkoblingen

Dronen vises under **Flåte** og på **Flåtekart** i løpet av noen sekunder. Merket viser:

| Merke | Betydning |
| --- | --- |
| **PARING** | Fleet Manager har utstedt sertifikatet og venter på dronens første heartbeat. |
| **TILKOBLET** | Dronen er tilkoblet. UAVcast-Pro sender en heartbeat hvert 5. sekund. |
| **FRAKOBLET** | Ingen data mottatt på 20 sekunder. Kortet viser når dronen sist ble sett. |

Hvis merket blir stående på **PARING**, eller går over til **FRAKOBLET**, sjekker du fra dronen at den kan nå Fleet Manager på port 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

En linje som slutter på `succeeded!`, betyr at porten er åpen. Alt annet tyder på en brannmur, eller en mobiloperatør som blokkerer porten. Se [Drone frakoblet i Fleet Manager](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/).

## Send video og telemetri til en bakkestasjon

Paring starter ingen strømmer. For å fly fra QGroundControl eller Mission Planner må du [koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/) til VPN-et og legge til en [strømbinding](https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/). Fleet Manager gir hver binding sitt eget sett med porter (video, plass til kamera 2 og lyd, og telemetri), slik at flere droner kan strømme til én bakkestasjon samtidig. Den første dronen bruker standardportene 5600 og 14550. Les de andre fra kolonnen **Porter** i bindingen.

## Hvis paringen mislykkes

| Melding | Årsak og løsning |
| --- | --- |
| **Ugyldig paringskode** | Ingen slik kode finnes. Sjekk sifrene, eller hent en ny kode i UAVcast-Pro. |
| **Denne paringskoden er utløpt** | Mer enn 5 minutter har gått. Velg **Koble til Fleet Manager** på nytt i UAVcast-Pro. |
| **Denne paringskoden er allerede brukt** | Koden er allerede brukt, av deg eller en kollega. Sjekk **Flåte** for dronen før du parer på nytt. |
| **Lisensen eies ikke av noen medlemmer i denne organisasjonen** | Lisensen på dronen tilhører en e-post som ikke er medlem. Inviter den personen, eller be support legge e-posten til kontoen din. Se [Lisenser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Lisensen er utløpt** / **Lisensen er refundert** | Lisensen på dronen er ikke lenger aktiv. Forny den, eller aktiver en annen lisens i UAVcast-Pro. |
| **Denne UAV-en er allerede paret til en organisasjon** | Dronen tilhører en annen organisasjon. Den må fjernes der først. Se [Fjern eller overfør en drone](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/). |
| **For mange forsøk. Vent et minutt og prøv igjen.** | Mer enn 10 kodesjekker eller 5 paringsforsøk på ett minutt. Vent et minutt. |

Flere årsaker og sjekker: [Paringskode ugyldig eller utløpt](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/).

## Pare samme drone på nytt

Når du parer en drone på nytt inn i **samme** organisasjon, beholdes navnet, telemetrihistorikken og strømbindingene, og bare sertifikatet fornyes. Du trenger dette etter at du har valgt **Koble fra Fleet** i UAVcast-Pro, eller når Fleet Manager viser **Må pares på nytt**. Se [Par en drone på nytt](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/
