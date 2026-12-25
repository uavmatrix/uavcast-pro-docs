# VPN

> Dejte dron a pozemní stanici do jedné privátní sítě pomocí VPN Fleet Manager nebo vlastní sítě Tailscale či ZeroTier, aby telemetrie a video fungovaly přes 4G/LTE.

Přes 4G/LTE dostane dron od mobilního operátora adresu, na kterou vaše pozemní stanice nedosáhne. VPN to řeší: dron i pozemní stanice se připojí do stejné privátní sítě a dostanou na ní pevné adresy, ať jsou kdekoli a ať používají jakoukoli síť. V bočním panelu otevřete **Virtuální privátní síť**.

Nejrychlejší cestou je **VPN Fleet Manager**, která je součástí vaší licence UAVcast-Pro. Pokud už máte vlastní tailnet Tailscale nebo síť ZeroTier, může se k nim UAVcast-Pro připojit místo toho.

![Stránka Virtuální privátní síť se zapnutou VPN, vybraným Tailscale, kartou Fleet Manager a údaji VPN s položkou Nepřipojeno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuální privátní síť s vybraným Tailscale na dronu, který ještě není spárovaný ani přihlášený.*

## Kterou mám použít?

|  | VPN Fleet Manager | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Účet | Vaše organizace Fleet Manager (v ceně licence) | Váš vlastní účet Tailscale | Vaše vlastní síť ZeroTier (spravovaná vámi) |
| Nastavení na dronu | Jedním kliknutím při párování nebo po něm | Přihlášení odkazem v prohlížeči nebo autorizačním klíčem | Vložení ID sítě |
| Pozemní stanice | Připojují se ze stránky **Síť** ve Fleet Manageru, streamy nastavené vazbami streamů | Připojení k vašemu tailnetu | Připojení k vaší síti |
| Nejlepší pro | Většinu provozovatelů a každou flotilu | Týmy, které už používají Tailscale | Týmy, které už používají ZeroTier |

Přes tuto stránku může být dron naráz připojen jen k jedné VPN.

> **UAVnet se ruší**
>
> UAVnet, hostovaný řadič ZeroTier společnosti UAVmatrix na uavnet.uavmatrix.com, se ruší ve prospěch Fleet Manageru. Pokud vaše drony používají síť UAVnet, přesuňte je na VPN Fleet Manager. Tlačítko **Otevřít řadič UAVNet** na této stránce otevře UAVnet.

## VPN Fleet Manager

VPN Fleet Manager je privátní síť vaší organizace, kterou spravuje Fleet Manager přes klienta Tailscale. Účet Tailscale nepotřebujete.

1. Ve Fleet Manageru otevřete **Síť** a pokud ještě není zapnutá, zvolte **Zapnout síť VPN**. Viz [Síť a VPN](https://docs.uavmatrix.com/cs/fleet-manager/network/).
2. [Spárujte dron](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/) a v průvodci párováním nechte zaškrtnuté **Zapnout VPN pro tento dron**. Dron, který je už spárovaný, se připojí na kartě **Fleet Manager** na této stránce (viz níže), nebo tlačítkem **Odeslat do dronu** na stránce **Síť** ve Fleet Manageru.
3. Připojte každou pozemní stanici k síti ze stránky **Síť** ve Fleet Manageru: [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).
4. Streamy na ni posílejte pomocí [vazby streamu](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/). Fleet Manager přidá cíl na stránku [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) na dronu sám.

Postup nastavení letu přes 4G krok za krokem najdete v článku [Let mimo dohled přes 4G](https://docs.uavmatrix.com/cs/guides/bvlos-4g/).

## Tailscale

Použijte to pro vlastní tailnet nebo pro VPN Fleet Manager u dronu, který je už spárovaný. UAVcast-Pro nainstaluje Tailscale. Způsob přihlášení dronu zvolte na jedné ze tří karet.

**Přihlášení přes web**

1. Nastavte **Zapnout VPN** na **Ano** a ve **Služby** vyberte **Tailscale**.
2. Na **Přihlášení přes web** zvolte **Vygenerovat přihlašovací URL** a potom **Ověřit toto zařízení**.
3. Přihlaste se do Tailscale v nové kartě a schvalte zařízení.
4. Zpět v UAVcast-Pro se stav změní na **Připojeno** a zobrazí **Adresu IPv4**, **Název hostitele** a **tailnet**.

**Autorizační klíč**

1. V [konzoli správce Tailscale](https://login.tailscale.com/admin/settings/keys) vygenerujte autorizační klíč. Nastavte ho jako předem schválený; pokud nastavujete více dronů, nastavte ho jako opakovaně použitelný.
2. V UAVcast-Pro zvolte **Tailscale**, otevřete **Autorizační klíč**, vložte klíč (`tskey-auth-…`) a případně nastavte **Název hostitele (nepovinné)**.
3. Zvolte **Připojit pomocí autorizačního klíče**.

Použijte to u dronů, u kterých nemáte po ruce prohlížeč, nebo když chcete nastavit více dronů stejným způsobem.

**Fleet Manager**

Pokud je dron [spárovaný s Fleet Manager](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/) a vaše organizace má VPN zapnutou, zvolte **Připojit k VPN Fleet Manager**. Připojení může trvat až 30 sekund. Stav pak ukáže **Připojeno ke Fleet Manager**.

Ještě nespárováno? Karta ukáže **Nespárováno s Fleet Manager** a odkazuje na **Přejít na párování s Fleet Manager**.

Nainstalujte Tailscale na pozemní stanici, přihlaste se do stejného tailnetu a jako cíl na stránce Pozemní stanice použijte její IP adresu Tailscale (`100.x.y.z`).

Po připojení **Vypnout rozhraní** vypne rozhraní Tailscale bez odhlášení, **Zapnout rozhraní** ho zase zapne a **Odhlásit se** odebere zařízení z tailnetu.

> **VPN Fleet Manager nahrazuje vaše vlastní přihlášení do Tailscale**
>
> VPN Fleet Manager běží na Tailscale s vlastním přihlašovacím serverem Fleet Manageru. Připojení k ní odhlásí dron z vašeho vlastního tailnetu. Pokud vaše relace SSH běží přes tento tailnet, přeruší se. Udělejte to z místní sítě.

## ZeroTier

Použijte to, pokud máte vlastní síť ZeroTier, například v ZeroTier Central nebo na vlastním řadiči.

### Připojení dronu

1. V UAVcast-Pro přejděte na **Virtuální privátní síť**.
2. Nastavte **Zapnout VPN** na **Ano**.
3. Ve **Služby** zvolte **ZeroTier**.
4. Vložte 16znakové ID sítě do pole **ID sítě** a zvolte **Připojit se k síti**.
5. Pokud je síť soukromá, povolte dron ve svém řadiči ZeroTier. Panel **Síť ZeroTier** potom ukáže **Připojeno** a **IP zařízení**.

**ACCESS_DENIED** znamená, že člen zatím není autorizovaný.

### Připojení pozemní stanice

1. Nainstalujte [ZeroTier One](https://www.zerotier.com/download/) na počítač pozemní stanice.
2. Připojte se ke stejnému ID sítě: na Windows a macOS z ikony ZeroTier v oznamovací oblasti nebo v liště nabídek (**Připojit novou síť**); na Linuxu příkazem `sudo zerotier-cli join <network-id>`.
3. Schvalte ji ve svém řadiči a poznamenejte si IP adresu, kterou dostane.

Na stránce [Pozemní stanice](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) nastavte **Cílová IP adresa nebo hostitel** na IP adresu pozemní stanice v síti **ZeroTier**. Telemetrie a video teď půjdou přes VPN.

> **Přepínání mezi Wi-Fi a 4G**
>
> ZeroTier i Tailscale se řídí nejlepší dostupnou sítí. Můžete začít na Wi-Fi na místě startu a spojení přejde na modem, až Wi-Fi zmizí z dosahu. Žádná adresa se přitom nemění.

## Přehled nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnout VPN** | **Ne** | **Ano**, **Ne** |  |
| **Služby** | **ZeroTier** | **ZeroTier**, **Tailscale** | Neaktivní, dokud není VPN zapnutá. |
| **ID sítě** (ZeroTier) | prázdné | 16znakové ID sítě ZeroTier | Z vašeho vlastního řadiče ZeroTier. |
| **Autorizační klíč** (Tailscale) | prázdné | `tskey-auth-…` |  |
| **Název hostitele (nepovinné)** (Tailscale) | název hostitele systému | text | Název, který se zobrazí v konzoli správce Tailscale. |

## Řešení problémů

| Příznak | Kontrola |
| --- | --- |
| ZeroTier ukazuje **ACCESS_DENIED** | Autorizujte člena ve svém řadiči ZeroTier. |
| Připojeno, ale na pozemní stanici žádná telemetrie | Cíl stále používá IP adresu LAN. Použijte VPN IP adresu pozemní stanice a ve jejím firewallu povolte UDP 14550 a 5600. |
| *Nejsou k dispozici informace o VPN* | VPN je vypnutá nebo služba neběží. Zkontrolujte **Zapnout VPN** a **Logy akcí**. |
| Přihlášení přes web v Tailscale ukazuje *Chybí URL pro ověření* | Použijte kartu **Autorizační klíč**. |

Rozhraní se objeví na stránce [Sítě](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/networks/) jako `zt…` (ZeroTier) nebo `tailscale0`, označená **VPN**.

Pořád to nejde? Podívejte se na článek [VPN je připojena, ale na dron nelze dosáhnout](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/
