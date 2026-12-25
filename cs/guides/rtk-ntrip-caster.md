# RTK GPS přes 4G s NTRIP casterem

> Streamujte korekce RTCM3 z NTRIP casteru přes LTE do řídicí jednotky pomocí UAVcast-Pro pro RTK Fixed, bez základnové stanice na místě.

UAVcast-Pro umí stahovat korekce RTCM3 z NTRIP casteru přes vlastní internetové připojení dronu a předávat je řídicí jednotce. Získáte polohování RTK Float nebo RTK Fixed, aniž byste nosili základnovou stanici nebo samostatné rádio. Funguje každý standardní NTRIP caster v1 nebo v2.

```text
NTRIP caster ──RTCM3 přes TCP/TLS──► UAVcast-Pro ──MAVLink GPS_RTCM_DATA──► řídicí jednotka ──► RTK GPS
      ▲                                    │
      └──────── GGA poloha (VRS) ──────────┘
```

**Co potřebujete:**

- GPS s podporou RTK na řídicí jednotce, například modul u-blox F9P, Here3+ nebo Septentrio Mosaic. Běžné navigační moduly M8N/M10 RTK neumí.
- UAVcast-Pro s řídicí jednotkou ve stavu **Připojeno** a internetem na dronu.
- Účet u casteru: národní síť CORS, komerční služba (Trimble, Hexagon, Topcon …) nebo bezplatný komunitní caster rtk2go.com.

## 1. Zadání casteru

1. Otevřete **Řídicí jednotka → NTRIP / RTK**.
2. Zadejte **Adresa casteru** a **Port** (obvykle `2101`).
3. Zapněte **Použít TLS (HTTPS)**, jen pokud to váš poskytovatel vyžaduje. Komerční castery to obvykle vyžadují, veřejné zřídka.
4. Zadejte **Uživatelské jméno** a **Heslo**. Pro rtk2go.com použijte jako uživatelské jméno svou e-mailovou adresu a pole hesla nechte prázdné.
5. Stiskněte **Otestovat připojení**. Počkejte na hlášku **Caster přijal přihlašovací údaje.**

## 2. Výběr mountpointu

1. Stiskněte **Procházet mountpointy**. UAVcast-Pro načte seznam casteru.
2. Vyberte mountpoint nejblíž místu, kde létáte. Seznam ukazuje **Formát**, **GNSS**, **Země**, **Lokalita** a to, zda mountpoint vyžaduje polohu (**NMEA**: **Vyžadováno**).
3. Stiskněte **Vybrat**. Název se zapíše do pole **Mountpoint**.

![Karta casteru s Zapnout klienta NTRIP, adresou casteru, portem 2101, polem mountpointu, tlačítkem Procházet mountpointy a Použít TLS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip-caster.webp)

*Karta Caster. Tlačítko Procházet mountpointy vedle pole Mountpoint otevře seznam mountpointů.*

## 3. Odesílání vaší polohy (VRS a castery s nejbližším mountpointem)

Castery typu VRS a castery s nejbližším mountpointem sestavují korekce pro vaši polohu. Proto potřebují vaši polohu jako větu NMEA GGA.

1. Nechte **Odesílat GGA upstream** zapnuté (výchozí) a **Interval odesílání (sekundy)** na 10.
2. Nechte **Zdroj polohy** na **Živá poloha z letového regulátoru**.
3. Vyplňte také **Šířka**, **Délka** a **Výška (m)** v ruční poloze. UAVcast-Pro ji použije, dokud řídicí jednotka nezíská GPS fix.

U jediné pevné základny GGA nevadí, ale můžete ho vypnout.

## 4. Spuštění streamu

Zapněte **Zapnout klienta NTRIP**. Během několika sekund by panel stavu měl ukázat:

1. **Stav**: **Přijímají se korekce**, s **Odpověď casteru** jako `ICY 200 OK`.
2. Počet **Předané zprávy RTCM** roste a **Poslední rámec RTCM** ukazuje *právě teď*.
3. **Nedávné typy zpráv** s vašimi konstelacemi, například 1005, 1077, 1087, 1097.
4. Odznak řešení RTK přechází z **3D fix** na **RTK float** a potom na **RTK pevný**, při volném výhledu na oblohu.

![Karta NTRIP / RTK se stavovým panelem ve stavu Vypnuto a nulovými počítadly a kartou Kvalita GPS s hodnotou Bez fixu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Stavový panel a karta Kvalita GPS, zde ještě před nastavením casteru (Vypnuto, bez GPS fixu). Jakmile začnou téci korekce, sledujte tato pole.*

Karta **Kvalita GPS** přidává přesnost, kterou hlásí přijímač, a naměřenou **Stabilitu polohy (1σ)**. Ta se nespoléhá na odhad přijímače. Přehled ukazuje stav v **Korekce RTK** a typ řešení v **GPS**.

## Předvolby

```text
Adresa casteru     rtk2go.com
Port               2101
TLS                vypnuto
Uživatelské jméno  you@example.com
Heslo              (prázdné)
Mountpoint         nejbližší z nabídky Procházet mountpointy
```

```text
Adresa casteru     název hostitele poskytovatele
Port               2101 (někdy 2102 nebo 443)
TLS                podle pokynů poskytovatele
Uživatelské jméno  účet u poskytovatele
Heslo              heslo u poskytovatele
Mountpoint         VRS mountpoint poskytovatele
GGA upstream       zapnuto, 10 s, živá poloha z letového regulátoru
```

## Dobré vědět

- Korekce putují stejným spojením MAVLink jako telemetrie, takže spojení s řídicí jednotkou musí být funkční.
- Po krátkém výpadku internetu se korekce obnoví během několika sekund. Pokud caster přestane posílat data, UAVcast-Pro se znovu připojí sám.
- Přesnost klesá se vzdáleností od základnové stanice. Vyberte nejbližší mountpoint, nebo použijte službu VRS.

## Řešení problémů

Zaseknutí na **Připojování**, odpověď `401`, žádná data RTCM nebo žádné řešení RTK: [Korekce RTK nedorazily](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/). Všechna nastavení na této stránce popisuje [NTRIP / RTK](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/ntrip-rtk/).

Source: https://docs.uavmatrix.com/cs/guides/rtk-ntrip-caster/
