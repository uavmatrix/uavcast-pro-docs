# Legg inn en flåte med droner i Fleet Manager

> Planlegg lisenser, og gi navn til, par og koble til 20+ UAVcast-Pro-droner i UAVmatrix Fleet Manager, med teamroller, VPN for organisasjonen og strømbindinger.

Denne guiden viser deg hvordan du får en flåte på, la oss si 20 droner, inn i [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/) på én gang: lisenser, navngiving, paring, VPN for organisasjonen og koblinger fra bakkestasjoner til droner. Den forutsetter at hver drone allerede kjører UAVcast-Pro med flykontrolleren tilkoblet og har internettilgang.

## 1. Planlegg lisensene

To regler avgjør om en drone kan pares:

- **Hver drone trenger en aktiv UAVcast-Pro-lisens** på enheten. Én lisens kan dekke flere droner: antallet i **Tillatte enheter** er antall plasser. For 20 droner trenger du 20 plasser totalt, fordelt på én eller flere lisenser.
- **Lisensen må eies av et medlem av organisasjonen** du parer inn i. Fleet Manager matcher e-postadressen til butikkontoen som kjøpte lisensen med e-postadressene til medlemmene. Hvis kjøpet ble gjort på en annen konto, inviterer du den kontoen til organisasjonen, eller ber support legge til e-postadressen fra kjøpet på brukeren din.

Sjekk dette før paringsdagen: en drone der lisensen tilhører en utenforstående, blir avvist med **Lisensen eies ikke av noen medlemmer i denne organisasjonen**.

## 2. Sett opp organisasjonen og teamet

1. Logg inn på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) med kontoen din på uavmatrix.com, og opprett organisasjonen. Se [Sett opp en organisasjon](https://docs.uavmatrix.com/nb/fleet-manager/set-up-organization/).
2. Under **Team** inviterer du folkene dine. Eiere og administratorer kan pare, styre og fjerne droner. Lesere kan bare følge med. Se [Roller og tillatelser](https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/).
3. Del paringsarbeidet mellom to eller tre administratorer hvis du har mange droner. Hver bruker kan gjøre 5 paringer per minutt. Grensen stopper bruteforce-gjetting, og den bremser også at én person parer 20 droner rett etter hverandre.

## 3. Gi hver drone et navn før paring

Navnet en drone har i UAVcast-Pro, blir navnet i Fleet Manager. Bli enige om et mønster, for eksempel `SURVEY-01` … `SURVEY-20`, og merk rammene i samsvar med det.

På hver drone åpner du UAVcast-Pro → **Flåtestyring** og fyller inn **Enhetsnavn**. Uten navn vises dronen med vertsnavnet sitt. Du kan gi den nytt navn i Fleet Manager senere.

## 4. Par hver drone

Gjenta for hver drone. Med to nettleservinduer side om side (dronens UAVcast-Pro og Fleet Manager) tar hver omgang omtrent ett minutt.

1. I UAVcast-Pro åpner du **Flåtestyring** og trykker på **Koble til Fleet Manager**. En 8-sifret **Paringskode** vises. Den utløper etter 5 minutter.
2. I Fleet Manager går du til **Flåte → Par enhet**.
3. **Velg organisasjon**, og deretter **Skriv inn paringskoden**.
4. **Bekreft enhet**: kontroller navnet, vertsnavnet, arkitekturen og UAVcast-versjonen, slik at du parer den dronen du tror du parer.
5. **VPN-tilkobling**: kryss av for **Aktiver VPN for denne dronen** hvis bakkestasjoner skal nå dronen over VPN-en til organisasjonen. Hvis dronen allerede bruker Tailscale, flytter **Erstatt eksisterende VPN med Fleet Manager-nettverket** den over til nettverket til organisasjonen.
6. **Fullfør paringen**. I UAVcast-Pro endres **Fleet-tilkobling** til **Tilkoblet**.

![Paringsveiviseren i Fleet Manager på trinnet Bekreft enhet, med navn på UAV, vertsnavn, arkitektur og UAVcast-versjon](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flåte → Par enhet, trinnet Bekreft enhet.*

Feil og hva de betyr: [Paringskoden er ugyldig eller utløpt](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/). Hele veiviseren er beskrevet i [Par din første UAV](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/).

## 5. Sjekk flåten

Åpne **Flåte**. Alle droner skal stå oppført som på nett. På **Flåtekart** vises hver drone på GPS-posisjonen sin når flykontrolleren har fått 3D-fiks. En drone som viser **Frakoblet**, har ikke meldt fra på 20 sekunder: se [Drone frakoblet i Fleet Manager](https://docs.uavmatrix.com/nb/troubleshooting/drone-offline-fleet-manager/).

## 6. Koble til bakkestasjonene

1. Gå til **Nettverk** og trykk på **Aktiver VPN-nettverk** hvis VPN-en til organisasjonen ikke er på ennå.
2. Trykk på **Koble til en enhet**, velg **Bakkestasjon (GCS)** og kopier **Tilkoblingskommando for GCS**. Kjør den i en terminal på bakkestasjonens bærbare PC, med Tailscale installert. Ikke lim den inn i UAVcast-Pro.
3. Den bærbare PC-en vises under **Bakkestasjoner** når den er tilkoblet.
4. Under **Strømbindinger** trykker du på **Legg til strømbinding**, og kobler hver drone til bakkestasjonen som skal motta den. Dronen må være på nett, fordi Fleet Manager sender målet til den.
5. Hver binding får sin egen blokk med porter på bakkestasjonen: den første dronen bruker standardverdiene, 5600 (video) og 14550 (telemetri), og hver ny drone får neste ledige blokk. Sett opp programvaren på bakkestasjonen med portene som vises på hver binding.

![Nettverkssiden i Fleet Manager med strømbindinger som kobler flere droner til én bakkestasjon, med automatisk tildelte porter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Nettverk → Strømbindinger: hver binding viser bakkestasjonen og video- og telemetriportene.*

Detaljer: [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/) og [Strømbindinger](https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/).

> **Dobbel strøm og lyd**
>
> Hver binding får sin egen blokk med porter på bakkestasjonen, med plass til dronens andre kamera og lyd etter videoporten, slik at flere droner kan dele én bakkestasjon.

## 7. Daglig bruk

- **Må pares på nytt**: Når Fleet Manager viser dette merket, par dronen på nytt én gang fra UAVcast-Pro. Den beholder navnet og historikken. Se [Fjern eller overfør en UAV](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/).
- **Bytter du SD-kort eller kort i en drone**, frigjør det ingen plass av seg selv. Fjern registreringen av den gamle enheten under **App → Lisensadministrasjon → Aktiverte enheter** på alle droner som bruker samme lisens, og par deretter den nye.
- **Arbeid på en drone på avstand**: Siden med UAV-detaljer i Fleet Manager har en terminal, logger og handlinger, for eksempel omstart. Se [UAV-detaljer](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/nb/guides/fleet-onboarding/
