# Chybí MAVLink heartbeat od řídicí jednotky

> UAVcast-Pro zobrazuje Žádný heartbeat nebo Čeká se na zařízení? Zkontrolujte USB kabel, zapojení TELEM, protokol SERIAL a přenosovou rychlost, pak použijte Automaticky zjistit.

Stránka **Řídicí jednotka → Připojení** ukazuje **Žádný heartbeat**, **Čeká se na zařízení**, **Zjišťuje se přenosová rychlost** nebo **Hledání** a řádek **Řídicí jednotka** na přehledu se nikdy nezezelená. UAVcast-Pro řídicí jednotku zatím neslyší.

Stránka má živou **Kontrolu spojení**, která testuje každý krok jednou za sekundu a vysvětlí první problém, který najde. Přečtěte si ji nejdřív: bývá rychlejší než tato stránka.

![Karta Kontrola spojení se čtyřmi řádky: řídicí jednotka připojena, čitelná data řídicí jednotky, řídicí jednotka odpovídá a posílá do pozemní stanice](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Kontrola spojení na funkčním spojení: všechny čtyři kroky procházejí. Když spojení selže, první neúspěšný krok je označen a vysvětlen.*

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Čeká se na zařízení, nebo Řídicí jednotka připojena: Nerozpoznáno | Žádný datový kabel, nebo deska není napájena | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signál na vodiči, ale žádná čitelná data | Špatná přenosová rychlost, prohozené TX/RX, nebo port není nastaven na MAVLink | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Čitelná data řídicí jednotky ukazují vysoké procento poškozených | Volný nebo dlouhý vodič, chybějící zem, nebo elektrický šum | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Port je hlášen jako používaný jiným programem | Sériový port drží jiný program | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Stav Vypnuto nebo Spojení zastaveno | Spojení je vypnuté | [Kontrola 5](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Kontrola 1: Je řídicí jednotka vůbec vidět?

**Přes USB:**

1. Ujistěte se, že řídicí jednotka má napájení a její USB kabel vede do palubního počítače.
2. Zkuste jiný kabel. Mnoho USB kabelů slouží jen k nabíjení a žádná data nepřenáší. Pokud deska svítí, ale **Řídicí jednotka připojena** hlásí **Nerozpoznáno**, bývá příčinou kabel.
3. V **Typ spojení** vyberte **USB** a nechte **Port** na **Automaticky**. Automatický režim řídicí jednotku najde a sleduje ji, i když se změní číslo zařízení.

**Přes port TELEM (UART / Serial):**

1. V **Typ spojení** vyberte **UART / Serial**.
2. Zkontrolujte zapojení: řídicí jednotka **TX → RX** na palubním počítači, **RX → TX** a **GND → GND**. Časté je chybějící zemnicí vodič.
3. Raspberry Pi nikdy nenapájejte z portu TELEM. Napájejte ho zvlášť.

> **Sériový port Raspberry Pi**
>
> Instalátor zapne UART na Pi a odstraní sériovou konzoli z `cmdline.txt`. Na Pi 3, 4 nebo Zero 2 W také vypne Bluetooth, aby byl celý UART volný. Pokud jste OS nainstalovali znovu po UAVcast-Pro, spusťte instalátor znovu.

## Kontrola 2: Sjednoťte nastavení portu v řídicí jednotce

Na portu TELEM musí řídicí jednotka mluvit MAVLinkem rychlostí, na které UAVcast-Pro naslouchá. Spojení přes USB přenosovou rychlost nepoužívá.

1. Připojte řídicí jednotku přes USB k Mission Planner nebo QGroundControl.
2. Otevřete úplný seznam parametrů a najděte sériový port, který jste zapojili: `SERIAL1` pro TELEM1, `SERIAL2` pro TELEM2.
3. Nastavte `SERIALx_PROTOCOL` na `2` (MAVLink2). Zapište parametry a restartujte řídicí jednotku.
4. Zapamatujte si `SERIALx_BAUD`. V UAVcast-Pro nechte **Přenosová rychlost** na **Automaticky**, nebo zvolte stejnou hodnotu.

Při **Automaticky** UAVcast-Pro zkouší rychlosti 57600, 115200, 921600, 1500000, 460800, 230400 a 500000 baudů a zapamatuje si tu, která fungovala. Při hledání ukazuje stav *Trying … baud (n of 7)*.

> **Nechte UAVcast-Pro hledat za vás**
>
> Stiskněte **Automaticky zjistit**. Spojení se pozastaví, UAVcast-Pro naslouchá na každém portu a každé přenosové rychlosti a pak uloží, co našel. Může to trvat až minutu. Pokud hlásí **Řídicí jednotka nenalezena**, otevřete **Zobrazit, co bylo zkoušeno** a uvidíte každý port a rychlost, které zkusil.

## Kontrola 3: Poškozená data

Pokud **Čitelná data řídicí jednotky** ukazují procento *poškozených*, data přicházejí, ale jsou poškozená. Obvykle je to volný nebo dlouhý vodič, chybějící zemnicí vodič, nebo šum od motorů a silových kabelů.

- Zasuňte konektory znovu a zkraťte kabel.
- Veďte signální vodiče dál od regulátorů ESC a kabelů baterie.
- Zkuste nižší `SERIALx_BAUD`, například 57600 nebo 115200.

## Kontrola 4: Port je používán

Seznam **Port** označuje porty, které drží jiný program (*používá …*). Ukončete ten program, například MAVProxy nebo druhý router, který jste spustili sami, nebo vyberte jiný port.

## Kontrola 5: Je spojení zapnuté?

Nahoře na stránce musí být zapnuté **Spojení zapnuto**. Pokud stav hlásí **Spojení zastaveno**, stiskněte **Připojit**. Nastavení se použijí hned, bez restartu.

## Pořád žádný heartbeat?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybranou položkou **Správce Mavlink**. Přiložený `diagnostics.txt` vypisuje sériová zařízení, to, kdo je drží, a události USB a napájení z jádra. Pro problémy se spojením je to přesně to, co podpora potřebuje.

Jakmile řídicí jednotka ukazuje **Připojeno**, ale pozemní stanice pořád čeká, přejděte na [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/).

Související: [Připojení řídicí jednotky](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/) · [Hardwarové požadavky](https://docs.uavmatrix.com/cs/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/
