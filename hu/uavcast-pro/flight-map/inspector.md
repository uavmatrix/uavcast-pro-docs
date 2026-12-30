# MAVLink-vizsgáló

> Használja az UAVcast-Pro MAVLink-vizsgálót, hogy lássa a repülésvezérlőtől érkező összes üzenetet azok sebességével, rendszerazonosítójával és komponensazonosítójával, és hibakeresést végezzen a telemetriában és az injektorokban.

A vizsgáló listázza az UAVcast-Pro által fogadott összes MAVLink-üzenetet, járművenként csoportosítva, az egyes üzenetek sebességével és legutóbbi mezőértékeivel. Arra használja, hogy ellenőrizze, a repülésvezérlő azt küldi-e, amit vár, hogy megtalálja egy üzenet pontos mezőneveit, vagy hogy megerősítse, egy [injektor](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/injectors/) `NAMED_VALUE_FLOAT` üzeneteket küld-e. Nyissa meg a **Repülési térkép → Vizsgáló** lapot.

![MAVLink-vizsgáló a kapcsolat állapotával és az üzenetlistával a rendszer 1 üzeneteihez: üzenetnevek, Hz-ben mért sebességek és darabszámok](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Repülési térkép → Vizsgáló a repülésvezérlő (1. rendszer) üzeneteivel, az ATTITUDE kinyitva.*

## Mit lát

**MAVLink-kapcsolat állapota** a tetején: **Kapcsolat**, **Jármű**, **GPS-műholdak**, **Üzenetek összesen** és **Rendszerazonosító**.

Lent az **Üzenetvizsgáló**: járművenként egy csoport (*Jármű (rendszerazonosító: 1)*), és abban üzenetenként egy sor, a következőkkel:

- az üzenet neve,
- **COMP**: az azonosító, amely a komponenst küldte (1 = autopilóta, 194 = az injektorok alapértelmezett értéke),
- a sebesség **Hz**-ben és a fogadott üzenetek száma.

Nyisson meg egy üzenetet, hogy lássa a mezőit és az aktuális értékeket.

## Gyakori ellenőrzések

| Kérdés | Keresse |
| --- | --- |
| Küld adatot a GPS? | `GPS_RAW_INT` 2–10 Hz-en, és a `GPS_RTK`, ha [RTK](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/ntrip-rtk/)-t használ. |
| Miért lassú a telemetria a földi állomáson? | Alacsony sebesség a `ATTITUDE`, `VFR_HUD` vagy `GLOBAL_POSITION_INT` üzeneteknél. Emelje meg a `SRx_` adatfolyam-sebességeket a repülésvezérlő MAVLink-portján. |
| Működik az injektorom? | `NAMED_VALUE_FLOAT` a COMP 194 alatt (vagy a beállított compid alatt). |

Ha a lista azt mutatja: *Üzenetekre várakozás...*, a repülésvezérlő kapcsolata nincs csatlakoztatva. Lásd: [Repülésvezérlő](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/flight-map/inspector/
