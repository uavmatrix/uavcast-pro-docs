# Streamování do více pozemních stanic

> Posílejte telemetrii a živé video z jednoho dronu do několika stanic QGroundControl nebo Mission Planner pomocí UAVcast-Pro, s pozorovateli jen pro čtení.

Jeden dron, několik obrazovek: pilot v Mission Planner, operátor nákladu v QGroundControl a dozorce, který sleduje z kanceláře. UAVcast-Pro posílá telemetrii a video do každého cíle, který přidáte. Každý cíl má vlastní přepínače.

## Jak to funguje

Každá položka v **Pozemní stanice** je jeden cíl: adresa IPv4 spolu s portem telemetrie a portem videa. UAVcast-Pro posílá:

- telemetrii MAVLink přes UDP na **Port telemetrie** (výchozí 14550), pokud je zapnuto **Zapnout telemetrii**,
- video H.264 přes RTP/UDP na **Port videa** (výchozí 5600), pokud je zapnuto **Zapnout video**,
- nic, pokud je vypnuto **Zapnout koncový bod**.

Příkazy z každého cíle se dostanou k řídicí jednotce, pokud cíl není nastaven na **Jen ke čtení**.

## 1. Přidání cíle pro každou stanici

1. Otevřete **Pozemní stanice** a pro každou stanici stiskněte jednou **Přidat cíl**.
2. Každému zadejte **Název**, podle kterého ho v poli snadno poznáte, například *Pilot – Mission Planner* a *Náklad – QGC*.
3. Zadejte IPv4 adresu každého počítače do pole **Cílová IP adresa nebo hostitel**. Přes 4G použijte adresy VPN.
4. Zapněte **Zapnout telemetrii** a **Zapnout video** tam, kde jsou potřeba. Stanice, která potřebuje jen telemetrii, ušetří šířku pásma, když má video vypnuté.

![Stránka pozemní stanice se dvěma kartami cílů a tlačítkem Přidat cíl](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Pozemní stanice se dvěma kartami cílů. Přidat cíl přidá jednu kartu pro každou stanici.*

## 2. Pozorovatelé jen pro čtení

Komukoli, kdo má jen sledovat a nikdy neletět, zapněte na jeho cíli **Jen ke čtení**. Stanice dál dostává živou telemetrii, ale nemůže na vozidle nic změnit. Příkazy, změny režimu, zbrojení, zápisy parametrů, zápisy mise a přepsání kanálů RC z ní jsou zablokované. Platí to od UAVcast-Pro 6.5.3. Ve starších verzích režim Jen ke čtení nebrání zápisu parametrů. Software pozemní stanice může v tomto režimu ukazovat varování, protože některé její požadavky (například stažení parametrů nebo mise) zůstanou bez odpovědi.

> **Dva piloti, jeden dron**
>
> Bez volby Jen ke čtení může každá stanice dron ovládat. Domluvte se, kdo bude létat, a každou další stanici nastavte jako jen pro čtení.

## 3. Dvě stanice na jednom počítači

Dva programy na jednom počítači nemohou naslouchat na stejném portu. Přidejte dva cíle se stejnou IP adresou a různými porty, například:

| Cíl | Port telemetrie | Port videa |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Potom nastavte druhý program, aby naslouchal na těchto portech. V QGroundControl přidejte UDP komunikační spojení na portu 14551 a nastavte UDP port videa na 5603.

Mezi video porty nechte rozestup **3** (5600, 5603, 5606 …). Každý cíl používá svůj port videa, plus port videa + 1 pro druhou kameru v [dvojitém streamu](https://docs.uavmatrix.com/cs/guides/dual-camera-rc-switching/) a port videa + 2 pro [zvuk](https://docs.uavmatrix.com/cs/uavcast-pro/camera/audio/). Porty blíže u sebe si začnou kolidovat, jakmile zapnete dvojitý stream nebo zvuk.

## 4. Pozor na uplink

Každý video cíl je samostatná kopie streamu. Tři video cíle po 1500 kbps potřebují od dronu asi 4,5 Mbit/s uplinku. Přes 4G posílejte video jen stanicím, které ho potřebují, nebo snižte datový tok v **Kamera → Nastavení kamery**. **Přehled → Síťový provoz** ukazuje, co modem skutečně odesílá.

## 5. Kontrola, že každá stanice dostává data

Na **Přehled** ukazuje řádek **Pozemní stanice** stav *Odesílá do n · x paketů/s*. **Kontrola spojení** v **Řídicí jednotka → Připojení** vypisuje každý výstup pozemní stanice a každý cíl, který byl vynechán, protože jeho adresa je neplatná.

## S aplikací Fleet Manager

S aplikací Fleet Manager připojte každý dron do MavCraftu pomocí jeho Connect ID, bez VPN. Pro QGroundControl nebo Mission Planner nastavte vlastní VPN dronu v UAVcast-Pro a přidejte každou pozemní stanici jako cíl s vlastními porty. Viz [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/
