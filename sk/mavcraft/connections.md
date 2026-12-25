# Pripojenia

> Pripojte MavCraft GCS cez USB, UDP alebo TCP, alebo k dronu s UAVcast cez 4G alebo 5G pomocou jeho Connect ID. Pridávajte vozidlá, ukladajte flotily a vyskúšajte demo.

Otvorte panel **Pripojenia** kliknutím na odznak spojenia na hornom paneli. Zobrazí sa, s čím ste spojení, a tu sa pripájate, pridávate vozidlá a spúšťate demo.

![Panel Pripojenia pripojený k spojeniu UDP](https://docs.uavmatrix.com/sk/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dva spôsoby pripojenia

Sekcia **Pripojiť** má dve karty:

- **Miestne:** vozidlo v blízkosti, cez USB, telemetrické rádio, Wi-Fi alebo sieťový port na tomto počítači.
- **UAVcast 4G/5G:** dron s UAVcast-Pro kdekoľvek na internete, cez 4G alebo 5G, bez presmerovania portov a bez VPN.

## Pripojenie lokálneho spojenia

![Panel Pripojiť na karte Miestne: tlačidlo Nájsť vozidlo, zaškrtávacie pole Pripojiť pri spustení a možnosti ručného pripojenia Sériový, UDP a TCP s portom na počúvanie a tlačidlom Pripojiť](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Otvorte **Pripojenia** a zostaňte na karte **Miestne**.

2. Kliknite na tlačidlo **Nájsť vozidlo**. MavCraft hľadá vozidlo na UDP 14550, na TCP 5760 a na USB autopilotoch alebo telemetrických rádiách. Ak chcete, aby sa to dialo pri každom spustení aplikácie, zapnite **Pripojiť pri spustení**.

3. Alebo vyberte spojenie v časti **Nedávne**, alebo otvorte **Ručné pripojenie** a vyberte typ:

   - **Sériový:** vyberte port a prenosovú rýchlosť (od 9600 do 921600).
   - **UDP:** port na počúvanie (14550 je obvyklý).
   - **TCP:** hostiteľ a port. Simulátor počúva na TCP 5760.

## Pripojenie k dronu UAVcast (4G/5G)

Najprv na drone:

![Stránka UAVcast-Pro Pozemné stanice: prepínač Priame spojenie je zapnutý a pole Connect ID má tlačidlo Kopírovať](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. V UAVcast-Pro otvorte **Pozemné stanice**.
2. Zapnite **Priame spojenie** a skopírujte **Connect ID** dronu. Má 64 znakov a používa číslice 0 až 9 a písmená a až f.

Potom v MavCraft:

![Panel Prepnúť spojenie s vybranou kartou UAVcast 4G/5G: pole Connect ID, pole Názov, zablokované tlačidlo Pridať vozidlo a odkaz Zobraziť Connect ID tohto počítača](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Otvorte **Pripojenia** a zvoľte kartu **UAVcast 4G/5G**.
2. Vložte Connect ID. Ak chcete, dajte dronu názov a stlačte **Pripojiť**.
3. MavCraft zobrazí **Čaká sa na schválenie** a kód na schválenie. V UAVcast-Pro, v časti **Pozemné stanice › Priame spojenie**, zadajte tento kód pri žiadosti a povoľte ju.

![Výzva na schválenie v UAVcast-Pro: žiadosť MavCraft sa pýta na pripojenie, so šiestimi poľami pre 6-miestny kód a tlačidlami Odmietnuť, Povoliť len zobrazenie a Povoliť](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Po povolení sa telemetria a video spustia samy. Čip ukazuje, či je cesta **Priamo** alebo **Relé**. Relé sa použije len vtedy, keď je priama cesta zablokovaná, a spojenie je v oboch prípadoch šifrované.

Ak kód potrebujete, môžete tiež skopírovať vlastné Connect ID tohto počítača cez **Zobraziť Connect ID tohto počítača**. Povoľte len žiadosť, ktorá zobrazuje kód, aký očakávate, pretože mená sa dajú sfalšovať.

> **poznámka**
>
> Zapnutie Priameho spojenia na drone vyžaduje účet správcu v UAVcast-Pro. Na drone bez takéhoto účtu spojenie zostane vypnuté.

## Pridanie vozidla

Kliknutím na **Pridať vozidlo** lietate s viacerými vozidlami naraz. Vozidlá, ktoré sú už pripojené, zostanú pripojené. Nové vozidlo sa pridá do flotily samo, cez vlastné spojenie: Connect ID na karte UAVcast alebo UDP port, TCP adresa či USB port na karte Miestne.

Každé vozidlo potrebuje vlastné spojenie. Ak dve vozidlá zdieľajú ID systému, MavCraft ponúkne, že jednému z nich dá nové ID, čo reštartuje autopilot tohto dronu. Dron musí byť najprv disarmovaný.

## Karta stavu

![Karta stavu pri pripojení: štítok Pripojené s tlačidlom Odpojiť, tlačidlo ukladania a Pridať vozidlo a jeden riadok spojenia UDP s ponukou ⋯](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Karta stavu hore ukazuje, koľko spojení je otvorených a koľko vozidiel je v poriadku, čaká alebo je stratených. Každé spojenie je jeden riadok:

- **Filtrovať vozidlá** nájde vozidlo podľa názvu alebo spojenia.
- Ponuka **⋯** na riadku obsahuje akcie tohto spojenia, napríklad kopírovanie Connect ID alebo zatvorenie spojenia.
- **Dvojitým kliknutím** na názov ho premenujete.
- **Odpojiť všetko** zatvorí všetky spojenia.

## Uložené flotily

![Časť Uložené flotily s flotilou s názvom Tím mapovania, tromi spojeniami a tlačidlami na uloženie do súboru, odstránenie a otvorenie, a Otvoriť súbor flotily](https://docs.uavmatrix.com/sk/img/mavcraft/settings/link-fleets.webp)

**Uložené flotily** uchová skupinu spojení pod jedným názvom, aby ste mohli otvoriť viac vozidiel naraz. Pripojte drony a stlačte tlačidlo ukladania vedľa **Pridať vozidlo**. Kliknutím na **Otvoriť** sa znova pripojíte ku všetkým, alebo flotilu uložte do súboru a otvorte ju na inom počítači.

## Vaša poloha

![Časť Vaša poloha: zdroj GPS cez sériový port/USB, sériový port, prenosová rýchlosť 9600, Zatiaľ bez signálu a Poloha stratená po 3 sekundách](https://docs.uavmatrix.com/sk/img/mavcraft/settings/link-position.webp)

Povie MavCraftu, kde **ste** vy. Funkcie Sledovať ma a sledovače antén to potrebujú. Vyberte **Zdroj**:

- **GPS cez sériový/USB:** prijímač GPS zapojený do tohto počítača.
- **NMEA cez TCP** alebo **UDP:** aplikácia v telefóne, ktorá zdieľa svoje GPS cez Wi-Fi.
- **Poloha tohto počítača:** jednoduché, ale často presné len na desiatky metrov.

**Poloha stratená po** je, ako dlho funkcia Sledovať ma čaká na novú polohu, skôr než sa vozidlo zastaví a podrží.

## Demo

![Časť Demo v paneli Pripojenia: tlačidlo Spustiť ukážkový režim a tlačidlo, ktoré otvorí ďalšie simulátory, s krátkym popisom](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** spustí štyri simulované drony, ktoré samy letia misiou, s videom, varovaniami a simulovanou leteckou premávkou. Nič tu sa nedotýka skutočného hardvéru. Kedykoľvek môžete prevziať ovládanie: zmeniť režim, armovať alebo nahrať misiu. Pripojenie skutočného vozidla ukončí demo.

- **Spustiť ukážkový režim** spustí demo so štyrmi drónmi.
- Pod **Ďalšie simulátory** môžete spustiť jeden simulátor ArduCopter alebo PX4, roj 2 až 20 multikoptér, alebo let balóna či rakety.
- Pri roji vyberte počet multikoptér, rozloženie na zemi (čiara, mriežka alebo kruh) a rozostup medzi nimi, od 3 do 50 m.

Demo sa všade označuje ako demo. Zastavte ho z toho istého miesta.

## Rozšírené

**Rozšírené** obsahuje nastavenia, ktoré väčšina ľudí nikdy nemení.

### Pozemná stanica

![Nastavenia pozemnej stanice: ID systému MAVLink 255, Vysielať heartbeat zapnuté, Iba prezeranie na tomto zariadení vypnuté](https://docs.uavmatrix.com/sk/img/mavcraft/settings/link-ground-station.webp)

- **ID systému MAVLink:** ID, ktorým táto aplikácia posiela, od 1 do 255. 255 je obvyklé ID pozemnej stanice. Použite iné, keď dve pozemné stanice ovládajú to isté vozidlo.
- **Vysielať heartbeat:** oznamuje vozidlu, že je tu pozemná stanica. [Failsafe GCS](https://docs.uavmatrix.com/sk/mavcraft/settings/safety/#gcs-link) ho potrebuje.
- **Iba prezeranie na tomto zariadení:** zabráni tejto aplikácii posielať čokoľvek, čo mení vozidlo. Pri obyčajnom spojení UDP alebo TCP to vynucuje len MavCraft, nie vozidlo.

### Preposielanie MAVLink

![Nastavenia preposielania MAVLink: prepínač Zapnúť je vypnutý a názov hostiteľa je localhost:14445](https://docs.uavmatrix.com/sk/img/mavcraft/settings/link-forwarding.webp)

Posiela všetko, čo vozidlo pošle, ďalšiemu programu, napríklad QGroundControl alebo vlastnému skriptu. Adresu a port programu napíšte do poľa **Názov hostiteľa**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Nastavenia Cursor-on-Target: Odosielať vozidlá vypnuté, adresa 239.2.3.1:6969, volací znak UAV a Zobraziť ako priateľské](https://docs.uavmatrix.com/sk/img/mavcraft/settings/link-cot.webp)

Zobrazí vaše vozidlá na mape v ATAK, WinTAK a iTAK.

1. Zapnite **Odosielať vozidlá**.
2. Ponechajte adresu `239.2.3.1:6969`, ak sú zariadenia TAK v tej istej sieti. Inak zadajte adresu jedného zariadenia TAK alebo UDP vstupu servera TAK.
3. Vyberte **Volací znak**. K nemu sa pridá ID vozidla, napríklad UAV-1.

### Rýchlosti telemetrie

![Nastavenia rýchlostí telemetrie: Rýchlosti Auto, asi 3,7 kB/s z vozidla](https://docs.uavmatrix.com/sk/img/mavcraft/settings/link-rates.webp)

Ako často vozidlo posiela svoje údaje. **Auto** je vhodné pre väčšinu spojení. Pri pomalom rádiu zvoľte **Vlastné** a znižujte rýchlosti, kým odhad nevyhovuje. Rádio s prenosovou rýchlosťou 57600 baudov prenesie asi 5 kB/s. **Vozidlo** ponechá rýchlosti tak, ako ich vozidlo má.

### Podpisovanie správ

![Nastavenia podpisovania správ: pole na heslo s tlačidlami Vytvoriť kľúč a Náhodný kľúč, kľúč, Odoslať kľúč do vozidla, Odstrániť kľúč z vozidla, Podpisovať moje spojenia a Prijímať nepodpísané správy](https://docs.uavmatrix.com/sk/img/mavcraft/settings/link-signing.webp)

S podpisovaním zapnutým môže vozidlo ovládať len pozemná stanica s rovnakým kľúčom.

1. Pripojte sa cez spojenie, ktorému dôverujete, napríklad USB.
2. Napíšte heslo a kliknite na **Vytvoriť kľúč**, alebo kliknite na **Náhodný kľúč**.
3. Kliknite na **Odoslať kľúč do vozidla**.
4. Zapnite **Podpisovať moje spojenia** a pripojte sa znova.

Rovnaké heslo dá rovnaký kľúč aj v Mission Planneri. Kľúč si uschovajte. Ak kľúč stratíte, pripojte sa k vozidlu ArduPilot cez USB, ktoré funguje aj bez neho, a kľúč tam odstráňte.

Source: https://docs.uavmatrix.com/sk/mavcraft/connections/
