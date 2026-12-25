# Pripojenie pozemnej stanice

> Pripojte notebook s QGroundControl alebo Mission Planner k VPN vašej organizácie jedným príkazom Tailscale a začnite prijímať video a telemetriu dronu.

Pozemná stanica (GCS) je notebook alebo počítač, na ktorom pilot používa QGroundControl, Mission Planner alebo podobný program. Aby cez Fleet Manager prijímal video a telemetriu dronu, pripojí sa k súkromnej VPN vašej organizácie. Potom rozhodnete, ktoré drony budú streamovať do nej, pomocou [priradení streamov](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/).

Pripojenie jednej pozemnej stanice trvá asi päť minút.

## Skôr než začnete

- **Rola Vlastník alebo Správca.** Pozorovatelia vidia stránku **Sieť**, ale nevidia autentifikačný kľúč ani príkaz na pripojenie a nemôžu zapnúť VPN ani nastavovať zariadenia. Uvidia text *Požiadajte vlastníka alebo správcu tejto organizácie, aby pripojil nové zariadenie k VPN.*
- **Zapnutá VPN** pre organizáciu. Ak stránka **Sieť** zobrazuje **Zapnúť sieť VPN**, najprv ju vyberte. Pozri [Sieť a VPN](https://docs.uavmatrix.com/sk/fleet-manager/network/).
- **Správcovské práva na počítači pozemnej stanice**, aby ste mohli nainštalovať Tailscale a spustiť jeden príkaz.
- Aspoň jeden dron [spárovaný](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/) a pripojený k VPN.

> **Fleet Manager prevádzkuje vlastný server VPN**
>
> Sieť organizácie používa klienta Tailscale, ale riadiaci server patrí službe Fleet Manager, nie účtu na tailscale.com. Nemusíte sa registrovať v službe Tailscale. Ak je počítač už v inej sieti Tailscale, príkaz nižšie ho presunie do siete vašej organizácie.

## Pripojenie pozemnej stanice k VPN

1. **Nainštalujte Tailscale** na pozemnú stanicu z [tailscale.com/download](https://tailscale.com/download) (Windows, macOS alebo Linux).

2. **Skopírujte príkaz na pripojenie.** Vo Fleet Manageri otvorte **Sieť**, zostaňte na karte **Zariadenia** a nájdite **Pripojiť zariadenie**. V časti **Príkaz na pripojenie GCS** skopírujte príkaz. Vyzerá takto:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Karta Pripojiť zariadenie s upozornením Iba počítač GCS a príkazom tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Sieť → Zariadenia → Pripojiť zariadenie s upozornením Iba počítač GCS a tlačidlom na kopírovanie pri príkaze (autentifikačný kľúč je rozmazaný).*

   > **Len pre pozemnú stanicu**
   >
   > Tento príkaz nevkladajte do UAVcast-Pro ani ho nespúšťajte na drone. Drony sa pripoja k VPN pri párovaní alebo pomocou **Odoslať do dronu** na tej istej stránke.

3. **Spustite príkaz ako správca.**

   - Windows: otvorte **Terminal** alebo **PowerShell** cez **Spustiť ako správca** a vložte príkaz.
   - macOS a Linux: vložte ho do terminálu s predponou `sudo`.

   Keď príkaz skončí bez chyby, počítač je v sieti. `tailscale status` vypíše drony a ďalšie zariadenia, ktoré vidí.

4. **Nájdite počítač v zozname Pripojené zariadenia.** Späť vo Fleet Manageri sa počítač zobrazí v **Pripojené zariadenia** s názvom hostiteľa a adresou `100.x.y.z`. Ak sa do niekoľkých sekúnd nezobrazí, vyberte **Synchronizovať**. Nové zariadenie má typ **Neznámy** a banner oznamuje, koľko zariadení potrebuje nastavenie.

5. **Označte ho ako pozemnú stanicu.** V stĺpci **Typ** vyberte **Konfigurovať**. Vyberte **Riadiaca pozemná stanica (GCS)**, potom **Pokračovať** a **Dokončiť nastavenie**.

   ![Sprievodca nastavením zariadenia s otázkou Aký typ zariadenia je toto a vybratou Riadiacou pozemnou stanicou](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialóg Konfigurovať: Aký typ zariadenia je toto? s vybratou položkou Riadiaca pozemná stanica (GCS) pre notebook s názvom ops-laptop-03.*

Počítač teraz má odznak **GCS** a objaví sa v zozname **Pozemná stanica**, keď pridáte priradenie streamu.

> **Pomenujte pozemné stanice podľa osoby alebo funkcie**
>
> Vyberte **Premenovať** v ponuke akcií zariadenia (tlačidlo **⋯**) a dajte mu názov, napríklad „Terénny notebook – tím Sever“. V zoznamoch priradení sa v rozsiahlej flotile orientuje oveľa ľahšie.

## Začiatok prijímania dronu

1. Prejdite na **Sieť → Priradenia streamov** a vyberte **Pridať priradenie**.

2. Vyberte **Dron** a **Pozemnú stanicu**, potom vyberte **Vytvoriť priradenie**. Dron musí byť online.

3. Prečítajte si porty v stĺpci **Porty**, napríklad `5600 / 14550`.

4. Vo svojom riadiacom programe počúvajte na týchto portoch:

   - **QGroundControl:** telemetria na UDP 14550 sa pripojí automaticky. Pre video otvorte **Application Settings → Video** (v starších verziách pod **General**), nastavte **Source** na **UDP h.264 Video Stream** a UDP port na port videa z priradenia (**UDP URL** `0.0.0.0:<port>` v aktuálnych verziách). Pre ďalšie drony pridajte UDP spojenie na telemetrický port každého priradenia v **Application Settings → Comm Links**.
   - **Mission Planner:** v rozbaľovacej ponuke pripojenia vyberte **UDP**, kliknite na **Connect** a zadajte telemetrický port.

Viac podrobností, vrátane viacerých dronov na jednej pozemnej stanici: [Priradenia streamov](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/) a [Streamovanie na viac pozemných staníc](https://docs.uavmatrix.com/sk/guides/multiple-ground-stations/).

## Autentifikačný kľúč

Príkaz obsahuje opakovane použiteľný kľúč pre sieť vašej organizácie. Platí 90 dní a dá sa použiť na ľubovoľnom počte pozemných staníc. Vlastníci a správcovia môžu v karte **Pripojiť zariadenie** vybrať tlačidlo obnovenia a vytvoriť nový kľúč. Pozemné stanice, ktoré sa už pripojili, zostávajú pripojené. Ak karta zobrazuje **Nie je dostupný žiadny platný autentifikačný kľúč. Na pripojenie zariadení vygenerujte nový.**, kľúč vypršal. Vytvorte nový.

## Odstránenie pozemnej stanice

V **Sieť → Zariadenia** otvorte ponuku akcií zariadenia a vyberte **Odstrániť zariadenie**. Tým ho odstránite z VPN a vymažete jeho priradenia streamov. Ak ho neskôr chcete znova pripojiť, spustite príkaz na pripojenie znova.

## Riešenie problémov

- **Príkaz zlyhá alebo vyprší časový limit:** skontrolujte, či sa počítač dostane na `https://vpn-connect.uavmatrix.com` a či kľúč nevypršal.
- **Pozemná stanica je pripojená, ale nepríde telemetria ani video:** skontrolujte, či existuje priradenie, či sú **Video** a **Telemetria** zapnuté a či program pozemnej stanice počúva na portoch priradenia. Firewall systému Windows často blokuje prichádzajúcu UDP komunikáciu pre novú aplikáciu. Pozri [Žiadna telemetria v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/) a [Žiadne video v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/).
- **K dronu sa nedá dostať cez VPN:** pozri [VPN je pripojená, ale k dronu sa nedá dostať](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/
