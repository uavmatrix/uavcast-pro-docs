# Mobilní modem (4G/LTE)

> Připojte HiLink nebo klasický 4G/LTE USB modem do systému UAVcast-Pro s automatickým zjištěním APN, PIN kódem SIM, automatickým znovupřipojením a údaji o signálu modemu pro lety s mobilní sítí.

4G/LTE modem dává dronu přístup k internetu všude, kde je mobilní pokrytí, takže se telemetrie a video dostanou k vaší pozemní stanici mnohem dál, než sahá Wi-Fi. UAVcast-Pro podporuje modemy **HiLink**, které se připojí samy, a modemy **Klasický (PPP)**, které UAVcast-Pro připojuje přes ModemManager. U klasických modemů najde APN automaticky, připojí se při startu a po výpadku se znovu připojí. Otevřete v bočním panelu **Modem**.

![Stránka Modem s vybraným typem Klasický (PPP), APN nastaveným na Automaticky a panelem Modem není připojen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Stránka Modem s vybraným typem Klasický (PPP) a APN na Automaticky, před připojením modemu.*

## Jaký typ modemu mám?

|  | HiLink | Klasický (PPP) |
| --- | --- | --- |
| Jak se projeví | Síťová karta (`usb0` nebo `eth1`). Modem má vlastní router a webovou stránku, často na `192.168.8.1`. | Zařízení modemu spravované přes ModemManager. Spojení se obvykle objeví jako `ppp0` nebo `wwan0`. |
| Kdo se připojuje | Samotný modem. | UAVcast-Pro, přes ModemManager a NetworkManager. |
| Nastavení v UAVcast-Pro | Žádné. APN případně nastavte na webové stránce modemu. | APN (nepovinné), uživatelské jméno, heslo, PIN. |
| Příklady | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Nejste si jistí? Zapojte modem a na dronu spusťte `mmcli -L`. Pokud ho ModemManager vypíše, zvolte **Klasický (PPP)**. Pokud ne a v **Sítě** se objeví nové síťové rozhraní, jde o HiLink.

## Nastavení klasického modemu

1. Vložte datovou SIM kartu a zapojte modem do palubního počítače.
2. Přejděte na **Modem**. Nastavte **Zapnout modem** na **Ano** a **Typ modemu** na **Klasický (PPP)**.
3. Pole **Přístupový bod (APN, nepovinné)** nechte prázdné. UAVcast-Pro ho zjistí sám.
4. Pokud SIM kartu chrání PIN, zadejte ho do pole **PIN kód (nepovinné)**.
5. Počkejte 30 až 90 sekund. Po připojení se v **Informace o modemu** zobrazí operátor, technologie a **Informace IPv4**.

Zapojený modem se připojí automaticky. Pokud vyberete **Odpojit**, zůstane odpojený, dokud ho znovu nepřipojíte, a to i po restartu.

### Jak funguje automatické zjištění APN

Když je pole APN prázdné, UAVcast-Pro zkouší tyto možnosti v tomto pořadí:

1. APN, které naposledy fungovalo s operátorem této SIM karty,
2. výchozí APN sítě (prázdné),
3. APN, se kterým se modem přihlásil k LTE,
4. internetová APN operátora z databáze poskytovatelů mobilního širokopásmového připojení.

První APN, které dostane internetovou adresu, se uloží pro daného operátora. Vložíte-li SIM kartu jiného operátora, zjišťování proběhne znovu. Pokud váš operátor vyžaduje speciální APN (privátní APN, M2M nebo firemní SIM karty), zadejte ho ručně. Pokud je APN nastavené uživatelem, zkouší se pouze ono.

## Nastavení modemu HiLink

1. Zapojte modem. Počkejte, až jeho LED ukáže trvalé spojení.
2. V **Modem** nastavte **Zapnout modem** na **Ano** a **Typ modemu** na **HiLink**.
3. Zkontrolujte **Informace o modemu HiLink**: měli byste vidět **Rozhraní** a **IP adresu**.

Modemy HiLink se připojují, vybírají síť a znovu se připojují samy, proto nemají tlačítka pro připojení. APN, PIN nebo režim sítě měňte na webové stránce modemu (otevřete ji ze sítě dronu, často na `http://192.168.8.1`).

## Přehled nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnout modem** | **Ano** | **Ano**, **Ne** |  |
| **Typ modemu** | **Klasický (PPP)** | **HiLink**, **Klasický (PPP)** |  |
| **Přístupový bod (APN, nepovinné)** | prázdné (**Automaticky**) | APN od vašeho operátora | Jen u klasického modemu. |
| **Uživatelské jméno (nepovinné)** / **Heslo (nepovinné)** | prázdné |  | Jen u klasického modemu. Většina operátorů nic z toho nevyžaduje. |
| **PIN kód (nepovinné)** | prázdné | PIN SIM karty | Jen u klasického modemu. Pokud SIM PIN nemá, nechte prázdné. |

## Informace o modemu

U klasických modemů **Informace o modemu** zobrazuje **Kvalitu signálu**, **Technologii** (LTE, UMTS …), **Vyžadováno odemknutí**, **Stav**, **Výrobce**, **IMEI**, síť (**Operátor**, **Kód**, **Registrace**), **Informace IPv4** (**IP adresa**, **Brána**, **DNS**, **MTU**) a **Vlastnosti připojení** (**APN**, **Typ IP**, **Roaming**).

Na přehledu zobrazuje řádek **Mobilní síť** stejný souhrn signálu.

## Před letem s mobilní sítí

- Na stránce [Sítě](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/networks/) vyberte **Priorita modemu (venkovní režim)**, aby provoz zůstal na modemu, i když je při startu ještě v dosahu Wi-Fi.
- Použijte [VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/): mobilní operátoři nedávají dronu adresu, na kterou by dosáhla vaše pozemní stanice.
- Na řídicí jednotce zapněte failsafe GCS.
- Zkontrolujte signál ve výšce: pokrytí je plánované pro zem a se stoupáním se signál mění.

## Řešení problémů

| Příznak | Kontrola |
| --- | --- |
| *Modem není připojen* | Modem se nenašel. Zkontrolujte USB připojení a kontrolku napájení modemu. Pokud se Raspberry Pi restartuje, když se modem připojí, použijte napájený rozbočovač. |
| **Vyžadováno odemknutí** ukazuje *zamčeno* | Zadejte PIN SIM karty, nebo PIN v telefonu vypněte. |
| Registrace proběhla, ale chybí IP adresa | Špatné APN. Zadejte APN operátora místo volby Automaticky. |
| Připojí se, ale pod zátěží spojení padá | Obvykle jde o napájení. Zkontrolujte řádek **Napájení** na přehledu. |

**Logy akcí** ukazují každý pokus o APN a důvod, proč selhal. Další pomoc najdete v článku [Modem je připojen, ale internet nefunguje](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/cellular-modem/
