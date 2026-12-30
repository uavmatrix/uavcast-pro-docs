# Trhavé, zpožděné nebo šedé video přes 4G

> Oprava trhání, šedých skvrn a zpoždění videa UAVcast-Pro přes LTE nebo VPN: nastavte datový tok, rozlišení, FPS a Rychlost obnovy streamu podle spojení.

Obraz přichází, ale trhá se, zamrzá, na obrazovce se objevují šedé bloky nebo běží o několik sekund pozadu. Téměř vždy stream požaduje víc, než spojení unese, nebo enkodér posílá klíčové snímky příliš zřídka, takže se obraz po ztrátě paketů neobnoví.

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Šedé nebo zelené skvrny, které zmizí po jedné nebo dvou sekundách | Ztracené pakety a příliš málo klíčových snímků na obnovu | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/choppy-or-delayed-video/#check-2) |
| Přes Wi-Fi plynulé, přes LTE se trhá nebo zamrzá | Datový tok je vyšší, než unese mobilní uplink | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/choppy-or-delayed-video/#check-1) |
| Trhá se i v místní síti | Limit procesoru na dronu, nebo pozemní stanice nestíhá dekódovat | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video je o několik sekund za dronem | Díváte se na náhled v prohlížeči, nebo pozemní stanice ukládá do vyrovnávací paměti | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/choppy-or-delayed-video/#check-4) |

## Kontrola 1: Snižte datový tok a rozlišení

Mobilní uplink je mnohem pomalejší než stahování a mění se, jak se dron pohybuje mezi buňkami. Začněte nízko a postupně zvyšujte.

1. Přejděte na **Kamera → Nastavení kamery**.
2. Nastavte **Rozlišení** na 1280×720 nebo nižší.
3. Nastavte **Vyberte FPS** na 15 nebo 20.
4. Posuňte jezdec **Datový tok:** přibližně na 1000–1500 kbps. Hodnota `0` znamená automaticky.
5. Nastavení se ukládá při každé změně a kamera ho hned převezme.
6. Proleťte, nebo projeďte trasu, na které vám záleží. Pokud obstojí, zvyšujte vždy jen jednu hodnotu.

![Karta Nastavení kamery s položkami Rozlišení, Vyberte FPS, Datový tok a Rychlost obnovy streamu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Nastavení kamery: Rozlišení, Vyberte FPS, Datový tok a Rychlost obnovy streamu jsou hodnoty, které podle uplinku ladíte.*

> **Kolik spojení unese?**
>
> **Přehled → Síťový provoz** ukazuje živou rychlost odesílání (TX) pro každé rozhraní. Pokud rozhraní modemu zůstává na stejné hranici bez ohledu na nastavený datový tok, je touto hranicí váš uplink.

## Kontrola 2: Nastavte rychlejší Rychlost obnovy streamu

Šedé překryvy vznikají ztrátou paketů. Dekodér může obraz opravit až u dalšího klíčového snímku. **Rychlost obnovy streamu** určuje, jak často se klíčové snímky posílají.

1. Na **Kamera → Nastavení kamery** najděte **Rychlost obnovy streamu**.
2. Posuňte jezdec z **Auto** směrem k **Ultra rychlé**: méně snímků mezi klíčovými snímky opraví obraz dříve, ale spotřebuje víc šířky pásma. Směrem k **Úspora datového toku** šetříte šířku pásma, ale obraz se obnovuje pomalu. Nápověda pod jezdcem (například *Vhodné pro VPN/WiFi*) ukazuje, pro jakou situaci se která poloha hodí.
3. Uložte a porovnejte. Pokud je spojení velmi pomalé, zkombinujte rychlejší obnovu s nižším datovým tokem (kontrola 1).

Při **Auto** posílá UAVcast-Pro jeden klíčový snímek za sekundu (jeden na každých *FPS* snímků, nebo na každých 30 snímků, když je FPS na automatu).

## Kontrola 3: Zkontrolujte zatížení procesoru

UAVcast-Pro kóduje H.264 softwarově. Na Raspberry Pi Zero 2 W nebo při dvou kamerách streamujících současně může procesor dojít na svůj limit.

1. Otevřete **Kamera → Nastavení kamery** a podívejte se na kartu **Zatížení systému**.
2. Pokud je tam **CPU je téměř na limitu. Snižte rozlišení nebo datový tok.**, udělejte přesně to.
3. Při zapnutém **Dvojitém streamu** snižte rozlišení nebo datový tok jednoho streamu, nebo druhý stream vypněte.
4. Na **Přehled** zkontrolujte u **Napájení** hlášku **Zpomaleno (teplem nebo napájením)**. Zpomalený procesor kóduje pomaleji. Viz [Podpětí a omezení výkonu](https://docs.uavmatrix.com/cs/troubleshooting/undervoltage-and-throttling/).

## Kontrola 4: Zjistěte, který stream sledujete

**Živý náhled** v prohlížeči a okno videa na **Letová mapa** jdou přes vestavěný mediální server, který přidává zpoždění. Slouží k nastavení, ne k letu. Stream do pozemní stanice jde přímo přes UDP a má mnohem menší latenci.

Pokud pozemní stanice sama zaostává:

- V QGroundControl zkontrolujte, zda je v nastavení videa zapnutý režim s nízkou latencí.
- V pipeline GStreamer použijte na video sinku `sync=false`, jako v [testovacím příkazu](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-5).
- Přes VPN zkontrolujte, že ZeroTier nebo Tailscale spojí dron přímo a ne přes relé. Tailscale ukazuje používané relé pod **Relé** na stránce **Virtuální privátní síť**.

## Kontrola 5: Zkontrolujte signál mobilní sítě

Přejděte na **Modem** a podívejte se na **Kvalita signálu** a **Technologie** v sekci **Informace o modemu**. Slabý signál nebo návrat z LTE na 3G uplink omezí. Přesuňte modem dál od řídicí jednotky, regulátorů motorů a silových vodičů, nebo použijte modem s externími anténami.

## Pořád se trhá?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) (**Server kamery**, posledních 30 minut) a pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s modelem kamery, rozlišením, FPS, datovým tokem a druhem spojení, na kterém létáte.

Související: [Nastavení kamery](https://docs.uavmatrix.com/cs/uavcast-pro/camera/) · [Mobilní modem](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/choppy-or-delayed-video/
