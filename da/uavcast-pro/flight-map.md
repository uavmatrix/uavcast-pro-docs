# Flykort

> Følg din drone live på UAVcast-Pro flykort med et cockpit-HUD, videovinduer, arm/afarm, flyvetilstande, RTL, loiter, GCS-failsafe og meddelelser fra flycontrolleren.

Flykortet er en browserbaseret jordstation indbygget i UAVcast-Pro. Det viser dronen på et kort med dens spor, den aktive mission og hjempositionen, et cockpit-HUD, live video og flycontrollerens meddelelser. Du kan armere og afarmere, skifte flyvetilstand, starte en mission og udløse RTL eller loiter, alt sammen bag bekræftelsesdialoger. Åbn **Flykort → Kortvisning**.

Det er beregnet til overvågning og enkle kommandoer fra en hvilken som helst telefon, tablet eller computer. Til fuld missionsplanlægning og parameterarbejde bør du fortsat bruge Mission Planner eller QGroundControl ved siden af.

![Flykortet med kortet, cockpit-HUD til højre og fanen Status med kort for link, batteri, flycontroller, telemetri, GPS og attityde](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Flykort → Kortvisning på en testenhed uden GPS-fix, så kortet ikke viser nogen drone-position.*

## Opsætning

- **Kort** (venstre): dronen med kurs, spor, hjemmemarkør og mission. **Sat** viser antallet af satellitter, og **Auto-panorering** holder dronen centreret. Skift lag med lagknappen (**Vejkort**, **Satellit** og andre). Har dronen ingen fix, ser du **Ingen GPS-lås**: *Mindst 4 satellitter kræves*.
- **Topbjælke**: knapperne til **Optagelse** (**Telemetri**, **CAM 1**, **CAM 2**), ledig plads til optagelser, opdateringshastigheden for telemetri (**1 Hz** til **10 Hz**), den aktuelle datahastighed og en knap, der åbner kortet i sit eget vindue.
- **Cockpit** (højre): et attitude-HUD med hastigheds- og højdebånd, den aktuelle flyvetilstand, armeringsstatus, batteriets spænding og den seneste pre-arm-meddelelse.
- **Sidefaner**: **Status**, **Måler**, **Handlinger**, **Meddelelser** og **Optagelser**. Træk i panelkanten for at ændre størrelsen; dobbeltklik på håndtaget for at nulstille den.
- **Videovinduer**: ét for hver aktiv kamerastream. Træk, maksimér, minimér eller skjul dem; skjulte vinduer samles som faner nederst på kortet.

Topbjælken på alle sider viser også **FC forbundet**, **Armeret**/**Afarmeret**, køretøjstypen, flyvetilstanden og **GCS-failsafe er aktiveret** eller **GCS-failsafe er deaktiveret**.

## Armering og afarmering

1. Åbn fanen **Handlinger**, eller brug armeringsknappen under cockpittet.
2. Vælg **Arm**. Dialogen advarer: *Propellerne kan begynde at dreje rundt. Sørg for, at ingen er i nærheden af dronen, og at området omkring den er frit.*
3. Bekræft med **Arm**.

Flycontrollerens egne pre-arm-tjek afgør stadig, om dronen må armeres. Afviser den det, ser du *Dronen nægtede at armere. Tjek PreArm-meddelelsen på skærmen.* Årsagen vises under cockpittet og i **Meddelelser**.

**Afarm** stopper motorerne med det samme. Flycontrolleren afviser kommandoen, mens dronen flyver.

## Skift flyvetilstand

Vælg en tilstand i kontrollen for flyvetilstand. Listen passer til køretøjstypen (Copter, Plane, Rover, Sub) og er opdelt i **Sikre tilstande** (positionsfastholdelse og stabilisering), **Navigation** (autonome tilstande) og **Avanceret** (manuelle tilstande og nødtilstande). Tilstande med højere risiko er markeret med et advarselsikon og kræver bekræftelse, før kommandoen sendes.

## Fanen Handlinger

| Gruppe | Knapper | Hvad sker der |
| --- | --- | --- |
| **Mission** | **Læs**, **Skjul**, **Start**, **Ryd** | **Læs** indlæser missionen fra flycontrolleren på kortet. **Start** starter den (med bekræftelse). **Ryd** sletter missionen fra flycontrolleren og venter på bekræftelsen fra flycontrolleren. |
| **Tilstande** | **Loiter ubegr.**, **RTL** | Hurtige skift af tilstand. |
| **Før flyvning** | **Kalibrering før flyvning**, **Indlæs mission**, **Ryd mission** | Kalibrering kører flycontrollerens jordkalibrering (gyro, baro). Kun på jorden. |
| **Nødkommandoer** | **Retur til start**, **Loiter ubegrænset** | Bag en bekræftelse. RTL vender tilbage og lander eller loiter efter flycontrollerens indstillinger. Loiter ubegrænset kredser om den aktuelle position. |
| **Failsafe** | Kontakten **GCS-failsafe** | Skriver `FS_GCS_ENABLE` (Copter) og `FS_GCS_ENABL` (Plane) på flycontrolleren. |

> **Slå GCS-failsafe til ved flyvninger over mobilnettet**
>
> GCS-failsafe udløses, når flycontrolleren holder op med at modtage MAVLink-heartbeats fra en jordstation. Over 4G/LTE kan forbindelsen falde ud når som helst. Indstil, hvad failsafen gør (handlingen for `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`), i din jordstation, før du stoler på den.

Brugere med skrivebeskyttet adgang ser fanen Handlinger, men kan ikke bruge den (*Brugere med skrivebeskyttet adgang kan ikke styre dronen*).

## Meddelelser

**Meddelelser** viser hver tekstbesked fra flycontrolleren. **Aktive advarsler** viser de aktuelle problemer (fx pre-arm-fejl) adskilt fra **Meddelelseslog**. Slå **Kun problemer** til for at skjule rutinemeddelelser, og **Ryd loggen** for at starte forfra. Fanen viser et mærke med antallet af aktive advarsler.

## Fanerne Status og Måler

- **Status**: kort for **LINK** (pakketab, forbundet), **FLYCONTROLLER** (armeret, tilstand, køretøj), telemetriens datahastighed, position, **GPS** (lås, satellitter, **HØJDE (AGL)**, **HØJDE (AMSL)**) og **BATTERI**.
- **Måler**: runde instrumenter med de samme data.

AGL er højden over startpunktet; AMSL er højden over havets middelniveau.

## Kortindstillinger

| Indstilling | Hvad den gør |
| --- | --- |
| **Auto-panorering** | Holder dronen i midten af kortet. |
| **Vis flyets kurs** | Tegner en kurslinje ud fra dronen. |
| **Sporlængde** | Antal punkter, der gemmes i flyvesporet. |
| **Sporfarve** | Farven på sporet. **Ryd flyvesporet** fjerner det. |
| **Vis afstand fra hjem** | Viser afstanden til hjemmemarkøren. |
| **Nulstil til standard** | Gendanner alle kortindstillinger. |

## Udskilte vinduer

- **Flykort-vindue**: knappen til højre i topbjælken åbner kortet alene i et nyt vindue (`/flightmapwindow`), i en størrelse, der passer til en ekstra skærm.
- **HUD-vindue**: åbn HUD’et i sit eget vindue fra cockpittet (`/hud`).

![Cockpit-HUD med attitude-indikator, hastigheds- og højdebånd, kurs og flyvetilstand](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Cockpit-HUD’et på /hud. Horisonten står på hovedet her, fordi flycontrollerens montering på denne testenhed er vendt.*

## Opdateringshastighed for telemetri

Hastighedsvælgeren i topbjælken (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) styrer, hvor ofte UAVcast-Pro sender telemetri til browseren. Det ændrer ikke, hvad dine jordstationer modtager. Brug en lav hastighed ved en langsom forbindelse til webgrænsefladen.

## Se også

- [Missionsplanlægning-fanen](https://docs.uavmatrix.com/da/uavcast-pro/flight-map/mission-planner/)
- [Radio (RC-kanaler)](https://docs.uavmatrix.com/da/uavcast-pro/flight-map/radio/)
- [MAVLink-inspektør](https://docs.uavmatrix.com/da/uavcast-pro/flight-map/inspector/)
- [Flyanalyse](https://docs.uavmatrix.com/da/uavcast-pro/flight-map/flight-analytics/)
- [Optagelser og flyvegennemgang](https://docs.uavmatrix.com/da/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/da/uavcast-pro/flight-map/
