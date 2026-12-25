# Často kladené otázky

> Krátke odpovede o hardvéri UAVcast-Pro, LTE moduloch, pozemných staniciach, portoch, práci bez internetu, licencovaní, aktualizáciách, nahrávaní a párovaní s Fleet Manager.

## Hardvér a nastavenie

### Potrebujem LTE modem?

Nie. UAVcast-Pro funguje cez ľubovoľné IP pripojenie: 4G/LTE, Wi-Fi alebo Ethernet. Modem vám umožní lietať mimo dosahu Wi-Fi. Mnohí prevádzkovatelia testujú na Wi-Fi a pred letom prepnú na modem v **Siete → Priorita siete → Priorita modemu (vonkajší režim)**.

### Ktoré počítače zvládnu UAVcast-Pro?

Akákoľvek 64-bitová doska alebo PC s Linuxom na arm64 alebo amd64 so systémom Raspberry Pi OS, Debian alebo Ubuntu: Raspberry Pi Zero 2 W, 3, 4 a 5, NVIDIA Jetson, Orange Pi a x86 mini PC. Na video je pohodlnou voľbou Raspberry Pi 4 alebo 5. Pozrite si [Podporovaný hardvér](https://docs.uavmatrix.com/sk/reference/supported-hardware/).

### Ktoré riadiace jednotky letu sú podporované?

Každá riadiaca jednotka letu, ktorá komunikuje cez MAVLink po USB alebo cez port TELEM: ArduPilot (Copter, Plane, Rover, VTOL a ďalšie typy vozidiel) a PX4, na doskách z rodín Pixhawk a Cube, Matek a podobných. Telemetria, video a smerovanie do pozemných staníc fungujú s každou z nich. Tlačidlá letových režimov na Letovej mape a vo Fleet Manager používajú názvy režimov ArduPilot. Pri PX4 meňte režimy z pozemnej stanice.

### Môžem sa pripojiť cez USB port riadiacej jednotky letu?

Áno, a je to najjednoduchšia možnosť: zapojte ju a nechajte **Port** na **Automaticky**. Použite krátky kábel, ktorý prenáša dáta. Ak sa nenájde, pozrite si [Žiadny MAVLink heartbeat](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/).

## Pozemné stanice a sieť

### Ktoré pozemné stanice fungujú?

Akýkoľvek softvér, ktorý prijíma MAVLink cez UDP, vrátane QGroundControl, Mission Planner a MAVProxy. Video je H.264 cez RTP/UDP, ktoré QGroundControl a Mission Planner prehrajú priamo. Fungujú aj GStreamer a VLC: pozrite si [Pozemné stanice a video](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/).

### Môže sledovať viac pozemných staníc naraz?

Môže. Pridajte jeden cieľ pre každý počítač v časti **Pozemné stanice**, každý so svojimi prepínačmi pre video a telemetriu. Stanice, ktoré majú len sledovať, nastavte na **Iba na čítanie**. Pozrite si [Streamovanie do viacerých pozemných staníc](https://docs.uavmatrix.com/sk/guides/multiple-ground-stations/).

### Ktoré porty používa UAVcast-Pro?

Predvolene sa telemetria posiela na UDP **14550** a video na UDP **5600** na každú pozemnú stanicu. Druhá kamera používa port videa + 1 a zvuk port videa + 2. Webové rozhranie beží na porte **80**. Úplný zoznam nájdete v [Porty a protokoly](https://docs.uavmatrix.com/sk/reference/ports-and-protocols/).

### Potrebujem presmerovanie portov na routeri?

Nie. Cez 4G dajte dron a pozemnú stanicu do tej istej VPN: VPN služby Fleet Manager (je súčasťou vašej licencie), alebo vlastnú sieť Tailscale či ZeroTier. Dron posiela telemetriu a video na VPN adresu pozemnej stanice. Pozrite si [Lietanie mimo dohľadu cez 4G](https://docs.uavmatrix.com/sk/guides/bvlos-4g/).

### Môžem sa stále pripojiť cez TCP 5760?

Nie. Od verzie v6.5.0 je TCP 5760 zatvorený, takže dáta dostanú len pozemné stanice, ktoré pridáte. Pridajte svoj počítač ako cieľ a použite UDP.

### Funguje to bez internetu?

Áno. Spojenie s riadiacou jednotkou letu, telemetria a video sa spustia po zapnutí bez čakania na internet, takže funguje lokálna Wi-Fi sieť alebo rádiové spojenie. Aktivácia licencie potrebuje internet raz. Potom zlyhanie kontroly licencie kvôli stratenému spojeniu zariadenie nevypne.

## Licencia a účet

> Na aktiváciu dronu potrebujete licenciu UAVcast-Pro. Kúpte si ju v obchode UAVmatrix.
>
> [Kúpiť UAVcast-Pro](https://uavmatrix.com/sk/checkout) · [Pozrieť balíky a ceny](https://uavmatrix.com/sk/products)

### Moja licencia sa neaktivuje. Čo mám robiť?

Pozrite si [Licenciu sa nedarí aktivovať](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/). Najčastejšie príčiny sú preklepnutý kľúč, žiadny voľný slot pre zariadenie alebo žiadny internet na zariadení.

### Čo sa stane, keď licencia vyprší?

UAVcast-Pro sa zamkne: webové rozhranie otvorí iba **Aplikácia** a telemetria, video a ostatné služby sa zastavia, kým licenciu nepredĺžite. Predĺžte ju v obchode pred dátumom vypršania a potom overte kľúč na drone. Pozrite si [Keď licencia vyprší](https://docs.uavmatrix.com/sk/get-started/license-activation/#when-a-license-expires).

### Je Fleet Manager súčasťou mojej licencie?

Áno. Fleet Manager vrátane jeho VPN je súčasťou vašej licencie UAVcast-Pro bez doplatku.

### Vymenil som SD kartu. Potrebujem novú licenciu?

Nie, ale zariadenie sa počíta ako nové a zaberie slot. Starý záznam zrušte v **Aplikácia → Správa licencií → Aktivované zariadenia**.

### Je Fleet Manager samostatný produkt?

Fleet Manager je webové rozhranie UAVmatrix na správu viacerých dronov na adrese [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Je súčasťou vašej licencie UAVcast-Pro. Prihlásite sa svojím účtom uavmatrix.com a každý dron, ktorý spárujete, potrebuje aktívnu licenciu UAVcast-Pro, ktorej vlastníkom je člen vašej organizácie. Pozrite si [Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/).

### Ako spárujem dron s Fleet Manager?

V UAVcast-Pro otvorte **Správa flotily** a kliknite na **Pripojiť k Fleet Manager**. Do 5 minút zadajte 8-miestny kód vo Fleet Manager v časti **Flotila → Spárovať zariadenie**. Pozrite si [Spárovanie prvého UAV](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/) a ak to nepôjde, [Párovací kód je neplatný alebo vypršal](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/).

## Aktualizácie a dáta

### Ako aktualizujem UAVcast-Pro?

Prejdite na **Aplikácia → Aktualizovať aplikáciu**, vyberte verziu v **Vyberte verziu na aktualizáciu** a kliknite na **Aktualizovať teraz**. Ak karta zobrazuje **Čaká sa na reštart**, kliknite na **Reštartovať teraz**. Inštalátor môžete spustiť aj znova.

### Môžem importovať nastavenia z v4 alebo v5?

Nie. Verzia v6 používa novú databázu, takže ju po čistej inštalácii nastavte znova. V rámci verzie v6 použite **Aplikácia → Databáza → Zálohovať databázu** a **Obnoviť databázu** na presun nastavení medzi inštaláciami.

### Dokáže UAVcast-Pro nahrávať video?

Áno, od verzie v6.5.1. Nahráva kameru 1 a 2 z letovej mapy alebo automaticky, kým je dron armovaný, spolu s telemetrickým záznamom. Pozrite si [Nahrávanie letov a ich rozbor](https://docs.uavmatrix.com/sk/guides/recording-flight-review/).

### Kde UAVcast-Pro ukladá svoje súbory?

V `/opt/uavcast-pro`: databáza `uavcast.db`, `logs/`, `recordings/` a `missions/`. Pozrite si [Služby a súbory](https://docs.uavmatrix.com/sk/reference/services-and-files/).

### Zabudol som heslo správcu.

Webové rozhranie nemá obnovu hesla. Iný správca môže vymazať váš používateľský účet v **Používatelia** a vytvoriť ho znova. Ak ste boli jediný správca, obnova nie je samoobslužná: kontaktujte **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s údajmi uvedenými v [Zabudnuté heslo správcu](https://docs.uavmatrix.com/sk/uavcast-pro/users/#forgot-the-admin-password).

### Kde získam pomoc?

Zozbierajte záznamy, ako je popísané v [Zber záznamov pre podporu](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/), a napíšte e-mail na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, alebo sa opýtajte v [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/sk/troubleshooting/faq/
