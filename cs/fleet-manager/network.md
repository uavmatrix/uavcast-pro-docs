# Síť a VPN

> Zapněte soukromou síť VPN vaší organizace ve Fleet Manageru, připojte drony a notebooky pozemních stanic a spravujte tabulku zařízení.

Každá organizace může mít vlastní soukromou VPN: síť WireGuard typu mesh mezi vašimi drony a pozemními stanicemi, kterou provozuje Fleet Manager. Každé zařízení v ní dostane pevnou adresu `100.x.y.z` a ostatní zařízení na něj mohou dosáhnout přímo, ať je připojené přes 4G, Wi-Fi nebo satelit, bez přesměrování portů a bez veřejných IP adres.

Fleet Manager tuto síť využívá k směrování [přiřazení streamů](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/): videa a MAVLinku z dronu do notebooků, kde piloti používají QGroundControl nebo Mission Planner.

Vše najdete na stránce **Síť** (v postranním panelu **Správa flotily → Síť**).

## Kdy potřebuji VPN?

VPN je **volitelná**: Fleet Manager zobrazuje, mapuje a ovládá drony i bez ní, přes šifrované spojení samotného dronu. Zapněte ji, když chcete, aby streamy dosáhly na pozemní stanice.

| VPN doporučena | VPN nutná není |
| --- | --- |
| Dron a pozemní stanice jsou v různých sítích (4G, vzdálené lokality) | Dron a pozemní stanice jsou ve stejné místní Wi-Fi |
| Chcete přímý přenos videa a telemetrie | Používáte přímé spojení USB nebo sériovou telemetrii |
| Potřebujete šifrovaná spojení mezi lokalitami | Testujete v kontrolovaném prostředí |
| Pracujete na několika lokalitách |  |

## Zapnutí VPN

Pouze vlastníci a správci.

1. Otevřete **Síť**. Pokud je VPN vypnutá, stránka zobrazí **Zapnout síť VPN** s tím, co dává: bezpečná spojení na bázi WireGuardu, přenos videa a telemetrie s nízkou latencí a provoz v libovolné síti.
2. Vyberte **Zapnout síť VPN**.

![Stránka Síť s kartou Zapnout síť VPN pro organizaci bez VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Stránka Síť před zapnutím VPN, se třemi výhodami a tlačítkem Zapnout síť VPN.*

Jakmile je VPN zapnutá, stránka ukazuje čtyři počítadla (**Zařízení celkem**, **Online**, **Drony**, **Pozemní stanice**) a tři záložky: **Zařízení**, **Přiřazení streamů** a **Nastavení**.

![Stránka Síť, záložka Zařízení se stavovými počítadly a tabulkou připojených zařízení](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Síť → Zařízení u velkého provozovatele: Zařízení celkem 51, Online 39, Drony 44, Pozemní stanice 7 a tabulka Připojená zařízení.*

## Připojení dronů do VPN

Drony nikdy nepotřebují ruční příkaz. Existují dva způsoby:

- **Při párování.** Pokud je VPN zapnutá dřív, než párujete, krok **Připojení VPN** v průvodci připojí dron. Viz [Přidání prvního dronu](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/).
- **Odeslat do dronu.** U dronů spárovaných dříve, než se VPN zapnula, vypíše karta **Odeslat do dronu** na záložce **Zařízení** každý dron, který není ve vaší síti. Vedle dronu vyberte **Připojit**, čímž mu pošlete nastavení VPN. Dron musí být online.

Pokud je dron už v jiné síti Tailscale, má odznak **Stávající VPN**. Tlačítko **Připojit** pak žádá potvrzení (**Zjištěno existující připojení VPN**) a tlačítko **Nahradit a připojit** ho přesune do sítě vaší organizace.

Dron se objeví v **Připojená zařízení** s typem **UAV** a svou adresou VPN a na stránce dronu se objeví tlačítko **Otevřít přes VPN**.

## Připojení pozemních stanic do VPN

Pozemní stanice se připojí jedním příkazem Tailscale z **Připojit zařízení**. Postupujte podle [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).

## Připojená zařízení

Tabulka obsahuje každé zařízení v síti:

| Sloupec | Zobrazuje |
| --- | --- |
| **Stav** | Online nebo offline ve VPN |
| **Zařízení** | Název a název hostitele |
| **Typ** | **UAV**, **GCS** nebo **Neznámý**. Neznámá zařízení mají tlačítko **Nakonfigurovat**. |
| **IP adresa** | Adresa zařízení ve VPN (`100.x.y.z`) |
| **Poslední přihlášení** | Kdy bylo zařízení naposledy vidět v síti |

Vyberte **Synchronizovat**, čímž seznam obnovíte z VPN serveru. Nabídka akcí každého řádku obsahuje:

- **Přejmenovat**: čitelný název, například „Terénní notebook – tým Sever“.
- **Změnit typ**: přepnutí mezi **UAV**, **GCS** a **Neznámý**. U dronu vyberete, který spárovaný dron to je.
- **Odebrat zařízení**: odebere zařízení ze sítě. U dronu Fleet Manager řekne, ať opustí VPN, a jeho přiřazení streamů se odstraní.

### Nakonfigurování neznámého zařízení

Nové pozemní stanice se zobrazí jako **Neznámý** a banner počítá zařízení, která je třeba nakonfigurovat. Vyberte **Nakonfigurovat** a odpovězte na **O jaký typ zařízení jde?**

- **Pozemní stanice (GCS):** počítač, na kterém běží QGroundControl, Mission Planner nebo podobný program. Bude přijímat video a telemetrii a bude dostupná pro přiřazení streamů.
- **Dron / UAV:** dron s UAVcast-Pro. Vyberte, který spárovaný dron to je, abyste mohli spravovat jeho streamování.

Vyberte **Pokračovat**, potom **Dokončit nastavení**.

## Záložka Nastavení

**Nebezpečná zóna → Smazat síť** trvale smaže síť VPN, všechna připojená zařízení, všechny ověřovací klíče a všechna přiřazení streamů. Zařízení z sítě vypadnou a každou pozemní stanici i každý dron byste museli připojit znovu.

Smazání sítě také vypne VPN pro organizaci a online drony dostanou pokyn sítě opustit. Stránka Síť pak znovu ukáže **Zapnout síť VPN**, který vytvoří novou, prázdnou síť. Samostatný přepínač pro vypnutí VPN neexistuje: k tomu slouží právě **Smazat síť**.

## Síťové požadavky

| Zařízení | Potřebuje odchozí spojení |
| --- | --- |
| Dron (připojení k Fleet Manageru) | HTTPS (TCP 443) na `fleet-manager.uavmatrix.com`, TCP 8883 pro MQTT přes TLS |
| Dron a pozemní stanice (VPN) | HTTPS (TCP 443) na `vpn-connect.uavmatrix.com`, plus UDP pro WireGuard. Tailscale používá ve výchozím nastavení UDP 41641. |

Většina mobilních a kancelářských sítí to povoluje. Pokud se zařízení připojí do VPN, ale nedosáhnou na sebe, viz [VPN je připojena, ale k dronu nelze dosáhnout](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/).

Když se dvě zařízení nemohou spojit přímo přes UDP, jejich provoz se přes servery DERP od Tailscale přenáší přes HTTPS (TCP 443). Zůstává šifrovaný end-to-end, ale přenos přes relé přidává zpoždění, proto povolte odchozí UDP, kde to jde.

Source: https://docs.uavmatrix.com/cs/fleet-manager/network/
