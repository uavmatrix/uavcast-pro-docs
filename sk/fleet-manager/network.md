# Sieť a VPN

> Zapnite súkromnú VPN WireGuard vašej organizácie vo Fleet Manager, pripojte drony a notebooky pozemnej stanice a spravujte tabuľku zariadení.

Každá organizácia môže mať vlastnú súkromnú VPN: sieť typu mesh WireGuard medzi vašimi dronmi a pozemnými stanicami, ktorú spravuje Fleet Manager. Každé zariadenie v nej dostane pevnú adresu `100.x.y.z` a dosiahne ostatné priamo, či je na 4G, Wi-Fi alebo satelite, bez presmerovania portov a verejných IP adries.

Fleet Manager túto sieť používa na smerovanie [priradení streamov](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/): videa a MAVLink z dronu do notebookov, na ktorých piloti spúšťajú QGroundControl alebo Mission Planner.

Všetko toto nájdete na karte **Sieť** (v bočnom paneli **Správa flotily → Sieť**).

## Kedy potrebujem VPN?

VPN je **voliteľná**: Fleet Manager zobrazuje drony, mapuje ich a ovláda ich aj bez nej, cez vlastné šifrované spojenie dronu. Zapnite ju, keď chcete, aby sa streamy dostali k pozemným stanicám.

| Odporúčame VPN | VPN nie je potrebná |
| --- | --- |
| Dron a pozemná stanica sú v rôznych sieťach (4G, vzdialené lokality) | Dron a pozemná stanica sú v tej istej lokálnej sieti Wi-Fi |
| Chcete priamy prenos videa a telemetrie | Používate priame USB alebo sériové telemetrické spojenie |
| Potrebujete šifrované spojenia medzi lokalitami | Testujete v kontrolovanom prostredí |
| Lietate na viacerých miestach |  |

## Zapnutie VPN

Len vlastníci a správcovia.

1. Otvorte **Sieť**. Ak je VPN vypnutá, stránka zobrazí **Zapnúť sieť VPN** a s ňou tieto výhody: zabezpečené spojenia založené na WireGuard, streamovanie videa a telemetrie s nízkou latenciou a fungovanie v akejkoľvek sieti.
2. Vyberte **Zapnúť sieť VPN**.

![Stránka Sieť pred zapnutím VPN s kartou Zapnúť sieť VPN pre organizáciu bez VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Stránka Sieť pred zapnutím VPN s tromi výhodami a tlačidlom Zapnúť sieť VPN.*

Keď je VPN zapnutá, stránka zobrazuje štyri počítadlá (**Zariadenia spolu**, **Online**, **UAV**, **Pozemné stanice**) a tri karty: **Zariadenia**, **Priradenia streamov** a **Nastavenia**.

![Stránka Sieť, karta Zariadenia so štatistikami stavu a tabuľkou pripojených zariadení](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Sieť → Zariadenia pre veľkého prevádzkovateľa: Zariadenia spolu 51, Online 39, UAV 44, Pozemné stanice 7 a tabuľka Pripojené zariadenia.*

## Pridanie dronov do VPN

Drony nikdy nepotrebujú ručný príkaz. Existujú dva spôsoby:

- **Pri párovaní.** Ak je VPN zapnutá pred párovaním, krok sprievodcu **Pripojenie VPN** pripojí dron. Pozrite si [Pridanie prvého dronu](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).
- **Odoslať do dronu.** Pre drony spárované pred zapnutím VPN karta **Odoslať do dronu** na karte **Zariadenia** vypíše každý dron, ktorý nie je vo vašej sieti. Pri drone vyberte **Pripojiť**, čím mu pošlete nastavenia VPN. Dron musí byť online.

Ak je dron už v inej sieti Tailscale, má odznak **Existujúca VPN**. **Pripojiť** potom požiada o potvrdenie (**Zistené existujúce pripojenie VPN**) a **Nahradiť a pripojiť** ho presunie do siete vašej organizácie.

Dron sa objaví v **Pripojené zariadenia** s typom **UAV** a svojou adresou VPN a na stránke UAV pribudne tlačidlo **Otvoriť cez VPN**.

## Pridanie pozemných staníc do VPN

Pozemné stanice sa pripoja jedným príkazom Tailscale z **Pripojiť zariadenie**. Postupujte podľa [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/).

## Pripojené zariadenia

Tabuľka obsahuje každé zariadenie v sieti:

| Stĺpec | Zobrazuje |
| --- | --- |
| **Stav** | Online alebo offline vo VPN |
| **Zariadenie** | Názov a názov hostiteľa |
| **Typ** | **UAV**, **GCS** alebo **Neznáme**. Neznáme zariadenia majú tlačidlo **Konfigurovať**. |
| **IP adresa** | Adresa zariadenia vo VPN (`100.x.y.z`) |
| **Posledné hlásenie** | Kedy bolo zariadenie naposledy v sieti videné |

Vyberte **Synchronizovať**, ak chcete zoznam obnoviť zo servera VPN. Ponuka akcií každého riadku obsahuje:

- **Premenovať**: čitateľný názov, napríklad „Terénny notebook – tím Sever“.
- **Zmeniť typ**: prepnite medzi **UAV**, **GCS** a **Neznáme**. Pre UAV vyberte, ktorý spárovaný dron to je.
- **Odstrániť zariadenie**: odstráni zariadenie zo siete. Pri drone mu služba Fleet Manager oznámi, aby opustil VPN, a jeho priradenia streamov sa odstránia.

### Konfigurácia neznámeho zariadenia

Nové pozemné stanice sa zobrazia ako **Neznáme** a banner spočíta zariadenia, ktoré treba nakonfigurovať. Vyberte **Konfigurovať** a odpovedzte na otázku **O aký typ zariadenia ide?**

- **Riadiaca pozemná stanica (GCS):** počítač s QGroundControl, Mission Planner alebo podobným softvérom. Bude prijímať video a telemetriu (**Príjem**) a stane sa dostupnou pre priradenia streamov.
- **Dron / UAV:** dron s UAVcast-Pro. Vyberte, ktorý spárovaný dron to je, aby ste mohli spravovať jeho streamovanie.

Vyberte **Pokračovať** a potom **Dokončiť nastavenie**.

## Karta Nastavenia

**Nebezpečná zóna → Odstrániť sieť** natrvalo odstráni sieť VPN, všetky pripojené zariadenia, všetky autentifikačné kľúče a všetky priradenia streamov. Zariadenia z tejto siete vypadnú a každú pozemnú stanicu aj každý dron by ste museli pripojiť znova.

Odstránením siete sa VPN pre organizáciu tiež vypne a online UAV dostanú pokyn opustiť VPN. Stránka Sieť potom znova zobrazí **Zapnúť sieť VPN**, čím sa vytvorí nová, prázdna sieť. Samostatný prepínač na vypnutie VPN neexistuje: na to slúži **Odstrániť sieť**.

## Sieťové požiadavky

| Zariadenie | Potrebuje odchádzajúcu komunikáciu |
| --- | --- |
| Dron (pripojenie k Fleet Manager) | HTTPS (TCP 443) na `fleet-manager.uavmatrix.com`, TCP 8883 pre MQTT cez TLS |
| Dron a pozemná stanica (VPN) | HTTPS (TCP 443) na `vpn-connect.uavmatrix.com`, a UDP pre WireGuard. Tailscale predvolene používa UDP 41641. |

Väčšina mobilných a kancelárskych sietí to povoľuje. Ak sa zariadenia pripoja do VPN, ale nedokážu sa navzájom dosiahnuť, pozrite si [VPN je pripojená, ale k dronu sa nedá dostať](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/).

Ak sa dve zariadenia nedokážu navzájom dosiahnuť priamo cez UDP, ich prevádzka sa prenáša cez verejné relé servery DERP služby Tailscale cez HTTPS (TCP 443). Zostáva end-to-end šifrovaná, ale relé pridáva oneskorenie, preto povoľte odchádzajúcu komunikáciu UDP, kde sa to dá.

Source: https://docs.uavmatrix.com/sk/fleet-manager/network/
