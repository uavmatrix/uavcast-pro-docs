# Par igen, fjern eller overfør en drone

> Par en drone igen, når Fleet Manager beder om det, fjern den fra din organisation, flyt den til en anden eller udskift dens companion-computer.

En drone hører til én organisation ad gangen. Denne side handler om de tre ting, du gør ved en eksisterende drone: parre den igen, fjerne den og flytte den til et andet sted.

## Par dronen igen

Når du parrer igen, fornyes dronens forbindelsescertifikat. Dronen beholder sin post i Fleet Manager: navn, telemetrihistorik, gemte flyvninger og stream-bindinger bliver, som de er.

Du har brug for det, når:

- Fleet Manager viser **Ny parring påkrævet** på dronen, eller banneret **Denne UAV skal parres igen** på dens side. Fleet Manager er gået over til et nyere og strengere certifikat, og denne drone har stadig et gammelt.
- Nogen har valgt **Afbryd forbindelsen til Fleet** i UAVcast-Pro.

![UAV-siden med banneret Denne UAV skal parres igen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*UAV-siden med banneret Denne UAV skal parres igen, der forklarer trinene Afbryd og Forbind til Fleet Manager.*

1. Åbn **Flådestyring** i dronens UAVcast-Pro-grænseflade, og vælg **Afbryd forbindelsen til Fleet**. Bekræft **Afbryd forbindelsen til Fleet?** Hvis siden allerede viser **Forbind til Fleet Manager**, springer du dette trin over.
2. Vælg **Forbind til Fleet Manager** for at få en ny kode med 8 cifre.
3. Gå i Fleet Manager til **Flåde → Par enhed**, vælg **den samme organisation**, og indtast koden. Følg guiden som i [Tilføj din første drone](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/).

Fjern ikke dronen i Fleet Manager først. Når du fjerner den, slettes historikken; når du parrer igen, bevares den.

## Fjern en drone

Brug det, når en drone er udtjent, solgt eller flyttes til en anden organisation. Kun ejere og administratorer.

1. Åbn dronens [UAV-side](https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/), og vælg **Fjern**.
2. Bekræft **Slet UAV**.

Hvis dronen er online, beder Fleet Manager først UAVcast-Pro om at fjerne parringen og venter op til 5 sekunder på svar. Derefter viser UAVcast-Pro igen **Forbind til Fleet Manager** og forlader organisationens VPN.

Hvis dronen er offline eller ikke svarer, spørger **UAVcast svarer ikke**, om du vil fortsætte. **Slet alligevel** fjerner den kun fra Fleet Manager. Næste gang du kan nå dronen, skal du selv vælge **Afbryd forbindelsen til Fleet** i UAVcast-Pro. Indtil da tror den stadig, at den er parret.

![Bekræftelsesdialog for Slet UAV med en advarsel om, at telemetri og kommandohistorik fjernes](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialogen Slet UAV for en udtjent drone, der advarer om, at al telemetridata og kommandohistorik fjernes permanent.*

### Hvad fjernelse sletter

| Slettet | Beholdt |
| --- | --- |
| Dronens post og dens navn | Poster under **Seneste aktivitet** |
| Al gemt telemetri og flyvehistorik, inklusive gemte flyvninger | Gemte missioner (de hører til organisationen) |
| Kommandohistorik og stream-bindinger | UAVcast-Pro-licensen, som forbliver aktiveret på dronen |
| Dronens VPN-enhed |  |

> **Det kan ikke fortrydes**
>
> Der findes ingen eksport af flyvehistorik, før du fjerner en drone. Har du brug for dataene, så afspil eller optag det, du skal bruge, fra [Flyvehistorik](https://docs.uavmatrix.com/da/fleet-manager/map/flight-history/) først.

## Flyt en drone til en anden organisation

Fleet Manager har ingen knap til at overføre en enkelt drone, fordi historikken bliver i den organisation, der har optaget den. Sådan flytter du en drone:

1. I den nuværende organisation [fjerner du dronen](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Historikken derfra slettes.
2. Sørg for, at dronens UAVcast-Pro-licens ejes af et medlem af den nye organisation. Se [Licenser](https://docs.uavmatrix.com/da/fleet-manager/licenses/).
3. I den nye organisation [parrer du dronen](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/).

Hvis du prøver at parre en drone, der stadig hører til en anden organisation, stopper Fleet Manager med **Denne UAV er allerede parret med en organisation**. Kun en ejer eller administrator i den organisation kan frigive den.

Hvis du vil overdrage en **hel flåde** med historik (for eksempel når en virksomhed sælges), så behold organisationen og [overdrag ejerskabet](https://docs.uavmatrix.com/da/fleet-manager/team/#transfer-ownership) til den nye ejer i stedet.

## Udskift companion-computeren

Fleet Manager genkender en drone på et enheds-ID, som UAVcast-Pro beregner ud fra companion-computerens CPU-serienummer og dens opstartsdisk (SD-kort eller SSD). En ny companion-computer, eller et nyt SD-kort eller en ny SSD i den samme, vises som en **ny** drone. Hvis du geninstallerer UAVcast-Pro på det samme printkort og den samme disk, beholdes det samme enheds-ID.

1. Fjern den gamle drone i Fleet Manager (eller behold den, indtil du ikke længere har brug for dens historik).
2. Installér UAVcast-Pro på den nye computer, og aktivér licensen. Se [Aktivér din licens](https://docs.uavmatrix.com/da/get-started/license-activation/).
3. Par den som en ny drone, og opret stream-bindingerne igen.

Source: https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/
