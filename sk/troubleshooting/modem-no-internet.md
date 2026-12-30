# Modem s 4G je pripojený, ale bez internetu

> LTE modem ukazuje signál a operátora, ale dron nemá internet? Skontrolujte typ modemu, APN, PIN a dáta na SIM, prioritu siete a predvolenú trasu.

Stránka **Modem** zobrazuje signál, operátora a možno aj IP adresu, no dron sa nedostane na internet: VPN sa nepripojí, licenciu nie je možné overiť a video a telemetria sa cez LTE k pozemnej stanici nedostanú.

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Modem nie je pripojený | Linux modem nevidí alebo mu chýba napájanie | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/#check-1) |
| Chyba, ktorá spomína modem HiLink, alebo žiadne tlačidlo Pripojiť pri USB kľúči | Zlý Typ modemu | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/#check-2) |
| Registrovaný v sieti, ale bez adresy IPv4 | Zlý APN, PIN alebo na SIM nie sú dáta | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/#check-3) |
| Modem má IP adresu, ale internet ide cez Wi-Fi | Priorita siete uprednostňuje Wi-Fi | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/#check-4) |
| Doma funguje, v teréne nie (alebo naopak) | Roaming, pokrytie alebo domáca sieť v podsieti modemu | [Kontrola 5](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/#check-5) |

![Stránka Modem v UAVcast-Pro s vybratým Tradičný (PPP) a panelom Modem nie je pripojený](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Stránka Modem s vybratým Tradičný (PPP) a bez zapojeného modemu. Keď je modem pripojený, karta vpravo zobrazuje kvalitu signálu, stav, operátora a informácie o IPv4.*

## Kontrola 1: Je modem zistený?

Ak stránka hlási **Modem nie je pripojený**:

1. Skontrolujte, že kontrolka napájania modemu svieti a modem pevne sedí v USB porte.
2. Modem môže odoberať viac prúdu, než dodá USB port Raspberry Pi. Sledujte riadok **Napájanie** na Dashboard. Ak hlási **Napätie je príliš nízke – použite silnejší zdroj napájania**, najprv opravte napájanie: [Podpätie a škrtenie](https://docs.uavmatrix.com/sk/troubleshooting/undervoltage-and-throttling/).
3. Na Pi spustite `lsusb`, aby ste videli modem, a `mmcli -L`, aby ste zistili, či ho ModemManager našiel. HiLink modem sa v `mmcli` nezobrazí; v `ip addr` sa objaví ako sieťové rozhranie.

Modem sa na stránke objaví sám, akonáhle je zistený.

## Kontrola 2: Vyberte správny typ modemu

Existujú dva druhy USB modemov a **Typ modemu** musí zodpovedať vášmu.

|  | **HiLink** | **Tradičný (PPP)** |
| --- | --- | --- |
| Ako ho vidí Linux | Sieťový adaptér (modem je malý router) | Modem spravovaný ModemManagerom |
| Kto sa pripája | Samotný modem, automaticky | UAVcast-Pro, tlačidlami **Pripojiť** a **Odpojiť** |
| Príklad Huawei | E3372**h** | E3372**s** |

Ak pri modeme HiLink vyberiete **Tradičný (PPP)**, záznam hlási *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Zmeňte **Typ modemu** a chyba zmizne.

## Kontrola 3: APN, PIN a SIM

Pre modem **Tradičný (PPP)**:

1. Najprv nechajte **Názov prístupového bodu (APN, voliteľné)** prázdny. UAVcast-Pro potom vyskúša predvolený APN vašej siete a známe APN pre SIM a zapamätá si ten, ktorý funguje (v zázname sa objaví *Found a working … it will be used from now on*).
2. Ak to nefunguje, zadajte APN, ktoré vám dal operátor pre mobilné dáta. Niektorí operátori potrebujú aj **Používateľské meno (voliteľné)** a **Heslo (voliteľné)**.
3. Ak má SIM PIN, zadajte ho do **PIN kód (voliteľné)**, alebo PIN vypnite vložením SIM do telefónu. **Vyžaduje odomknutie** v časti **Informácie o modeme** ukazuje, či je SIM zamknutá.
4. Vložte SIM do telefónu a overte, že mobilné dáta fungujú a tarif má ešte dáta.

Pri modeme **HiLink** sa APN nastavuje na vlastnej webovej stránke modemu, zvyčajne na `http://192.168.8.1`. Otvorte ju z Pi alebo zapojte modem do notebooku.

> **UAVcast-Pro to skúša ďalej**
>
> Modem Tradičný (PPP) sa pripojí pri štarte a po strate signálu sa znova pripojí sám. Ak sa modem pripojí bez adresy, UAVcast-Pro ho prepne do režimu raw-IP a skúsi to znova. Pred zmenou nastavení počkajte minútu po štarte.

## Kontrola 4: Nastavte modem ako predvolenú trasu

Ak je Pi aj na Wi-Fi alebo Ethernete, premávka ide cez rozhranie s prioritou, nie nevyhnutne cez modem.

1. Prejdite na **Siete**.
2. V časti **Priorita siete** pred letom vyberte **Priorita modemu (vonkajší režim)**. **Priorita WiFi (vnútorný režim)** šetrí mobilné dáta doma, ale všetko posiela cez Wi-Fi.
3. V časti **Sieťové rozhrania** skontrolujte, že rozhranie modemu je označené ako **Predvolené** a že **Predvolená brána** ukazuje *via* rozhranie modemu.

![Stránka Siete s Priorita siete nastavenou na Auto a tabuľkou rozhraní, kde je wlan0 predvolené](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Stránka Siete s aktívnym Auto (predvolené systémom) a Wi-Fi (wlan0) ako predvolenou trasou. Ak chcete smerovať cez modem, vyberte tu Priorita modemu (vonkajší režim).*

Otestujte z Pi len cez modem:

```bash
ping -c 3 -I wwan0 1.1.1.1   # tradičný modem (názov rozhrania sa môže líšiť)
ip route                     # prvý riadok „default via“ je trasa, ktorá sa používa
```

## Kontrola 5: Problémy iba v teréne

- **Roaming**: SIM používaná v zahraničí môže potrebovať roaming, ktorý povolí operátor. Skontrolujte to v telefóne s rovnakou SIM.
- **Pokrytie**: pozrite sa na **Kvalita signálu** a **Technológia**. Niektoré IoT SIM fungujú len na určitých pásmach alebo technológiách.
- **Konflikt podsietí**: modemy HiLink prideľujú adresy `192.168.8.x`. Ak vaša domáca alebo kancelárska sieť tiež používa `192.168.8.0/24`, smerovanie sa rozbije. Zmeňte LAN alebo podsieť modemu.

## Stále bez internetu?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Správca modemu**, pridajte výstup príkazov `mmcli -m 0` a `ip route` a pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s modelom modemu a operátorom.

Súvisiace: [Mobilný modem](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/cellular-modem/) · [Siete](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/
