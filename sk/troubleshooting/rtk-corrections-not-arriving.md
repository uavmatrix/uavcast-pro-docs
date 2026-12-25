# Korekcie RTK neprichádzajú

> NTRIP uviazol na Pripája sa, nepreposielajú sa správy RTCM alebo nie je RTK fixed? Skontrolujte hostiteľa casteru, port, mountpoint, prihlasovacie údaje, GGA a prijímač GPS.

V **Riadiaca jednotka letu → NTRIP / RTK** sa stav nedostane na **Streamujú sa korekcie**, počítadlo **Preposlané správy RTCM** ostáva na nule, alebo korekcie tečú, ale riadiaca jednotka letu sa nikdy nedostane za **3D určenie** alebo **RTK float**.

Reťaz má štyri články: internet → caster → UAVcast-Pro → riadiaca jednotka letu → prijímač GPS. Nájdite prvý článok, ktorý sa preruší.

![Karta NTRIP / RTK so stavovým panelom, počítadlami, riadkom odpovede casteru a kartou Kvalita GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Riadiaca jednotka letu → NTRIP / RTK na jednotke bez nakonfigurovaného casteru: stav Vypnuté, počítadlá na nule a riadok Odpoveď casteru je prázdny. Zdravý stav je Streamujú sa korekcie, odpoveď casteru 200 a rastúce počítadlá.*

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Stav Pripája sa alebo Chyba, žiadna odpoveď casteru | Zlý hostiteľ alebo port, nesúlad TLS alebo žiadny internet | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Odpoveď casteru 401 Unauthorized | Zlé používateľské meno, heslo alebo mountpoint | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Záznam hlási, že caster vrátil sourcetable | Názov mountpointu je zlý | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Pripojené, ale žiadne dáta RTCM, opakované pripájanie každých pár sekúnd | Caster najprv potrebuje pozíciu GGA | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM je preposlané, fix ostáva na 3D určení | Spojenie s riadiacou jednotkou letu je prerušené alebo prijímač nevie RTK | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, nikdy RTK fixed | Výhľad na oblohu, vzdialenosť od základne alebo čas | [Kontrola 5](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Kontrola 1: Dosiahnite caster

1. Skontrolujte **Hostiteľ casteru** a **Port**. Väčšina verejných casterov používa obyčajné TCP na porte `2101`.
2. **Použiť TLS (HTTPS)** musí zodpovedať casteru. Komerčné castery (Trimble, Hexagon, Topcon a ďalšie) často potrebujú TLS, zvyčajne stále na porte 2101, niekedy na 2102 alebo 443. Verejné castery zvyčajne TLS nepoužívajú.
3. Uistite sa, že dron má internet. Riadok **Dashboard → Mobilné dáta** by mal byť pripojený. Ak nie, pozrite si [Modem bez internetu](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/).
4. Niektoré mobilné tarify blokujú neobvyklé odchádzajúce porty. Ak caster ponúka port 443, skúste ho.

## Kontrola 2: Prihlasovacie údaje a mountpoint

1. Kliknite na **Otestovať pripojenie**. **Caster prijal prihlasovacie údaje.** znamená, že používateľské meno a heslo sú správne.
2. Pre rtk2go.com použite ako **Používateľské meno** skutočnú e-mailovú adresu a pole **Heslo** nechajte prázdne.
3. Kliknite na **Prehliadať mountpointy** a vyberte mountpoint zo zoznamu namiesto písania názvu. Uprednostnite ten, ktorý je blízko miesta, kde lietate.

Ak caster odpovie svojím sourcetable namiesto dát, záznam NTRIP hlási *caster returned sourcetable — check mountpoint*. Názov mountpointu je zlý alebo už neexistuje.

## Kontrola 3: Posielajte GGA smerom nahor

Castery typu VRS a castery s najbližším mountpointom posielajú korekcie až potom, keď poznajú vašu polohu. Stĺpec **NMEA** v prehliadači mountpointov pri nich uvádza **Vyžadované**.

1. Zapnite **Odosielať GGA smerom nahor** (predvolene zapnuté). **Interval odosielania (sekundy)** má predvolene 10.
2. **Zdroj polohy**: **Živá poloha z riadiacej jednotky letu** je v lete správna. Kým riadiaca jednotka letu nenahlási určenie polohy GPS, UAVcast-Pro používa **Pevná ručne zadaná poloha**, takže pri testoch na stole zadajte zemepisnú šírku a dĺžku blízko vás.
3. Sledujte, ako sa aktualizuje **Naposledy odoslaná GGA**.

UAVcast-Pro sa pri tichu casteru sám znova pripája a v zázname sa zobrazí *no data from caster for …s — reconnecting*. Po krátkom výpadku internetu sa korekcie obnovia do pár sekúnd.

## Kontrola 4: Od UAVcast-Pro k prijímaču

Korekcie sa k GPS dostanú cez spojenie s riadiacou jednotkou letu ako MAVLink `GPS_RTCM_DATA`.

1. Riadiaca jednotka letu musí byť **Pripojené** na **Riadiaca jednotka letu → Pripojenie**. Ak nie, pozrite si [Žiadny MAVLink heartbeat](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/).
2. Pozrite sa na kartu **Kvalita GPS**. **Prijímač neposiela stav RTK** znamená, že riadiaca jednotka letu nikdy nenahlásila stav RTK. Pripojený GPS zvyčajne nie je schopný RTK: RTK potrebuje prijímač s meraním fázy nosnej, napríklad u-blox F9P, Here3+ alebo Septentrio Mosaic. Štandardný navigačný modul M8N alebo M10 RTK nezvládne.
3. **Nedávne typy správ** by mali obsahovať konštelácie, ktoré váš prijímač používa (napríklad 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou), a správu o polohe základne (1005 alebo 1006).

## Kontrola 5: Float, ale nikdy Fixed

- Anténe dajte voľný výhľad na oblohu. Stromy, budovy a elektronika samotného dronu spôsobujú viacnásobné odrazy a šum.
- Počkajte. Studený štart môže trvať minútu či dve aj za dobrých podmienok.
- Vyberte bližšiu základňu. Presnosť a šanca na fix klesajú so vzdialenosťou od základňovej stanice.
- **Posledná korekcia** v **Kvalita GPS** by mala zostať na niekoľkých sekundách. Ak rastie, korekcie sa na spojení strácajú.

## Stále to nefunguje?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Klient NTRIP** a pošlite ich spolu s poskytovateľom casteru a modelom GPS na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Celé nastavenie je v [Nastavenie RTK s NTRIP casterom](https://docs.uavmatrix.com/sk/guides/rtk-ntrip-caster/).

Súvisiace: [Nastavenia NTRIP / RTK](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/
