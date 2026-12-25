# Onboarding af en flåde af droner med Fleet Manager

> Planlæg licenserne, og navngiv, par og forbind derefter 20+ UAVcast-Pro-droner til UAVmatrix Fleet Manager med teamroller, organisationens VPN og stream-bindinger.

Denne guide viser, hvordan du får en flåde på, lad os sige, 20 droner ind i [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/) på én gang: licenser, navngivning, parring, organisationens VPN og forbindelse af jordstationer til droner. Den forudsætter, at hver drone allerede kører UAVcast-Pro med flycontrolleren forbundet og med internetadgang.

## 1. Planlæg licenserne

To regler afgør, om en drone kan parres:

- **Hver drone skal have en aktiv UAVcast-Pro-licens** på enheden. En licens kan dække flere droner: antallet under **Tilladte enheder** er antallet af pladser. Til 20 droner har du brug for 20 pladser i alt, fordelt på en eller flere licenser.
- **Licensen skal ejes af et medlem af den organisation**, du parrer til. Fleet Manager matcher e-mailadressen på den butikskonto, der købte licensen, med medlemmernes e-mailadresser. Hvis indkøbet blev foretaget under en anden konto, skal du invitere den konto til organisationen eller bede support om at tilføje indkøbs-e-mailen til din bruger.

Tjek dette, inden parringsdagen: en drone, hvis licens tilhører en udenforstående, afvises med **Licensen ejes ikke af nogen medlemmer i denne organisation**.

## 2. Opsæt organisationen og teamet

1. Log ind på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) med din uavmatrix.com-konto, og opret organisationen. Se [Opsæt en organisation](https://docs.uavmatrix.com/da/fleet-manager/set-up-organization/).
2. Under **Team** inviterer du dine folk. Ejere og administratorer kan parre, styre og fjerne droner. Læsere kan kun se med. Se [Roller og rettigheder](https://docs.uavmatrix.com/da/fleet-manager/team/roles-and-permissions/).
3. Fordel parringsarbejdet mellem to eller tre administratorer, hvis du har mange droner. Hver bruger kan lave 5 parringer i minuttet. Grænsen forhindrer, at nogen gætter koder ved brute force, og den bremser også en person, der parrer 20 droner lige efter hinanden.

## 3. Navngiv hver drone, før den parres

Navnet, en drone har i UAVcast-Pro, bliver dens navn i Fleet Manager. Aftal et mønster, for eksempel `SURVEY-01` … `SURVEY-20`, og mærk flyrammerne i samme stil.

På hver drone åbner du UAVcast-Pro → **Flådestyring** og udfylder **Enhedsnavn**. Uden et navn vises dronen med sit værtsnavn. Du kan omdøbe den i Fleet Manager senere.

## 4. Par hver drone

Gentag for hver drone. Med to browservinduer side om side (dronens UAVcast-Pro og Fleet Manager) tager hver cirka et minut.

1. I UAVcast-Pro åbner du **Flådestyring** og trykker på **Forbind til Fleet Manager**. En 8-cifret **Parringskode** vises. Den udløber efter 5 minutter.
2. I Fleet Manager går du til **Flåde → Par enhed**.
3. **Vælg organisation**, og derefter **Indtast parringskode**.
4. **Bekræft enhed**: Kontrollér navn, værtsnavn, arkitektur og UAVcast-version, så du parrer den drone, du tror, du parrer.
5. **VPN-forbindelse**: markér **Aktivér VPN for denne UAV**, hvis jordstationer skal nå dronen over organisationens VPN. Hvis dronen allerede bruger Tailscale, flytter **Erstat eksisterende VPN med Fleet Manager-netværket** den over på organisationens netværk.
6. **Fuldfør parring**. I UAVcast-Pro skifter **Fleet-forbindelse** til **Forbundet**.

![Fleet Manager-parringsguiden på trinnet Bekræft enhed med UAV-navn, værtsnavn, arkitektur og UAVcast-version](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flåde → Par enhed, trin Bekræft enhed.*

Fejl og hvad de betyder: [Parringskode ugyldig eller udløbet](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/). Hele guiden beskrives under [Par din første UAV](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/).

## 5. Tjek flåden

Åbn **Flåde**. Hver drone skal stå på listen som online. På **Flådekort** vises hver drone på sin GPS-position, når dens flycontroller har en fix. En drone, der viser **Offline**, har ikke rapporteret i 20 sekunder. Se [Drone offline i Fleet Manager](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/).

## 6. Forbind jordstationerne

1. Gå til **Netværk**, og tryk på **Aktivér VPN-netværk**, hvis organisationens VPN ikke er slået til endnu.
2. Tryk på **Forbind en enhed**, vælg **Jordstation (GCS)**, og kopiér **GCS-forbindelseskommando**. Kør den i en terminal **på jordstationens laptop**, med Tailscale installeret. Indsæt den ikke i UAVcast-Pro.
3. Laptoppen vises under **Jordstationer**, når den er forbundet.
4. Under **Stream-bindinger** trykker du på **Tilføj stream-binding** og forbinder hver drone med den jordstation, der skal modtage den. Dronen skal være online, fordi Fleet Manager sender destinationen til den.
5. Hver binding får sin egen blok af porte på jordstationen: den første drone bruger standarderne, 5600 (video) og 14550 (telemetri), og hver ekstra drone får den næste ledige blok. Indstil jordstationssoftwaren med de porte, der vises på hver binding.

![Fleet Manager-siden Netværk med stream-bindinger, der forbinder flere droner til én jordstation med automatisk tildelte porte](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Netværk → Stream-bindinger: hver binding viser sin jordstation og sine video- og telemetriporte.*

Detaljer: [Forbind en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/) og [Stream-bindinger](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/).

> **Dobbelt stream og lyd**
>
> Hver binding får sin egen blok af porte på jordstationen, med plads til dronens andet kamera og lyd efter dens videoport, så flere droner kan dele én jordstation.

## 7. Til daglig brug

- **Ny parring påkrævet**: Når Fleet Manager viser denne badge, parrer du dronen igen én gang fra UAVcast-Pro. Den beholder sit navn og sin historik. Se [Fjern eller overfør en UAV](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/).
- **Når du udskifter en drones SD-kort eller board**, frigøres der ikke noget af sig selv: afregistrér den gamle enhed under **Applikation → Licensadministration → Aktiverede enheder** på en drone, der bruger den samme licens, og par derefter den nye.
- **Fjernarbejde på en drone**: Siden UAV-detaljer i Fleet Manager har en terminal, logfiler og handlinger som genstart. Se [UAV-detaljer](https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/da/guides/fleet-onboarding/
