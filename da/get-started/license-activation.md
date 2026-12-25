# Licens og aktivering

> Sådan køber du en UAVcast-Pro-licens, aktiverer den på en drone, tjekker enhedspladser, fornyer den og flytter den til en ny Raspberry Pi eller et nyt SD-kort ved at afregistrere den gamle enhed.

UAVcast-Pro kræver en aktiveret licensnøgle på hver drone. Du køber en licens i UAVmatrix-butikken, indsætter nøglen i **Applikation → Licensadministration** på dronen og vælger **Validér**. Hver licens har et antal enhedspladser. Aktivering af en drone bruger én plads; afregistrering frigør pladsen til en anden drone.

> Du skal bruge en UAVcast-Pro-licens for at aktivere dronen. Køb en i UAVmatrix-butikken.
>
> [Køb UAVcast-Pro](https://uavmatrix.com/da/checkout) · [Se planer og priser](https://uavmatrix.com/da/products)

## Køb en licens

Licenser sælges på [uavmatrix.com/products](https://uavmatrix.com/products/). Hver licens inkluderer opdateringer for hele sin periode og [Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/), inklusive dens VPN til at nå dronen over 4G.

| Abonnement | Enhedspladser | Gyldig i |
| --- | --- | --- |
| Basic | 1 | 1 år |
| Silver | 2 | 1 år |
| Gold | 4 | 2 år |

Butikssiden viser altid de aktuelle abonnementer og priser. Der findes ingen gratis prøvelicens.

Efter betaling får du en ordrebekræftelsesmail med **licensnøglen**: fem grupper med fire tegn i hver.

Nøglen findes også på din butikskonto under **Licenser**, med dens enhedspladser og udløbsdato.

> **Licensperioden starter ved første aktivering**
>
> En licens, du køber i dag og aktiverer næste måned, udløber én periode efter aktiveringsdatoen, ikke efter købsdatoen.

## Aktivér licensen på en drone

Dronen skal have internetadgang, mens du aktiverer den (Wi-Fi, Ethernet eller modemmet).

1. Åbn webgrænsefladen for UAVcast-Pro. En ulicenseret enhed åbner altid på **Applikation**.
2. Indsæt nøglen i **Indtast licensnøgle** under **Licensadministration**.
3. Vælg **Validér**. Du ser *Licensen er aktiveret*, og resten af sidepanelet låses op.

![Licensadministration i UAVcast-Pro med en aktiv licens, registreret navn, tilladte og resterende enheder, udløbsdato og tabellen over aktiverede enheder](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Applikation → Licensadministration efter aktivering. Den aktuelle enhed er markeret som Aktuel under Aktiverede enheder.*

**Licensdetaljer** viser:

| Felt | Betydning |
| --- | --- |
| **Registreret navn** | Butikskontoen, som licensen tilhører. |
| **Licensstatus** | **Aktiv**, **Inaktiv** eller **Udløbet**. |
| **Tilladte enheder** | Samlet antal enhedspladser. |
| **Resterende enheder** | Ledige pladser. |
| **Aktiveringsdato** / **Udløbsdato** | Hvornår licensperioden startede, og hvornår den slutter. |

**Aktiverede enheder** viser hver drone på licensen med dens **Enhedsnavn**, **Værtsnavn** og **Aktiveringsdato**. Dronen, du er på, er markeret som **Aktuel**. Vælg **Redigér** for at give en enhed et navn, du genkender.

### Aktiveringsfejl

| Besked | Hvad du gør |
| --- | --- |
| *Maksimalt antal aktiveringer er nået. Afregistrer en anden enhed først, eller opgrader din licens.* | Alle pladser er i brug. [Afregistrer en enhed](https://docs.uavmatrix.com/da/get-started/license-activation/#unregister-a-device) eller tilføj pladser. |
| *Ugyldig licensnøgle* | Tjek for tastefejl og ekstra mellemrum. Kopiér nøglen fra din butikskonto. |
| *Licensen er allerede aktiveret på denne enhed* | Intet at gøre. Enheden har allerede en plads (for eksempel efter en geninstallation på samme SD-kort). |
| *Netværksfejl! Licensoplysningerne kunne ikke hentes…* | Enheden har ingen internetadgang. Tjek **Netværk**, og prøv igen. |

## Sådan kontrolleres licensen

- Dronen kontrollerer licensen hos UAVmatrix-licensserveren hver **4. time**.
- Kan serveren ikke nås, beholder dronen sin sidst kendte status. Du kan flyve uden internetforbindelse; intet låses, mens du er offline.
- En enhed identificeres ud fra CPU'ens serienummer og serienummeret på dens startdisk (SD-kort eller SSD). Geninstallation på samme Pi og samme kort beholder identiteten og pladsen. Et nyt SD-kort eller en ny SSD tæller som en **ny enhed**.
- Licensdataene på dronen er krypteret med den identitet, så en [databasesikkerhedskopi](https://docs.uavmatrix.com/da/uavcast-pro/application-settings/#database), der gendannes på anden hardware, kræver, at licensen aktiveres igen.

## Afregistrer en enhed

Afregistrering frigør en plads med det samme. Du kan afregistrere **enhver** enhed på licensen fra **enhver** drone, hvor licensen er aktiv, ikke kun den drone, du er på.

1. Gå til **Applikation → Licensadministration → Aktiverede enheder**.
2. Find enheden, og vælg **Afregistrer**. Du ser *Enheden er afregistreret*.

Hvis du afregistrerer dronen, du arbejder på, bliver den ulicenseret, og webgrænsefladen låses på siden **Applikation**, indtil du aktiverer en nøgle igen.

> **Du kan ikke afregistrere fra butikken**
>
> Butikken viser registrerede enheder, men kan ikke fjerne dem. Afregistrer dem fra UAVcast-Pro på en af licensens enheder. Er alle enheder på licensen tabt eller ryddet, så skriv til [support@uavmatrix.com](mailto:support@uavmatrix.com) med din licensnøgle.

## Flyt til ny hardware

Brug dette, når du udskifter Pi'en, skifter SD-kortet eller flytter fra en testbænk til flyet.

1. På den **gamle** enhed går du til **Applikation → Licensadministration** og vælger **Afregistrer** ved siden af den. Gør det, før du rydder kortet.
2. Installér UAVcast-Pro på den nye hardware. Se [Installation](https://docs.uavmatrix.com/da/get-started/installation/).
3. Aktivér den samme nøgle på den nye enhed.

Er den gamle enhed død, så afregistrer den fra en anden drone på samme licens, eller kontakt support.

## Forny eller opgrader

Fra din butikskonto åbner du licensen og vælger **Opgraderingsmuligheder**:

- **Forlæng abonnement** lægger en ny periode til. Er licensen stadig gyldig, lægges den nye periode til den aktuelle udløbsdato; er den udløbet, starter den på fornyelsesdatoen. Nøglen forbliver den samme.
- **Tilføj enheder** lægger pladser til licensen. En udløbet licens skal fornyes først.
- **Opgrader niveau** flytter licensen til et abonnement med flere pladser.

Dronen henter den nye udløbsdato og de nye pladser ved sin næste kontrol, inden for 4 timer. Vil du opdatere den med det samme, så vælg **Skift** i **Licensadministration**, indtast den samme nøgle og vælg **Validér**.

## Når en licens udløber

> **En udløbet licens låser UAVcast-Pro**
>
> Når en licens udløber, kan UAVcast-Pro ikke længere bruges på nogen af dens droner. Den kører ikke videre på den installerede version.

Når licensserveren melder licensen som udløbet, markerer dronen sig selv som ulicenseret: webgrænsefladen åbner kun **Applikation**, og telemetri, video, NTRIP og dynamisk DNS stopper ved næste genstart af deres tjenester. Forny licensen, før udløbsdatoen, for at undgå nedetid, og valider nøglen igen på dronen (eller vent på dens næste kontrol, inden for 4 timer) for at låse den op.

## Licenser og Fleet Manager

Fleet Manager er inkluderet i din UAVcast-Pro-licens og bruger den samme licens. En drone kan kun parres med en organisation, hvis dens licens tilhører et medlem af organisationen. Købte du licensen med en anden e-mail end den, du logger ind i Fleet Manager med, så tilføj den e-mail i Fleet Manager (se [Licenser i Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/licenses/)). Se [Par en drone med Fleet Manager](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/).

Aktiveringsproblemer: se [Licensaktivering mislykkedes](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/da/get-started/license-activation/
