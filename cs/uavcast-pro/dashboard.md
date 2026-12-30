# Přehled

> Přečtěte přehled UAVcast-Pro a zkontrolujte řídicí jednotku, GPS, baterii, spojení s pozemní stanicí, mobilní síť, VPN, RTK, video a napájení, teplotu Raspberry Pi a omezení výkonu.

Přehled je kontrolní seznam před letem pro palubní počítač. Jedna stavová karta ukáže, zda jsou řídicí jednotka, GPS, baterie, spojení s pozemní stanicí, modem, VPN, RTK, video a napájení v pořádku, se souhrnem jako *Všechny systémy v pořádku* nebo *2 problémy*. Níže najdete informace o systému, síťový provoz, paměť a úložiště. Otevřete **Přehled** v bočním panelu.

![Přehled UAVcast-Pro se stavovou kartou ukazující 2 problémy, informace o systému s teplotou a graf síťového provozu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Přehled na testovací jednotce: dva problémy (bez GPS fixu, VPN nepřipojeno), informace o systému a síťový provoz.*

## Stavová karta

Karta má tři skupiny. Každý řádek má barevnou tečku: zelená je v pořádku, žlutá značí varování, červená problém.

| Řádek | Příklady hodnot | Co dělat, když není zelený |
| --- | --- | --- |
| **Řídicí jednotka** | *Armováno*, *Odzbrojeno*, *Spojení zastaveno*, *Připojování…* | Viz [Řídicí jednotka](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/). |
| **GPS** | *3D fix · 14 družic*, *RTK pevný*, *Bez fixu*, *Bez GPS* | Počkejte na fix venku, nebo zkontrolujte zapojení GPS. |
| **Baterie** | napětí a procento | Nabijte baterii, nebo zkontrolujte nastavení měření baterie na řídicí jednotce. |
| **Pozemní stanice** | *Odesílá na 2 · 16 paketů/s*, *Neodesílá se*, *Nastaveno: 1 · čeká na řídicí jednotku*, *Nic nenastaveno* | Viz [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/). |
| **Mobilní síť** | operátor a signál, *Modem nenalezen* | Viz [Mobilní modem](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Připojeno*, *Nepřipojeno*, *Vypnuto* | Viz [VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/). |
| **Korekce RTK** | *Připojování…*, *Chyba – zkontrolujte nastavení*, *Vypnuto* | Viz [NTRIP / RTK](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Běží*, *Zastaveno*, *Vypnuto* | Viz [Kamera](https://docs.uavmatrix.com/cs/uavcast-pro/camera/). |
| **Dynamický DNS** | *Běží*, *Vypnuto* | Viz [Dynamický DNS](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/dynamic-dns/). |
| **Napájení** | *Stabilní*, *Napětí je příliš nízké – použijte silnější napájecí zdroj*, *Zpomaleno (teplem nebo napájením)*, *Napětí od startu kleslo* | Viz [Napájení](https://docs.uavmatrix.com/cs/uavcast-pro/dashboard/#power-and-temperature). |

*Služba selhala – restartuje se* u kteréhokoli řádku znamená, že služba spadla a restartuje se automaticky. Pokud se to opakuje, stáhněte logy v **Aplikace → Logování**.

## Napájení a teplota

Na Raspberry Pi zobrazuje **Informace o systému** **Napájení**, **Omezení CPU** a **Teplotu**:

- **Napětí je příliš nízké – použijte silnější napájecí zdroj**: Pi je právě podpětí. To způsobuje resety USB, takže může vypadnout modem nebo řídicí jednotka. Před letem napájení opravte.
- **Napětí od startu kleslo**: stalo se to někdy od zapnutí. Často ho způsobují špičky vysílání modemu.
- **Zpomaleno (teplem nebo napájením)**: CPU je omezené. Nejdříve trpí kódování videa. Přidejte chladič nebo proudění vzduchu, nebo opravte napájení.

Pruh teploty zčervená, jak se Pi blíží bodu omezení výkonu.

## Další karty

| Karta | Zobrazuje |
| --- | --- |
| **Informace o systému** | **Operační systém**, **Hardware** (CPU a jádra), **Doba běhu**, napájení a **Teplota**. |
| **Síťový provoz** | Celkové hodnoty a rychlosti přijímání a odesílání pro každé rozhraní. Vyberte **Posledních 50** až **Posledních 1000** vzorků. Hodí se, když chcete zjistit, kolik dat video spotřebuje na modemu. |
| **Využití paměti** | **Celkem**, **Využito** a **Volné**. Data se sbírají každých 10 sekund. |
| **Úložiště** | **Celkem**, **Využito** a **Volné** pro každý oddíl. |

Grafy potřebují po startu několik minut dat, než něco ukážou.

## Prohlídka rozhraní

Když poprvé otevřete webové rozhraní, prohlídka vám nabídne průvodce hlavními stránkami. Můžete zvolit **Přeskočit prohlídku**, nebo **Už nezobrazovat**. Znovu ji spustíte v **Aplikace → Nastavení → Spustit prohlídku**.

Problémy s napájením podrobně: [Podpětí a omezení výkonu](https://docs.uavmatrix.com/cs/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/dashboard/
