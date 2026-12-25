# Par på nytt, fjern eller flytt en drone

> Par en drone på nytt når Fleet Manager ber om det, fjern den fra organisasjonen, flytt den til en annen eller bytt ut følgedatamaskinen.

En drone hører til én organisasjon om gangen. Denne siden dekker de tre tingene du gjør med en eksisterende drone: par den på nytt, fjern den og flytt den til et annet sted.

## Par en drone på nytt

Ny paring fornyer tilkoblingssertifikatet til dronen. Dronen beholder oppføringen sin i Fleet Manager: navn, telemetrihistorikk, lagrede flyturer og strømbindinger blir som de er.

Du trenger det når:

- Fleet Manager viser **Må pares på nytt** på dronen, eller banneret **Denne dronen må pares på nytt** på siden. Fleet Manager har gått over til et nyere og strengere sertifikat, og denne dronen har fortsatt et gammelt.
- Noen har valgt **Koble fra Fleet** i UAVcast-Pro.

![Dronesiden med banneret Denne dronen må pares på nytt](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Dronesiden med banneret Denne dronen må pares på nytt, som forklarer trinnene Koble fra og Koble til Fleet Manager.*

1. I UAVcast-Pro på dronen åpner du **Flåtestyring** og velger **Koble fra Fleet**. Bekreft **Koble fra Fleet?** Hvis siden allerede viser **Koble til Fleet Manager**, hopper du over dette steget.
2. Velg **Koble til Fleet Manager** for å få en ny 8-sifret kode.
3. I Fleet Manager går du til **Flåte → Par enhet**, velger **samme organisasjon** og skriver inn koden. Følg veiviseren som i [Legg til den første dronen](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/).

Fjern ikke dronen i Fleet Manager først. Ved fjerning slettes historikken, mens ny paring beholder den.

## Fjern en drone

Bruk dette når en drone er utrangert, solgt eller skal over til en annen organisasjon. Bare eiere og administratorer.

1. Åpne dronens [dronesiden](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/) og velg **Fjern**.
2. Bekreft **Slett drone**.

Hvis dronen er tilkoblet, ber Fleet Manager først UAVcast-Pro om å avparre og venter i opptil 5 sekunder på svar. UAVcast-Pro viser da **Koble til Fleet Manager** igjen og forlater organisasjonens VPN.

Hvis dronen er frakoblet eller ikke svarer, spør **UAVcast svarer ikke** om du vil fortsette. **Slett likevel** fjerner den bare fra Fleet Manager. Neste gang du kan nå dronen, velger du **Koble fra Fleet** i UAVcast-Pro selv. Inntil da tror den fortsatt at den er paret.

![Bekreftelsesdialog for Slett drone med advarsel om at telemetri og kommandohistorikk fjernes](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialogen Slett drone for et utrangert flyskrog, som advarer om at all telemetri og all kommandohistorikk fjernes permanent.*

### Hva fjerning sletter

| Slettes | Beholdes |
| --- | --- |
| Dronens oppføring og navn | Oppføringene under **Siste aktivitet** |
| All lagret telemetri og flyhistorikk, inkludert lagrede flyturer | Lagrede oppdrag (de tilhører organisasjonen) |
| Kommandohistorikk og strømbindinger | Lisensen for UAVcast-Pro, som forblir aktivert på dronen |
| Dronens VPN-enhet |  |

> **Dette kan ikke angres**
>
> Det finnes ingen eksport av flyhistorikk før du fjerner en drone. Hvis du trenger dataene, spill av eller ta opp det du trenger i [Flyhistorikk](https://docs.uavmatrix.com/nb/fleet-manager/map/flight-history/) først.

## Flytt en drone til en annen organisasjon

Fleet Manager har ingen knapp for å overføre én enkelt drone, fordi historikken blir i organisasjonen som registrerte den. Slik flytter du en drone:

1. I den nåværende organisasjonen, [fjern dronen](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Historikken der slettes.
2. Sjekk at lisensen for UAVcast-Pro eies av et medlem av den nye organisasjonen. Se [Lisenser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/).
3. I den nye organisasjonen, [par dronen](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/).

Hvis du prøver å pare en drone som fortsatt tilhører en annen organisasjon, stopper Fleet Manager med **Denne dronen er allerede paret med en organisasjon**. Bare en eier eller administrator i den organisasjonen kan frigi den.

Hvis du vil overlevere en **hel flåte** med historikken (for eksempel når et selskap selges), beholder du organisasjonen og [overfører eierskapet](https://docs.uavmatrix.com/nb/fleet-manager/team/#transfer-ownership) til den nye eieren i stedet.

## Bytt ut følgedatamaskinen

Fleet Manager identifiserer en drone med en enhets-ID som UAVcast-Pro beregner fra følgedatamaskinens CPU-serienummer og oppstartsdisken (SD-kort eller SSD). En ny følgedatamaskin, eller et nytt SD-kort eller en ny SSD i den samme, vises som en **ny** drone. Å installere UAVcast-Pro på nytt på samme kort og disk beholder samme enhets-ID.

1. Fjern den gamle dronen i Fleet Manager (eller behold den til du ikke lenger trenger historikken).
2. Installer UAVcast-Pro på den nye datamaskinen og aktiver lisensen. Se [Aktiver lisensen din](https://docs.uavmatrix.com/nb/get-started/license-activation/).
3. Par den som en ny drone, og opprett strømbindingene på nytt.

Source: https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/
