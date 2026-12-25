# Připojení pozemní stanice

> Připojte notebook s QGroundControl nebo Mission Planner k VPN vaší organizace jedním příkazem Tailscale a začněte přijímat video a telemetrii dronu.

Pozemní stanice (GCS) je notebook nebo počítač, na kterém pilot spouští QGroundControl, Mission Planner nebo podobný program. Aby přes aplikaci Fleet Manager přijímala video a telemetrii dronu, připojí se k soukromé VPN vaší organizace. Potom rozhodnete, které drony na ni budou streamovat, pomocí [přiřazení streamů](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/).

Připojení jedné pozemní stanice zabere asi pět minut.

## Než začnete

- **Role Vlastník nebo Správce.** Pozorovatelé vidí stránku **Síť**, ale ověřovací klíč ani příkaz pro připojení neuvidí a nemohou zapnout VPN ani nastavovat zařízení. Zobrazí se jim *Požádejte vlastníka nebo správce této organizace, aby k VPN připojil nové zařízení.*
- **Zapnutá VPN** pro organizaci. Pokud stránka **Síť** zobrazuje **Zapnout síť VPN**, nejdřív ji vyberte. Viz [Síť a VPN](https://docs.uavmatrix.com/cs/fleet-manager/network/).
- **Administrátorská oprávnění** na počítači pozemní stanice, abyste mohli nainstalovat Tailscale a spustit jeden příkaz.
- Alespoň jeden dron [spárovaný](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/) a připojený k VPN.

> **Fleet Manager provozuje vlastní VPN server**
>
> Síť organizace používá klienta Tailscale, ale řídicí server aplikace Fleet Manager, ne účet na tailscale.com. Registrovat se u Tailscale nepotřebujete. Pokud je počítač už v jiné síti Tailscale, příkaz níže ho přesune do sítě vaší organizace.

## Připojení pozemní stanice k VPN

1. **Nainstalujte Tailscale** na pozemní stanici z [tailscale.com/download](https://tailscale.com/download) (Windows, macOS nebo Linux).

2. **Zkopírujte příkaz pro připojení.** V aplikaci Fleet Manager otevřete **Síť**, zůstaňte na záložce **Zařízení** a najděte **Připojit zařízení**. Pod **Příkaz pro připojení GCS** zkopírujte příkaz. Vypadá takto:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Karta Připojit zařízení s varováním pro počítač GCS a příkazem tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Síť → Zařízení → Připojit zařízení, s varováním pro počítač GCS a tlačítkem pro kopírování vedle příkazu (ověřovací klíč je rozmazaný).*

   > **Jen pro pozemní stanici**
   >
   > Tento příkaz nevkládejte do UAVcast-Pro a nespouštějte ho na dronu. Drony se připojují k VPN při párování, nebo pomocí **Odeslat do dronu** na téže stránce.

3. **Spusťte příkaz jako správce.**

   - Windows: otevřete **Terminál** nebo **PowerShell** pomocí **Spustit jako správce** a vložte příkaz.
   - macOS a Linux: vložte příkaz do terminálu s předponou `sudo`.

   Když příkaz doběhne bez chyby, je počítač v síti. `tailscale status` vypíše drony a další zařízení, která vidí.

4. **Najděte počítač v seznamu Připojená zařízení.** Zpátky v aplikaci Fleet Manager se počítač objeví v **Připojená zařízení** se svým názvem hostitele a adresou `100.x.y.z`. Pokud se do pár sekund neukáže, vyberte **Synchronizovat**. Nové zařízení má typ **Neznámý** a hlášení říká, kolik zařízení čeká na nastavení.

5. **Označte ho jako pozemní stanici.** Ve sloupci **Typ** vyberte **Nakonfigurovat**. Zvolte **Pozemní stanice (GCS)**, vyberte **Pokračovat** a potom **Dokončit nastavení**.

   ![Průvodce nastavením zařízení s otázkou, o jaký typ zařízení jde, a vybranou pozemní stanicí](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialog Nakonfigurovat: O jaký typ zařízení jde? S vybranou položkou Pozemní stanice (GCS) pro notebook s názvem ops-laptop-03.*

Počítač teď má štítek **GCS** a při přidávání přiřazení streamu se zobrazí v seznamu **Pozemní stanice**.

> **Pojmenujte pozemní stanice podle člověka nebo funkce**
>
> V nabídce akcí zařízení (tlačítko **⋯**) použijte **Přejmenovat** a dejte mu název, například „Terénní notebook – tým Sever“. Seznamy přiřazení se ve velké flotile čtou mnohem lépe.

## Začátek příjmu dronu

1. Přejděte na **Síť → Přiřazení streamů** a vyberte **Přidat přiřazení**.

2. Vyberte **Dron** a **Pozemní stanici**, potom zvolte **Vytvořit přiřazení**. Dron musí být online.

3. Porty si přečtěte ve sloupci **Porty**, například `5600 / 14550`.

4. Ve svém programu pro řízení pozemní stanice nastavte poslech na tyto porty:

   - **QGroundControl:** telemetrie na UDP 14550 se připojí automaticky. Pro video otevřete **Application Settings → Video** (v starších verzích pod **General**), nastavte **Source** na **UDP h.264 Video Stream** a jako port UDP zadejte video port přiřazení (v aktuálních verzích **UDP URL** `0.0.0.0:<port>`). Pro další drony přidejte UDP spojení na telemetrický port každého přiřazení v **Application Settings → Comm Links**.
   - **Mission Planner:** v rozbalovacím seznamu pro připojení vyberte **UDP**, zvolte **Connect** a zadejte port telemetrie.

Více podrobností, včetně více dronů na jedné pozemní stanici: [Přiřazení streamů](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/) a [Stream na více pozemních stanic](https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/).

## Ověřovací klíč

Příkaz obsahuje opakovaně použitelný klíč pro síť vaší organizace. Platí 90 dní a dá se použít na libovolném počtu pozemních stanic. Vlastníci a správci mohou v **Připojit zařízení** vybrat tlačítko obnovení a vytvořit nový klíč. Pozemní stanice, které se už připojily, zůstanou připojené. Pokud karta hlásí **Není k dispozici žádný platný ověřovací klíč. Pro připojení zařízení vygenerujte nový.**, klíč vypršel. Vytvořte nový.

## Odebrání pozemní stanice

Na **Síť → Zařízení** otevřete nabídku akcí zařízení a vyberte **Odebrat zařízení**. Tím ho odeberete z VPN a smažete jeho přiřazení streamů. Chcete-li ho později znovu připojit, spusťte příkaz pro připojení znovu.

## Řešení problémů

- **Příkaz selže nebo vyprší čas:** zkontrolujte, že počítač dosáhne na `https://vpn-connect.uavmatrix.com` a že klíč nevypršel.
- **Pozemní stanice je připojená, ale nejdou telemetrie ani video:** zkontrolujte, že existuje přiřazení, že jsou zapnuté **Video** a **Telemetrie** a že program pozemní stanice naslouchá na portech přiřazení. Brána firewall Windows často blokuje příchozí UDP pro novou aplikaci. Viz [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/) a [Žádné video v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/).
- **Dron nejde přes VPN dosáhnout:** viz [VPN je připojená, ale k dronu se nelze dostat](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/
