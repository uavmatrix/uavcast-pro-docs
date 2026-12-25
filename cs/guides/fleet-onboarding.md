# Zprovoznění flotily dronů v aplikaci Fleet Manager

> Naplánujte licence a potom pojmenujte, spárujte a připojte 20 a více dronů UAVcast-Pro k aplikaci UAVmatrix Fleet Manager, s rolemi týmu, VPN organizace a přiřazením streamů.

Tento návod vás provede tím, jak najednou přivést flotilu, řekněme 20 dronů, do [aplikace UAVmatrix Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/). Jde o licence, pojmenování, párování, VPN organizace a propojení pozemních stanic s drony. Předpokládá, že každý dron už běží s UAVcast-Pro, má připojenou řídicí jednotku a přístup k internetu.

## 1. Plánování licencí

O tom, zda lze dron spárovat, rozhodují dvě pravidla:

- **Každý dron potřebuje aktivní licenci UAVcast-Pro** na svém zařízení. Jedna licence může pokrýt více dronů: počet **Povolená zařízení** udává počet míst. Pro 20 dronů potřebujete celkem 20 míst, rozdělených mezi jednu nebo více licencí.
- **Licenci musí vlastnit člen organizace**, do které párujete. Aplikace Fleet Manager porovnává e-mailovou adresu účtu, kterým se licence koupila, s e-mailovými adresami členů. Pokud se licence koupily pod jiným účtem, pozvěte tento účet do organizace, nebo požádejte podporu, aby k vašemu uživateli přidala e-mail, pod kterým se nakupovalo.

Zkontrolujte to před dnem párování: dron, jehož licence patří někomu mimo organizaci, se odmítne s hláškou **Licenci nevlastní žádný člen této organizace**.

## 2. Založení organizace a týmu

1. Přihlaste se na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) svým účtem uavmatrix.com a vytvořte organizaci. Viz [Založení organizace](https://docs.uavmatrix.com/cs/fleet-manager/set-up-organization/).
2. V části **Tým** pozvěte své lidi. Vlastníci a správci mohou párovat, ovládat a odebírat drony. Pozorovatelé mohou jen sledovat. Viz [Role a oprávnění](https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/).
3. Pokud máte hodně dronů, rozdělte práci párování mezi dva nebo tři správce. Každý uživatel může provést 5 párování za minutu. Tento limit brání hrubému hádání a zároveň zpomalí situaci, kdy jeden člověk páruje 20 dronů za sebou.

## 3. Pojmenování všech dronů před párováním

Název dronu v UAVcast-Pro se stane jeho názvem v aplikaci Fleet Manager. Dohodněte se na jednotném vzoru, například `SURVEY-01` … `SURVEY-20`, a rámy dronů podle něj označte.

Na každém dronu otevřete v UAVcast-Pro **Správa flotily** a vyplňte **Název zařízení**. Bez názvu se dron zobrazí pod svým hostname. Název můžete později změnit v aplikaci Fleet Manager.

## 4. Párování jednotlivých dronů

Postup opakujte u každého dronu. Při dvou oknech prohlížeče vedle sebe (UAVcast-Pro dronu a aplikace Fleet Manager) zabere každé párování asi minutu.

1. V UAVcast-Pro otevřete **Správa flotily** a stiskněte **Připojit k Fleet Manager**. Objeví se 8místný **Párovací kód**. Po 5 minutách vyprší.
2. V aplikaci Fleet Manager přejděte na **Flotila → Spárovat zařízení**.
3. Zvolte **Vyberte organizaci** a potom **Zadejte párovací kód**.
4. **Potvrzení zařízení**: zkontrolujte název, hostname, architekturu a verzi UAVcast, abyste spárovali skutečně ten dron, který chcete.
5. **Připojení VPN**: zaškrtněte **Zapnout VPN pro tento dron**, pokud se mají pozemní stanice k dronu dostávat přes VPN organizace. Pokud dron už používá Tailscale, volba **Nahradit stávající VPN sítí Fleet Manager** ho přesune do sítě organizace.
6. Stiskněte **Dokončit párování**. V UAVcast-Pro se **Připojení k Fleet** změní na **Připojeno**.

![Průvodce párováním v aplikaci Fleet Manager na kroku Potvrzení zařízení se jménem UAV, hostname, architekturou a verzí UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flotila → Spárovat zařízení, krok Potvrzení zařízení.*

Chyby a jejich význam: [Párovací kód je neplatný nebo vypršel](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/). Celý průvodce popisuje [Spárování prvního UAV](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/).

## 5. Kontrola flotily

Otevřete **Flotila**. Každý dron by měl být v seznamu online. Na **Mapa flotily** se každý dron objeví na své poloze GPS, jakmile jeho řídicí jednotka zachytí GPS fix. Dron, který ukazuje **Offline**, se 20 sekund neohlásil: viz [Dron je v aplikaci Fleet Manager offline](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/).

## 6. Připojení pozemních stanic

1. Přejděte na **Síť** a pokud VPN organizace ještě není zapnutá, stiskněte **Zapnout síť VPN**.
2. Stiskněte **Připojit zařízení**, zvolte **Pozemní stanice (GCS)** a zkopírujte **Příkaz pro připojení GCS**. Spusťte ho v terminálu **na notebooku pozemní stanice**, na kterém je nainstalovaný Tailscale. Nevkládejte ho do UAVcast-Pro.
3. Notebook se objeví v **Pozemní stanice**, jakmile se připojí.
4. V části **Přiřazení streamů** stiskněte **Přidat přiřazení streamu** a propojte každý dron s pozemní stanicí, která ho má přijímat. Dron musí být online, protože mu aplikace Fleet Manager posílá cíl.
5. Každé přiřazení dostane na dané pozemní stanici vlastní blok portů. První dron používá výchozí hodnoty, 5600 (video) a 14550 (telemetrie), a každý další dron dostane další volný blok. Nastavte software pozemní stanice podle portů zobrazených u každého přiřazení.

![Stránka Síť v aplikaci Fleet Manager s přiřazeními streamů, která spojují několik dronů s jednou pozemní stanicí s automaticky přidělenými porty](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Síť → Přiřazení streamů: každé přiřazení ukazuje pozemní stanici a její video a telemetrické porty.*

Podrobnosti: [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/) a [Přiřazení streamů](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/).

> **Dvojitý stream a zvuk**
>
> Každé přiřazení dostane na pozemní stanici vlastní blok portů. Je v něm místo pro druhou kameru dronu a zvuk za jeho video portem, takže více dronů může sdílet jednu pozemní stanici.

## 7. Každodenní provoz

- **Nutné nové párování**: když aplikace Fleet Manager zobrazí tento štítek, spárujte dron znovu jednou z UAVcast-Pro. Dron si zachová název i historii. Viz [Odebrání nebo předání UAV](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/).
- **Výměna SD karty nebo desky dronu** sama o sobě nic neuvolní. Na kterémkoli dronu, který používá stejnou licenci, zrušte registraci starého zařízení v **Aplikace → Správa licencí → Aktivovaná zařízení** a pak spárujte nové.
- **Vzdálená práce s dronem**: stránka podrobností UAV v aplikaci Fleet Manager má terminál, logy a akce, například restart. Viz [Podrobnosti UAV](https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/cs/guides/fleet-onboarding/
