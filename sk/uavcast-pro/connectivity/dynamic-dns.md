# Dynamický DNS

> Udržujte názov hostiteľa namierený na meniacu sa verejnú IP adresu dronu pomocou dynamického DNS v UAVcast-Pro (No-IP, DynDNS, DuckDNS alebo všeobecná URL). Zistite, kedy je lepšia VPN.

Dynamický DNS udržuje názov hostiteľa, napríklad `mydrone.ddns.net`, namierený na aktuálnu verejnú IP adresu dronu. UAVcast-Pro kontroluje verejnú IP každých 5 minút a pri zmene aktualizuje vášho poskytovateľa DNS. Na bočnom paneli otvorte **Dynamický DNS**.

> **Väčšina mobilných spojení namiesto toho potrebuje VPN**
>
> Dynamický DNS pomôže iba vtedy, ak verejná IP adresa dronu dokáže prijímať prichádzajúce spojenia. Väčšina mobilných operátorov dáva SIM kartám adresy za NAT na úrovni operátora, takže verejná IP adresa patrí operátorovi, nie vášmu dronu. Použite [VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/), pokiaľ vaša SIM karta nemá verejnú IP adresu (často označovanú ako „statická“ alebo „M2M“).

Dynamický DNS nemení, kam UAVcast-Pro posiela telemetriu a video. Tie vždy idú na IP adresy v [pozemných staniciach](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/). Slúži na prístup k webovému rozhraniu dronu alebo k SSH zvonka.

## Nastavenie

1. Vytvorte názov hostiteľa u svojho poskytovateľa DNS (No-IP, DynDNS alebo DuckDNS).
2. V UAVcast-Pro otvorte **Dynamický DNS**. Nastavte **Zapnúť dynamický DNS?** na **Áno**.
3. Vyberte **Systém DNS**.
4. Zadajte svoje používateľské meno účtu (pole sa volá **Konfigurácia dynamického DNS**), **Heslo** a názov hostiteľa do poľa **Alias**. Pri DuckDNS vložte token do poľa pre používateľské meno a do poľa **Heslo** ľubovoľný text (formulár ho vyžaduje, DuckDNS ho ignoruje). Polia sa uložia, keď z nich odídete.
5. Vyberte **Pripojiť**, čím spustíte aktualizáciu. Hneď pošle aktuálnu IP adresu a potom kontroluje každých 5 minút. **Odpojiť** ju zastaví.

![Správca DNS s nastavením Zapnúť dynamický DNS? na Nie, prázdnymi poľami pre používateľské meno, heslo a alias a Systémom DNS noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Správca DNS pred zapnutím.*

## Prehľad nastavení

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnúť dynamický DNS?** | **Nie** | **Áno**, **Nie** |  |
| **Systém DNS** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Všeobecný** |  |
| **URL DNS** | prázdne | URL aktualizácie | Iba pre **Všeobecný**. Aktualizačná URL poskytovateľa kompatibilná s DynDNS. |
| **Konfigurácia dynamického DNS** (používateľské meno) | prázdne |  | Vaše používateľské meno u poskytovateľa DNS, alebo token pre DuckDNS. Názov tohto poľa v aplikácii je zavádzajúci; ide o používateľské meno. |
| **Heslo** | prázdne |  | Heslo k vášmu účtu DNS. Formulár ho vyžaduje; pri DuckDNS sa ignoruje. |
| **Alias** | prázdne | názov hostiteľa | Názov hostiteľa, ktorý sa má aktualizovať, napríklad `mydrone.ddns.net`. |
| Interval aktualizácie | 5 minút | pevný |  |

Riadok **Dynamický DNS** na [nástenke](https://docs.uavmatrix.com/sk/uavcast-pro/dashboard/) ukazuje, či aktualizácia beží. **Záznamy akcií** zobrazujú každú aktualizáciu a odpoveď poskytovateľa.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/dynamic-dns/
