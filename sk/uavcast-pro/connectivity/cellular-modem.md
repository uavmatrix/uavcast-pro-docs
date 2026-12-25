# Mobilný modem (4G/LTE)

> Pripojte HiLink alebo tradičný 4G/LTE USB modem k UAVcast-Pro. Nájde APN automaticky, podporuje PIN SIM karty, znova sa pripojí a ukáže signál modemu pre lety cez mobilnú sieť.

4G/LTE modem dá dronu pripojenie na internet všade, kde je mobilný signál, takže telemetria a video sa dostanú k pozemnej stanici aj ďaleko za dosahom Wi-Fi. UAVcast-Pro podporuje modemy **HiLink**, ktoré sa pripájajú samy, a modemy **Tradičný (PPP)**, ktoré UAVcast-Pro pripája cez ModemManager. Pri tradičných modemoch nájde APN automaticky, pripojí sa pri štarte a po výpadkoch sa znova pripojí. Na bočnom paneli otvorte **Modem**.

![Stránka Modem s vybratým režimom Tradičný (PPP), APN nastavenou na Automaticky a panelom Modem nie je pripojený](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Stránka Modem s vybratým Tradičným (PPP) a APN nastavenou na Automaticky, ešte pred zapojením modemu.*

## Aký typ je môj modem?

|  | HiLink | Tradičný (PPP) |
| --- | --- | --- |
| Ako sa zobrazuje | Sieťová karta (`usb0` alebo `eth1`). Modem má vlastný router a webovú stránku, často na `192.168.8.1`. | Zariadenie modemu spravované ModemManagerom. Pripojenie sa zvyčajne objaví ako `ppp0` alebo `wwan0`. |
| Kto pripája | Samotný modem. | UAVcast-Pro, cez ModemManager a NetworkManager. |
| Nastavenia v UAVcast-Pro | Žiadne. Ak je to potrebné, nastavte APN na webovej stránke modemu. | APN (voliteľné), používateľské meno, heslo, PIN. |
| Príklady | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Nie ste si istí? Zapojte modem a na drone spustite `mmcli -L`. Ak ho ModemManager vypíše, použite **Tradičný (PPP)**. Ak nie a v **Sieťach** sa objaví nové sieťové rozhranie, ide o HiLink.

## Nastavenie tradičného modemu

1. Vložte dátovú SIM kartu a zapojte modem do palubného počítača.
2. Otvorte **Modem**. Nastavte **Zapnúť modem** na **Áno** a **Typ modemu** na **Tradičný (PPP)**.
3. Nechajte **Názov prístupového bodu (APN, voliteľné)** prázdny. UAVcast-Pro ho zistí sám.
4. Zadajte **PIN kód (voliteľné)**, ak si ho vaša SIM karta vyžaduje.
5. Počkajte 30 až 90 sekúnd. Po pripojení sa v **Informáciách o modeme** zobrazí operátor, technológia a **Informácie o IPv4**.

Zapojený modem sa pripojí automaticky. Ak vyberiete **Odpojiť**, zostane odpojený, kým ho znova nepripojíte, aj po reštarte.

### Ako funguje automatická APN

Keď je pole APN prázdne, UAVcast-Pro skúša v tomto poradí:

1. APN, ktorá fungovala naposledy s operátorom tejto SIM karty,
2. predvolenú APN siete (prázdnu APN),
3. APN, s ktorou modem prihlásil LTE,
4. internetové APN operátora z databázy poskytovateľov mobilného širokopásma.

Prvá APN, ktorá získa internetovú adresu, sa uloží pre tohto operátora. Ak vložíte novú SIM od iného operátora, zistí sa znova. Ak váš operátor vyžaduje špeciálnu APN (privátna APN, M2M alebo firemné SIM karty), zadajte ju ručne. Ak APN zadáte ručne, skúša sa iba ona.

## Nastavenie modemu HiLink

1. Zapojte modem. Počkajte, kým jeho LED kontrolka ukáže stabilné pripojenie.
2. V časti **Modem** nastavte **Zapnúť modem** na **Áno** a **Typ modemu** na **HiLink**.
3. Skontrolujte **Informácie o modeme HiLink**: mali by ste vidieť **Rozhranie** a **IP adresu**.

Modemy HiLink sa pripájajú, vyberajú sieť a znova pripájajú samy, takže nemajú tlačidlá na pripojenie. APN, PIN alebo režim siete zmeňte na webovej stránke modemu (otvorte ju cez sieť drone, zvyčajne na `http://192.168.8.1`).

## Prehľad nastavení

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnúť modem** | **Áno** | **Áno**, **Nie** |  |
| **Typ modemu** | **Tradičný (PPP)** | **HiLink**, **Tradičný (PPP)** |  |
| **Názov prístupového bodu (APN, voliteľné)** | prázdny (**Automaticky**) | APN od vášho operátora | Iba pre tradičný modem. |
| **Používateľské meno (voliteľné)** / **Heslo (voliteľné)** | prázdne |  | Iba pre tradičný modem. Väčšina operátorov ich nevyžaduje. |
| **PIN kód (voliteľné)** | prázdny | PIN SIM karty | Iba pre tradičný modem. Ak SIM karta nemá PIN, nechajte prázdne. |

## Informácie o modeme

Pri tradičných modemoch časť **Informácie o modeme** zobrazuje **Kvalitu signálu**, **Technológiu** (LTE, UMTS …), **Vyžaduje odomknutie**, **Stav**, **Výrobcu**, **IMEI**, sieť (**Operátor**, **Kód**, **Registrácia**), **Informácie o IPv4** (**IP adresa**, **Brána**, **DNS**, **MTU**) a **Vlastnosti pripojenia** (**APN**, **Typ IP**, **Roaming**).

Riadok **Mobilné dáta** na nástenke ukazuje rovnaký súhrn signálu.

## Pred letom cez mobilnú sieť

- Na stránke [Siete](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/networks/) vyberte **Priorita modemu (vonkajší režim)**, aby premávka zostala na modeme, aj keď je Wi-Fi pri vzlete ešte v dosahu.
- Použite [VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/). Mobilní operátori nedávajú dronu adresu, ktorú by pozemná stanica mohla dosiahnuť.
- Na riadiacej jednotke letu zapnite **Failsafe GCS**.
- Skontrolujte signál vo výške. Pokrytie mobilnou sieťou sa plánuje pre zem a signál sa pri stúpaní mení.

## Riešenie problémov

| Príznak | Čo skontrolovať |
| --- | --- |
| *Modem nie je pripojený* | Modem sa nezistil. Skontrolujte USB pripojenie a LED kontrolku napájania modemu. Ak sa Raspberry Pi resetuje pri pripojení modemu, použite napájaný USB rozbočovač. |
| **Vyžaduje odomknutie** ukazuje *zamknuté* | Zadajte PIN SIM karty alebo vypnite PIN v telefóne. |
| Registrované, ale bez IP adresy | Nesprávna APN. Zadajte APN operátora namiesto automatického režimu. |
| Pripojí sa a pri záťaži spadne | Zvyčajne ide o napájanie. Skontrolujte riadok **Napájanie** na nástenke. |

V **Záznamoch akcií** vidíte každý pokus o APN a dôvod, prečo zlyhal. Ďalšiu pomoc nájdete v článku [Modem je pripojený, ale nie je internet](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/cellular-modem/
