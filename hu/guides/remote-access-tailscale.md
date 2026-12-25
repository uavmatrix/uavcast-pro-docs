# Távoli elérés a Tailscale-lel

> Elérés a drónhoz LTE-n a Tailscale és az UAVcast-Pro segítségével, porttovábbítás nélkül: bejelentkezés URL-lel vagy hitelesítési kulccsal, a laptop mint GCS hozzáadása, a kulcs lejáratának leállítása.

A Tailscale egy WireGuard-alapú VPN. Ha a csapata már használja, ez a leggyorsabb módja annak, hogy 4G-n elérje a drónt: a drón és a laptopja ugyanahhoz a tailnethez csatlakozik, és a `100.x.y.z` címükön kommunikálnak egymással.

Nincs tailnetje? A Fleet Manager VPN, amely a licencében benne van, Tailscale-fiók nélkül ugyanezt nyújtja: lásd [Repülés látótávolságon túl 4G-n](https://docs.uavmatrix.com/hu/guides/bvlos-4g/) és [Flotta bevezetése a Fleet Managerrel](https://docs.uavmatrix.com/hu/guides/fleet-onboarding/).

**Amire szüksége lesz:** az UAVcast-Pro internet-hozzáféréssel a drónon (Wi-Fi vagy modem), egy Tailscale-fiók és a Tailscale-kliens a laptopján.

## 1. A drón bejelentkeztetése a Tailscale-be

1. Az UAVcast-Pro szoftverben nyissa meg a **Virtuális magánhálózat** menüt.

2. Állítsa a **VPN engedélyezése** beállítást **Igen** értékre, a **Szolgáltatások** mezőt pedig **Tailscale** értékre.

3. Válassza ki a bejelentkezés módját:

   - **Webes bejelentkezés**: nyomja meg a **Bejelentkezési URL létrehozása** gombot, majd az **Eszköz hitelesítése** gombot, és a megnyíló oldalon jelentkezzen be a Tailscale-fiókjával.
   - **Hitelesítési kulcs**: hozzon létre egy hitelesítési kulcsot a Tailscale-adminfelületen, illessze be a **Hitelesítési kulcs** mezőbe, opcionálisan adja meg a **Gépnév (opcionális)** mezőt, és nyomja meg a **Csatlakozás hitelesítési kulccsal** gombot. Ezt akkor használja, ha mások számára állít be drónokat, vagy többet egyszerre.

4. Várja meg a **Csatlakozva** állapotot. Jegyezze fel az **IPv4-cím** értéket (100.x.y.z).

![Virtuális magánhálózat oldal: VPN engedélyezése Igen, Szolgáltatások Tailscale, a Fleet Manager, Webes bejelentkezés és Hitelesítési kulcs fülek, valamint a VPN-adatok Nincs csatlakozva állapotban](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuális magánhálózat, a Szolgáltatások mezőben Tailscale-lel, mielőtt a drón bejelentkezne (Nincs csatlakozva). Bejelentkezés után a VPN-adatok mutatják a kapcsolat részleteit.*

> **Kapcsolja ki a kulcsok lejáratát a drónoknál**
>
> A Tailscale eszközkulcsai lejárnak, és a lejárt kulccsal rendelkező drón addig kiesik a tailnetből, amíg valaki újra be nem jelentkezteti. A **Lejár** mező mutatja, hogy mikor. A Tailscale-adminfelületen kapcsolja ki a kulcsok lejáratát azoknál a drónoknál, amelyeket telepít.

## 2. A laptop ugyanarra a tailnetre kötése

Telepítse a Tailscale-t a laptopra, és jelentkezzen be ugyanazzal a fiókkal vagy tailnettel. Futtassa a `tailscale status` parancsot: a drónnak szerepelnie kell a listában. Ezután:

```bash
ping <drone tailscale ip>
```

Nyissa meg a drón webes felületét a `http://<drone tailscale ip>/` címen.

## 3. Telemetria és videó küldése a laptopra

1. Az UAVcast-Pro szoftverben lépjen a **Földi állomások** menübe, és nyomja meg a **Cél hozzáadása** gombot.
2. A **Cél IP-címe vagy gépneve** mezőbe írja be a **laptop** Tailscale IPv4-címét (futtassa a `tailscale ip -4` parancsot a laptopon).
3. Kapcsolja be a **Telemetria engedélyezése** és a **Videó engedélyezése** beállítást.
4. Engedélyezze a bejövő UDP 14550 és 5600 forgalmat a laptop tűzfalán. A Windows gyakran nyilvános hálózatként kezeli a Tailscale-adaptert.

Nyissa meg a QGroundControlt vagy a Mission Plannert. A telemetria az UDP 14550-en, a videó az UDP 5600-on érkezik.

## 4. A kapcsolat minőségének ellenőrzése

A **Virtuális magánhálózat** oldal **Relé** mezője mutatja, hogy az adatforgalom áthalad-e egy Tailscale-reléen. A relén át futó útvonal működik, de késleltetést ad. Egyes mobilszolgáltatók nem engedélyezik a közvetlen kapcsolatokat, ezért azon a szolgáltatón teszteljen, amelyen repül.

## Hibaelhárítás

- A drón nem válaszol a pingre: [A VPN csatlakozik, de nem érhető el a drón](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/)
- A ping működik, nincs telemetria: [Nincs telemetria a földi állomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/)
- Ha a drónt később párosítja a Fleet Managerrel, és a **A meglévő VPN lecserélése a Fleet Manager hálózatára** lehetőséget választja, a drón kilép a tailnetjéből, és a szervezet hálózatához csatlakozik.

Source: https://docs.uavmatrix.com/hu/guides/remote-access-tailscale/
