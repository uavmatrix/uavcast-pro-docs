# Připojení řídicí jednotky

> Připojte Pixhawk nebo jinou řídicí jednotku ArduPilot či PX4 k UAVcast-Pro přes USB nebo UART s automatickým zjištěním portu a přenosové rychlosti a s živou kontrolou spojení.

UAVcast-Pro čte MAVLink z vaší řídicí jednotky (ArduPilot, PX4 nebo jiný autopilot s MAVLinkem) přes USB nebo UART (port TELEM) a přeposílá ho každé pozemní stanici, kterou přidáte. Když jsou **Port** a **Přenosová rychlost** na **Automaticky**, což je výchozí nastavení, najde řídicí jednotku sama, zapamatuje si, co fungovalo, a po restartu, výpadku USB nebo pozdním zapnutí napájení se znovu připojí. Najdete to v **Řídicí jednotka → Připojení**.

![Stránka Připojení řídicí jednotky se stavem Připojeno, kontrolou spojení se čtyřmi úspěšnými kroky a inspektorem MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Řídicí jednotka → Připojení se spojením USB na Pixhawk.*

## Připojení přes USB

1. Zapojte USB port řídicí jednotky do palubního počítače kabelem, který přenáší data.
2. Přejděte na **Řídicí jednotka → Připojení** a vyberte **USB** u **Typ spojení**.
3. Nechte **Port** na **Automaticky**. USB spojení nepoužívá přenosovou rychlost.
4. Pokud panel stavu hlásí **Spojení zastaveno**, vyberte **Připojit**.

Během několika sekund se stav změní na **PŘIPOJENO** s typem vozidla a ID systému, například *Připojeno k Quadrotor (system 1) na ArduPilot fmuv2 (ttyACM0)*.

## Připojení přes port TELEM (UART)

1. Zapojte port TELEM: řídicí jednotka **TX → RX** na palubním počítači, **RX → TX** a **GND → GND**. Nepřipojujte 5 V, pokud mají obě desky vlastní napájení.
2. Na řídicí jednotce nastavte port na MAVLink 2: pro TELEM2 je to `SERIAL2_PROTOCOL = 2`. Poznamenejte si `SERIAL2_BAUD`.
3. V UAVcast-Pro vyberte **UART / sériový** u **Typ spojení**.
4. Nechte **Port** a **Přenosová rychlost** na **Automaticky**, nebo vyberte port (na Raspberry Pi je GPIO UART označen jako **doporučeno**) a přenosovou rychlost, která odpovídá `SERIALx_BAUD`.
5. Pokud je spojení zastavené, vyberte **Připojit**.

Změny se projeví ihned. Nic není potřeba restartovat.

> **Automatická přenosová rychlost**
>
> V automatickém režimu UAVcast-Pro zkouší rychlosti 57600, 115200, 921600, 1500000, 460800, 230400 a 500000 baud, počínaje naposledy funkční. Pokud heartbeaty přestanou chodit na 20 sekund, zatímco data stále přicházejí (například po změně `SERIALx_BAUD`), hledá znovu.

## Přehled nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Spojení zapnuto** | Zapnuto | Zapnuto, vypnuto | Vypnutí uvolní sériový port a zastaví telemetrii na všechny pozemní stanice. |
| **Typ spojení** | **USB** | **USB**, **UART / sériový** | Určuje, které porty hledá **Automaticky**. |
| **Port** | **Automaticky** | **Automaticky**, nalezený port, **Vlastní cesta…** | Automaticky dává přednost stabilní cestě `/dev/serial/by-id/…` a sleduje zařízení, když se změní jeho číslo. Vlastní cesta přijme libovolné zařízení, například `/dev/ttyAMA0`. Porty, které používá jiný program, ukazují *používá …*. |
| **Přenosová rychlost** | **Automaticky** | **Automaticky**, nebo pevná rychlost | U USB se ignoruje. Při pevné hodnotě musí odpovídat `SERIALx_BAUD`. |

## Čtení panelu stavu

| Stav | Význam |
| --- | --- |
| **Připojeno** | Přicházejí heartbeaty. **Připojeno po dobu**, **Poslední heartbeat** a **Automatická opětovná připojení** ukazují stav spojení. |
| **Čeká se na zařízení** | Port neexistuje. Řídicí jednotka je odpojená, bez napájení, nebo ještě startuje. |
| **Zjišťuje se přenosová rychlost** | Zkouší přenosové rychlosti (*Zkouším 115200 baud (2 z 7)*). |
| **Žádný heartbeat** | Port je otevřený, ale nepřichází žádný platný MAVLink: špatná přenosová rychlost, prohozené TX/RX, nebo port není nastaven na MAVLink. |
| **Znovu se připojuje** | Spojení vypadlo a vrací se samo. |
| **Hledání** | **Automaticky zjistit** prohledává každý port a každou rychlost. Může to trvat až minutu. |
| **Vypnuto** / **Zastaveno** | Spojení je vypnuto nebo zastaveno. Vyberte **Připojit**. |

### Kontrola spojení

Karta **Kontrola spojení**, aktualizovaná každou sekundu, sleduje data od kabelu až k pozemní stanici. Problém je v prvním řádku, který není zelený:

1. **Řídicí jednotka je připojena** (USB), nebo **Sériový port je k dispozici** (UART). *Nerozpoznáno* obvykle znamená kabel USB jen pro nabíjení, nebo chybějící napájení.
2. **Signál na lince**: na port přicházejí bajty.
3. **Čitelná data řídicí jednotky**: bajty se dekódují jako MAVLink. *% poškozeno* ukazuje na uvolněný nebo dlouhý vodič, chybějící zem, nebo rušení od silových kabelů.
4. **Řídicí jednotka odpovídá**: heartbeaty z vozidla.
5. **Odesílání na pozemní stanici**: pakety za sekundu na každý zapnutý cíl, nebo *Není nastavena žádná pozemní stanice*.

### Automatické zjištění

**Automaticky zjistit** pozastaví spojení, naslouchá na každém sériovém portu a na každé rychlosti, uloží port a rychlost, které najde, a spojení s nimi spustí. Použijte ho, když nevíte, který port nebo jakou přenosovou rychlost řídicí jednotka používá. **Zobrazit, co bylo zkoušeno** vypíše každý pokus.

## Panel Inspektor MAVLink

Pravý sloupec ukazuje živý stav vozidla: spojení, **Informace o failsafe GCS**, **Informace o vozidle** (typ, řídicí jednotka, letový režim, stav armování), **Stav baterie**, **Informace o GPS** a letová data. Pokud panel ukazuje **Varování – failsafe vypnut**, řídicí jednotka nemá failsafe GCS. Zapněte ho (`FS_GCS_ENABLE` na ArduPilot) dřív, než poletíte přes mobilní spojení.

## Zabezpečení: žádný otevřený port pro telemetrii

UAVcast-Pro nepřijímá příchozí spojení pro telemetrii. TCP server na portu 5760, který obvykle otevírá mavlink-router, je vypnutý. Telemetrii tak dostanou jen pozemní stanice, které přidáte na stránce [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/), a to jen když je zapnuté **Zapnout telemetrii**.

> **Přechod ze starší verze**
>
> Starší verze měly výchozí `/dev/ttyACM0` při 57600 baudech a přijímaly TCP spojení na portu 5760. Od verze 6.4.3 se každé zařízení jednorázově přepne na **Automaticky** a nejprve se zkusí starý port a rychlost. Od verze 6.5.0 je TCP 5760 zavřený: přidejte svůj počítač jako pozemní stanici a připojte se přes UDP.

## Související

- [NTRIP / RTK korekce](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektory: posílání vlastních senzorových dat do MAVLink](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/injectors/)
- [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/)
- [Řešení problémů: žádný heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/
