# Lisenser og plasser

> Hvordan UAVcast-Pro-lisenser og enhetsplasser avgjør hvilke droner du kan pare i Fleet Manager, og hvordan du bruker lisenser kjøpt med en annen e-post.

Fleet Manager er inkludert i UAVcast-Pro-lisensen din. Den har ikke egne abonnementer, plasser eller planer. Hvilke droner du kan pare, avgjøres av UAVcast-Pro-lisensene dine fra [UAVmatrix-butikken](https://uavmatrix.com/):

- **Droner:** Hver paret drone kjører UAVcast-Pro med en aktivert lisens. Hver aktivering bruker én enhetsplass i butikken (**Device Slots**), for eksempel «2 av 5 enhetsplasser brukt». Trenger du flere droner? Kjøp flere lisenser eller enhetsplasser. **Flåte → Trenger du flere enheter? → Se abonnementer** tar deg til butikken.
- **Teammedlemmer:** Gratis. Fleet Manager begrenser ikke hvor mange du inviterer, og medlemmene trenger ikke en egen lisens.

> Fleet Manager følger med en UAVcast-Pro-lisens. Hver drone du parer, trenger én.
>
> [Kjøp UAVcast-Pro](https://uavmatrix.com/nb/checkout) · [Se planer og priser](https://uavmatrix.com/nb/products)

## Hva Fleet Manager sjekker når du parer

Når du skriver inn en paringskode, slår Fleet Manager opp lisensen som er aktivert på dronen, og sjekker at:

1. lisensen finnes og er aktiv, ikke utløpt og ikke refundert, og
2. **e-posten til eieren** (butikkontoen som kjøpte den) tilhører et **medlem av organisasjonen** du parer inn i, i hvilken som helst rolle.

Hvis begge stemmer, blir dronen paret. Fleet Manager sjekker på nytt hver gang dronen paires på nytt.

| Melding i paringsveiviseren | Betydning |
| --- | --- |
| **Lisensen eies ikke av noen medlemmer i denne organisasjonen** | Lisensen tilhører en butikkonto med en e-post som ikke er medlem her. |
| **Lisensen er utløpt** | Utløpsdatoen for lisensen er passert. |
| **Lisensen er refundert** | Lisensen ble returnert. |
| **Ugyldig lisensnøkkel** | Butikken kjenner ikke lisensen på dronen. Sjekk aktiveringen i UAVcast-Pro. |

Lisensen sjekkes også ett steg tidligere, når UAVcast-Pro ber om en paringskode. Hvis UAVcast-Pro viser **Ugyldig eller inaktiv lisens** i stedet for en kode, er lisensen utløpt, refundert eller ikke koblet til en butikkonto.

For aktiveringsproblemer på selve dronen, se [Aktiver lisensen din](https://docs.uavmatrix.com/nb/get-started/license-activation/) og [Lisensen aktiveres ikke](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/).

## Hvem bør eie lisensene

Fleet Manager matcher på e-post, så planlegg hvem som kjøper:

- **Enklest:** Eieren av organisasjonen kjøper alle lisensene med e-posten de logger inn i Fleet Manager med.
- **Flere kjøpere:** Lisensene til alle medlemmer teller, også observatører. En kollega som kjøper, kan være Observatør.
- **Kundeeide droner:** Hvis en kunde kjøpte lisensene, inviter kundens e-post fra butikken til organisasjonen din (Observatør er nok).

## Lisenser kjøpt med en annen e-post

Et vanlig tilfelle: Lisensene ble kjøpt med `purchasing@company.com`, men piloten logger inn i Fleet Manager som `anna@company.com`. Paringen mislykkes med **Lisensen eies ikke av noen medlemmer i denne organisasjonen**.

Du har to måter å fikse det på:

1. **Inviter e-posten som kjøpte** til organisasjonen. Den kontoen må logge inn én gang for å godta invitasjonen.
2. **Be UAVmatrix-support legge til en lisens-e-post** på kontoen din. Support kan legge til én eller flere ekstra e-poster på en Fleet Manager-bruker. Lisenser som eies av en av disse e-postene, teller da som brukerens når dronen paires, i alle organisasjoner brukeren er medlem av.

For å be om det åpner du en sak fra supportboblen (kategorien **Generell henvendelse**), eller sender e-post til [support@uavmatrix.com](mailto:support@uavmatrix.com) fra adressen du logger inn med. Oppgi den eller de andre e-postadressene lisensene ble kjøpt med. Se [Support](https://docs.uavmatrix.com/nb/fleet-manager/support/).

Greit å vite:

- E-postadresser matches uavhengig av store og små bokstaver.
- Hver ekstra e-post kan tilhøre bare én Fleet Manager-bruker.
- Bare UAVmatrix-support kan legge til eller fjerne disse e-postene. De vises ikke i dine egne innstillinger.
- Lisensene blir værende på den opprinnelige butikkontoen. Dette endrer bare hvem Fleet Manager regner som eier når du parer.

## Flytte lisenser mellom droner

En lisens aktiveres per enhet i UAVcast-Pro, ikke i Fleet Manager. For å flytte den frigjør du enhetsplassen i UAVcast-Pro eller i butikken, aktiverer den på den nye dronen, og [parer den nye dronen](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/). Se [Bytt ut følgedatamaskinen](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/nb/fleet-manager/licenses/
