# Lisens og aktivering

> Slik kjøper du en UAVcast-Pro-lisens, aktiverer den på en drone, sjekker enhetsplasser, fornyer lisensen og flytter den til ny Raspberry Pi eller nytt SD-kort ved å avregistrere den gamle enheten.

UAVcast-Pro trenger en aktivert lisensnøkkel på hver drone. Du kjøper en lisens i UAVmatrix-butikken, limer nøkkelen inn i **Applikasjon → Lisensbehandler** på dronen og velger **Valider**. Hver lisens har et antall enhetsplasser. Å aktivere en drone bruker én plass, og å avregistrere den frigjør plassen for en annen drone.

> Du trenger en UAVcast-Pro-lisens for å aktivere dronen. Kjøp en i UAVmatrix-butikken.
>
> [Kjøp UAVcast-Pro](https://uavmatrix.com/nb/checkout) · [Se planer og priser](https://uavmatrix.com/nb/products)

## Kjøp en lisens

Lisenser selges på [uavmatrix.com/products](https://uavmatrix.com/products/). Hver lisens inkluderer oppdateringer for hele perioden og [Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/), inkludert VPN-en for å nå dronen over 4G.

| Abonnement | Enhetsplasser | Gyldig i |
| --- | --- | --- |
| Basic | 1 | 1 år |
| Silver | 2 | 1 år |
| Gold | 4 | 2 år |

Butikksiden viser alltid gjeldende abonnementer og priser. Det finnes ingen gratis prøvelisens.

Etter betaling får du en ordrebekreftelse på e-post med **lisensnøkkelen**, som består av fem grupper med fire tegn i hver.

Nøkkelen finner du også i butikkontoen din under **Lisenser**, med enhetsplassene og utløpsdatoen.

> **Lisensperioden starter ved første aktivering**
>
> En lisens som kjøpes i dag og aktiveres neste måned, utløper én periode etter aktiveringsdatoen, ikke kjøpsdatoen.

## Aktiver lisensen på en drone

Dronen trenger internettilgang mens du aktiverer den (Wi-Fi, Ethernet eller modemet).

1. Åpne nettgrensesnittet til UAVcast-Pro. En ulisensiert enhet åpner alltid **Applikasjon**.
2. Under **Lisensbehandler** limer du nøkkelen inn i **Skriv inn lisensnøkkel**.
3. Velg **Valider**. Du ser *Lisensen er aktivert*, og resten av sidepanelet låses opp.

![Lisensbehandler i UAVcast-Pro som viser en aktiv lisens med registrert navn, tillatte og gjenstående enheter, utløpsdato og tabellen over aktiverte enheter](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Applikasjon → Lisensbehandler etter aktivering. Den gjeldende enheten er merket Nåværende under Aktiverte enheter.*

**Lisensdetaljer** viser:

| Felt | Betydning |
| --- | --- |
| **Registrert navn** | Butikkontoen lisensen tilhører. |
| **Lisensstatus** | **Aktiv**, **Inaktiv** eller **Utløpt**. |
| **Tillatte enheter** | Totalt antall enhetsplasser. |
| **Gjenstående enheter** | Ledige plasser. |
| **Aktiveringsdato** / **Utløpsdato** | Når lisensperioden startet og når den slutter. |

**Aktiverte enheter** lister opp alle dronene på denne lisensen med **Enhetsnavn**, **Vertsnavn** og **Aktiveringsdato**. Dronen du er på, er merket **Nåværende**. Velg **Rediger** for å gi en enhet et navn du kjenner igjen.

### Aktiveringsfeil

| Melding | Hva du gjør |
| --- | --- |
| *Maks antall aktiveringer er nådd. Avregistrer en annen enhet først, eller oppgrader lisensen.* | Alle plassene er i bruk. [Avregistrer en enhet](https://docs.uavmatrix.com/nb/get-started/license-activation/#unregister-a-device) eller legg til flere plasser. |
| *Ugyldig lisensnøkkel* | Sjekk for skrivefeil og ekstra mellomrom. Kopier nøkkelen fra butikkontoen din. |
| *Lisensen er allerede aktivert på denne enheten* | Ingenting å gjøre. Denne enheten har allerede en plass (for eksempel etter ny installasjon på samme SD-kort). |
| *Nettverksfeil! Kunne ikke hente lisensdetaljer…* | Enheten har ikke internett. Sjekk **Nettverk** og prøv igjen. |

## Slik sjekkes lisensen

- Dronen sjekker lisensen mot UAVmatrix-lisensserveren hver **4. time**.
- Hvis serveren ikke kan nås, beholder dronen sin sist kjente status. Du kan fly helt uten internett; ingenting låses når du er frakoblet.
- En enhet identifiseres med serienummeret til CPU-en og serienummeret til oppstartsdisken (SD-kort eller SSD). Ny installasjon på samme Pi og samme kort beholder identiteten og plassen. Et nytt SD-kort eller en ny SSD teller som en **ny enhet**.
- Lisensdataene på dronen er kryptert med denne identiteten, så en [databasesikkerhetskopi](https://docs.uavmatrix.com/nb/uavcast-pro/application-settings/#database) som gjenopprettes på annen maskinvare, må aktiveres på nytt.

## Avregistrer en enhet

Avregistrering frigjør en plass med én gang. Du kan avregistrere **en hvilken som helst** enhet på lisensen fra **en hvilken som helst** drone der lisensen er aktiv, ikke bare dronen du er på.

1. Gå til **Applikasjon → Lisensbehandler → Aktiverte enheter**.
2. Finn enheten og velg **Avregistrer**. Du ser *Enheten er avregistrert*.

Hvis du avregistrerer dronen du jobber med, blir den ulisensiert, og nettgrensesnittet låses til siden **Applikasjon** til du aktiverer en nøkkel igjen.

> **Du kan ikke avregistrere fra butikken**
>
> Butikken viser registrerte enheter, men kan ikke fjerne dem. Avregistrer fra UAVcast-Pro på en av lisensens enheter. Hvis alle enhetene på lisensen er tapt eller tørket, send e-post til [support@uavmatrix.com](mailto:support@uavmatrix.com) med lisensnøkkelen din.

## Flytt til ny maskinvare

Bruk dette når du bytter Pi, skifter SD-kort eller flytter fra en testbenk til flyet.

1. På den **gamle** enheten går du til **Applikasjon → Lisensbehandler** og velger **Avregistrer** ved siden av den. Gjør dette før du tørker kortet.
2. Installer UAVcast-Pro på den nye maskinvaren. Se [Installasjon](https://docs.uavmatrix.com/nb/get-started/installation/).
3. Aktiver den samme nøkkelen på den nye enheten.

Hvis den gamle enheten er død, avregistrerer du den fra en annen drone på samme lisens, eller du kontakter support.

## Forny eller oppgrader

Åpne lisensen i butikkontoen din og velg **Oppgraderingsalternativer**:

- **Forleng abonnementet** legger til en ny periode. Hvis lisensen fortsatt er gyldig, legges den nye perioden til den gjeldende utløpsdatoen. Hvis den har utløpt, starter den på fornyelsesdatoen. Nøkkelen er den samme.
- **Legg til enheter** legger til plasser på lisensen. En utløpt lisens må fornyes først.
- **Oppgrader nivå** flytter lisensen til et abonnement med flere plasser.

Dronen henter den nye utløpsdatoen og de nye plassene ved neste sjekk, innen 4 timer. For å oppdatere den med en gang velger du **Endre** i **Lisensbehandler**, skriver inn samme nøkkel og velger **Valider**.

## Når en lisens utløper

> **En utløpt lisens låser UAVcast-Pro**
>
> Når en lisens utløper, kan UAVcast-Pro ikke lenger brukes på noen av dronene på lisensen. Det kjører ikke videre på den installerte versjonen.

Når lisensserveren melder at lisensen har utløpt, markerer dronen seg selv som ulisensiert. Nettgrensesnittet åpner da bare **Applikasjon**, og telemetri, video, NTRIP og dynamisk DNS stopper ved neste omstart av tjenestene. Forny lisensen før utløpsdatoen for å unngå nedetid, og valider nøkkelen på nytt på dronen (eller vent på neste sjekk, innen 4 timer) for å låse den opp.

## Lisenser og Fleet Manager

Fleet Manager er inkludert i UAVcast-Pro-lisensen din og bruker den samme lisensen. En drone kan bare pares med en organisasjon hvis lisensen tilhører et medlem av organisasjonen. Hvis du kjøpte lisensen med en annen e-postadresse enn den du logger inn i Fleet Manager med, legger du til den e-postadressen i Fleet Manager (se [Lisenser i Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/licenses/)). Se [Par en drone med Fleet Manager](https://docs.uavmatrix.com/nb/uavcast-pro/fleet-pairing/).

Problemer med aktivering: se [Lisensaktivering mislyktes](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/nb/get-started/license-activation/
