# Licenser og pladser

> Hvordan UAVcast-Pro-licenser og enhedspladser afgør, hvilke droner du kan parre i Fleet Manager, og hvordan du bruger licenser købt med en anden e-mail.

Fleet Manager er inkluderet i din UAVcast-Pro-licens. Den har ikke sit eget abonnement, sine egne pladser eller egne planer. Hvad du kan parre, afgøres af dine UAVcast-Pro-licenser fra [UAVmatrix-butikken](https://uavmatrix.com/):

- **Droner:** hver parret drone kører UAVcast-Pro med en aktiveret licens. Hver aktivering bruger én af licensens **enhedspladser** i butikken („2 af 5 enhedspladser brugt“). Har du brug for flere droner? Køb flere licenser eller pladser. **Flåde → Brug for flere enheder? → Se abonnementer** fører dig til butikken.
- **Teammedlemmer:** gratis. Fleet Manager begrænser ikke, hvor mange du inviterer, og medlemmerne behøver ikke en egen licens.

> Fleet Manager følger med en UAVcast-Pro-licens. Hver drone, du parrer, skal have en.
>
> [Køb UAVcast-Pro](https://uavmatrix.com/da/checkout) · [Se planer og priser](https://uavmatrix.com/da/products)

## Hvad Fleet Manager kontrollerer, når du parrer

Når du indtaster en parringskode, slår Fleet Manager den licens op, der er aktiveret på dronen, og kontrollerer, at:

1. licensen findes og er aktiv, ikke udløbet og ikke refunderet, og
2. dens **ejers e-mail** (butikskontoen, der købte den) tilhører et **medlem af den organisation**, du parrer ind i, uanset rolle.

Hvis begge dele er opfyldt, bliver dronen parret. Fleet Manager kontrollerer igen, hver gang dronen parres igen.

| Meddelelse i parringsguiden | Betydning |
| --- | --- |
| **Licensen ejes ikke af nogen medlemmer i denne organisation** | Licensen tilhører en butikskonto, hvis e-mail ikke er medlem her. |
| **Licensen er udløbet** | Licensens udløbsdato er passeret. |
| **Licensen er blevet refunderet** | Licensen er blevet returneret. |
| **Ugyldig licensnøgle** | Butikken kender ikke licensen på dronen. Tjek aktiveringen i UAVcast-Pro. |

Licensen kontrolleres også ét trin tidligere, når UAVcast-Pro beder om en parringskode. Hvis UAVcast-Pro viser **Ugyldig eller inaktiv licens** i stedet for en kode, er licensen udløbet, refunderet eller ikke knyttet til en butikskonto.

Til aktiveringsproblemer på selve dronen, se [Aktivér din licens](https://docs.uavmatrix.com/da/get-started/license-activation/) og [Licensen kan ikke aktiveres](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/).

## Hvem bør eje licenserne

Fleet Manager matcher på e-mail, så planlæg, hvem der køber:

- **Enkleste:** organisationens ejer køber alle licenser med den e-mail, de logger ind på Fleet Manager med.
- **Flere købere:** alle medlemmers licenser tæller, også læsere. En kollega, der køber ind, kan være læser.
- **Kundeejede droner:** hvis en kunde har købt licenserne, så inviter kundens butiks-e-mail til din organisation (læser er nok).

## Licenser købt med en anden e-mail

Et almindeligt tilfælde: licenserne blev købt med `purchasing@company.com`, men piloten logger ind i Fleet Manager som `anna@company.com`. Parringen fejler med **Licensen ejes ikke af nogen medlemmer i denne organisation**.

Du har to måder at rette det på:

1. **Inviter købe-e-mailen** til organisationen. Den konto skal logge ind én gang for at acceptere invitationen.
2. **Bed UAVmatrix-support om at tilføje en licens-e-mail** til din konto. Support kan tilføje en eller flere ekstra e-mails til en Fleet Manager-bruger. Licenser, der ejes af en af disse e-mails, tæller så som brugerens, når der parres, i alle organisationer brugeren er medlem af.

Til at anmode om det, åbn en sag fra supportboblen (kategori **Generel henvendelse**), eller send en e-mail til [support@uavmatrix.com](mailto:support@uavmatrix.com) fra den adresse, du logger ind med, og angiv den eller de andre e-mails, licenserne blev købt med. Se [Support](https://docs.uavmatrix.com/da/fleet-manager/support/).

Godt at vide:

- E-mails matches uden hensyn til store og små bogstaver.
- Hver ekstra e-mail kan kun tilhøre én Fleet Manager-bruger.
- Kun UAVmatrix-support kan tilføje eller fjerne disse e-mails. De vises ikke i dine egne indstillinger.
- Licenserne bliver i den oprindelige butikskonto. Det ændrer kun, hvem Fleet Manager regner som ejer, når du parrer.

## Flytning af licenser mellem droner

En licens aktiveres pr. enhed i UAVcast-Pro, ikke i Fleet Manager. For at flytte en, frigør enhedspladsen i UAVcast-Pro eller i butikken, aktiver den på den nye drone, og [par den nye drone](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/). Se [Udskift companion-computeren](https://docs.uavmatrix.com/da/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/da/fleet-manager/licenses/
