# Lisensen i UAVcast-Pro aktiveres ikke

> Fiks Ugyldig lisensnøkkel, Maks antall aktiveringer er nådd og Aktivering av lisensen mislyktes i UAVcast-Pro: nøkkelen, internett, ledige plasser og byttet maskinvare.

Du skriver inn nøkkelen under **App → Lisensbehandler**, trykker på **Valider**, og får en feil i stedet for **Lisensen er aktivert**. Inntil en lisens er aktiv på denne enheten, sender alle sider deg tilbake til **App**.

> Du trenger en UAVcast-Pro-lisens for å aktivere dronen. Kjøp en i UAVmatrix-butikken.
>
> [Kjøp UAVcast-Pro](https://uavmatrix.com/nb/checkout) · [Se planer og priser](https://uavmatrix.com/nb/products)

![App-siden, Lisensbehandler med felt for lisensnøkkel, Lisensdetaljer og tabellen Aktiverte enheter](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*App → Lisensbehandler på en aktivert enhet: Lisensdetaljer og tabellen Aktiverte enheter, med denne enheten merket Gjeldende.*

| Det du ser | Sannsynlig årsak | Start på |
| --- | --- | --- |
| Ugyldig lisensnøkkel, eller ugyldig format på lisensnøkkelen | Skrivefeil, mellomrom, eller en nøkkel til et annet produkt | [Kontroll 1](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/#check-1) |
| Maks antall aktiveringer er nådd | Alle enhetsplassene på nøkkelen er i bruk | [Kontroll 2](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/#check-2) |
| Fungerte før, spør igjen etter nytt SD-kort eller nytt kort | Enheten regnes som en ny enhet | [Kontroll 3](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/#check-3) |
| Aktivering av lisensen mislyktes, eller ingenting skjer | Ingen internett, eller feil klokkeslett på enheten | [Kontroll 4](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/#check-4) |
| Kan ikke koble til lisenstjenesten | Bakgrunnstjenesten i UAVcast-Pro kjører ikke | [Kontroll 5](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/#check-5) |
| Lisensstatus: Utløpt | En lisens med tidsbegrenset varighet gikk ut | [Kontroll 6](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/#check-6) |

## Sjekk 1: Selve nøkkelen

1. Kopier nøkkelen fra bestillings-e-posten din, eller fra kontoen din på [uavmatrix.com](https://uavmatrix.com/), og lim den inn i feltet **Lisensnøkkel**. Å skrive den inn for hånd er den vanligste kilden til feil.
2. Sjekk at det ikke er mellomrom før eller etter nøkkelen.
3. Trykk på **Valider**.

## Sjekk 2: Frigjør en enhetsplass

Hver lisens tillater et fast antall enheter (**Tillatte enheter**). Når **Gjenstående enheter** er 0, mislykkes aktiveringen med **Maks antall aktiveringer er nådd. Fjern en annen enhet først, eller oppgrader lisensen.**

1. På en enhet der lisensen er aktiv, åpner du **App → Lisensbehandler → Aktiverte enheter**.
2. Finn enheten du ikke bruker lenger, og trykk på **Avregistrer**. Plassen blir ledig med én gang.
3. Aktiver den nye enheten.

Hvis du ikke kommer til noen aktiverte enheter, kontakt **[support@uavmatrix.com](mailto:support@uavmatrix.com)** med lisensnøkkelen, så kan de frigjøre en plass. For å få flere plasser kjøper du flere enheter til lisensen på [uavmatrix.com](https://uavmatrix.com/).

## Sjekk 3: Du byttet SD-kort eller kort

Lisensen er knyttet til maskinvaren, også lagringsenheten. Et nytt SD-kort, en ny SSD eller et nytt kort regnes som en ny enhet og tar en ny plass. Avregistrer den gamle oppføringen i **Aktiverte enheter**, før eller etter at du flytter den, som i sjekk 2. **Lisensen er allerede aktivert på denne enheten** er ikke en feil: nøkkelen var allerede aktiv her.

## Sjekk 4: Internettilgang og klokke

Aktivering kontakter lisensserveren til UAVmatrix over HTTPS (port 443), så enheten trenger fungerende internett akkurat da.

1. På enheten kjører du `curl -I https://uavmatrix.com`. Du bør få et HTTP-svar, ikke et tidsavbrudd.
2. Hvis du er på et mobilmodem, sjekk at det faktisk har internett: [Modemet har ikke internett](https://docs.uavmatrix.com/nb/troubleshooting/modem-no-internet/).
3. Sjekk datoen med `date`. En enhet med feil klokke kan ikke åpne HTTPS-forbindelser. Kort uten sanntidsklokke henter tiden fra internett etter oppstart, så vent et minutt etter oppstart og prøv igjen.

## Sjekk 5: Kan ikke koble til lisenstjenesten

Denne meldingen betyr at nettgrensesnittet ikke når bakgrunnstjenesten i UAVcast-Pro, ikke internett. Start den på nytt og prøv igjen:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Hvis den ikke forblir **active (running)**, [samler du loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **Lisensbehandler** valgt.

## Sjekk 6: Utløpt lisens

Lisensdetaljene viser **Lisensstatus:** og **Utløpsdato:**. En utløpt lisens må fornyes på [uavmatrix.com](https://uavmatrix.com/).

> **64-bit-operativsystem**
>
> UAVcast-Pro v6 kjører bare på et 64-bit-OS. Hvis du har kommet hit, er OS-en i orden. På et 32-bit-OS stopper installasjonsprogrammet allerede med *No installation candidate*.

## Fortsatt feil?

[Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) med **Lisensbehandler** valgt. De inneholder svarkoden fra lisensserveren, for eksempel `code 550` for ingen ledige plasser. Send dem sammen med de fire første og fire siste tegnene i nøkkelen din til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Bruker du Fleet Manager? En lisens som aktiveres fint, kan likevel bli avvist ved paring. Se [Paringskoden er ugyldig eller utløpt](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/).

Se også: [Aktiver lisensen din](https://docs.uavmatrix.com/nb/get-started/license-activation/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/
