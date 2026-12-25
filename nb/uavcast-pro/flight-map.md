# Flykart

> Følg dronen live på UAVcast-Pro-flykartet med et cockpit-HUD, videovinduer, armering og avarmering, flymoduser, RTL, loiter, GCS-failsafe og meldinger fra flykontrolleren.

Flykartet er en nettleserbasert bakkestasjon innebygd i UAVcast-Pro. Det viser dronen på et kart med sporet, det aktive oppdraget og hjemposisjonen, et cockpit-HUD, live video og flykontrollerens meldinger. Du kan armere og avarmere, endre flymodus, starte et oppdrag og utløse RTL eller loiter, alt bak bekreftelsesdialoger. Åpne **Flykart → Kartvisning**.

Det er laget for overvåking og enkle kommandoer fra en hvilken som helst telefon, nettbrett eller bærbar PC. For full oppdragsplanlegging og parameterarbeid bruker du fortsatt Mission Planner eller QGroundControl ved siden av.

![Flykart med kartet, cockpit-HUD til høyre og fanen Status med kort for forbindelse, batteri, flykontroller, telemetri, GPS og holdning](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Flykart → Kartvisning på en benkenhet uten GPS-fiks, så kartet viser ingen posisjon for dronen.*

## Oppsett

- **Kart** (venstre): dronen med kurs, spor, markøren for hjemposisjonen og oppdraget. **Sat** viser antall satellitter; **Auto-panorering** holder dronen midtstilt. Bytt lag med lagknappen (**Gatekart**, **Satellitt** og andre). Hvis dronen ikke har fiks, ser du **Ingen GPS-fiks**: *Minst 4 satellitter kreves*.
- **Topplinjen**: knappene for **Opptak** (**Telemetri**, **KAM 1**, **KAM 2**), ledig opptaksplass, oppdateringshastigheten for telemetri (**1 Hz** til **10 Hz**), gjeldende datahastighet og en knapp som åpner kartet i et eget vindu.
- **Kontrollpanel** (høyre): et holdnings-HUD med fart- og høydebånd, gjeldende flymodus, armeringstilstanden, batterispenning og siste melding før armering.
- **Sidefaner**: **Status**, **Måler**, **Handlinger**, **Meldinger** og **Opptak**. Dra i panelkanten for å endre størrelsen; dobbeltklikk på håndtaket for å tilbakestille.
- **Videovinduer**: ett per aktiv kamerastrøm. Dra, maksimer, minimer eller skjul dem; skjulte vinduer legger seg som faner nederst på kartet.

Topplinjen på alle sider viser også **FC tilkoblet**, **Armert**/**Avarmert**, fartøytypen, flymodus og enten **GCS-failsafe aktivert** eller **GCS-failsafe deaktivert**.

## Armering og avarmering

1. Åpne fanen **Handlinger**, eller bruk armeringskontrollen under kontrollpanelet.
2. Velg **Armér**. Dialogen advarer: *Propellene kan begynne å snurre. Kontroller at ingen er i nærheten av dronen og at området rundt den er fritt.*
3. Bekreft med **Armér**.

Flykontrollerens egne kontroller før armering avgjør fortsatt. Hvis den nekter, ser du *Flykontrolleren nektet armering. Sjekk PreArm-meldingen på skjermen.* Årsaken vises under kontrollpanelet og i **Meldinger**.

**Avarmér** stopper motorene med en gang. Flykontrolleren nekter det mens dronen flyr.

## Bytt flymodus

Velg en modus fra flymoduskontrollen. Listen følger fartøytypen (Copter, Plane, Rover, Sub) og er gruppert i **Sikre moduser** (posisjonsholding og stabilisering), **Navigasjon** (autonome moduser) og **Avansert** (manuelle moduser og nødmoduser). Moduser med høyere risiko har et varselikon og ber om bekreftelse før kommandoen sendes.

## Fanen Handlinger

| Gruppe | Knapper | Hva skjer |
| --- | --- | --- |
| **Oppdrag** | **Les**, **Skjul**, **Start**, **Tøm** | **Les** laster oppdraget fra flykontrolleren inn på kartet. **Start** starter det (med bekreftelse). **Tøm** sletter oppdraget fra flykontrolleren og venter på bekreftelsen fra den. |
| **Moduser** | **Loiter ub.**, **RTL** | Raske moduskifter. |
| **Før flyging** | **Kalibrering før flyging**, **Last inn oppdrag**, **Tøm oppdrag** | Kalibrering kjører flykontrollerens kalibrering på bakken (gyro, barometer). Bare på bakken. |
| **Nødkommandoer** | **Retur til startpunkt**, **Loiter ubegrenset** | Krever bekreftelse. RTL returnerer og lander eller loiterer etter flykontrollerens innstillinger. Loiter ubegrenset sirkler over gjeldende posisjon. |
| **Failsafe** | **GCS-failsafe**-bryteren | Skriver `FS_GCS_ENABLE` (Copter) og `FS_GCS_ENABL` (Plane) til flykontrolleren. |

> **Slå på GCS-failsafe for mobilflyginger**
>
> GCS-failsafe utløses når flykontrolleren slutter å motta MAVLink-heartbeat fra en bakkestasjon. Over 4G/LTE kan forbindelsen falle ut når som helst. Still inn hva failsafen gjør (`FS_GCS_ENABLE`-handlingen, `FS_GCS_TIMEOUT`) i bakkestasjonen før du stoler på den.

Brukere med bare lesetilgang ser fanen Handlinger, men kan ikke bruke den (*Brukere med bare lesetilgang kan ikke styre dronen*).

## Meldinger

**Meldinger** lister alle tekstmeldinger fra flykontrolleren. **Aktive varsler** viser de nåværende problemene (for eksempel feil før armering) adskilt fra **Meldingslogg**. Slå på **Bare problemer** for å skjule rutinemeldinger, og **Tøm loggen** for å starte på nytt. Fanen viser et merke med antall aktive varsler.

## Status- og Måler-fanene

- **Status**: kort for **FORBINDELSE** (pakketap, tilkoblet), **FLYKONTROLLER** (armert, modus, fartøy), datahastigheten for telemetri, posisjon, **GPS** (fiks, satellitter, **HØYDE (AGL)**, **HØYDE (AMSL)**) og **BATTERI**.
- **Måler**: runde instrumenter med de samme dataene.

AGL er høyden over avgangspunktet; AMSL er over havnivå.

## Kartinnstillinger

| Innstilling | Hva den gjør |
| --- | --- |
| **Auto-panorering** | Holder dronen midt på kartet. |
| **Vis fartøyets kurs** | Tegner en kurslinje fra dronen. |
| **Sporlengde** | Antall punkter som beholdes i flybanesporet. |
| **Sporfarge** | Fargen på sporet. **Tøm flybanesporet** fjerner det. |
| **Vis avstand fra hjem** | Viser avstanden til markøren for hjemposisjonen. |
| **Tilbakestill til standard** | Gjenoppretter alle kartinnstillinger. |

## Frittstående vinduer

- **Flykartvindu**: knappen til høyre i topplinjen åpner kartet alene i et nytt vindu (`/flightmapwindow`), tilpasset en andre skjerm.
- **HUD-vindu**: fra kontrollpanelet åpner du HUD-et i et eget vindu (`/hud`).

![Cockpit-HUD med holdningsindikator, fart- og høydebånd, kurs og flymodus](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Cockpit-HUD-et på /hud. Horisonten er snudd her fordi flykontrollerens montering på denne benkenheten er opp ned.*

## Oppdateringshastighet for telemetri

Hastighetsvelgeren i topplinjen (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) styrer hvor ofte UAVcast-Pro sender telemetri til nettleseren. Den endrer ikke hva bakkestasjonene dine mottar. Bruk en lav hastighet på en treg forbindelse til webgrensesnittet.

## Relatert

- [Fanen Oppdragsplanlegging](https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/mission-planner/)
- [Radio (RC-kanaler)](https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/radio/)
- [MAVLink-inspektør](https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/inspector/)
- [Flyanalyse](https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/flight-analytics/)
- [Opptak og flygjennomgang](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/nb/uavcast-pro/flight-map/
