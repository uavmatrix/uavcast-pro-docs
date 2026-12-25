# Nuotolinis valdymas

> Keiskite skrydžio režimus, armuokite arba disarmuokite, vykdykite misijas ir pradėkite kalibravimą prieš skrydį iš Fleet Manager drono valdymo skydelio, su saugos patikromis.

**Drono valdymo skydelis** siunčia komandas skrydžio valdikliui per UAVcast-Pro, naudodamas šifruotą Fleet Manager ryšį. Jis veikia per bet kokį interneto ryšį, kurį turi dronas, įskaitant 4G, ir nereikalauja VPN.

Atidarykite jį mygtuku **Operacijos** [Parko](https://docs.uavmatrix.com/lt/fleet-manager/fleet/) kortelėje arba mygtuku **Valdymas** drono iššokančiajame lange [Parko žemėlapyje](https://docs.uavmatrix.com/lt/fleet-manager/map/). Žemėlapyje valdymo skydelyje dar yra skirtukai **Terminalas** ir **Žurnalai**.

![Drono valdymo skydelis su stulpeliais Skrydžio režimas, Misija ir Veiksmai armuotam ketursraigčiui](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Drono valdymo skydelis armuotam ketursraigčiui LOITER režime: Skrydžio režimas su mygtukais RTL, Ratas ir Loiter, Misija su pasirinkta 18 maršruto taškų apžvalgos misija ir Veiksmai su mygtukais Armuoti ir Disarmuoti.*

Komandas gali siųsti tik **savininkai** ir **administratoriai**. Žr. [Vaidmenys ir leidimai](https://docs.uavmatrix.com/lt/fleet-manager/team/roles-and-permissions/).

> **Nuotolinės komandos valdo tikrus orlaivius**
>
> Komanda iš Fleet Manager veikia orlaivį taip, lyg ją būtų išsiuntusi antžeminė stotis. Kiekvieną skrydį turi valdyti pilotas su antžeminės stoties arba RC siųstuvu, laikykitės vietinių nuotolinių ir BVLOS skrydžių taisyklių ir laikykite Fleet Manager priežiūros ir dispečerio įrankiu, o ne vienintele ryšio priemone.

## Antraštė

Antraštėje rodoma drono būsena, **ARMUOTA** ir **FAILSAFE** žymos, **GCS failsafe** ženklelis, spalvos parinkiklis žemėlapyje (**Keisti spalvą žemėlapyje**, su **Atkurti automatinę**) ir **Išsamiau** nuoroda į [drono puslapį](https://docs.uavmatrix.com/lt/fleet-manager/fleet/uav-details/).

Jei skrydžio valdiklio GCS failsafe išjungtas, skydelyje rodomas įspėjimas: **GCS failsafe neįjungtas. Be GCS failsafe, orlaivis negrįš į paleidimo tašką, jei prarado ryšį su antžemine stotimi.** Failsafe nustatykite antžeminės stoties programoje (ArduPilot parametras `FS_GCS_ENABLE`) prieš skrendant už vizualaus matomumo ribų.

## Skrydžio režimas

Pasirinkite režimą išskleidžiamajame sąraše arba naudokite greituosius mygtukus **RTL**, **Ratas** ir **Loiter** (**Hold** roveriuose). Kiekvienas režimo keitimas reikalauja patvirtinimo, o kuo režimas pavojingesnis, tuo griežtesnis patikrinimas:

| Patvirtinimas | Režimai |
| --- | --- |
| Paprastas **Pakeisti į *REŽIMĄ*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Patvirtinimas su režimo veikimo aprašymu | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Patvirtinimui įveskite režimo pavadinimą | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Režimo keitimo patvirtinimo langas, kuriame prašoma įvesti LAND patvirtinimui](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Patvirtinimas režimui LAND, kurį reikia įvesti, kad patvirtintumėte.*

Režimų sąrašai yra ArduPilot (Copter, Plane, Rover ir Sub). Jei skrydžio valdiklis yra PX4, režimus keiskite antžeminės stoties programa.

## Misija

Vykdo [misijas](https://docs.uavmatrix.com/lt/fleet-manager/missions/), įrašytas jūsų organizacijoje:

- **Pasirinkite misiją** parenka įrašytą misiją. Skaitiklis rodo dabartinį ir bendrą maršruto tašką, pavyzdžiui `3/18`, arba **Nėra**.
- **Pradėti** pirmiausia nuskaito misiją drone ir palygina ją su pasirinkta. Jei jos skiriasi, rodomas pranešimas **Misija neįkelta į droną** ir pasiūlo mygtuką **Įkelti ir pradėti**.
- **Sustabdyti**, **Nuskaityti** (gauti misiją iš drono) ir **Išvalyti**.

Kiekvienas veiksmas reikalauja patvirtinimo.

## Veiksmai

- **Armuoti** ir **Disarmuoti**. Armavimo lange rodoma: **Dronas bus armuotas. Prieš armuodami įsitikinkite, kad visi žmonės pasitraukę nuo propelerių.** Pažymėkite **Priverstinis armavimas (apeiti patikras prieš armavimą)** tik bandymų stende: taip praleidžiamos patikros, kurios sustabdo nesaugų pakilimą.
- **Pasirinkite veiksmą... → Kalibravimas prieš skrydį** kalibruoja giroskopą ir nulygina akselerometrą. Laikykite aparatą visiškai nejudantį ant lygaus paviršiaus, tada pasirinkite **Pradėti kalibravimą**.

![Armavimo patvirtinimo langas su perspėjimu apie propelerius ir žymimuoju langeliu Priverstinis armavimas](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Armavimo langas su perspėjimu apie propelerius ir nepažymėtu langeliu Priverstinis armavimas (apeiti patikras prieš armavimą).*

Armavimui, disarmavimui ir kalibravimui prieš skrydį drone reikia UAVcast-Pro **6.3.0_rc13** ar naujesnės versijos. Senesnėse versijose skydelyje rodoma **Reikia atnaujinti UAVcast**. Žr. [Atnaujinimas](https://docs.uavmatrix.com/lt/get-started/updating/).

## Kai komanda neįvykdoma

- Dronas turi būti prisijungęs. Komandos neprisijungusiam dronui nepavyksta.
- Fleet Manager laukia, kol dronas patvirtins kiekvieną komandą. Jei skrydžio valdiklis atsisako, pavyzdžiui, kai bandoma armuoti, o patikros prieš armavimą nepraeina, klaida rodoma skydelyje ir drono būsenos pranešimuose.
- Skrydžio valdiklio pranešimai (patikrų prieš armavimą klaidos, režimų keitimai) rodomi drono iššokančiajame lange žemėlapyje ir skirtuke [Žurnalai](https://docs.uavmatrix.com/lt/fleet-manager/fleet/uav-details/#logs).

Telefono ekranams skirtą rodinį žr. [Supaprastintas rodinys](https://docs.uavmatrix.com/lt/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-control/
