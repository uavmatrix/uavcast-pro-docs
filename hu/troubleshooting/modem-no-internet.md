# 4G-modem csatlakozik, de nincs internet a Raspberry Pi-n

> Az LTE-modem jelet és szolgáltatót mutat, de a drónnak nincs internete? Ellenőrizze a modem típusát, az APN-t, a SIM PIN-kódját és adatforgalmát, a hálózati prioritást és az alapértelmezett útvonalat.

A **Modem** oldal jelet, egy mobilszolgáltatót és esetleg IP-címet mutat, mégsem éri el a drón az internetet: a VPN nem csatlakozik, a licenc nem ellenőrizhető, és a videó és a telemetria sosem jut el a földi állomásra LTE-n keresztül.

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| Nincs csatlakoztatott modem | A Linux nem látja a modemet, vagy nincs áramellátása | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/#check-1) |
| HiLink-modemre utaló hiba, vagy nincs Csatlakozás gomb USB-s modemnél | Rossz modemtípus | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/#check-2) |
| A hálózatra regisztrált, de nincs IPv4-címe | Rossz APN, rossz PIN-kód, vagy nincs adat a SIM-kártyán | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/#check-3) |
| A modemnek van IP-címe, de az internet továbbra is Wi-Fi-n megy | A hálózati prioritás a Wi-Fi-t részesíti előnyben | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/#check-4) |
| Otthon működik, terepen nem (vagy fordítva) | Roaming, lefedettség, vagy a modem alhálózatával ütköző otthoni hálózat | [5. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/#check-5) |

![UAVcast-Pro Modem oldal a Hagyományos (PPP) kiválasztásával és a Nincs csatlakoztatott modem panellel](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Modem oldal Hagyományos (PPP) kiválasztásával, modem nélkül. Ha van csatlakoztatott modem, a jobb oldali kártya mutatja a jelminőséget, az állapotot, a szolgáltatót és az IPv4-adatokat.*

## 1. ellenőrzés: Észleli a rendszer a modemet?

Ha az oldalon ez áll: **Nincs csatlakoztatott modem**:

1. Ellenőrizze, hogy a modem tápjelző lámpája világít-e, és szorosan ül-e az USB-portban.
2. A modem több áramot is felvehet, mint amennyit a Raspberry Pi USB-portja ad. Figyelje a műszerfal **Tápellátás** sorát. Ha ez áll rajta: **A feszültség túl alacsony – használjon erősebb tápegységet**, akkor előbb a tápellátást javítsa: [Alulfeszültség és CPU-lassítás](https://docs.uavmatrix.com/hu/troubleshooting/undervoltage-and-throttling/).
3. A Pi-n futtassa az `lsusb` parancsot, hogy lássa a modemet, és az `mmcli -L` parancsot, hogy megtudja, észlelte-e a ModemManager. A HiLink-modem nem jelenik meg az `mmcli` alatt, helyette hálózati interfészként látszik az `ip addr` kimenetében.

A modem magától megjelenik az oldalon, amint a rendszer észleli.

## 2. ellenőrzés: Válassza a megfelelő modemtípust

Kétféle USB-modem létezik, és a **Modem típusa** beállításnak a sajátjához kell illeszkednie.

|  | **HiLink** | **Hagyományos (PPP)** |
| --- | --- | --- |
| Hogyan látja a Linux | Hálózati adapter (a modem egy kis router) | A ModemManager által kezelt modem |
| Ki csatlakozik | Maga a modem, automatikusan | Az UAVcast-Pro, a **Csatlakozás** és a **Lecsatlakozás** gombokkal |
| Huawei-példa | E3372**h** | E3372**s** |

Ha HiLink-modemhez a **Hagyományos (PPP)** típust választja, a naplóban ez áll: *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Módosítsa a **Modem típusa** beállítást, és a hiba megszűnik.

## 3. ellenőrzés: APN, PIN-kód és a SIM-kártya

A **Hagyományos (PPP)** modem esetén:

1. Először hagyja üresen a **Hozzáférési pontnév (opcionális)** mezőt. Az UAVcast-Pro ekkor kipróbálja a hálózat alapértelmezett APN-jét és a SIM-hez ismert APN-eket, és megjegyzi azt, amelyik működik (a naplóban: *Found a working … it will be used from now on*).
2. Ha ez nem működik, adja meg a szolgáltatója által a mobiladathoz megadott APN-t. Néhány szolgáltatónak a **Felhasználónév (opcionális)** és a **Jelszó (opcionális)** mezőre is szüksége van.
3. Ha a SIM-kártyán van PIN-kód, írja be a **PIN-kód (opcionális)** mezőbe, vagy tiltsa le a PIN-kódot úgy, hogy a SIM-kártyát telefonba teszi. A **Modem adatai** alatti **Feloldás szükséges** mező mutatja, hogy a SIM zárolt-e.
4. Tegye a SIM-kártyát telefonba, és ellenőrizze, hogy működik-e a mobiladat, és van-e még adat a csomagban.

A **HiLink**-modem esetén az APN a modem saját webes oldalán állítható, általában a `http://192.168.8.1` címen. Nyissa meg a Pi-ről, vagy dugja be a modemet egy laptopba.

> **Az UAVcast-Pro újrapróbálkozik**
>
> A Hagyományos (PPP) modem rendszerindításkor csatlakozik, és jelvesztés után magától újracsatlakozik. Ha a modem úgy csatlakozik, hogy nem kap címet, az UAVcast-Pro nyers IP-módra kapcsolja, és újra próbálkozik. A beállítások módosítása előtt várjon egy percet az indítás után.

## 4. ellenőrzés: A modem legyen az alapértelmezett útvonal

Ha a Pi Wi-Fi-n vagy Ethernet-en is csatlakozik, a forgalom a prioritást élvező interfészen megy ki, nem feltétlenül a modemen.

1. Nyissa meg a **Hálózatok** oldalt.
2. A **Hálózati prioritás** alatt repülés előtt válassza a **Modem elsőbbsége (kültéri mód)** lehetőséget. A **WiFi elsőbbsége (beltéri mód)** otthon spórolja a mobiladatot, de mindent Wi-Fi-n küld.
3. A **Hálózati interfészek** részben ellenőrizze, hogy a modem interfész **Alapértelmezett** jelölést kapott-e, és hogy az **Alapértelmezett átjáró** a modem interfészt mutatja-e (*via*).

![Hálózatok oldal Hálózati prioritás beállítással Automatikus (rendszer alapértelmezése) értékre, és az interfészek táblázatában a wlan0 alapértelmezettként](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Hálózatok oldal Automatikus (rendszer alapértelmezése) beállítással, a Wi-Fi (wlan0) az alapértelmezett útvonal. A modemen történő útvonalválasztáshoz itt válassza a Modem elsőbbsége (kültéri mód) lehetőséget.*

Teszteljen a Pi-ről, csak a modemen keresztül:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Hagyományos (PPP) modem (az interfész neve eltérhet)
ip route                     # az első "default via" sor a használt útvonal
```

## 5. ellenőrzés: Csak a terepen jelentkező problémák

- **Roaming**: a külföldön használt SIM-hez lehet, hogy a szolgáltatónak kell bekapcsolnia a roamingot. Ellenőrizze olyan telefonon, amelyben ugyanez a SIM van.
- **Lefedettség**: nézze meg a **Jelminőség** és a **Technológia** értékét. Néhány IoT SIM-kártya csak bizonyos sávokon vagy technológiákon működik.
- **Alhálózati ütközés**: a HiLink-modemek `192.168.8.x` címeket osztanak ki. Ha az otthoni vagy irodai hálózat is a `192.168.8.0/24` alhálózatot használja, az útvonalválasztás elromlik. Módosítsa a helyi hálózat vagy a modem alhálózatát.

## Még mindig nincs internet?

[Töltse le a naplókat](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/) úgy, hogy a **Modemkezelő** legyen kiválasztva, mellékelje az `mmcli -m 0` és az `ip route` kimenetét, és küldje el a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre a modem típusával és a szolgáltatóval együtt.

Kapcsolódó: [Mobilmodem](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/cellular-modem/) · [Hálózatok](https://docs.uavmatrix.com/hu/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/modem-no-internet/
