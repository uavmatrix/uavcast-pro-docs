# Pridanie prvého dronu

> Spárujte dron s UAVcast-Pro s vašou organizáciou vo Fleet Manager pomocou 8-miestneho párovacieho kódu a uvidíte ho živo na mape flotily.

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

5. **Potvrďte zariadenie.** Skontrolujte údaje, ktoré poslal UAVcast-Pro: **Názov**, **Názov hostiteľa**, **OS**, **Architektúra** a **Verzia UAVcast**. Uistite sa, že sa zhodujú s dronom pred vami, a potom vyberte **Dokončiť párovanie**.

   ![Krok Potvrďte zariadenie s názvom, názvom hostiteľa, OS, architektúrou a verziou UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Krok Potvrďte zariadenie: skontrolujte, či sa názov, názov hostiteľa, OS, architektúra a Verzia UAVcast zhodujú s dronom pred vami.*

6. **Pomenujte dron.** Zobrazí sa **Párovanie je dokončené!** s poľom **Názov UAV**. Zadajte názov, podľa ktorého ho tím spozná na mape, napríklad registračné číslo lietadla alebo „Prieskum-14“, a vyberte **Uložiť**. Názov sa synchronizuje s UAVcast-Pro, keď je dron online. Vyberte **Zobraziť UAV** a otvorte jeho stránku.

   ![Obrazovka Párovanie je dokončené s poľom Názov UAV a tlačidlom Zobraziť UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Párovanie je dokončené! s poľom Názov UAV upraveným na registračné číslo.*

Medzitým UAVcast-Pro, ktorý sa dopytuje každých 5 sekúnd, prijme certifikát dronu a nastavenia pripojenia. Jeho stránka Správa flotily sa prepne na **Pripojené**.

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

Párovanie nespúšťa žiadne streamy a Fleet Manager dron zobrazí na živej mape s telemetriou bez akéhokoľvek ďalšieho nastavovania. Ak chcete lietať zo softvéru pozemnej stanice na vlastnom počítači, pozrite si [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/): MavCraft sa pripojí cez direct link dronu a QGroundControl alebo Mission Planner cez vlastnú VPN dronu.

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

Opätovné spárovanie dronu do **tej istej** organizácie zachová jeho názov a históriu telemetrie a len obnoví certifikát. Potrebujete ho po výbere **Odpojiť od flotily** v UAVcast-Pro alebo keď Fleet Manager zobrazí **Treba znova spárovať**. Pozri [Opätovné spárovanie dronu](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/
