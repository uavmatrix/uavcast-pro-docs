# Flotta

> Flottsidan visar alla drönare i din organisation med live-status, batteri och senast sedd, och här parkopplar du drönare och öppnar kontrollerna.

**Flotta** (sidofältet **Flotthantering → Flotta**) visar alla drönare i den valda organisationen. Listan uppdateras löpande, så du kan låta den vara öppen på en väggskärm bredvid [kartan](https://docs.uavmatrix.com/sv/fleet-manager/map/).

![Flottsidan med ett rutnät av drönarkort med status online och offline, batteri och senast sedd](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Flottsidan med drönare (46): ONLINE-kort med batterinivåer och nedtonade OFFLINE-kort med tider för Senast sedd.*

## Drönarkort

Rubriken visar **Drönare (n)**. Varje kort visar:

- **Namn** och en statusbricka: **ONLINE**, **OFFLINE** eller **PAIRING**.
- **Batteri** i procent. Det blir gult under 50 % och rött under 20 %.
- **Senast sedd**, som relativ tid. Kort som är offline är nedtonade.
- **Ny parkoppling krävs**, när drönaren måste parkopplas en gång till (se [Parkoppla om en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

En drönare räknas som offline efter **20 sekunder** utan meddelande från UAVcast-Pro, som skickar en heartbeat var femte sekund.

Två knappar på varje kort:

- **Styrning** öppnar [kontrollpanelen](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-control/): flyglägen, armering och avarmering samt uppdrag.
- **Detaljer** öppnar [drönarsidan](https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/): live-telemetri, terminal, loggar, systemåtgärder, byt namn och ta bort.

## Knappar på sidan

- **Parkoppla enhet** startar [parkopplingsguiden](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/). Endast ägare och admins.
- **Uppdatera** laddar om listan.
- **Behöver du fler enheter?** → **Visa abonnemang** öppnar UAVmatrix-butiken, där du köper fler licenser för UAVcast-Pro. Se [Licenser](https://docs.uavmatrix.com/sv/fleet-manager/licenses/).

## Banderoll för ny parkoppling

När en eller flera drönare använder ett äldre anslutningscertifikat visas en banderoll överst med texten **n drönare måste parkopplas på nytt**. Parkoppla om varje listad drönare en gång. Den behåller sitt namn och sin historik. Se [Parkoppla om en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Flottsidan med en banderoll om ny parkoppling och märket Ny parkoppling krävs på två kort](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Flottsidan med banderollen 2 drönare måste parkopplas på nytt och märket Ny parkoppling krävs på de två berörda korten.*

## Tips för stora flottor

- **Ge drönarna namn för kartan.** Namnen visas på kartetiketter och i bindningslistor. Ett registreringsnummer eller en roll (”Inspection-07”) är bättre än standardvärdnamnet. Byt namn från drönarsidan.
- **Ge varje drönare en egen färg.** Fleet Manager tilldelar färger automatiskt från en palett med 24 färger. Ställ in en fast färg i kontrollpanelen med **Ändra kartfärg** för drönare som teamet ska känna igen direkt.
- **Använd organisationer för att skilja åt kunder.** En drönare tillhör exakt en organisation. Om du flyger för flera kunder som ska se bara sina egna drönare ger du varje kund en egen organisation.

Source: https://docs.uavmatrix.com/sv/fleet-manager/fleet/
