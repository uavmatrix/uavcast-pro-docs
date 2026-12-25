# Dashbord

> Les Fleet Manager-dashbordet med ett blikk: droner totalt og tilkoblet, teamstørrelse, statuslisten for droner, kom i gang-listen og aktivitetsloggen.

**Dashbord** er den første siden etter innlogging. Den svarer på tre spørsmål: hvor mange droner som er oppe akkurat nå, hvilke de er, og hva teamet har endret nylig.

![Fleet Manager-dashbordet med fire statistikkort, listen Status for droner og Siste aktivitet](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Dashbord: de fire statistikkortene, Status for droner med batteri og GPS per drone, og Siste aktivitet fra teamet.*

## Statistikkort

| Kort | Viser |
| --- | --- |
| **Droner totalt** | Droner paret til organisasjonen du har åpen (*I denne organisasjonen*). |
| **Tilkoblet** | Droner i denne organisasjonen som er tilkoblet akkurat nå, og som har sendt data innen de siste 20 sekundene (*Tilkoblet nå*). |
| **Organisasjoner** | Organisasjonene du er medlem av. |
| **Teammedlemmer** | Medlemmer av organisasjonen du har åpen. |

Bytt organisasjon i sidepanelet for å se tallene for en annen organisasjon.

## Status for droner

En liste over de droner du sist så, med status, batteri og siste innsjekk. Velg en drone for å åpne [siden for dronen](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/), eller **Vis alle** for å gå til [Flåte](https://docs.uavmatrix.com/nb/fleet-manager/fleet/).

## Kom i gang

Nye organisasjoner ser en sjekkliste med to steg, til begge er gjort:

1. **Opprett eller bli med i en organisasjon** (**Gå til Team**)
2. **Par en drone (UAVcast)** (**Par enhet**), fullført når organisasjonen har minst én drone

Følg [Legg til den første dronen](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/) for det andre steget.

## Siste aktivitet

De siste 10 hendelsene i organisasjonen din, med hvem som gjorde dem. Fleet Manager logger blant annet:

- droner paret, paret på nytt og fjernet
- strømbindinger opprettet og fjernet, bakkestasjoner tildelt
- medlemmer invitert og fjernet, rolleendringer og eierskifte
- VPN aktivert eller deaktivert

Aktivitetsloggen beholdes når en drone eller et medlem fjernes, så du fortsatt kan se hvem som gjorde hva.

Source: https://docs.uavmatrix.com/nb/fleet-manager/dashboard/
