# VPN

> Umiestnite dron aj pozemnú stanicu do jednej súkromnej siete pomocou vlastnej siete Tailscale alebo ZeroTier, aby telemetria a video fungovali cez 4G/LTE.

Cez 4G/LTE dostane dron od mobilného operátora adresu, ktorú pozemná stanica nedosiahne. VPN to vyrieši: dron aj pozemná stanica sa pripoja do tej istej súkromnej siete a dostanú na nej pevné adresy, nech sú kdekoľvek a nech používajú akúkoľvek sieť. Na bočnom paneli otvorte **Virtuálna privátna sieť**.

UAVcast-Pro pripojí dron k vašej vlastnej sieti **Tailscale** (tailnet) alebo **ZeroTier**. Vyberte si tú, ktorú už používate, alebo tú, ktorú je pre váš tím najjednoduchšie nastaviť.

![Stránka Virtuálna privátna sieť so zapnutou VPN, vybratým Tailscale a informáciami o VPN s hodnotou Nepripojené](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuálna privátna sieť s vybratým Tailscale na drone, ktorý ešte nie je prihlásený.*

> **Vlastnú VPN Fleet Manager už nespúšťa**
>
> Fleet Manager zobrazuje vaše drony na živej mape a ovláda ich cez vlastné šifrované spojenie každého dronu, bez akejkoľvek VPN na nastavovanie. VPN na tejto stránke slúži iba na posielanie telemetrie a videa priamo do pozemnej stanice, ako je QGroundControl alebo Mission Planner. Ak chcete spárovaný dron lietať z pozemnej stanice, pozrite si [Pripojenie pozemnej stanice k Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/).

## Ktorú by som mal použiť?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Účet | Váš vlastný účet Tailscale | Vaša vlastná sieť ZeroTier (spravovaná sami) |
| Nastavenie na drone | Prihlásenie cez odkaz v prehliadači alebo autentifikačným kľúčom | Vložte ID siete |
| Pozemné stanice | Pripojte sa k svojmu tailnetu | Pripojte sa k svojej sieti |
| Najlepšie pre | Tímy, ktoré už používajú Tailscale | Tímy, ktoré už používajú ZeroTier |

Cez túto stránku môže byť dron naraz na jednej VPN.

> **UAVnet sa ukončuje**
>
> Služba UAVnet, hostiteľský ovládač ZeroTier od UAVmatrix na adrese uavnet.uavmatrix.com, sa ukončuje. Ak vaše drony používajú sieť UAVnet, presuňte ich na vlastnú sieť Tailscale alebo ZeroTier. Tlačidlo **Otvoriť ovládač UAVNet** na tejto stránke otvorí UAVnet.

## Tailscale

UAVcast-Pro nainštaluje Tailscale. Spôsob prihlásenia dronu vyberte na jednej z dvoch záložiek.

**Webové prihlásenie**

1. Nastavte **Zapnúť VPN** na **Áno** a v **Službách** vyberte **Tailscale**.
2. V časti **Webové prihlásenie** vyberte **Vygenerovať prihlasovací odkaz** a potom **Overiť toto zariadenie**.
3. Prihláste sa do Tailscale v novej karte a schváľte zariadenie.
4. Späť v UAVcast-Pro sa stav zmení na **Pripojené** a zobrazí **Adresu IPv4**, **Názov hostiteľa** a **Tailnet**.

**Autentifikačný kľúč**

1. V [konzole pre správcov Tailscale](https://login.tailscale.com/admin/settings/keys) vygenerujte autentifikačný kľúč. Nastavte ho ako vopred schválený; ak nastavujete viac dronov, nastavte ho ako opakovane použiteľný.
2. V UAVcast-Pro vyberte **Tailscale**, do poľa **Autentifikačný kľúč** vložte kľúč (`tskey-auth-…`) a podľa potreby nastavte **Názov hostiteľa (voliteľné)**.
3. Vyberte **Pripojiť pomocou autentifikačného kľúča**.

Použite to pri dronoch, na ktorých nemáte prehliadač po ruke, alebo keď nastavujete viac dronov rovnakým spôsobom.

Tailscale nainštalujte na pozemnú stanicu, prihláste sa do rovnakej siete tailnet a jej adresu Tailscale (`100.x.y.z`) použite ako cieľ na stránke Ground Control Stations.

Po pripojení **Vypnúť rozhranie** vypne rozhranie Tailscale bez odhlásenia, **Zapnúť rozhranie** ho znova zapne a **Odhlásiť sa** odstráni zariadenie zo siete tailnet.

## ZeroTier

Použite to, ak prevádzkujete vlastnú sieť ZeroTier, napríklad v ZeroTier Central alebo na vlastnom ovládači.

### Pripojenie dronu

1. V UAVcast-Pro otvorte **Virtuálna privátna sieť**.
2. Nastavte **Zapnúť VPN** na **Áno**.
3. V **Službách** vyberte **ZeroTier**.
4. Do poľa **ID siete** vložte 16-znakové ID siete a vyberte **Pripojiť sa k sieti**.
5. Ak je sieť súkromná, autorizujte dron vo svojom ovládači ZeroTier. Panel **Sieť ZeroTier** potom zobrazí **Pripojené** a **IP adresu zariadenia**.

**ACCESS_DENIED** znamená, že člen ešte nie je autorizovaný.

### Pripojenie pozemnej stanice

1. Nainštalujte [ZeroTier One](https://www.zerotier.com/download/) na počítač pozemnej stanice.
2. Pripojte sa k rovnakému ID siete: na Windows a macOS cez ikonu ZeroTier v systémovej lište alebo lište s ponukami (**Join New Network**); na Linuxe príkazom `sudo zerotier-cli join <network-id>`.
3. Autorizujte ju vo svojom ovládači a zapíšte si IP adresu, ktorú dostane.

Na stránke [Ground Control Stations](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) nastavte **Cieľová IP adresa alebo hostiteľ** na IP adresu pozemnej stanice v **ZeroTier**. Telemetria a video teraz idú cez VPN.

> **Prepínanie medzi Wi-Fi a 4G**
>
> ZeroTier a Tailscale používajú najlepšiu dostupnú sieť. Môžete začať na Wi-Fi na letisku a spojenie sa prepne na modem, keď Wi-Fi stratí dosah, bez zmeny akejkoľvek adresy.

## Prehľad nastavení

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnúť VPN** | **Nie** | **Áno**, **Nie** |  |
| **Služby** | **ZeroTier** | **ZeroTier**, **Tailscale** | Vypnuté, kým nie je zapnutá VPN. |
| **ID siete** (ZeroTier) | prázdne | 16-znakové ID siete ZeroTier | Z vášho vlastného ovládača ZeroTier. |
| **Autentifikačný kľúč** (Tailscale) | prázdne | `tskey-auth-…` |  |
| **Názov hostiteľa (voliteľné)** (Tailscale) | názov hostiteľa systému | text | Názov zobrazený v administračnej konzole Tailscale. |

## Riešenie problémov

| Príznak | Čo skontrolovať |
| --- | --- |
| ZeroTier zobrazuje **ACCESS_DENIED** | Autorizujte člena vo svojom ovládači ZeroTier. |
| Pripojené, ale na pozemnej stanici nie je telemetria | Cieľ stále používa adresu LAN. Použite VPN IP adresu pozemnej stanice a v jej firewalle povoľte UDP porty 14550 a 5600. |
| *Nie sú dostupné informácie o VPN* | VPN je vypnutá alebo služba nebeží. Skontrolujte **Zapnúť VPN** a **Záznamy akcií**. |
| Webové prihlásenie Tailscale zobrazuje *No Authentication URL* | Použite záložku **Autentifikačný kľúč**. |

Rozhrania sa zobrazujú na stránke [Siete](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/networks/) ako `zt…` (ZeroTier) alebo `tailscale0`, označené **VPN**.

Stále máte problém? Pozrite si [VPN je pripojená, ale k dronu sa nedá dostať](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/
