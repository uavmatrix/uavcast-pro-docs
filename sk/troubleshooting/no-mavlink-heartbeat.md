# Žiadny MAVLink heartbeat z riadiacej jednotky letu

> UAVcast-Pro hlási Žiadny heartbeat alebo Čaká sa na zariadenie? Skontrolujte USB kábel, zapojenie TELEM, protokol SERIAL a prenosovú rýchlosť, potom použite Automatické zistenie.

Na stránke **Riadiaca jednotka letu → Pripojenie** sa zobrazuje **Žiadny heartbeat**, **Čaká sa na zariadenie**, **Zisťuje sa prenosová rýchlosť** alebo **Hľadá sa** a riadok **Riadiaca jednotka letu** na Dashboard nikdy nezozelenie. UAVcast-Pro zatiaľ nepočuje riadiacu jednotku letu.

Stránka má živú **Kontrolu pripojenia**, ktorá testuje každý krok raz za sekundu a vysvetlí prvý problém, ktorý nájde. Najprv si ju pozrite: je zvyčajne rýchlejšia než táto stránka.

![Karta Kontrola pripojenia so štyrmi riadkami: riadiaca jednotka letu je pripojená, čitateľné údaje riadiacej jednotky letu, riadiaca jednotka letu odpovedá a odosiela pozemnej stanici](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Kontrola pripojenia na funkčnom spojení: všetky štyri kroky sú v poriadku. Ak spojenie zlyhá, prvý chybný krok je označený a vysvetlený.*

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Čaká sa na zariadenie alebo Riadiaca jednotka letu je pripojená: Nezistené | Žiadny dátový kábel alebo doska nemá napájanie | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signál na vodiči, ale žiadne čitateľné dáta | Zlá prenosová rýchlosť, prehodené TX a RX alebo port nie je nastavený na MAVLink | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Čitateľné dáta ukazujú vysoké % poškodených | Uvoľnený alebo dlhý vodič, chýbajúca zem alebo elektrický šum | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Port hlási, že ho používa iný program | Sériový port drží iný program | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Stav Vypnuté alebo Spojenie zastavené | Spojenie je vypnuté | [Kontrola 5](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Kontrola 1: Vidí sa riadiaca jednotka letu vôbec?

**Cez USB:**

1. Uistite sa, že riadiaca jednotka letu má napájanie a jej USB kábel vedie do palubného počítača.
2. Skúste iný kábel. Mnohé USB káble slúžia len na nabíjanie a dáta neprenášajú. Ak doska svieti, ale **Riadiaca jednotka letu je pripojená** hlási **Nezistené**, príčinou je zvyčajne kábel.
3. V časti **Typ spojenia** vyberte **USB** a nechajte **Port** na **Automaticky**. Automaticky nájde riadiacu jednotku letu a sleduje ju, ak sa číslo zariadenia zmení.

**Cez port TELEM (UART / Serial):**

1. V časti **Typ spojenia** vyberte **UART / Serial**.
2. Skontrolujte zapojenie: riadiaca jednotka letu **TX → RX** na palubnom počítači, **RX → TX** a **GND → GND**. Chýbajúci zemniaci vodič je častá príčina.
3. Nikdy nenapájajte Raspberry Pi z portu TELEM. Napájajte ho samostatne.

> **Sériový port Raspberry Pi**
>
> Inštalátor zapne UART na Pi a odstráni sériovú konzolu z `cmdline.txt`. Na Pi 3, 4 alebo Zero 2 W navyše vypne Bluetooth, aby bol celý UART voľný. Ak ste operačný systém preinštalovali po UAVcast-Pro, spustite inštalátor znova.

## Kontrola 2: Zhodné nastavenia portu na riadiacej jednotke letu

Na porte TELEM musí riadiaca jednotka letu hovoriť MAVLink rýchlosťou, na ktorej UAVcast-Pro počúva. Pri USB sa prenosová rýchlosť nepoužíva.

1. Pripojte riadiacu jednotku letu k Mission Planner alebo QGroundControl cez USB.
2. Otvorte úplný zoznam parametrov a nájdite sériový port, na ktorý ste zapojili: `SERIAL1` pre TELEM1, `SERIAL2` pre TELEM2.
3. Nastavte `SERIALx_PROTOCOL` na `2` (MAVLink2). Zapíšte parametre a reštartujte riadiacu jednotku letu.
4. Poznačte si `SERIALx_BAUD`. V UAVcast-Pro nechajte **Prenosová rýchlosť** na **Automaticky**, alebo vyberte rovnakú hodnotu.

Pri **Automaticky** UAVcast-Pro skúša rýchlosti 57600, 115200, 921600, 1500000, 460800, 230400 a 500000 baud a zapamätá si tú, ktorá fungovala. Počas hľadania sa v stave zobrazuje *Trying … baud (n of 7)*.

> **Nechajte UAVcast-Pro hľadať za vás**
>
> Kliknite na **Automatické zistenie**. Spojenie sa pozastaví, počúva na každom porte a každej prenosovej rýchlosti a výsledok uloží. Môže to trvať až minútu. Ak nahlási **Riadiaca jednotka letu sa nenašla**, otvorte **Zobraziť, čo sa skúšalo**, kde uvidíte každý port a rýchlosť, ktoré otestoval.

## Kontrola 3: Poškodené dáta

Ak **Čitateľné údaje riadiacej jednotky letu** ukazujú percento *damaged*, bajty prichádzajú, ale sú poškodené. Zvyčajne ide o uvoľnený alebo dlhý vodič, chýbajúci zemniaci vodič alebo šum z motorov a napájacích káblov.

- Znova zasuňte konektory a skráťte kábel.
- Signálové vodiče veďte mimo vodičov ESC a batérie.
- Skúste nižšie `SERIALx_BAUD`, napríklad 57600 alebo 115200.

## Kontrola 4: Port je obsadený

V zozname **Port** sú označené porty, ktoré drží iný program (*in use by …*). Ukončite ten program, napríklad MAVProxy alebo druhý router, ktorý ste spustili sami, alebo vyberte iný port.

## Kontrola 5: Je spojenie zapnuté?

Vo vrchnej časti stránky musí byť zapnuté **Spojenie zapnuté**. Ak stav hlási **Spojenie zastavené**, kliknite na **Pripojiť**. Nastavenia sa použijú okamžite, bez reštartu.

## Stále žiadny heartbeat?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Správca Mavlink**. Priložený súbor `diagnostics.txt` vypíše sériové zariadenia, kto ich drží, a USB a napájacie udalosti z jadra, čo podpora potrebuje pri problémoch so spojením.

Keď riadiaca jednotka letu zobrazí **Pripojené**, ale pozemná stanica stále čaká, pozrite si [Žiadna telemetria v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/).

Súvisiace: [Pripojenie riadiacej jednotky letu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/) · [Požiadavky na hardvér](https://docs.uavmatrix.com/sk/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/
