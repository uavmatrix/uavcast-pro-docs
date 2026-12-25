# UAVcast-Pro-licensen aktiveres ikke

> Ret Ugyldig licensnøgle, Det maksimale antal aktiveringer er nået og Licensaktiveringen mislykkedes i UAVcast-Pro: nøglen, internet, ledige pladser og udskiftet hardware.

Du indtaster nøglen under **Applikation → Licensadministration**, trykker på **Validér** og får en fejl i stedet for **Licensen er aktiveret**. Indtil en licens er aktiv på denne enhed, sender alle sider dig tilbage til **Applikation**.

> Du skal bruge en UAVcast-Pro-licens for at aktivere dronen. Køb en i UAVmatrix-butikken.
>
> [Køb UAVcast-Pro](https://uavmatrix.com/da/checkout) · [Se planer og priser](https://uavmatrix.com/da/products)

![Siden Applikation med Licensadministration, feltet til licensnøgle, Licensdetaljer og tabellen Aktiverede enheder](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Applikation → Licensadministration på en aktiveret enhed: Licensdetaljer og tabellen Aktiverede enheder, hvor denne enhed er markeret Aktuel.*

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Ugyldig licensnøgle, eller Ugyldigt format for licensnøgle | Tastefejl, mellemrum, eller en nøgle til et andet produkt | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/#check-1) |
| Det maksimale antal aktiveringer er nået | Alle enhedspladserne på nøglen er i brug | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/#check-2) |
| Virkede før, men spørger igen efter et nyt SD-kort eller nyt board | Enheden tæller som en ny enhed | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/#check-3) |
| Licensaktiveringen mislykkedes, eller der sker ingenting | Intet internet, eller forkert tid på enheden | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/#check-4) |
| Kan ikke oprette forbindelse til licenstjenesten | UAVcast-Pro-baggrundstjenesten kører ikke | [Tjek 5](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/#check-5) |
| Licensstatus: Udløbet | En tidsbegrænset licens er udløbet | [Tjek 6](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/#check-6) |

## Tjek 1: Selve nøglen

1. Kopiér nøglen fra din ordre-e-mail eller din konto på [uavmatrix.com](https://uavmatrix.com/), og indsæt den i feltet **Licensnøgle**. At skrive nøglen af er den hyppigste kilde til fejl.
2. Sørg for, at der ikke er mellemrum før eller efter nøglen.
3. Tryk på **Validér**.

## Tjek 2: Frigør en enhedsplads

Hver licens tillader et fast antal enheder (**Tilladte enheder**). Når **Resterende enheder** er 0, mislykkes aktiveringen med **Det maksimale antal aktiveringer er nået. Deaktivér først en anden enhed, eller opgrader din licens.**

1. På en enhed, hvor licensen er aktiv, går du til **Applikation → Licensadministration → Aktiverede enheder**.
2. Find den enhed, du ikke længere bruger, og tryk på **Afregistrer**. Pladsen frigives med det samme.
3. Aktivér den nye enhed.

Kan du ikke nå en aktiveret enhed, så kontakt **[support@uavmatrix.com](mailto:support@uavmatrix.com)** med licensnøglen, så kan de frigive en plads. Vil du have flere pladser, køber du flere enheder til licensen på [uavmatrix.com](https://uavmatrix.com/).

## Tjek 3: Du har udskiftet SD-kortet eller boardet

Licensen er knyttet til hardwaren, inklusive lagerenheden. Et nyt SD-kort, en ny SSD eller et nyt board tæller som en ny enhed og tager en ny plads. Afregistrér den gamle post under **Aktiverede enheder**, før eller efter du flytter, som i tjek 2. **Licensen er allerede aktiveret på denne enhed** er ikke en fejl: nøglen var allerede aktiv her.

## Tjek 4: Internetadgang og tid

Aktivering kontakter UAVmatrix’ licensserver over HTTPS (port 443), så enheden skal have fungerende internet på det tidspunkt.

1. Kør `curl -I https://uavmatrix.com` på enheden. Du skal få et HTTP-svar, ikke en timeout.
2. Bruger du et mobilmodem, så tjek at det faktisk har internet: [4G-modem tilsluttet, men intet internet](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/).
3. Tjek datoen med `date`. En enhed med forkert ur kan ikke åbne HTTPS-forbindelser. Boards uden realtidsur henter tiden fra internettet efter opstart, så vent et minut efter opstart, og prøv igen.

## Tjek 5: Kan ikke oprette forbindelse til licenstjenesten

Denne meddelelse betyder, at webgrænsefladen ikke kan nå UAVcast-Pros egen baggrundstjeneste, ikke internettet. Genstart den, og prøv igen:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Bliver den ikke ved med at vise **active (running)**, så [indsaml logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **Licensadministration** valgt.

## Tjek 6: Udløbet licens

Licensdetaljerne viser **Licensstatus:** og **Udløbsdato:**. En udløbet licens skal fornyes på [uavmatrix.com](https://uavmatrix.com/).

> **64-bit operativsystem**
>
> UAVcast-Pro v6 kører kun på et 64-bit OS. Er du nået hertil, er OS'et i orden. På et 32-bit OS stopper installationsprogrammet allerede med *No installation candidate*.

## Stadig fejl?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **Licensadministration** valgt. De indeholder svarkoden fra licensserveren, for eksempel `code 550` for ingen ledige pladser. Send dem sammen med de første og sidste fire tegn af nøglen til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Bruger du Fleet Manager? En licens, der aktiveres fint, kan stadig blive afvist ved parring. Se [Parringskode ugyldig eller udløbet](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/).

Relateret: [Aktivér din licens](https://docs.uavmatrix.com/da/get-started/license-activation/)

Source: https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/
