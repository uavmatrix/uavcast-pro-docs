# Live-karta

> Följ alla drönare i din flotta på en live-karta med statusringar, kurslinjer, 5-minuters spår, följläge och OpenAIP-luftrumslager.

**Flottkarta** (sidofältet **Översikt → Flottkarta**) visar alla drönare i den valda organisationen på en och samma karta, uppdaterad löpande när telemetrin kommer in. Den är gjord för en kontrollrumsmiljö: låt den vara öppen så ser du direkt vilka luftfartyg som är i luften, vart de är på väg och vilka som behöver uppmärksamhet.

![Flottkarta med många färgade drönarmarkörer, kurslinjer och flygspår över en region](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Flottkarta med kartstilen Mörkt över Rotterdams hamn: varje drönare i sin egen färg med kurslinje och spår, och grå offline-markörer märkta med hur länge sedan de sågs.*

## Läs av en markör

Varje drönare ritas i sin egen färg, med en ikon för typen av farkost: quadcopter, hexacopter, flygplan, VTOL, rover, båt eller ubåt. Ringar och märken runt markören flaggar problem:

| På markören | Betydelse |
| --- | --- |
| Drönarens egen färg, ingen ring | Online och utan problem. |
| Grå markör, grå streckad ring och klockmärke | **Offline**: inget har tagits emot på 20 sekunder. |
| Orange ring med **!**-märke | **INGEN MAVLINK**: UAVcast-Pro är online men har inte fått någon telemetri från flygkontrollen på 10 sekunder. Kontrollera anslutningen till flygkontrollen. |
| Röd streckad ring | **GPS förlorad**: inga satelliter eller ingen fix. |
| Gul streckad ring | **SVAG GPS**: färre än 6 satelliter eller bara en 2D-fix. |
| **H**-markör | Drönarens hemposition, som sätts när den armeras. Håll muspekaren över för att se dess höjd (AMSL). |

Armerat eller avarmerat visas inte av själva markören. Öppna popupen, eller använd [kontrollpanelen](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-control/), för att se **Armerad**.

Etiketten bredvid markören visar `Name • FLIGHTMODE`, med **INGEN MAVLINK**, **INGEN GPS** eller **SVAG GPS** tillagt när de gäller, eller `Name • OFFLINE • 5 mins ago` för en drönare som är offline.

### Kurslinje och spår

- **Kurslinjen** är en streckad linje i drönarens färg som pekar dit nosen pekar. Den döljs när drönaren är offline.
- **Flygspåret** visar de senaste **5 minuterna** av banan, som en streckad linje i drönarens färg (grå när den är offline). Ungefär var 11 m rörelse läggs en ny punkt till.

## Drönarens popup

Välj en markör för att öppna dess popup: namn, organisation och status, sedan **Batteri**, **Höjd**, **Läge**, **Armerad**, **GPS** (satelliter och fixtyp: No Fix, 2D, 3D, DGPS eller RTK), **Signal** och, när drönaren är offline, **Senast sedd**. Även det senaste statusmeddelandet från flygkontrollen visas, vilket ofta är det snabbaste sättet att läsa av ett fel vid förarmering.

**Signal** är tur-och-retur-tiden mellan Fleet Manager och drönaren, mätt var tionde sekund: utmärkt under 100 ms, bra under 300 ms, godtagbar under 600 ms, dålig över det eller efter tre missade pingar.

![Drönarens popup på kartan med rader för batteri, höjd, läge, armerad, GPS och signal samt knapparna Följ, Historik och Reglage](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Popup för en armerad kartläggningsdrönare i AUTO: Batteri 71%, Höjd 85.5 m, GPS 20 sats (3D), Signal 61 ms (Utmärkt), med Följ, Historik och Reglage.*

Tre knappar:

- **Följ** håller drönaren i bild. Se nedan.
- **Historik** öppnar [flyghistoriken](https://docs.uavmatrix.com/sv/fleet-manager/map/flight-history/) för den här drönaren.
- **Reglage** öppnar [kontrollpanelen för drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-control/).

## Följ en drönare

Välj **Följ** i popupen. Kartan zoomar in (till minst zoomnivå 14) och centrerar på drönaren, och panorerar sedan bara när drönaren kommer nära skärmkanten, så att kartan inte hoppar runt. En banderoll **Följer *namn*** visas. Välj dess **X** eller **Sluta följa** för att stoppa. Om du öppnar **Historik** slutar kartan också att följa.

![Kartan i följläge för en drönare med banderollen Följer högst upp](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Följläge för ett fastvingeflygplan som kartlägger en korridor, med banderollen Följer och spåret bakom.*

## Drönare utan GPS

Drönare som är online men ännu saknar position visas i rutan **drönare utan GPS** på kartan. Välj en för att öppna dess kontrollpanel. Räknaren **n drönare på kartan** visar hur många som syns på kartan.

## Kartinställningar

Välj kugghjulsknappen uppe till höger för att öppna **Kartinställningar**. Dina val sparas i den här webbläsaren.

| Avsnitt | Alternativ | Standard |
| --- | --- | --- |
| **Överlägg** | **Luftrumslager**: reglerat luftrum, flygplatser, helikopterplatser | Av |
| **Drönarfilter** | **Alla drönare**, **Endast online** eller **Endast offline** | Alla drönare |
| **Markörinställningar** | **Kurslinje** | På |
|  | **Markörens knappbeskrivning**: namnetikett på markörerna | På |
|  | **Alltid synlig**: visa etiketten hela tiden i stället för vid hovring | På |
|  | **Flygspår**: senaste flygbana (senaste 5 min) | På |
| **Kartstil** | **Satellit**, **Ljust** eller **Mörkt** | Mörkt |

![Panelen Kartinställningar med överlägg, drönarfilter, markörinställningar och kartstil](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panelen Kartinställningar med Luftrumslager på, Drönarfilter satt till Endast online och Kartstil satt till Satellit.*

> **För en trafikerad karta**
>
> Med 20 eller fler drönare i samma område stänger du av **Alltid synlig** så att etiketterna bara visas vid hovring, och använder **Endast online** för att dölja parkerade luftfartyg.

## Luftrumslager

**Luftrumslager** ritar reglerat luftrum, flygplatser och helikopterplatser från OpenAIP ovanpå kartan. Lagret visas från zoomnivå 7 och närmare. Det är ett enda kombinerat lager; du kan inte slå av och på kategorier var för sig.

> **Ersätter inte officiella luftrumskontroller**
>
> Luftrumslagret är till för lägesbild. Kontrollera NOTAM och din nationella drönarkarta eller UTM-tjänst före varje flygning.

Source: https://docs.uavmatrix.com/sv/fleet-manager/map/
