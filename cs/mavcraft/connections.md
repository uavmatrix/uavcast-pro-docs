# Připojení

> Připojte MavCraft GCS přes USB, UDP nebo TCP, nebo k dronu UAVcast přes 4G nebo 5G pomocí jeho Connect ID. Přidejte vozidla, uložte flotily a vyzkoušejte demo.

Vysouvací panel **Připojení** otevřete kliknutím na štítek spojení v horní liště. Ukazuje, k čemu jste připojeni, a je tu místo, kde se připojujete, přidáváte vozidla a zkoušíte demo.

![Vysouvací panel Připojení připojený k spojení UDP](https://docs.uavmatrix.com/cs/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dva způsoby připojení

Sekce **Připojit** má dvě záložky:

- **Místní:** vozidlo v blízkosti přes USB, telemetrické rádio, Wi-Fi nebo síťový port na tomto počítači.
- **UAVcast 4G/5G:** dron s UAVcast-Pro kdekoli na internetu přes 4G nebo 5G, bez přesměrování portů a bez VPN.

## Připojení místního spojení

![Panel Připojit na záložce Místní: tlačítko Najít vozidlo, zaškrtávací políčko Připojit při spuštění a volby ručního připojení Sériová, UDP a TCP s portem pro naslouchání a tlačítkem Připojit](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Otevřete **Připojení** a zůstaňte na záložce **Místní**.

2. Klikněte na **Najít vozidlo**. MavCraft hledá vozidlo na UDP 14550, na TCP 5760 a na USB autopilotech nebo telemetrických rádiích. Chcete-li, aby se to dělo při každém spuštění aplikace, zapněte **Připojit při spuštění**.

3. Nebo vyberte spojení v sekci **Nedávné**, případně otevřete **Ruční připojení** a zvolte typ:

   - **Sériová:** vyberte port a přenosovou rychlost (od 9600 do 921600).
   - **UDP:** port pro naslouchání (obvyklý je 14550).
   - **TCP:** adresu a port. Simulátor naslouchá na TCP 5760.

## Připojení k dronu UAVcast (4G/5G)

Nejdřív na dronu:

![Stránka Pozemní stanice v UAVcast-Pro: přepínač Přímé spojení je zapnutý a pole Connect ID má tlačítko Kopírovat](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. V UAVcast-Pro otevřete **Pozemní stanice**.
2. Zapněte **Přímé spojení** a zkopírujte **Connect ID** dronu. Má 64 znaků, používá číslice 0 až 9 a písmena a až f.

Potom v MavCraftu:

![Panel pro přepnutí spojení s vybranou záložkou UAVcast 4G/5G: pole Connect ID, pole Název, zneaktivněné tlačítko Přidat vozidlo a odkaz Zobrazit Connect ID tohoto počítače](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Otevřete **Připojení** a vyberte záložku **UAVcast 4G/5G**.
2. Vložte Connect ID. Dronu můžete dát název a pak vyberte **Připojit**.
3. MavCraft ukáže **Čeká na schválení** a kód pro schválení. V UAVcast-Pro pod **Pozemní stanice › Přímé spojení** zadejte tento kód do žádosti a povolte ji.

![Výzva ke schválení v UAVcast-Pro: žádost MavCraftu o připojení se šesti poli pro šestimístný kód a tlačítky Odmítnout, Povolit jen prohlížení a Povolit](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Po povolení se telemetrie a video spustí samy. Štítek ukazuje, zda cesta vede jako **Přímé**, nebo přes **Relé**. Relé se používá jen tehdy, když je přímá cesta blokovaná, a spojení je v obou případech šifrované.

Pokud kód potřebujete, můžete také zkopírovat vlastní Connect ID tohoto počítače tlačítkem **Zobrazit Connect ID tohoto počítače**. Povolte jen žádost, která ukazuje kód, který čekáte, protože jména lze padělat.

> **poznámka**
>
> Zapnutí Přímého spojení na dronu vyžaduje účet správce v UAVcast-Pro. Na dronu bez něj zůstane spojení vypnuté.

## Přidání vozidla

Klikněte na **Přidat vozidlo**, chcete-li létat s více vozidly najednou. Vozidla, která jsou už připojená, zůstanou připojená. Nové se připojí samo přes své vlastní spojení: Connect ID na záložce UAVcast, nebo UDP port, adresa TCP či port USB na záložce Místní.

Každé vozidlo potřebuje vlastní spojení. Pokud dvě vozidla sdílejí stejné ID systému, MavCraft nabídne, že jednomu z nich dá nové ID, což restartuje autopilota toho dronu. Dron musí být předtím odarmovaný.

## Stavová karta

![Stavová karta při připojení: štítek Připojeno s tlačítkem Odpojit, tlačítko pro uložení a Přidat vozidlo a jeden řádek spojení UDP s nabídkou ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Stavová karta nahoře ukazuje, kolik spojení je otevřeno a kolik vozidel je v pořádku, čeká nebo je ztraceno. Každé spojení je jeden řádek:

- **Filtrovat vozidla** najde vozidlo podle názvu nebo spojení.
- Nabídka **⋯** na řádku obsahuje akce tohoto spojení, například zkopírování Connect ID nebo zavření spojení.
- **Dvojklikem** na název ho přejmenujete.
- **Odpojit vše** zavře všechna spojení.

## Uložené flotily

![Sekce Uložené flotily s flotilou pojmenovanou Průzkumný tým, třemi spoji a tlačítky pro uložení do souboru, smazání a otevření, a položkou Otevřít soubor flotily](https://docs.uavmatrix.com/cs/img/mavcraft/settings/link-fleets.webp)

**Uložené flotily** drží sadu spojení pod jedním názvem, takže můžete najednou otevřít více vozidel. Připojte své drony a stiskněte tlačítko pro uložení vedle **Přidat vozidlo**. Kliknutím na **Otevřít** se znovu připojíte ke všem, nebo flotilu uložte do souboru a otevřete ji na jiném počítači.

## Vaše poloha

![Sekce Vaše poloha: zdroj GPS na sériovém portu/USB, sériový port, přenosová rychlost 9600, zatím bez signálu a Poloha ztracena po 3 sekundách](https://docs.uavmatrix.com/cs/img/mavcraft/settings/link-position.webp)

Sdělí MavCraftu, kde jste **vy**. Potřebují ho funkce Následovat mě a antény sledující vozidlo. Vyberte **Zdroj**:

- **GPS na sériovém portu/USB:** přijímač GPS připojený k tomuto počítači.
- **NMEA přes TCP** nebo **UDP:** aplikace v telefonu, která sdílí svou GPS přes Wi-Fi.
- **Poloha tohoto počítače:** pohodlné, ale často přesné jen na desítky metrů.

**Poloha ztracena po** udává, jak dlouho funkce Následovat mě čeká na novou polohu, než vozidlo zastaví a zůstane na místě.

## Demo

![Sekce Demo ve vysouvacím panelu Připojení: tlačítko Spustit demo režim a tlačítko, které otevře další simulátory, s krátkým popisem](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** spustí čtyři simulované drony, které samy letí misi, s videem, varováními a simulovaným leteckým provozem. Nic tady se nedotýká skutečného hardwaru. Kdykoli můžete převzít ovládání: změnit režim, armovat nebo nahrát misi. Připojení skutečného vozidla demo ukončí.

- **Spustit demo režim** spustí demo se čtyřmi drony.
- V sekci **Další simulátory** můžete spustit jeden simulátor ArduCopter nebo PX4, roj 2 až 20 kopterů, nebo let balonu či rakety.
- U roje vyberte počet kopterů, uspořádání na zemi (řada, mřížka nebo kruh) a rozestup mezi nimi, od 3 do 50 m.

Demo se všude, kde běží, označuje jako demo. Zastavíte ho ze stejného místa.

## Pokročilé

**Pokročilé** obsahuje nastavení, která většina lidí nikdy nemění.

### Pozemní stanice

![Nastavení pozemní stanice: MAVLink System ID 255, Vysílat heartbeat zapnuto, Jen prohlížení na tomto zařízení vypnuto](https://docs.uavmatrix.com/cs/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink System ID:** ID, se kterým tato aplikace posílá, od 1 do 255. 255 je obvyklé ID pozemní stanice. Použijte jiné, když dvě pozemní stanice ovládají stejné vozidlo.
- **Vysílat heartbeat:** dá vozidlu vědět, že je tu pozemní stanice. [Failsafe GCS](https://docs.uavmatrix.com/cs/mavcraft/settings/safety/#gcs-link) ho potřebuje.
- **Jen prohlížení na tomto zařízení:** zabrání této aplikaci posílat cokoli, co mění vozidlo. Přes prosté spojení UDP nebo TCP to vynucuje jen MavCraft, ne vozidlo.

### Přeposílání MAVLinku

![Nastavení přeposílání MAVLinku: Povolit vypnuto a název hostitele localhost:14445](https://docs.uavmatrix.com/cs/img/mavcraft/settings/link-forwarding.webp)

Posílá všechno, co vozidlo odesílá, dál jinému programu, například QGroundControl nebo vlastnímu skriptu. Do pole **Název hostitele** napište adresu a port tohoto programu.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Nastavení Cursor-on-Target: Posílat vozidla vypnuto, adresa 239.2.3.1:6969, volací znak UAV a Zobrazit jako přátelské](https://docs.uavmatrix.com/cs/img/mavcraft/settings/link-cot.webp)

Zobrazí vaše vozidla na mapě v ATAKu, WinTAKu a iTAKu.

1. Zapněte **Posílat vozidla**.
2. Ponechte adresu `239.2.3.1:6969`, pokud jsou zařízení TAK ve stejné síti. Jinak zadejte adresu jednoho zařízení TAK, nebo UDP vstupu serveru TAK.
3. Vyberte **Volací znak**. Přidá se k němu ID vozidla, například UAV-1.

### Rychlosti telemetrie

![Nastavení rychlostí telemetrie: Rychlosti Auto, asi 3,7 kB/s z vozidla](https://docs.uavmatrix.com/cs/img/mavcraft/settings/link-rates.webp)

Jak často vozidlo posílá svá data. **Auto** je vhodné pro většinu spojení. Zvolte **Vlastní** u pomalého rádia a snižujte rychlosti, dokud se odhad nevejde. Rádio s 57600 baud přenese asi 5 kB/s. **Vozidlo** ponechá rychlosti tak, jak je vozidlo nastavilo.

### Podepisování zpráv

![Nastavení podepisování zpráv: pole pro heslovou frázi s tlačítky Vytvořit klíč a Náhodný klíč, klíč, Odeslat klíč na dron, Odebrat klíč z vozidla, Podepisovat mé spoje a Přijímat nepodepsané zprávy](https://docs.uavmatrix.com/cs/img/mavcraft/settings/link-signing.webp)

Když je podepisování zapnuté, může vozidlo ovládat jen pozemní stanice se stejným klíčem.

1. Připojte se přes spojení, kterému důvěřujete, například USB.
2. Napište heslovou frázi a klikněte na **Vytvořit klíč**, nebo klikněte na **Náhodný klíč**.
3. Klikněte na **Odeslat klíč na dron**.
4. Zapněte **Podepisovat mé spoje** a znovu se připojte.

Stejná heslová fráze dá stejný klíč i v Mission Planneru. Uschovejte si kopii. Pokud klíč ztratíte, připojte se k vozidlu ArduPilot přes USB, které funguje i bez něj, a klíč tam odeberte.

Source: https://docs.uavmatrix.com/cs/mavcraft/connections/
