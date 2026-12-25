# Pridanie prvého dronu

> Spárujte dron s UAVcast-Pro s vašou organizáciou vo Fleet Manager pomocou 8-miestneho párovacieho kódu, vyberte prístup cez VPN a uvidíte ho živo na mape flotily.

Párovanie spojí jeden dron s UAVcast-Pro s vašou organizáciou. Po spárovaní si dron udržiava spojenie s Fleet Managerom overené certifikátom a po reštarte alebo zmene siete sa znova pripojí sám. Každý dron párujete iba raz a trvá to asi dve minúty.

Pracujete v dvoch záložkách prehliadača: vo webovom rozhraní UAVcast-Pro na drone a vo Fleet Manageri. Nechajte obe otvorené.

## Skôr než začnete

- **UAVcast-Pro nainštalovaný s aktivovanou licenciou.** UAVcast-Pro bez nej nespustí párovanie a zobrazí **Nenašla sa žiadna platná licencia. Najprv aktivujte licenciu.** Pozri [Aktivácia licencie](https://docs.uavmatrix.com/sk/get-started/license-activation/).
- **Licenciu vlastní člen vašej organizácie.** Fleet Manager porovnáva e-mail vlastníka licencie v obchode UAVmatrix s e-mailmi vašich členov. Pozri [Licencie](https://docs.uavmatrix.com/sk/fleet-manager/licenses/).
- **Rola Vlastník alebo Správca** v organizácii. Pozorovatelia nevidia **Spárovať zariadenie**. Pozri [Roly a oprávnenia](https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/).
- **Internet na drone** cez Ethernet, Wi-Fi alebo mobilný modem s odchádzajúcim HTTPS (TCP 443) a otvoreným TCP **8883**. Port 8883 prenáša šifrované spojenie MQTT s Fleet Managerom.
- **Aktuálne vydanie UAVcast-Pro 6.** Párovanie sa spúšťa v **Správa → Správa flotily** v UAVcast-Pro. Armovanie, disarmovanie a predletová kalibrácia z Fleet Manager vyžadujú UAVcast-Pro 6.3.0_rc13 alebo novšiu verziu. Na starších dronoch ich Fleet Manager označí odznakom verzie.

## Spárovanie dronu

1. **Získajte párovací kód v UAVcast-Pro.** Otvorte webové rozhranie dronu. V bočnom paneli v časti **Správa** vyberte **Správa flotily** a potom **Pripojiť k Fleet Manager**. UAVcast-Pro zobrazí 8-miestny **Párovací kód**, odpočet **Vyprší o** a text **Čaká sa, kým Manager potvrdí párovanie...**

   ![Karta UAVcast-Pro Pripojiť k Fleet Manager s tlačidlom Pripojiť k Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Správa flotily pred párovaním. Po výbere Pripojiť k Fleet Manager sa zobrazí 8-miestny kód, odpočet Vyprší o a Čaká sa, kým Manager potvrdí párovanie...*

   > **Kód platí 5 minút**
   >
   > Ak odpočet dobehne skôr, než ho zadáte, znova vyberte **Pripojiť k Fleet Manager**. Vždy zadajte kód, ktorý je práve na obrazovke: UAVcast-Pro čaká len na svoj najnovší kód.

2. **Otvorte Spárovať zariadenie vo Fleet Manageri.** Prejdite na **Flotila** a vyberte **Spárovať zariadenie**. Otvorí sa sprievodca **Spárovať UAV**.

3. **Vyberte organizáciu.** V kroku **Organizácia** vyberte organizáciu, do ktorej má dron patriť, a vyberte **Pokračovať**. Zoznam obsahuje iba organizácie, kde ste Vlastník alebo Správca. Ak máte len jednu, Fleet Manager ju vyberie sám a tento krok preskočí.

4. **Zadajte kód.** V kroku **Párovací kód** zadajte 8 číslic a vyberte **Pokračovať**. Fleet Manager kód vyhľadá a prejde na **Potvrďte zariadenie**.

   ![Sprievodca Spárovať UAV v kroku Párovací kód so zadaným 8-miestnym kódom](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flotila → Spárovať zariadenie, krok Párovací kód, s ukazovateľom priebehu, kde je krok Organizácia dokončený.*

5. **Potvrďte zariadenie.** Skontrolujte údaje, ktoré poslal UAVcast-Pro: **Názov**, **Názov hostiteľa**, **OS**, **Architektúra** a **Verzia UAVcast**. Uistite sa, že sa zhodujú s dronom pred vami, a potom vyberte **Dokončiť párovanie**. Ak má vaša organizácia zapnutú VPN, tlačidlo sa volá **Pokračovať** a ďalší krok je VPN.

   ![Krok Potvrďte zariadenie s názvom, názvom hostiteľa, OS, architektúrou a verziou UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Krok Potvrďte zariadenie: skontrolujte, či sa názov, názov hostiteľa, OS, architektúra a Verzia UAVcast zhodujú s dronom pred vami.*

6. **Vyberte prístup cez VPN (iba ak je VPN zapnutá).** Krok **Pripojenie VPN** sa zobrazí, keď má organizácia [zapnutú VPN](https://docs.uavmatrix.com/sk/fleet-manager/network/). S VPN pozemné stanice v sieti vašej organizácie prijímajú video a telemetriu tohto dronu priamo, cez 4G, Wi-Fi alebo satelit, bez presmerovania portov.

   - **Zapnúť VPN pre toto UAV** je predvolene zaškrtnuté. UAVcast-Pro sa pripojí k VPN vašej organizácie hneď po spárovaní.
   - Ak je dron už v sieti Tailscale, Fleet Manager zobrazí **Zistené existujúce pripojenie VPN** so serverom a IP adresou danej siete. Políčko sa zmení na **Nahradiť existujúcu VPN sieťou Fleet Managera** a nie je zaškrtnuté. Zaškrtnite ho, iba ak chcete, aby dron opustil súčasnú sieť.

   Vyberte **Dokončiť párovanie**.

   ![Krok Pripojenie VPN so zaškrtnutým políčkom Zapnúť VPN pre toto UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Krok Pripojenie VPN s tromi výhodami a zaškrtnutým políčkom Zapnúť VPN pre toto UAV.*

   > **Nahradenie VPN môže ukončiť vašu reláciu SSH**
   >
   > Ak nahradíte existujúce pripojenie Tailscale a vaša aktuálna relácia SSH alebo prehliadača k dronu ide cez neho, relácia sa preruší. Pred pokračovaním sa k dronu pripojte cez lokálnu sieť, alebo sa potom pripojte cez jeho novú adresu VPN.

7. **Pomenujte dron.** Zobrazí sa **Párovanie je dokončené!** s poľom **Názov UAV**. Zadajte názov, podľa ktorého ho tím spozná na mape, napríklad registračné číslo lietadla alebo „Prieskum-14“, a vyberte **Uložiť**. Názov sa synchronizuje s UAVcast-Pro, keď je dron online. Vyberte **Zobraziť UAV** a otvorte jeho stránku.

   ![Obrazovka Párovanie je dokončené s poľom Názov UAV a tlačidlom Zobraziť UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Párovanie je dokončené! s poľom Názov UAV upraveným na registračné číslo.*

Medzitým UAVcast-Pro, ktorý sa dopytuje každých 5 sekúnd, prijme certifikát dronu a nastavenia pripojenia (a kľúč VPN, ak ste ho zvolili). Jeho stránka Správa flotily sa prepne na **Pripojené**.

## Kontrola pripojenia

Dron sa zobrazí v **Flotila** a na **Mapa flotily** do niekoľkých sekúnd. Jeho odznak zobrazuje:

| Odznak | Význam |
| --- | --- |
| **PÁROVANIE** | Fleet Manager vydal certifikát a čaká na prvý heartbeat dronu. |
| **ONLINE** | Dron je pripojený. UAVcast-Pro posiela heartbeat každých 5 sekúnd. |
| **OFFLINE** | 20 sekúnd nič neprišlo. Karta ukazuje, kedy bol dron naposledy videný. |

Ak odznak zostane na **PÁROVANIE** alebo sa zmení na **OFFLINE**, skontrolujte z dronu, či sa dostane na Fleet Manager na porte 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Riadok končiaci na `succeeded!` znamená, že port je otvorený. Čokoľvek iné ukazuje na firewall alebo operátora, ktorý port blokuje. Pozri [Dron je offline vo Fleet Manager](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/).

## Odoslanie videa a telemetrie do pozemnej stanice

Párovanie nespúšťa žiadne streamy. Ak chcete lietať z QGroundControl alebo Mission Planner, [pripojte pozemnú stanicu](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/) k VPN a pridajte [priradenie streamu](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/). Fleet Manager dá každému priradeniu vlastný blok portov (video, miesto pre kameru 2 a zvuk, a telemetriu), takže do jednej pozemnej stanice môže streamovať viac dronov naraz. Prvý dron používa predvolené 5600 a 14550; ostatné porty prečítajte v stĺpci **Porty** priradenia.

## Ak párovanie zlyhá

| Správa | Príčina a riešenie |
| --- | --- |
| **Neplatný párovací kód** | Taký kód neexistuje. Skontrolujte číslice alebo si v UAVcast-Pro vygenerujte nový kód. |
| **Platnosť tohto párovacieho kódu vypršala** | Uplynulo viac ako 5 minút. V UAVcast-Pro znova vyberte **Pripojiť k Fleet Manager**. |
| **Tento párovací kód už bol použitý** | Kód už bol použitý, vami alebo kolegom. Pred ďalším párovaním skontrolujte drone vo **Flotila**. |
| **Licenciu nevlastní žiadny člen tejto organizácie** | Licencia na drone patrí e-mailu, ktorý nie je členom. Pozvite túto osobu alebo požiadajte podporu, aby e-mail pridala k vášmu účtu. Pozri [Licencie](https://docs.uavmatrix.com/sk/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Platnosť licencie vypršala** / **Platba za licenciu bola vrátená** | Licencia na drone už nie je aktívna. Predĺžte ju alebo aktivujte inú licenciu v UAVcast-Pro. |
| **Toto UAV je už spárované s organizáciou** | Dron patrí inej organizácii. Najprv ho tam treba odstrániť. Pozri [Odstránenie alebo prevod dronu](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/). |
| **Príliš veľa pokusov. Počkajte minútu a skúste to znova.** | Viac ako 10 kontrol kódu alebo 5 pokusov o párovanie za minútu. Počkajte minútu. |

Ďalšie príčiny a kontroly: [Párovací kód je neplatný alebo vypršal](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/).

## Opätovné spárovanie toho istého dronu

Opätovné spárovanie dronu do **tej istej** organizácie zachová jeho názov, históriu telemetrie a priradenia streamov a len obnoví certifikát. Potrebujete ho po výbere **Odpojiť od flotily** v UAVcast-Pro alebo keď Fleet Manager zobrazí **Treba znova spárovať**. Pozri [Opätovné spárovanie dronu](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/
