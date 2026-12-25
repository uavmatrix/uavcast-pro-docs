# Vzdialený prístup cez Tailscale

> Pripojte sa k dronu cez LTE pomocou Tailscale a UAVcast-Pro bez presmerovania portov: prihlásenie cez URL alebo autentifikačný kľúč, notebook ako GCS a vypnutie expirácie kľúča.

Tailscale je VPN postavená na WireGuard. Ak ju váš tím už používa, je to najrýchlejší spôsob, ako sa dostať k dronu cez 4G: dron aj váš notebook sa pripoja do tej istej tailnet siete a komunikujú cez svoje adresy `100.x.y.z`.

Nemáte tailnet? VPN služby Fleet Manager, ktorá je súčasťou vašej licencie, robí to isté bez účtu Tailscale: pozrite si [Lietanie mimo vizuálneho dosahu cez 4G](https://docs.uavmatrix.com/sk/guides/bvlos-4g/) a [Zavedenie flotily](https://docs.uavmatrix.com/sk/guides/fleet-onboarding/).

**Potrebujete:** UAVcast-Pro s internetom na drone (Wi-Fi alebo modem), účet Tailscale a klienta Tailscale v notebooku.

## 1. Prihláste dron do Tailscale

1. V UAVcast-Pro otvorte **Virtuálna privátna sieť**.

2. Nastavte **Zapnúť VPN** na **Áno** a **Služby** na **Tailscale**.

3. Vyberte, ako sa prihlásiť:

   - **Webové prihlásenie**: stlačte **Vygenerovať prihlasovací odkaz**, potom **Overiť toto zariadenie** a prihláste sa svojím účtom Tailscale na stránke, ktorá sa otvorí.
   - **Autentifikačný kľúč**: v administračnej konzole Tailscale vytvorte autentifikačný kľúč, vložte ho do poľa **Autentifikačný kľúč**, voliteľne nastavte **Názov hostiteľa (voliteľné)** a stlačte **Pripojiť pomocou autentifikačného kľúča**. Použite to, keď nastavujete drony pre niekoho iného, alebo naraz veľa dronov.

4. Počkajte na **Pripojené**. Poznačte si **Adresa IPv4** (100.x.y.z).

![Stránka Virtuálna privátna sieť so zapnutým VPN, službou Tailscale, kartami Fleet Manager, Webové prihlásenie a Autentifikačný kľúč a informáciami o VPN zobrazujúcimi Nepripojené](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuálna privátna sieť so službou Tailscale ešte pred prihlásením dronu (Nepripojené). Po prihlásení sa v časti Informácie o VPN zobrazia údaje o pripojení.*

> **Vypnite expiráciu kľúča pre drony**
>
> Kľúče zariadení Tailscale expirujú a dron s expirovaným kľúčom vypadne z tailnetu, kým ho niekto znova neprihlási. Pole **Vyprší** ukazuje, kedy. V administračnej konzole Tailscale vypnite expiráciu kľúča pre drony, ktoré nasadzujete.

## 2. Pripojte notebook do rovnakej tailnet siete

Nainštalujte Tailscale do notebooku a prihláste sa rovnakým účtom alebo tailnetom. Spustite `tailscale status`: dron musí byť v zozname. Potom:

```bash
ping <drone tailscale ip>
```

Otvorte webové rozhranie dronu na adrese `http://<drone tailscale ip>/`.

## 3. Pošlite telemetriu a video do notebooku

1. V UAVcast-Pro prejdite na **Pozemné stanice** a stlačte **Pridať cieľ**.
2. V poli **Cieľová IP adresa alebo hostiteľ** zadajte Tailscale IPv4 adresu **notebooku** (na notebooku spustite `tailscale ip -4`).
3. Zapnite **Zapnúť telemetriu** a **Zapnúť video**.
4. Povoľte na firewalle notebooku prichádzajúce UDP 14550 a 5600. Windows často považuje adaptér Tailscale za verejnú sieť.

Otvorte QGroundControl alebo Mission Planner. Telemetria prichádza na UDP 14550 a video na UDP 5600.

## 4. Skontrolujte kvalitu spojenia

Pole **Relé** na stránke **Virtuálna privátna sieť** ukazuje, či premávka ide cez relé Tailscale. Cesta cez relé funguje, ale pridáva oneskorenie. Niektorí mobilní operátori neumožňujú priame spojenia, preto testujte u operátora, s ktorým budete lietať.

## Riešenie problémov

- Nefunguje ping na dron: [VPN je pripojená, ale k dronu sa nedá dostať](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/)
- Ping funguje, telemetria nie: [Žiadna telemetria v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/)
- Ak sa dron neskôr spáruje s Fleet Manager a zvolíte **Nahradiť existujúcu VPN sieťou Fleet Managera**, opustí váš tailnet a pripojí sa do siete organizácie.

Source: https://docs.uavmatrix.com/sk/guides/remote-access-tailscale/
