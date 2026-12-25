# RTK GPS cez 4G s NTRIP casterom

> Posielajte korekcie RTCM3 z NTRIP castera cez LTE do riadiacej jednotky letu pomocou UAVcast-Pro pre stav RTK fixed, bez základňovej stanice na mieste.

UAVcast-Pro dokáže stiahnuť korekcie RTCM3 z NTRIP castera cez vlastné internetové pripojenie dronu a odovzdať ich riadiacej jednotke letu. Dosiahnete polohovanie RTK float alebo RTK fixed bez toho, aby ste vozili základňovú stanicu alebo samostatné rádio. Funguje každý štandardný caster NTRIP v1 alebo v2.

```text
NTRIP caster ──RTCM3 cez TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► riadiaca jednotka letu ──► RTK GPS
      ▲                                    │
      └──────── GGA poloha (VRS) ──────────┘
```

**Potrebujete:**

- GPS s podporou RTK na riadiacej jednotke letu, napríklad modul u-blox F9P, Here3+ alebo Septentrio Mosaic. Štandardné navigačné moduly M8N/M10 RTK nezvládnu.
- UAVcast-Pro s riadiacou jednotkou letu v stave **Pripojené** a s internetom na drone.
- Účet u castera: národnú sieť CORS, komerčnú službu (Trimble, Hexagon, Topcon …) alebo bezplatný komunitný caster rtk2go.com.

## 1. Zadajte caster

1. Otvorte **Riadiaca jednotka letu → NTRIP / RTK**.
2. Zadajte **Hostiteľ casteru** a **Port** (zvyčajne `2101`).
3. Zapnite **Použiť TLS (HTTPS)** iba vtedy, keď to váš poskytovateľ vyžaduje. Komerční poskytovatelia to zvyčajne vyžadujú, verejné castery zriedka.
4. Zadajte **Používateľské meno** a **Heslo**. Pre rtk2go.com použite ako používateľské meno svoju e-mailovú adresu a heslo nechajte prázdne.
5. Stlačte **Otestovať pripojenie**. Počkajte na hlásenie **Caster prijal prihlasovacie údaje.**

## 2. Vyberte mountpoint

1. Stlačte **Prehliadať mountpointy**. UAVcast-Pro načíta zoznam castera.
2. Vyberte mountpoint najbližšie k miestu, kde lietate. Zoznam ukazuje **Formát**, **GNSS**, **Krajina**, **Poloha** a či vyžaduje polohu (**NMEA**: **Vyžadované**).
3. Stlačte **Vybrať**. Názov sa zapíše do poľa **Mountpoint**.

![Karta castera s prepínačom Zapnúť klienta NTRIP, poľom Hostiteľ casteru, portom 2101, poľom Mountpoint, tlačidlom Prehliadať mountpointy a prepínačom Použiť TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Karta Caster. Tlačidlo Prehliadať mountpointy vedľa poľa Mountpoint otvorí zoznam mountpointov.*

## 3. Pošlite svoju polohu (VRS a castery s najbližším mountpointom)

Castery typu VRS a s najbližším mountpointom vytvárajú korekcie pre vašu polohu, preto potrebujú vašu pozíciu ako vetu NMEA GGA.

1. Nechajte **Odosielať GGA smerom nahor** zapnuté (predvolene) s **Interval odosielania (sekundy)** na 10.
2. Nechajte **Zdroj polohy** na **Živá poloha z riadiacej jednotky letu**.
3. Zadajte **Zemepisná šírka**, **Zemepisná dĺžka** a **Výška (m)** aj v ručnej polohe. UAVcast-Pro ju použije, kým riadiaca jednotka letu nezíska určenie polohy GPS.

Pri jednej pevnej základni GGA nič neškodí, ale môžete ho vypnúť.

## 4. Spustite stream

Zapnite **Zapnúť klienta NTRIP**. Počas niekoľkých sekúnd by sa mal stavový panel zmeniť takto:

1. **Stav**: **Streamujú sa korekcie**, s **Odpoveď casteru** ako `ICY 200 OK`.
2. **Preposlané správy RTCM** rastie a **Posledný rámec RTCM** ukazuje *práve teraz*.
3. **Nedávne typy správ** s vašimi konštelláciami, napríklad 1005, 1077, 1087, 1097.
4. Odznak stavu RTK sa pod otvorenou oblohou zmení z **3D určenie** na **RTK float** a potom na **RTK fixed**.

![Karta NTRIP / RTK so stavovým panelom zobrazujúcim Vypnuté a nulové počítadlá a kartou Kvalita GPS zobrazujúcou Bez určenia polohy](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Stavový panel a karta Kvalita GPS, zobrazené pred nastavením castera (Vypnuté, bez určenia polohy GPS). Keď začnú tiecť korekcie, sledujte tieto polia.*

Karta **Kvalita GPS** pridáva presnosť, ktorú hlási prijímač, a meranú **Stabilita polohy (1σ)**, ktorá sa nespolieha na vlastný odhad prijímača. Dashboard ukazuje stav pod **Korekcie RTK** a typ určenia pod **GPS**.

## Predvoľby

```text
Hostiteľ casteru     rtk2go.com
Port                 2101
TLS                  vypnuté
Používateľské meno   you@example.com
Heslo                (prázdne)
Mountpoint           najbližší zo zoznamu mountpointov
```

```text
Hostiteľ casteru     názov hostiteľa poskytovateľa
Port                 2101 (niekedy 2102 alebo 443)
TLS                  podľa poskytovateľa
Používateľské meno   účet u poskytovateľa
Heslo                heslo poskytovateľa
Mountpoint           VRS mountpoint poskytovateľa
GGA smerom nahor     zapnuté, 10 s, živá poloha z riadiacej jednotky letu
```

## Dobré vedieť

- Korekcie prechádzajú cez rovnaké spojenie MAVLink ako telemetria, takže spojenie s riadiacou jednotkou letu musí byť aktívne.
- Po krátkom výpadku internetu sa korekcie obnovia počas niekoľkých sekúnd. Ak caster prestane posielať dáta, UAVcast-Pro sa znova pripojí sám.
- Presnosť klesá so vzdialenosťou od základňovej stanice. Vyberte najbližší mountpoint alebo použite službu VRS.

## Riešenie problémov

Zaseknuté na stave **Pripája sa**, odpoveď `401`, žiadne dáta RTCM alebo žiadne RTK fixed: [Korekcie RTK nedorazili](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/). Všetky nastavenia na tejto stránke sú opísané v [NTRIP / RTK](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/sk/guides/rtk-ntrip-caster/
