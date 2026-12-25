# Modem 4G je připojen, ale bez internetu

> Modem LTE ukazuje signál a operátora, ale dron nemá internet? Zkontrolujte typ modemu, APN, PIN a data SIM, prioritu sítí a výchozí trasu.

Stránka **Modem** ukazuje signál, operátora a možná i IP adresu, ale dron nedosáhne na internet: VPN se nepřipojí, licenci nelze ověřit a video s telemetrií se přes LTE do pozemní stanice nedostane.

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Modem není připojen | Linux modem nevidí, nebo mu chybí napájení | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/#check-1) |
| Chyba, která zmiňuje modem HiLink, nebo chybí tlačítko Připojit u USB klíče | Špatný Typ modemu | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/#check-2) |
| Registrovaný v síti, ale bez adresy IPv4 | Špatné APN, PIN, nebo na SIM nejsou data | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/#check-3) |
| Modem má IP adresu, ale internet jde přes Wi-Fi | Priorita sítí upřednostňuje Wi-Fi | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/#check-4) |
| Doma funguje, v terénu ne (nebo naopak) | Roaming, pokrytí, nebo domácí síť na podsíti modemu | [Kontrola 5](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/#check-5) |

![Stránka Modem v UAVcast-Pro s vybraným Klasický (PPP) a panelem Modem není připojen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Stránka Modem s vybraným Klasický (PPP) a bez zapojeného modemu. Když je modem připojen, pravá karta ukazuje kvalitu signálu, stav, operátora a informace o IPv4.*

## Kontrola 1: Je modem rozpoznán?

Pokud stránka hlásí **Modem není připojen**:

1. Zkontrolujte, zda svítí napájecí kontrolka modemu a zda pevně sedí v USB portu.
2. Modem může odebírat víc proudu, než dodá USB port Raspberry Pi. Sledujte řádek **Napájení** na přehledu. Pokud hlásí **Napětí je příliš nízké – použijte silnější napájecí zdroj**, nejdřív opravte napájení: [Podpětí a omezení výkonu](https://docs.uavmatrix.com/cs/troubleshooting/undervoltage-and-throttling/).
3. Na Pi spusťte `lsusb`, abyste uviděli modem, a `mmcli -L`, abyste zjistili, zda ho ModemManager našel. Modem HiLink se v `mmcli` neobjeví. Místo toho se v `ip addr` objeví jako síťové rozhraní.

Jakmile je modem rozpoznán, objeví se na stránce sám.

## Kontrola 2: Vyberte správný typ modemu

Existují dva druhy USB modemů a **Typ modemu** musí odpovídat tomu vašemu.

|  | **HiLink** | **Klasický (PPP)** |
| --- | --- | --- |
| Jak ho vidí Linux | Síťový adaptér (modem je malý router) | Modem spravovaný ModemManagerem |
| Kdo se připojuje | Samotný modem, automaticky | UAVcast-Pro, tlačítky **Připojit** a **Odpojit** |
| Příklad Huawei | E3372**h** | E3372**s** |

Pokud u modemu HiLink zvolíte **Klasický (PPP)**, log hlásí *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Změňte **Typ modemu** a chyba zmizí.

## Kontrola 3: APN, PIN a SIM

U modemu **Klasický (PPP)**:

1. Nejdřív nechte **Přístupový bod (APN, nepovinné)** prázdný. UAVcast-Pro pak zkusí výchozí APN vaší sítě a známá APN pro SIM a zapamatuje si to, které funguje (v logu *Found a working … it will be used from now on*).
2. Pokud to nevyjde, zadejte APN, které pro mobilní data uvádí váš operátor. Někteří operátoři potřebují také **Uživatelské jméno (nepovinné)** a **Heslo (nepovinné)**.
3. Pokud má SIM PIN, zadejte ho do pole **PIN kód (nepovinné)**, nebo PIN vypněte tak, že SIM vložíte do telefonu. **Vyžadováno odemknutí** v **Informace o modemu** ukazuje, zda je SIM zamčená.
4. Vložte SIM do telefonu a ověřte, že mobilní data fungují a tarif má ještě data.

U modemu **HiLink** se APN nastavuje na vlastní webové stránce modemu, obvykle na `http://192.168.8.1`. Otevřete ji z Pi, nebo modem zapojte do notebooku.

> **UAVcast-Pro se snaží dál**
>
> Klasický modem se připojí při startu a po ztrátě signálu se znovu připojí sám. Pokud se modem připojí, ale nezíská adresu, UAVcast-Pro ho přepne do režimu raw IP a zkusí to znovu. Před změnou nastavení dejte po startu minutu.

## Kontrola 4: Nastavte modem jako výchozí trasu

Pokud je Pi připojené také přes Wi-Fi nebo Ethernet, provoz jde rozhraním s nejvyšší prioritou, ne nutně přes modem.

1. Přejděte na **Sítě**.
2. V **Priorita sítí** vyberte před letem **Priorita modemu (venkovní režim)**. **Priorita WiFi (vnitřní režim)** šetří mobilní data doma, ale vše posílá přes Wi-Fi.
3. V **Síťová rozhraní** zkontrolujte, že rozhraní modemu je označeno jako **Výchozí** a že **Výchozí brána** ukazuje *via* rozhraní modemu.

![Stránka Sítě s Priorita sítí nastavenou na Auto a tabulkou rozhraní, kde je wlan0 jako výchozí](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Stránka Sítě s aktivním Auto (výchozí nastavení systému) a Wi-Fi (wlan0) jako výchozí trasou. Pro směrování přes modem zde vyberte Priorita modemu (venkovní režim).*

Otestujte z Pi jen přes modem:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Klasický modem (název rozhraní se může lišit)
ip route                     # první řádek "default via" ukazuje používanou trasu
```

## Kontrola 5: Problémy jen v terénu

- **Roaming**: SIM používaná v zahraničí může vyžadovat, aby operátor roaming zapnul. Ověřte to v telefonu se stejnou SIM.
- **Pokrytí**: sledujte **Kvalita signálu** a **Technologie**. Některé SIM pro IoT fungují jen na určitých pásmech nebo technologiích.
- **Kolize podsítí**: modemy HiLink přidělují adresy `192.168.8.x`. Pokud domácí nebo kancelářská síť používá také `192.168.8.0/24`, směrování se rozbije. Změňte podsíť LAN nebo modemu.

## Pořád bez internetu?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybranou položkou **Správce modemu**, přidejte výstup příkazů `mmcli -m 0` a `ip route` a pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s modelem modemu a operátorem.

Související: [Mobilní modem](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/cellular-modem/) · [Sítě](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/
