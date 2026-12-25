# Dynamické DNS

> Udržujte název hostitele namířený na měnící se veřejnou IP adresu dronu pomocí Dynamického DNS v UAVcast-Pro (No-IP, DynDNS, DuckDNS nebo obecná URL) a zjistěte, kdy je lepší VPN.

Dynamické DNS udržuje název hostitele, například `mydrone.ddns.net`, namířený na aktuální veřejnou IP adresu dronu. UAVcast-Pro kontroluje veřejnou IP každých 5 minut a při změně aktualizuje vašeho poskytovatele DNS. V bočním panelu otevřete **Dynamické DNS**.

> **Většina mobilních spojení potřebuje místo toho VPN**
>
> Dynamické DNS pomůže jen tehdy, když veřejná IP adresa dronu může přijímat příchozí spojení. Většina mobilních operátorů dává SIM kartám adresy za NAT na úrovni operátora, takže veřejná IP patří operátorovi, ne vašemu dronu. Použijte [VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/), pokud vaše SIM nemá veřejnou IP adresu (často označovanou jako „statická“ nebo „M2M“).

Dynamické DNS nemění, kam UAVcast-Pro posílá telemetrii a video: ty vždy míří na IP adresy [pozemních stanic](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/). Slouží k tomu, aby se na webové rozhraní dronu nebo na SSH dalo dosáhnout zvenku.

## Postup nastavení

1. Vytvořte název hostitele u svého poskytovatele DNS (No-IP, DynDNS nebo DuckDNS).
2. V UAVcast-Pro přejděte na **Dynamické DNS**. Nastavte **Zapnout dynamické DNS?** na **Ano**.
3. Vyberte **Systém DNS**.
4. Zadejte uživatelské jméno k účtu (pole se jmenuje **Nastavení dynamického DNS**), své **Heslo** a název hostitele do pole **Alias**. U DuckDNS vložte token do pole pro uživatelské jméno a do **Heslo** cokoli (formulář ho vyžaduje, DuckDNS ho ignoruje). Pole se uloží, když z nich odejdete.
5. Vyberte **Připojit** a spustí se aktualizátor. Ten hned odešle aktuální IP a pak kontroluje každých 5 minut. **Odpojit** ho zastaví.

![Stránka Dynamické DNS s Zapnout dynamické DNS? nastaveným na Ne, prázdnými poli pro uživatelské jméno, heslo a alias a Systémem DNS noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Stránka Dynamické DNS před zapnutím.*

## Přehled nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnout dynamické DNS?** | **Ne** | **Ano**, **Ne** |  |
| **Systém DNS** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Obecný** |  |
| **URL DNS** | prázdné | URL pro aktualizaci | Jen pro **Obecný**. Aktualizační URL od poskytovatele, kompatibilní s DynDNS. |
| **Nastavení dynamického DNS** (uživatelské jméno) | prázdné |  | Uživatelské jméno k účtu DNS, nebo token pro DuckDNS. Popisek pole v rozhraní je matoucí; jde o uživatelské jméno. |
| **Heslo** | prázdné |  | Heslo k účtu DNS. Formulář ho vyžaduje; u DuckDNS se ignoruje. |
| **Alias** | prázdné | název hostitele | Název hostitele, který se má aktualizovat, například `mydrone.ddns.net`. |
| Interval aktualizace | 5 minut | pevný |  |

Řádek **Dynamické DNS** na [přehledu](https://docs.uavmatrix.com/cs/uavcast-pro/dashboard/) ukazuje, zda aktualizátor běží. **Logy akcí** zobrazují každou aktualizaci a odpověď poskytovatele.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/dynamic-dns/
