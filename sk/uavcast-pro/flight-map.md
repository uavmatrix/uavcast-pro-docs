# Letová mapa

> Sledujte dron naživo na Letovej mape UAVcast-Pro s kokpitom HUD, video oknami, armovaním a disarmovaním, režimami letu, RTL, krúžením, failsafe GCS a správami riadiacej jednotky letu.

Letová mapa je pozemná stanica v prehliadači zabudovaná do UAVcast-Pro. Zobrazuje dron na mape so stopou, aktívnou misiou a domovskou polohou, kokpit HUD, živé video a správy z riadiacej jednotky letu. Môžete armovať a disarmovať, meniť režim letu, spustiť misiu alebo vyvolať RTL či krúženie. Všetko je za potvrdzovacími dialógmi. Otvorte **Letová mapa → Zobrazenie mapy**.

Je určená na sledovanie a jednoduché príkazy z ľubovoľného telefónu, tabletu alebo notebooku. Na úplné plánovanie misií a prácu s parametrami používajte ďalej Mission Planner alebo QGroundControl.

![Letová mapa s mapou, kokpitom HUD vpravo a kartou Stav s kartami spojenia, batérie, riadiacej jednotky letu, telemetrie, GPS a orientácie](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Letová mapa → Zobrazenie mapy na zariadení na lavici bez uzamknutia GPS, takže mapa neukazuje žiadnu pozíciu dronu.*

## Rozloženie

- **Mapa** (vľavo): dron so smerom, stopou, značkou domova a misiou. **Satelity** ukazuje počet satelitov a **Automatické posúvanie** drží dron v strede. Vrstvy prepínate tlačidlom vrstiev (**Mapa ulíc**, **Satelitná** a ďalšie). Ak dron nemá uzamknutie, uvidíte **Žiadne uzamknutie GPS**: *Vyžadujú sa aspoň 4 satelity*.
- **Horný panel**: tlačidlá **Nahrávanie** (**Telemetria**, **CAM 1**, **CAM 2**), voľné miesto na nahrávanie, frekvenciu aktualizácie telemetrie (**1 Hz** až **10 Hz**), aktuálnu frekvenciu dát a tlačidlo, ktoré otvorí mapu v jej vlastnom okne.
- **Kokpit** (vpravo): HUD orientácie s páskami rýchlosti a výšky, aktuálny režim letu, stav armovania, napätie batérie a poslednú správu PreArm.
- **Bočné karty**: **Stav**, **Prístroje**, **Akcie**, **Správy** a **Nahrávky**. Potiahnutím okraja panela zmeníte jeho veľkosť a dvojitým kliknutím na úchyt ju obnovíte.
- **Video okná**: jedno pre každý aktívny video stream z kamery. Presúvajte, maximalizujte, minimalizujte alebo skrývajte. Skryté okná sa ukotvia ako karty pod mapou.

Horný panel na každej stránke tiež zobrazuje **FC pripojené**, **Armované** alebo **Disarmované**, typ vozidla, režim letu a **Failsafe GCS bol zapnutý** alebo **Failsafe GCS bol vypnutý**.

## Armovanie a disarmovanie

1. Otvorte kartu **Akcie** alebo použite ovládanie armovania pod kokpitom.
2. Vyberte **Armovať**. Dialóg upozorňuje: *Vrtule sa môžu začať točiť. Uistite sa, že pri drone nikto nie je a okolie je voľné.*
3. Potvrďte tlačidlom **Armovať**.

Rozhodujú stále vlastné predletové kontroly riadiacej jednotky letu. Ak armovanie odmietne, uvidíte *Dron odmietol armovanie. Skontrolujte správu PreArm na obrazovke.* Dôvod sa zobrazí pod kokpitom a v **Správach**.

**Disarmovať** okamžite zastaví motory. Riadiaca jednotka letu to odmietne, kým dron lieta.

## Zmena režimu letu

Režim vyberte v ovládaní režimu letu. Zoznam zodpovedá typu vozidla (Copter, Plane, Rover, Sub) a je rozdelený do skupín **Bezpečné režimy** (držanie polohy a stabilizácia), **Navigácia** (autonómne režimy) a **Pokročilé** (manuálne a núdzové režimy). Režimy s vyšším rizikom sú označené výstražnou ikonou a pred odoslaním príkazu vyžadujú potvrdenie.

## Karta Akcie

| Skupina | Tlačidlá | Čo sa stane |
| --- | --- | --- |
| **Misia** | **Načítať**, **Skryť**, **Spustiť**, **Vymazať** | **Načítať** načíta misiu z riadiacej jednotky letu na mapu. **Spustiť** ju spustí (s potvrdením). **Vymazať** odstráni misiu z riadiacej jednotky letu a počká na jej potvrdenie. |
| **Režimy** | **Krúženie bez limitu**, **RTL** | Rýchle zmeny režimu. |
| **Pred letom** | **Kalibrácia pred letom**, **Načítať misiu**, **Vymazať misiu** | Kalibrácia spustí pozemnú kalibráciu riadiacej jednotky letu (gyroskop, barometer). Len na zemi. |
| **Núdzové príkazy** | **Návrat na miesto štartu**, **Krúženie bez limitu** | Iba po potvrdení. RTL vráti dron a pristane alebo zakrúži podľa nastavení riadiacej jednotky letu. Krúženie bez limitu krúži na aktuálnej pozícii. |
| **Failsafe** | prepínač **Failsafe GCS** | Zapíše `FS_GCS_ENABLE` (Copter) a `FS_GCS_ENABL` (Plane) do riadiacej jednotky letu. |

> **Pri letoch cez mobilnú sieť zapnite failsafe GCS**
>
> Failsafe GCS sa spustí, keď riadiaca jednotka letu prestane prijímať heartbeat MAVLink z pozemnej stanice. Cez 4G/LTE sa spojenie môže kedykoľvek prerušiť. Skôr než sa naň spoliehate, nastavte vo svojej pozemnej stanici, čo failsafe robí (akcia `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`).

Používatelia s právami na čítanie vidia kartu Akcie, ale nemôžu ju používať (*Používatelia s právami na čítanie nemôžu ovládať dron*).

## Správy

**Správy** zobrazujú každú textovú správu z riadiacej jednotky letu. **Aktívne upozornenia** ukazujú aktuálne problémy (napríklad zlyhania pred armovaním) oddelene od **Záznamu správ**. Zapnite **Iba problémy**, ak chcete skryť bežné správy, a **Vymazať záznam**, ak chcete začať od začiatku. Karta zobrazuje odznak s počtom aktívnych upozornení.

## Karty Stav a Prístroje

- **Stav**: karty pre **SPOJENIE** (strata paketov, pripojenie), **RIADIACA JEDNOTKA LETU** (armované, režim, vozidlo), frekvenciu dát telemetrie, pozíciu, **GPS** (uzamknutie, satelity, **VÝŠKA (AGL)**, **VÝŠKA (AMSL)**) a **BATÉRIA**.
- **Prístroje**: okrúhle ukazovatele pre tie isté údaje.

AGL je výška nad miestom vzletu; AMSL je výška nad hladinou mora.

## Nastavenia mapy

| Nastavenie | Čo robí |
| --- | --- |
| **Automatické posúvanie** | Drží dron v strede mapy. |
| **Zobraziť smer lietadla** | Nakreslí čiaru smeru od dronu. |
| **Dĺžka stopy** | Počet bodov uchovaných v stope letu. |
| **Farba stopy** | Farba stopy. **Vymazať stopu letu** ju odstráni. |
| **Zobraziť vzdialenosť od domova** | Zobrazí vzdialenosť k značke domova. |
| **Obnoviť predvolené** | Obnoví všetky nastavenia mapy. |

## Samostatné okná

- **Okno letovej mapy**: tlačidlo vpravo na hornom paneli otvorí samotnú mapu v novom okne (`/flightmapwindow`), vhodnom pre druhý monitor.
- **Okno HUD**: z kokpitu otvorte HUD v samostatnom okne (`/hud`).

![Kokpit HUD s indikátorom orientácie, páskami rýchlosti a výšky, smerom a režimom letu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*Kokpit HUD na adrese /hud. Horizont je tu hore nohami, pretože riadiaca jednotka letu na tomto zariadení na lavici je namontovaná obrátene.*

## Frekvencia aktualizácie telemetrie

Výber frekvencie na hornom paneli (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) určuje, ako často UAVcast-Pro posiela telemetriu do prehliadača. Nemení to, čo prijímajú vaše pozemné stanice. Pri pomalom pripojení k webovému rozhraniu použite nízku frekvenciu.

## Súvisiace

- [Karta Plánovanie misie](https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/mission-planner/)
- [Rádio (kanály RC)](https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/radio/)
- [Inšpektor MAVLink](https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/inspector/)
- [Analytika letu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/flight-analytics/)
- [Nahrávky a rozbor letu](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/
