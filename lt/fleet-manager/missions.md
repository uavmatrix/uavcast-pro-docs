# Misijos

> Braižykite maršrutų misijas žemėlapyje, pasirinkite MAVLink komandas ir aukščio atskaitas, išsaugokite misijas organizacijai ir įkelkite jas į bet kurį prisijungusį droną.

**Misijos** (šoninė juosta **Parko valdymas → Misijos**) yra maršrutų planuoklis naršyklėje. Misijos išsaugomos organizacijai, todėl kiekvienas komandos narys gali jas įkelti, o savininkas ar administratorius gali įkelti misiją į bet kurį prisijungusį droną.

![Misijų planuoklis su tyrimo tinklelio maršrutu palydovinio vaizdo žemėlapyje](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Misijų planuoklis Satellite stiliuje su 18 maršruto taškų tyrimo tinkleliu, pakilimu ir grįžimu į paleidimo tašką. Antraštėje rodomi 18 maršruto taškų ir bendras atstumas.*

Stebėtojai gali atidaryti ir peržiūrėti įrašytas misijas. Įrašyti, įkelti ir ištrinti gali tik savininkas ar administratorius.

## Planuokite misiją

1. Pasirinkite **Sukurti naują** (arba **Misijos → Nauja misija**).
2. Spustelėkite žemėlapį, kad pridėtumėte maršruto taškus. Vilkite tašką, kad jį perkeltumėte. Kol dedate taškus, **Kitas WP** rodo atstumą nuo ankstesnio taško (**Ankst.:**) ir nuo namų (**Namai:**).
3. Atidarykite maršruto taškų stalčių (**n maršruto taškų**) ir redaguokite kiekvieną eilutę: **Komanda**, **Param.**, **Aukšt.**, **Atskaita** ir **Spindulys**. Tempkite eilutes, kad pakeistumėte tvarką. Eilutė **H** yra namai.
4. Nustatykite **Numatytieji:** naujiems taškams stalčiaus viršuje: **Aukšt.** (numatytasis 50 m) ir **WP spindulys** (numatytasis 30 m).

![Maršruto taškų stalčius su stulpeliais komandai, parametrams, koordinatėms, aukščiui, atskaitai, spinduliui ir atstumui](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Maršruto taškų stalčius su pakilimu, keliais maršruto taškais, greičio keitimu ir grįžimu į paleidimo tašką, atskaita nustatyta į Santykinis.*

### Aukščio atskaitos

| Atskaita | Aukštis matuojamas nuo |
| --- | --- |
| **Santykinis** (numatytasis) | Namų padėties |
| **Absoliutus** | Jūros lygio |
| **Reljefo** | Žemės po maršruto tašku (skrydžio valdiklyje reikia reljefo duomenų) |

### Komandos

Pasirinkiklyje **Komanda** galima ieškoti. Jame rodomos MAVLink misijos komandos, kurias supranta ArduPilot, sugrupuotos taip:

- **Navigacija:** Maršruto taškas, Pakilimas, Tūpimas, Grįžimas į paleidimo tašką, Skriejimas ratu be ribų, Skriejimas ratu nustatytais ratais, Skriejimas ratu nustatytą laiką, Skriejimas ratu iki aukščio, Splainų maršruto taškas, VTOL pakilimas, VTOL tūpimas, Krovinio nuleidimas, Delsa ir kitos.
- **Sąlygos:** Delsa, Keisti aukštį, Atstumas, Posūkis.
- **Veiksmų komandos:** Keisti greitį, Nustatyti ROI vietą, Nustatyti servo, Nustatyti relę, Peršokti, Digicam valdymas, Nustatyti kameros paleidimo atstumą, Gimbalo valdymas, Griebtuvas, Parašiutas, VTOL perėjimas ir kitos.

Komandas su parametrais (pavyzdžiui, delsos laikas, sukimo ratų skaičius, greitis ar servo PWM) galima redaguoti lauke **Param.**.

Ribos: aukštis nuo 0 iki 10 000 m, spindulys nuo 1 iki 1 000 m, bent vienas maršruto taškas.

## Išsaugokite

Pasirinkite **Įrašyti**, įveskite **Pavadinimas** (iki 100 simbolių) ir pasirinktinai **Aprašymas**, tada patvirtinkite **Įrašyti misiją**. Antraštėje rodoma **Neįrašyta**, kol yra pakeitimų. **Atnaujinti misiją** juos išsaugo. Įrašytas misijas atidarykite iš **Misijos → Įrašytos misijos**.

## Įkelkite į droną

1. Įrašykite misiją. Neįrašytos misijos įkelti negalima (**Misija neįrašyta**).
2. Pasirinkite **Įkelti į droną**, lauke **Pasirinkite droną** pasirinkite droną ir patvirtinkite.
3. Palaukite patvirtinimo. Įkėlimas nutrūksta po 30 sekundžių, jei dronas neatsako.

![Dialogas Įkelti misiją į droną su prisijungusių dronų sąrašu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialogas Įkelti misiją į droną su prisijungusiais dronais, iš kurių galima pasirinkti.*

Norėdami ją skristi, pasirinkite misiją drono [valdymo skydelyje](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-control/#mission) ir pasirinkite **Pradėti**. Jei misija drone skiriasi nuo pasirinktos, skydelis siūlo **Įkelti ir pradėti**.

## Nuskaitykite misiją iš drono

Skiltyje **Misijos → Nuskaityti iš drono** pasirinkite prisijungusį droną. Jo dabartinė misija įkeliama į planuoklį kaip **Misija iš *pavadinimo***. Įrašykite ją, kad išsaugotumėte kopiją, pavyzdžiui, prieš perrašydami.

> **Patikrinkite misiją antžeminėje stotyje prieš skrydį**
>
> Fleet Manager įkelia tiksliai tai, ką suplanavote. Prieš automatinį skrydį patikrinkite misiją ir aparato failsafe nustatymus QGroundControl ar Mission Planner, kaip darytumėte su bet kuria kita planavimo priemone.

Source: https://docs.uavmatrix.com/lt/fleet-manager/missions/
