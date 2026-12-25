# VPN

> Helyezze a drónt és a földi állomást ugyanarra a privát hálózatra a Fleet Manager VPN-nel, vagy a saját Tailscale vagy ZeroTier hálózatával, hogy a telemetria és a videó működjön 4G/LTE-n.

4G/LTE-n a drón olyan címet kap a mobilszolgáltatótól, amelyet a földi állomás nem ér el. A VPN ezt oldja meg: a drón és a földi állomás ugyanahhoz a privát hálózathoz csatlakozik, és rögzített címeket kap rajta, bárhol is vannak, és bármilyen hálózatot használnak. Nyissa meg az oldalsávon a **Virtuális magánhálózat** oldalt.

A leggyorsabb módja a **Fleet Manager VPN**, amely az UAVcast-Pro licencével jár. Ha már saját Tailscale tailnetje vagy ZeroTier-hálózata van, az UAVcast-Pro ahhoz is csatlakozhat.

![Virtuális magánhálózat oldal, engedélyezett VPN-nel, kiválasztott Tailscale-lel, a Fleet Manager fülön, és a VPN-információ részen a Nincs csatlakozva állapottal](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuális magánhálózat a Tailscale kiválasztásával egy olyan drónon, amely még nincs párosítva vagy bejelentkezve.*

## Melyiket válassza?

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Fiók | A Fleet Manager szervezete (a licenccel együtt jár) | Saját Tailscale-fiók | Saját ZeroTier-hálózat (saját kezelésű) |
| Beállítás a drónon | Egy kattintás a párosítás közben vagy után | Bejelentkezés böngészőben nyitott hivatkozással vagy hitelesítési kulccsal | Illessze be a hálózatazonosítót |
| Földi állomások | A Fleet Manager **Hálózat** oldaláról csatlakoztatva, az adatfolyamokat adatfolyam-kötésekkel állítva be | Csatlakozzon a saját tailnetjéhez | Csatlakozzon a saját hálózatához |
| Legjobb ehhez | A legtöbb üzemeltető és minden flotta | Csapatok, amelyek már Tailscale-t használnak | Csapatok, amelyek már ZeroTier-t használnak |

A drón ezen az oldalon keresztül egyszerre csak egy VPN-hez csatlakozhat.

> **Az UAVnet megszűnik**
>
> Az UAVnet, az UAVmatrix üzemeltetett ZeroTier-vezérlője a uavnet.uavmatrix.com címen, megszűnik, a Fleet Manager javára. Ha a drónjai UAVnet-hálózatot használnak, helyezze át őket a Fleet Manager VPN-re. Az oldalon lévő **UAVNet-vezérlő megnyitása** gomb az UAVnetet nyitja meg.

## Fleet Manager VPN

A Fleet Manager VPN a szervezete privát hálózata, amelyet a Fleet Manager futtat a Tailscale kliensen. Nincs szüksége Tailscale-fiókra.

1. A Fleet Managerben nyissa meg a **Hálózat** oldalt, és ha még nincs bekapcsolva, válassza a **VPN-hálózat engedélyezése** lehetőséget. Lásd: [Hálózat és VPN](https://docs.uavmatrix.com/hu/fleet-manager/network/).
2. [Párosítsa a drónt](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/), és a párosítóvarázslóban hagyja bejelölve a **VPN engedélyezése ennél az UAV-nál** lehetőséget. Egy már párosított drón a jelen oldal **Fleet Manager** fülén keresztül csatlakozik (lásd alább), vagy a Fleet Manager **Hálózat** oldalának **Küldés a drónra** gombjával.
3. Minden földi állomást a Fleet Manager **Hálózat** oldaláról csatlakoztasson a hálózatra: [Földi állomás csatlakoztatása](https://docs.uavmatrix.com/hu/fleet-manager/connect-gcs/).
4. Küldje ide az adatfolyamokat egy [adatfolyam-kötéssel](https://docs.uavmatrix.com/hu/fleet-manager/network/stream-bindings/). A Fleet Manager a célt maga adja hozzá a drón [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalához.

A 4G-n történő, lépésenkénti repülési beállítás a [Repülés látótávolságon kívül 4G-n](https://docs.uavmatrix.com/hu/guides/bvlos-4g/) oldalon található.

## Tailscale

Ezt a saját tailnetjéhez használja, vagy egy már párosított drónon a Fleet Manager VPN-hez. Az UAVcast-Pro telepíti a Tailscale-t. A három fül egyikén válassza ki, hogyan jelentkezzen be a drón.

**Webes bejelentkezés**

1. Állítsa a **VPN engedélyezése** mezőt **Igen** értékre, a **Szolgáltatások** mezőben pedig válassza a **Tailscale** lehetőséget.
2. A **Webes bejelentkezés** fülön kattintson a **Bejelentkezési URL létrehozása** gombra, majd az **Eszköz hitelesítése** gombra.
3. Jelentkezzen be a Tailscale-be az új lapon, és hagyja jóvá az eszközt.
4. Az UAVcast-Pro szoftverben az állapot **Csatlakozva** lesz, és megjeleníti az **IPv4-címet**, a **Gépnevet** és a **Tailnetet**.

**Hitelesítési kulcs**

1. A [Tailscale felügyeleti konzolban](https://login.tailscale.com/admin/settings/keys) hozzon létre egy hitelesítési kulcsot. Legyen előre jóváhagyott, és legyen újrahasználható, ha több drónt állít be.
2. Az UAVcast-Pro szoftverben válassza a **Tailscale** lehetőséget, nyissa meg a **Hitelesítési kulcs** részt, illessze be a kulcsot (`tskey-auth-…`), és ha szeretné, állítsa be a **Gépnév (opcionális)** mezőt.
3. Válassza a **Csatlakozás hitelesítési kulccsal** gombot.

Ezt használja olyan drónokhoz, amelyekhez nincs kéznél böngésző, vagy ha sok drónt ugyanúgy állít be.

**Fleet Manager**

Ha a drón [párosítva van a Fleet Managerrel](https://docs.uavmatrix.com/hu/uavcast-pro/fleet-pairing/), és a szervezetében a VPN engedélyezve van, válassza a **Csatlakozás a Fleet Manager VPN-hez** gombot. A csatlakozás akár 30 másodpercig is tarthat. Az állapot ezután **Csatlakoztatva a Fleet Managerhez** lesz.

Még nincs párosítva? A fül a **Nincs párosítva a Fleet Managerrel** üzenetet mutatja, és az **Ugrás a Fleet Manager párosításához** hivatkozást.

Telepítse a Tailscale-t a földi állomáson, jelentkezzen be ugyanabba a tailnetbe, és a Tailscale IP-címét (`100.x.y.z`) adja meg célként a Földi állomások oldalon.

Ha csatlakozott, az **Interfész kikapcsolása** gomb kikapcsolja a Tailscale-interfészt kijelentkezés nélkül, az **Interfész bekapcsolása** visszakapcsolja, a **Kijelentkezés** pedig eltávolítja az eszközt a tailnetből.

> **A Fleet Manager VPN lecseréli a saját Tailscale-bejelentkezését**
>
> A Fleet Manager VPN a Tailscale-en fut, a Fleet Manager saját bejelentkezési szerverével. A csatlakozás kijelentkezteti a drónt a saját tailnetjéből. Ha az SSH-munkamenete ezen a tailneten fut, az megszakad. Ezt a helyi hálózatról végezze.

## ZeroTier

Ezt használja, ha saját ZeroTier-hálózatot üzemeltet, például a ZeroTier Centralban vagy a saját vezérlőjén.

### A drón csatlakoztatása

1. Az UAVcast-Pro szoftverben nyissa meg a **Virtuális magánhálózat** oldalt.
2. Állítsa a **VPN engedélyezése** mezőt **Igen** értékre.
3. A **Szolgáltatások** mezőben válassza a **ZeroTier** lehetőséget.
4. Illessze be a 16 karakteres hálózatazonosítót a **Hálózatazonosító** mezőbe, és válassza a **Csatlakozás a hálózathoz** gombot.
5. Ha a hálózat privát, engedélyezze a drónt a ZeroTier-vezérlőjében. A **ZeroTier-hálózat** panel ekkor a **Csatlakozva** állapotot és az **Eszköz IP-címe** értéket mutatja.

A **HOZZÁFÉRÉS MEGTAGADVA** azt jelenti, hogy a tag még nincs engedélyezve.

### A földi állomás csatlakoztatása

1. Telepítse a [ZeroTier One](https://www.zerotier.com/download/) alkalmazást a földi állomás számítógépén.
2. Csatlakozzon ugyanahhoz a hálózatazonosítóhoz: Windowson és macOS-en a ZeroTier tálcaikonjáról vagy menüsoros ikonjáról (**Join New Network**); Linuxon a `sudo zerotier-cli join <network-id>` paranccsal.
3. Engedélyezze a vezérlőben, és jegyezze fel a kapott IP-címet.

A [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon állítsa a **Cél IP-címe vagy gépneve** mezőt a földi állomás **ZeroTier** IP-címére. A telemetria és a videó most a VPN-en megy.

> **Váltás Wi-Fi és 4G között**
>
> A ZeroTier és a Tailscale a legjobb elérhető hálózatot követi. A helyszínen Wi-Fi-n indíthat, és ha a Wi-Fi kiesik a hatótávolságból, a kapcsolat átvált a modemre, anélkül hogy bármelyik cím változna.

## Beállítások áttekintése

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **VPN engedélyezése** | **Nem** | **Igen**, **Nem** |  |
| **Szolgáltatások** | **ZeroTier** | **ZeroTier**, **Tailscale** | A VPN engedélyezéséig letiltva. |
| **Hálózatazonosító** (ZeroTier) | üres | 16 karakteres ZeroTier-hálózatazonosító | A saját ZeroTier-vezérlőjéből. |
| **Hitelesítési kulcs** (Tailscale) | üres | `tskey-auth-…` |  |
| **Gépnév (opcionális)** (Tailscale) | rendszer gépneve | szöveg | A Tailscale felügyeleti konzolban megjelenő név. |

## Hibaelhárítás

| Tünet | Ellenőrzés |
| --- | --- |
| A ZeroTier a **HOZZÁFÉRÉS MEGTAGADVA** állapotot mutatja | Engedélyezze a tagot a saját ZeroTier-vezérlőjében. |
| Csatlakozva, de nincs telemetria a földi állomáson | A cél még a LAN IP-címet használja. Használja a földi állomás VPN-címét, és engedélyezze az UDP 14550 és 5600 portot a tűzfalán. |
| *Nincs elérhető VPN-információ* | A VPN ki van kapcsolva, vagy a szolgáltatás nem fut. Ellenőrizze a **VPN engedélyezése** mezőt és a **Műveleti naplókat**. |
| A Tailscale webes bejelentkezése *Nincs hitelesítési URL* üzenetet mutat | Használja helyette a **Hitelesítési kulcs** fület. |

Az interfészek a [Hálózatok](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/networks/) oldalon jelennek meg `zt…` (ZeroTier) vagy `tailscale0` néven, **VPN** jelöléssel.

Még mindig elakadt? Lásd: [A VPN csatlakozik, de a drón nem érhető el](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/
