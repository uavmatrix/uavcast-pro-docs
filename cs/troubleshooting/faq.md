# Časté dotazy

> Stručné odpovědi o hardwaru UAVcast-Pro, LTE modemech, pozemních stanicích, portech, provozu bez internetu, licencích, aktualizacích, nahrávání a párování s aplikací Fleet Manager.

## Hardware a nastavení

### Potřebuji LTE modem?

Ne. UAVcast-Pro funguje přes libovolné IP spojení: 4G/LTE, Wi-Fi nebo Ethernet. Modem vám umožní létat mimo dosah Wi-Fi. Mnoho provozovatelů testuje na Wi-Fi a před letem přepne na modem v **Sítě → Priorita sítí → Priorita modemu (venkovní režim)**.

### Které počítače mohou běžet UAVcast-Pro?

Libovolná 64bitová linuxová deska nebo PC s architekturou arm64 nebo amd64 a systémem Raspberry Pi OS, Debian nebo Ubuntu: Raspberry Pi Zero 2 W, 3, 4 a 5, NVIDIA Jetson, Orange Pi a x86 mini PC. Pro video se hodí Raspberry Pi 4 nebo 5. Viz [Podporovaný hardware](https://docs.uavmatrix.com/cs/reference/supported-hardware/).

### Které řídicí jednotky jsou podporované?

Libovolná řídicí jednotka, která mluví MAVLinkem přes USB nebo port TELEM: ArduPilot (Copter, Plane, Rover, VTOL a další typy vozidel) a PX4 na deskách z rodin Pixhawk a Cube, Matek a podobných. Telemetrie, video a směrování do pozemních stanic fungují se všemi. Tlačítka letových režimů na **Letová mapa** a v aplikaci Fleet Manager používají názvy režimů ArduPilotu. U PX4 přepínejte režimy z pozemní stanice.

### Můžu se připojit přes USB port řídicí jednotky?

Ano, je to nejjednodušší možnost: připojte ji a nechte **Port** na **Automaticky**. Použijte krátký kabel, který přenáší data. Pokud se nenajde, viz [Chybí heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/).

## Pozemní stanice a síť

### Které pozemní stanice fungují?

Libovolný software, který přijímá MAVLink přes UDP, včetně QGroundControl, Mission Planner a MAVProxy. Video je H.264 přes RTP/UDP, které QGroundControl a Mission Planner přehrají přímo. Fungují i GStreamer a VLC: viz [Pozemní stanice a video](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/).

### Mohou se na video dívat současně více pozemních stanic?

Ano. Pod **Pozemní stanice** přidejte jeden cíl na každý počítač, každý se svými přepínači pro video a telemetrii. Pro stanice, které mají jen sledovat, použijte **Jen ke čtení**. Viz [Stream do více pozemních stanic](https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/).

### Které porty UAVcast-Pro používá?

Ve výchozím nastavení jde telemetrie na UDP **14550** a video na UDP **5600** na každé pozemní stanici. Druhá kamera používá port videa + 1 a zvuk port videa + 2. Webové rozhraní je na portu **80**. Úplný seznam najdete v [Porty a protokoly](https://docs.uavmatrix.com/cs/reference/ports-and-protocols/).

### Potřebuji na routeru přesměrování portů?

Ne. Přes 4G dejte dron a pozemní stanici do stejné VPN: síť VPN aplikace Fleet Manager (v ceně vaší licence), nebo vlastní síť Tailscale či ZeroTier. Dron posílá telemetrii a video na adresu VPN pozemní stanice. Viz [Let mimo vizuální dohled přes 4G](https://docs.uavmatrix.com/cs/guides/bvlos-4g/).

### Můžu se stále připojit přes TCP 5760?

Ne. Od verze v6.5.0 je TCP 5760 uzavřený, takže data dostávají jen pozemní stanice, které přidáte. Přidejte svůj počítač jako cíl a použijte UDP.

### Funguje to bez internetu?

Ano. Spojení s řídicí jednotkou, telemetrie a video začnou po zapnutí, aniž by čekaly na internet, takže funguje místní Wi-Fi síť nebo rádiové spojení. Aktivace licence potřebuje jednou internet. Potom se zařízení kvůli neúspěšné kontrole licence způsobené ztraceným spojením nevypne.

## Licence a účet

> Pro aktivaci dronu potřebujete licenci UAVcast-Pro. Koupíte ji v obchodě UAVmatrix.
>
> [Koupit UAVcast-Pro](https://uavmatrix.com/cs/checkout) · [Zobrazit tarify a ceny](https://uavmatrix.com/cs/products)

### Licenci nelze aktivovat. Co dál?

Viz [Licenci nelze aktivovat](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/). Obvyklé příčiny jsou překlep v klíči, žádné volné místo pro zařízení nebo žádný internet na zařízení.

### Co se stane, když licence vyprší?

UAVcast-Pro se zamkne: webové rozhraní otevře jen **Aplikace** a telemetrie, video i ostatní služby se zastaví, dokud licenci neprodloužíte. Prodlužte ji v obchodě před datem vypršení a potom ověřte klíč na dronu. Viz [Když licence vyprší](https://docs.uavmatrix.com/cs/get-started/license-activation/#when-a-license-expires).

### Je aplikace Fleet Manager v ceně mé licence?

Ano. Fleet Manager včetně své VPN je v ceně vaší licence UAVcast-Pro bez doplatku.

### Vyměnili jste SD kartu. Potřebujete novou licenci?

Ne, ale zařízení se počítá jako nové a zabere místo. Starý záznam zrušte v **Aplikace → Správa licencí → Aktivovaná zařízení**.

### Je aplikace Fleet Manager samostatný produkt?

Fleet Manager je webový přehled společnosti UAVmatrix pro správu více dronů na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Je v ceně vaší licence UAVcast-Pro. Přihlásíte se účtem uavmatrix.com a každý dron, který spárujete, potřebuje aktivní licenci UAVcast-Pro patřící členovi vaší organizace. Viz [Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/).

### Jak spárovat dron s aplikací Fleet Manager?

V UAVcast-Pro otevřete **Správa flotily** a stiskněte **Připojit k Fleet Manager**. Osmimístný kód zadejte v aplikaci Fleet Manager v **Flotila → Spárovat zařízení** do 5 minut. Viz [Spárování prvního dronu](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/) a pokud se to nezdaří, [Párovací kód je neplatný nebo vypršel](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/).

## Aktualizace a data

### Jak aktualizovat UAVcast-Pro?

Přejděte na **Aplikace → Aktualizovat aplikaci**, v **Vyberte verzi k aktualizaci** vyberte verzi a stiskněte **Aktualizovat nyní**. Pokud karta ukazuje **Čeká na restart**, stiskněte **Restartovat nyní**. Instalátor můžete spustit i znovu.

### Můžu importovat nastavení z v4 nebo v5?

Ne. Verze v6 používá novou databázi, takže ji po čisté instalaci nastavte znovu. Uvnitř verze v6 přesunete nastavení mezi instalacemi pomocí **Aplikace → Databáze → Zálohovat databázi** a **Obnovit databázi**.

### Umí UAVcast-Pro nahrávat video?

Ano, od verze v6.5.1. Nahrává kamery 1 a 2 z letové mapy, nebo automaticky, dokud je dron armovaný, spolu se záznamem telemetrie. Viz [Nahrávání letů a jejich vyhodnocení](https://docs.uavmatrix.com/cs/guides/recording-flight-review/).

### Kde UAVcast-Pro ukládá své soubory?

V adresáři `/opt/uavcast-pro`: databáze `uavcast.db`, `logs/`, `recordings/` a `missions/`. Viz [Služby a soubory](https://docs.uavmatrix.com/cs/reference/services-and-files/).

### Zapomenuté heslo správce

Webové rozhraní nemá obnovení hesla. Jiný správce může váš uživatelský účet smazat v **Uživatelé** a vytvořit ho znovu. Pokud je tento účet jediný s právy správce, obnova není samoobslužná: kontaktujte **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s údaji uvedenými v článku [Zapomenuté heslo správce](https://docs.uavmatrix.com/cs/uavcast-pro/users/#forgot-the-admin-password).

### Kde získám pomoc?

Sbírejte logy podle článku [Sběr logů pro podporu](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) a pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, nebo se zeptejte na [Discordu UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/cs/troubleshooting/faq/
