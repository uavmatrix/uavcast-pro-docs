# Přidání prvního dronu

> Spárujte dron s UAVcast-Pro s vaší organizací v aplikaci Fleet Manager pomocí osmimístného párovacího kódu, vyberte přístup přes VPN a sledujte dron živě na mapě flotily.

Párování propojí jeden dron s UAVcast-Pro s vaší organizací. Po spárování dron udržuje spojení s Fleet Manager ověřené certifikátem a po restartu nebo změně sítě se připojí znovu sám. Každý dron párujete jen jednou a zabere to asi dvě minuty.

Budete pracovat ve dvou záložkách prohlížeče: webové rozhraní UAVcast-Pro na dronu a aplikace Fleet Manager. Nechte obě otevřené.

## Než začnete

- **UAVcast-Pro nainstalovaný s aktivovanou licencí.** Bez ní UAVcast-Pro párování nespustí a zobrazí **Nebyla nalezena platná licence. Nejprve aktivujte licenci.** Viz [Aktivace licence](https://docs.uavmatrix.com/cs/get-started/license-activation/).
- **Licenci vlastní člen vaší organizace.** Fleet Manager porovnává e-mail vlastníka licence v UAVmatrix Store s e-maily vašich členů. Viz [Licence](https://docs.uavmatrix.com/cs/fleet-manager/licenses/).
- **Role Vlastník nebo Správce** v organizaci. Pozorovatelé nevidí **Spárovat zařízení**. Viz [Role a oprávnění](https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/).
- **Internet na dronu** přes ethernet, Wi-Fi nebo mobilní modem, s povoleným odchozím HTTPS (TCP 443) a TCP **8883**. Port 8883 přenáší šifrované spojení MQTT do aplikace Fleet Manager.
- **Aktuální vydání UAVcast-Pro 6.** Párování začíná v **Správa → Správa flotily** v UAVcast-Pro. Armování, odarmování a předletová kalibrace z aplikace Fleet Manager vyžadují UAVcast-Pro 6.3.0_rc13 nebo novější; Fleet Manager u starších dronů u nich zobrazí štítek verze.

## Spárování dronu

1. **Získejte párovací kód v UAVcast-Pro.** Otevřete webové rozhraní dronu. V postranním panelu v části **Správa** vyberte **Správa flotily** a potom **Připojit k Fleet Manager**. UAVcast-Pro zobrazí osmimístný **Párovací kód**, odpočet **Platnost vyprší za** a **Čeká se, až Manager potvrdí spárování...**

   ![Karta UAVcast-Pro Připojit k Fleet Manager s tlačítkem Připojit k Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Správa flotily před párováním. Po výběru Připojit k Fleet Manager se zobrazí osmimístný kód, odpočet Platnost vyprší za a Čeká se, až Manager potvrdí spárování...*

   > **Kód platí 5 minut**
   >
   > Pokud odpočet doběhne dřív, než kód zadáte, vyberte znovu **Připojit k Fleet Manager**. Vždy zadejte kód, který je právě na obrazovce. UAVcast-Pro čeká jen na nejnovější kód.

2. **Otevřete Spárovat zařízení v aplikaci Fleet Manager.** Přejděte na **Flotila** a vyberte **Spárovat zařízení**. Otevře se průvodce **Spárovat dron**.

3. **Vyberte organizaci.** V kroku **Organizace** vyberte organizaci, do které má dron patřit, a vyberte **Pokračovat**. Seznam ukazuje jen organizace, ve kterých jste vlastník nebo správce. Pokud máte jen jednu, Fleet Manager ji vybere sám a tento krok přeskočí.

4. **Zadejte kód.** V kroku **Párovací kód** napište osm číslic a vyberte **Pokračovat**. Fleet Manager kód ověří a přejde na **Potvrzení zařízení**.

   ![Průvodce Spárovat dron v kroku Párovací kód s osmimístným kódem](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flotila → Spárovat zařízení, krok Párovací kód, s ukazatelem postupu, kde je Organizace dokončena.*

5. **Potvrďte zařízení.** Zkontrolujte údaje, které UAVcast-Pro odeslal: **Název**, **Název hostitele**, **OS**, **Architektura** a **Verze UAVcast**. Ujistěte se, že odpovídají dronu, který máte před sebou, a potom vyberte **Dokončit párování**. Pokud má vaše organizace zapnutou VPN, tlačítko se jmenuje **Pokračovat** a dalším krokem je VPN.

   ![Krok Potvrzení zařízení se seznamem názvu, názvu hostitele, OS, architektury a verze UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Krok Potvrzení zařízení: zkontrolujte, že název, název hostitele, OS, architektura a Verze UAVcast odpovídají dronu, který máte před sebou.*

6. **Vyberte přístup přes VPN (jen pokud je VPN zapnutá).** Krok **Připojení VPN** se objeví, když má organizace [zapnutou VPN](https://docs.uavmatrix.com/cs/fleet-manager/network/). S VPN pozemní stanice v síti vaší organizace přijímají video a telemetrii tohoto dronu přímo, přes 4G, Wi-Fi nebo satelit, bez přesměrování portů.

   - **Zapnout VPN pro tento dron** je ve výchozím stavu zaškrtnuté. UAVcast-Pro se připojí k VPN vaší organizace hned po spárování.
   - Pokud je dron už v síti Tailscale, Fleet Manager zobrazí **Zjištěno existující připojení VPN** se serverem a IP adresou této sítě. Políčko se změní na **Nahradit stávající VPN sítí Fleet Manager** a nebude zaškrtnuté. Zaškrtněte ho, jen pokud chcete, aby dron opustil svou současnou síť.

   Vyberte **Dokončit párování**.

   ![Krok Připojení VPN se zaškrtnutým políčkem Zapnout VPN pro tento dron](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Krok Připojení VPN s výčtem tří výhod a zaškrtnutým políčkem Zapnout VPN pro tento dron.*

   > **Nahrazení VPN může ukončit vaši relaci SSH**
   >
   > Pokud nahradíte stávající připojení Tailscale a vaše současná relace SSH nebo v prohlížeči k dronu jde přes něj, relace se přeruší. Než budete pokračovat, připojte se k dronu přes místní síť, nebo pak použijte jeho novou adresu VPN.

7. **Pojmenujte dron.** Objeví se **Párování dokončeno!** s polem **Název dronu**. Napište název, podle kterého ho tým pozná na mapě, například registrační značku rámu nebo „Survey-14“, a vyberte **Uložit**. Název se po připojení dronu synchronizuje s UAVcast-Pro. Vyberte **Zobrazit dron**, otevřete jeho stránku.

   ![Obrazovka Párování dokončeno s polem Název dronu a tlačítkem Zobrazit dron](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Párování dokončeno! s polem Název dronu vyplněným registrační značkou.*

Mezitím UAVcast-Pro, který se ozývá každých 5 sekund, přijme certifikát a nastavení připojení dronu (a klíč VPN, pokud jste ji zvolili). Jeho stránka Správa flotily přepne na **Připojeno**.

## Kontrola spojení

Dron se během několika sekund objeví na stránkách **Flotila** a **Mapa flotily**. Jeho štítek ukazuje:

| Štítek | Co znamená |
| --- | --- |
| **PÁROVÁNÍ** | Fleet Manager vydal certifikát a čeká na první heartbeat dronu. |
| **ONLINE** | Dron je připojený. UAVcast-Pro posílá heartbeat každých 5 sekund. |
| **OFFLINE** | Nic se nepřijalo 20 sekund. Karta ukazuje, kdy byl dron naposledy viděn. |

Pokud štítek zůstane na **PÁROVÁNÍ**, nebo přejde do **OFFLINE**, ověřte z dronu, že dosáhne aplikace Fleet Manager na portu 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Řádek končící na `succeeded!` znamená, že port je otevřený. Cokoli jiného ukazuje na firewall nebo operátora, který port blokuje. Viz [Dron offline v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/).

## Odeslání videa a telemetrie na pozemní stanici

Párování nespustí žádné streamy. Chcete-li létat z QGroundControl nebo Mission Planner, [připojte pozemní stanici](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/) k VPN a přidejte [přiřazení streamu](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/). Fleet Manager dá každému přiřazení vlastní blok portů (video, místo pro kameru 2 a zvuk a telemetrie), takže na jednu pozemní stanici může najednou streamovat více dronů. První dron používá výchozí 5600 a 14550; ostatní porty si přečtěte ve sloupci **Porty** přiřazení.

## Pokud párování selže

| Hlášení | Příčina a náprava |
| --- | --- |
| **Neplatný párovací kód** | Takový kód neexistuje. Zkontrolujte číslice, nebo získejte nový kód v UAVcast-Pro. |
| **Platnost tohoto párovacího kódu vypršela** | Uplynulo víc než 5 minut. V UAVcast-Pro znovu vyberte **Připojit k Fleet Manager**. |
| **Tento párovací kód už byl použit** | Kód už někdo použil, vy nebo kolega. Před dalším párováním zkontrolujte dron v **Flotila**. |
| **Licenci nevlastní žádný člen této organizace** | Licence na dronu patří e-mailu, který není členem. Pozvěte tuto osobu, nebo požádejte podporu, aby e-mail přidala k vašemu účtu. Viz [Licence](https://docs.uavmatrix.com/cs/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Platnost licence vypršela** / **Peníze za licenci byly vráceny** | Licence na dronu už není aktivní. Prodlužte ji, nebo v UAVcast-Pro aktivujte jinou licenci. |
| **Tento dron je už spárován s organizací** | Dron patří jiné organizaci. Nejdřív ho tam musíte odebrat. Viz [Odebrání nebo přesun dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/). |
| **Příliš mnoho pokusů. Počkejte minutu a zkuste to znovu.** | Víc než 10 kontrol kódu nebo 5 pokusů o párování za minutu. Počkejte minutu. |

Další příčiny a kontroly: [Párovací kód je neplatný nebo vypršel](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/).

## Opětovné spárování stejného dronu

Opětovné spárování dronu se **stejnou** organizací zachová jeho název, historii telemetrie a přiřazení streamů a obnoví jen jeho certifikát. Potřebujete ho po výběru **Odpojit od Fleet** v UAVcast-Pro, nebo když Fleet Manager zobrazí **Nutné nové párování**. Viz [Znovu spárujte dron](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/
