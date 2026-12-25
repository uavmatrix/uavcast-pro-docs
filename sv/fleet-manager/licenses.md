# Licenser och platser

> Hur UAVcast-Pro-licenser och enhetsplatser avgör vilka drönare du kan parkoppla i Fleet Manager, och hur du använder licenser köpta med en annan e-postadress.

Fleet Manager ingår i din UAVcast-Pro-licens. Den har inget eget abonnemang och inga egna platser. Vilka drönare du kan parkoppla avgörs av dina UAVcast-Pro-licenser från [UAVmatrix Store](https://uavmatrix.com/):

- **Drönare:** varje parkopplad drönare kör UAVcast-Pro med en aktiverad licens. Varje aktivering använder en av licensens **Enhetsplatser** i butiken (”2 av 5 enhetsplatser används”). Behöver du fler drönare? Köp fler licenser eller platser. **Flotta → Behöver du fler enheter? → Visa abonnemang** tar dig till butiken.
- **Teammedlemmar:** kostnadsfritt. Fleet Manager begränsar inte hur många du bjuder in, och medlemmar behöver ingen egen licens.

> Fleet Manager ingår i en UAVcast-Pro-licens. Varje drönare du parkopplar behöver en.
>
> [Köp UAVcast-Pro](https://uavmatrix.com/sv/checkout) · [Se abonnemang och priser](https://uavmatrix.com/sv/products)

## Vad Fleet Manager kontrollerar vid parkoppling

När du anger en parkopplingskod letar Fleet Manager upp licensen som är aktiverad på den drönaren och kontrollerar att:

1. licensen finns och är aktiv, inte har gått ut och inte har återbetalats, och
2. dess **ägarens e-post** (butikskontot som köpte den) tillhör en **medlem i organisationen** du parkopplar till, i vilken roll som helst.

Om båda stämmer parkopplas drönaren. Fleet Manager kontrollerar igen varje gång drönaren parkopplas om.

| Meddelande i parkopplingsguiden | Betydelse |
| --- | --- |
| **Licensen ägs inte av någon medlem i den här organisationen** | Licensen tillhör ett butikskonto vars e-post inte är medlem här. |
| **Licensen har gått ut** | Licensens utgångsdatum har passerat. |
| **Licensen har återbetalats** | Licensen har returnerats. |
| **Ogiltig licensnyckel** | Butiken känner inte till licensen på drönaren. Kontrollera aktiveringen i UAVcast-Pro. |

Licensen kontrolleras också ett steg tidigare, när UAVcast-Pro ber om en parkopplingskod. Om UAVcast-Pro visar **Ogiltig eller inaktiv licens** i stället för en kod, har licensen gått ut, blivit återbetald eller inte är kopplad till något butikskonto.

För aktiveringsproblem på drönaren själv, se [Aktivera din licens](https://docs.uavmatrix.com/sv/get-started/license-activation/) och [Licensen aktiveras inte](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/).

## Vem bör äga licenserna

Fleet Manager matchar på e-post, så planera vem som köper:

- **Enklast:** organisationens Ägare köper alla licenser med den e-postadress de loggar in i Fleet Manager med.
- **Flera köpare:** alla medlemmars licenser räknas, även Betraktare. En kollega som köper kan vara Betraktare.
- **Kundägda drönare:** om en kund köpte licenserna, bjud in kundens butiks-e-post till din organisation (Betraktare räcker).

## Licenser köpta med en annan e-postadress

Ett vanligt fall: licenserna köptes med `purchasing@company.com`, men piloten loggar in i Fleet Manager som `anna@company.com`. Parkopplingen misslyckas med **Licensen ägs inte av någon medlem i den här organisationen**.

Du har två sätt att åtgärda det:

1. **Bjud in köp-e-postadressen** till organisationen. Kontot måste logga in en gång för att acceptera inbjudan.
2. **Be UAVmatrix-support lägga till en licens-e-post** på ditt konto. Supporten kan lägga till en eller flera extra e-postadresser till en Fleet Manager-användare. Licenser som ägs av någon av dem räknas då som användarens vid parkoppling, i alla organisationer användaren är medlem i.

Så här begär du det: öppna ett ärende från supportbubblan (kategori **Allmän förfrågan**) eller skicka e-post till [support@uavmatrix.com](mailto:support@uavmatrix.com) från den adress du loggar in med, och lista den eller de andra e-postadresserna som licenserna köptes med. Se [Support](https://docs.uavmatrix.com/sv/fleet-manager/support/).

Bra att veta:

- E-postadresser matchas oavsett stora eller små bokstäver.
- Varje extra e-postadress kan tillhöra endast en Fleet Manager-användare.
- Endast UAVmatrix-support kan lägga till eller ta bort de här e-postadresserna. De visas inte i dina egna inställningar.
- Licenserna ligger kvar på det ursprungliga butikskontot. Det här ändrar bara vem Fleet Manager räknar som ägare vid parkoppling.

## Flytta licenser mellan drönare

En licens aktiveras per enhet i UAVcast-Pro, inte i Fleet Manager. För att flytta en licens frigör du enhetsplatsen i UAVcast-Pro eller i butiken, aktiverar den på den nya drönaren och [parkopplar den nya drönaren](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/). Se [Byt ut följedatorn](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/sv/fleet-manager/licenses/
