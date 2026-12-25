# Mobilmodem (4G/LTE)

> HiLink vagy hagyományos 4G/LTE USB-modem csatlakoztatása az UAVcast-Pro szoftverhez: APN automatikus felismerése, SIM PIN-kód, automatikus újracsatlakozás és a modem jelének adatai a mobilhálózaton való repüléshez.

A 4G/LTE-modem internet-hozzáférést ad a drónnak mindenhol, ahol van mobilhálózati lefedettség, így a telemetria és a videó a Wi-Fi hatótávolságán kívül is eljut a földi állomásig. Az UAVcast-Pro támogatja a **HiLink** modemeket, amelyek maguktól csatlakoznak, és a **Hagyományos (PPP)** modemeket, amelyeket az UAVcast-Pro a ModemManageren keresztül csatlakoztat. Hagyományos modemnél megkeresi az APN-t, indításkor csatlakozik, és kiesés után újra kapcsolódik. Nyissa meg az oldalsávon a **Modem** oldalt.

![Modem oldal a Hagyományos (PPP) kiválasztásával, az APN az Automatikus értéken, és a Nincs csatlakoztatott modem panellel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modem oldal Hagyományos (PPP) kiválasztásával és az APN Automatikus értéken hagyásával, modem csatlakoztatása előtt.*

## Melyik típusú a modemem?

|  | HiLink | Hagyományos (PPP) |
| --- | --- | --- |
| Hogyan jelenik meg | Hálózati kártyaként (`usb0` vagy `eth1`). A modem saját útválasztót és webes oldalt futtat, gyakran a `192.168.8.1` címen. | A ModemManager által kezelt modemeszköz. A kapcsolat általában `ppp0` vagy `wwan0` néven látszik. |
| Ki csatlakozik | Maga a modem. | Az UAVcast-Pro, a ModemManageren és a NetworkManageren keresztül. |
| Beállítások az UAVcast-Pro szoftverben | Nincs. Szükség esetén az APN-t a modem saját webes oldalán állítsa be. | APN (opcionális), felhasználónév, jelszó, PIN-kód. |
| Példák | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Nem biztos benne? Dugja be, és futtassa a `mmcli -L` parancsot a drónon. Ha a ModemManager listázza, válassza a **Hagyományos (PPP)** lehetőséget. Ha nem, de új hálózati interfész jelenik meg a **Hálózatok** oldalon, akkor HiLink modemről van szó.

## Hagyományos modem beállítása

1. Helyezzen be egy adatcsomagos SIM-kártyát, és dugja be a modemet a társszámítógépbe.
2. Nyissa meg a **Modem** oldalt. Állítsa a **Modem engedélyezése** mezőt **Igen** értékre, a **Modem típusa** mezőt pedig **Hagyományos (PPP)** értékre.
3. Hagyja üresen a **Hozzáférési pontnév (opcionális)** mezőt. Az UAVcast-Pro maga felismeri.
4. Adja meg a **PIN-kód (opcionális)** mezőben a PIN-kódot, ha a SIM-kártya kéri.
5. Várjon 30–90 másodpercet. Csatlakozás után a **Modem adatai** részen látszik a szolgáltató, a technológia és az **IPv4-adatok**.

A csatlakoztatott modem automatikusan kapcsolódik. Ha a **Lecsatlakozás** gombra kattint, a modem lecsatlakozva marad, amíg újra nem csatlakoztatja, újraindítás után is.

### Az automatikus APN működése

Ha az APN-mező üres, az UAVcast-Pro ebben a sorrendben próbálkozik:

1. az utoljára működő APN ennél a SIM-kártya szolgáltatójánál,
2. a hálózat alapértelmezett APN-je (üres APN),
3. az APN, amellyel a modem LTE-re csatlakozott,
4. a szolgáltató internetes APN-jei a mobilszélessávú-szolgáltatók adatbázisából.

Az első olyan APN, amelyen a modem internetcímet kap, az adott szolgáltatónál megmarad. Ha másik szolgáltató SIM-kártyáját helyezi be, a felismerés újra lefut. Ha a szolgáltatónál speciális APN kell (privát APN, M2M vagy vállalati SIM-kártyák), írja be. Ha beírt APN van, csak azt próbálja ki.

## HiLink modem beállítása

1. Dugja be a modemet. Várjon, amíg a LED folyamatos kapcsolatot jelez.
2. A **Modem** oldalon állítsa a **Modem engedélyezése** mezőt **Igen** értékre, a **Modem típusa** mezőt pedig **HiLink** értékre.
3. Ellenőrizze a **HiLink modem adatai** részt: itt látnia kell az **Interfész** értékét és egy **IP-címet**.

A HiLink modemek maguktól csatlakoznak, kiválasztják a hálózatot és maguktól újracsatlakoznak, ezért nincs csatlakozás gomb. Az APN-t, a PIN-kódot vagy a hálózati módot a modem saját webes oldalán változtassa meg (a drón hálózatán keresztül érheti el, gyakran a `http://192.168.8.1` címen).

## Beállítások áttekintése

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Modem engedélyezése** | **Igen** | **Igen**, **Nem** |  |
| **Modem típusa** | **Hagyományos (PPP)** | **HiLink**, **Hagyományos (PPP)** |  |
| **Hozzáférési pontnév (opcionális)** | üres (**Automatikus**) | APN a szolgáltatótól | Csak hagyományos modemnél. |
| **Felhasználónév (opcionális)** / **Jelszó (opcionális)** | üres |  | Csak hagyományos modemnél. A legtöbb szolgáltatónak egyikre sincs szüksége. |
| **PIN-kód (opcionális)** | üres | SIM-PIN-kód | Csak hagyományos modemnél. Ha a SIM-kártyának nincs PIN-kódja, hagyja üresen. |

## Modemadatok

Hagyományos modemnél a **Modem adatai** részen látszik a **Jelminőség**, a **Technológia** (LTE, UMTS …), a **Feloldás szükséges**, az **Állapot**, a **Gyártó**, az **IMEI**, a hálózat (**Szolgáltató**, **Kód**, **Regisztráció**), az **IPv4-adatok** (**IP-cím**, **Átjáró**, **DNS**, **MTU**) és a **Kapcsolat tulajdonságai** (**APN**, **IP-típus**, **Roaming**).

Az irányítópult **Mobilhálózat** sora ugyanazt a jelerősség-összefoglalót mutatja.

## Mobilhálózaton való repülés előtt

- A [Hálózatok](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/networks/) oldalon válassza a **Modem elsőbbsége (kültéri mód)** lehetőséget, hogy a forgalom a modemen maradjon, ha a Wi-Fi a felszálláskor még hatótávolságon belül van.
- Használjon [VPN-t](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/vpn/): a mobilszolgáltatók nem adnak a drónnak olyan címet, amelyet a földi állomás elérhetne.
- Kapcsolja be a GCS failsafe-et a repülésvezérlőn.
- Ellenőrizze a jelet magasságban is: a mobilhálózati lefedettséget a földre tervezik, és emelkedés közben a jel változik.

## Hibaelhárítás

| Tünet | Ellenőrzés |
| --- | --- |
| *Nincs csatlakoztatott modem* | A modem nincs felismerve. Ellenőrizze az USB-csatlakozást és a modem tápjelző LED-jét. Ha a Pi újraindul, amikor a modem csatlakozik, használjon tápellátású USB-hubot. |
| A **Feloldás szükséges** mezőben *zárolva* látszik | Adja meg a SIM PIN-kódot, vagy tiltsa le a PIN-kódot egy telefonban. |
| Regisztrált, de nincs IP-cím | Hibás APN. Írja be a szolgáltató APN-jét az automatikus helyett. |
| Csatlakozik, majd terhelés alatt megszakad | Általában a tápellátás. Ellenőrizze az irányítópult **Tápellátás** sorát. |

A **Műveleti naplók** mutatja minden APN-próbálkozást és azt, hogy miért bukott meg. További segítségért lásd: [A modem csatlakozik, de nincs internet](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/
