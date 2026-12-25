# Dinamikus DNS

> Tartsa a hosztnevet a drón aktuális nyilvános IP-címére mutatva az UAVcast-Pro Dinamikus DNS funkciójával (No-IP, DynDNS, DuckDNS vagy általános URL), és tudja meg, mikor jobb a VPN.

A dinamikus DNS egy hosztnevet, például `mydrone.ddns.net`, mindig a drón aktuális nyilvános IP-címére mutat. Az UAVcast-Pro 5 percenként ellenőrzi a nyilvános IP-címet, és ha megváltozik, frissíti a DNS-szolgáltatót. Nyissa meg az oldalsávon a **Dinamikus DNS** oldalt.

> **A legtöbb mobilkapcsolathoz inkább VPN kell**
>
> A dinamikus DNS csak akkor segít, ha a drón nyilvános IP-címe fogadni tud bejövő kapcsolatokat. A legtöbb mobilszolgáltató operátori szintű NAT (CGNAT) mögé teszi a SIM-kártyákat, így a nyilvános IP a szolgáltatóé, nem a drónoé. Használjon [VPN-t](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/), kivéve ha a SIM-kártyájának van nyilvános IP-címe („statikus” vagy „M2M” néven).

A dinamikus DNS nem változtatja meg, hová küldi az UAVcast-Pro a telemetriát és a videót: azok mindig a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon megadott IP-címekre mennek. Arra szolgál, hogy kívülről elérje a drón webes felületét vagy az SSH-t.

## Beállítás

1. Hozzon létre egy hosztnevet a DNS-szolgáltatójánál (No-IP, DynDNS vagy DuckDNS).
2. Az UAVcast-Pro szoftverben nyissa meg a **Dinamikus DNS** oldalt. Állítsa a **Dinamikus DNS engedélyezése?** mezőt **Igen** értékre.
3. Válassza ki a **DNS-rendszer** értékét.
4. Adja meg a DNS-fiókja felhasználónevét (a mező címkéje **Dinamikus DNS-konfiguráció**), a **Jelszó** mezőt, és az **Alias** mezőbe a hosztnevet. DuckDNS esetén a tokent írja a felhasználónév mezőbe, a **Jelszó** mezőbe pedig bármit (az űrlap megköveteli, a DuckDNS figyelmen kívül hagyja). A mezők elhagyáskor mentődnek.
5. Válassza a **Csatlakozás** gombot a frissítő elindításához. Azonnal elküldi az aktuális IP-címet, majd 5 percenként ellenőrzi. A **Lecsatlakozás** leállítja.

![Dinamikus DNS-kezelő, a Dinamikus DNS engedélyezése? értéke Nem, üres felhasználónév-, jelszó- és aliasmezőkkel, a DNS-rendszer értéke noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Dinamikus DNS-kezelő engedélyezés előtt.*

## Beállítások áttekintése

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Dinamikus DNS engedélyezése?** | **Nem** | **Igen**, **Nem** |  |
| **DNS-rendszer** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **általános** |  |
| **DNS URL** | üres | frissítési URL | Csak az **általános** beállításnál. A szolgáltató DynDNS-kompatibilis frissítési URL-je. |
| **Dinamikus DNS-konfiguráció** (felhasználónév) | üres |  | A DNS-fiók felhasználóneve, DuckDNS esetén a token. A felület ezt a mezőt furcsán címkézi; ez a felhasználónév. |
| **Jelszó** | üres |  | A DNS-fiók jelszava. Az űrlap megköveteli, DuckDNS esetén figyelmen kívül marad. |
| **Alias** | üres | hosztnév | A frissítendő hosztnév, például `mydrone.ddns.net`. |
| Frissítési időköz | 5 perc | rögzített |  |

A [Irányítópult](https://docs.uavmatrix.com/hu/uavcast-pro/dashboard/) **Dinamikus DNS** sora mutatja, fut-e a frissítő. A **Műveleti naplók** mutatja minden frissítést és a szolgáltató válaszát.

Source: https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/dynamic-dns/
