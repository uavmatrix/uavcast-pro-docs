# Časté dotazy k aplikaci Fleet Manager

> Odpovědi na časté dotazy k aplikaci Fleet Manager: limity dronů, licence, VPN, pozemní stanice, ArduPilot a PX4, uchovávání dat a přesun dronů.

### Co potřebuji k používání aplikace Fleet Manager?

Účet UAVmatrix a drony s aktivovanou licencí UAVcast-Pro. Licenci každého dronu musí vlastnit člen vaší organizace. Viz [Licence a místa](https://docs.uavmatrix.com/cs/fleet-manager/licenses/).

### Stojí aplikace Fleet Manager něco navíc?

Ne. Fleet Manager je součástí vaší licence UAVcast-Pro. Žádné samostatné předplatné neexistuje a členové týmu jsou zdarma.

### Kolik dronů můžu spravovat?

Samotná aplikace Fleet Manager nestanovuje žádný limit. Každý dron potřebuje vlastní aktivaci licence UAVcast-Pro, takže počet dronů odpovídá licencím a místům pro zařízení, které vlastníte.

### Potřebují členové týmu licenci?

Ne. Pozvěte tolik správců a pozorovatelů, kolik potřebujete. Viz [Pozvání týmu](https://docs.uavmatrix.com/cs/fleet-manager/team/).

### Jaké role existují?

**Vlastník**, **Správce** a **Pozorovatel**. Role „Člen“ neexistuje. Viz [Role a oprávnění](https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/).

### Odkud se bere párovací kód?

Z dronu. V UAVcast-Pro otevřete **Správa flotily → Připojit k Fleet Manager**. Zobrazí se osmimístný kód, který platí 5 minut. Zadáte ho v aplikaci Fleet Manager v **Flotila → Spárovat zařízení**. Viz [Přidání prvního dronu](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/).

### Funguje Fleet Manager přes 4G/LTE?

Ano. Dron se připojuje směrem ven k aplikaci Fleet Manager na TCP 8883, takže funguje i za NAT operátora bez veřejné IP adresy. Operátor nesmí port 8883 blokovat.

### Potřebuji VPN?

Jen pro odesílání videa a telemetrie z dronů na pozemní stanice přes Fleet Manager. Mapa, telemetrie, příkazy, mise, terminál a vzdálený přístup k UAVcast-Pro fungují bez ní. Viz [Síť a VPN](https://docs.uavmatrix.com/cs/fleet-manager/network/).

### Může jedna pozemní stanice přijímat více dronů?

Ano. Každé [přiřazení streamu](https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/) dostane na dané pozemní stanici vlastní blok portů, s místem pro druhou kameru a zvuk. První dron používá 5600 / 14550.

### Můžu dál používat vlastní síť ZeroTier nebo Tailscale?

Ano, pokud nepotřebujete přiřazení streamů aplikace Fleet Manager. Při párování můžete VPN odmítnout. Pokud ji přijmete, dron, který je už v síti Tailscale, se přesune do sítě vaší organizace. Dron v síti ZeroTier si ponechá svou síť ZeroTier a připojí se k síti organizace vedle ní. ZeroTier se opustí až ve chvíli, kdy dron odpárujete.

### Funguje to s ArduPilot a PX4?

Fleet Manager funguje s každou řídicí jednotkou MAVLink, se kterou UAVcast-Pro komunikuje, ať je to ArduPilot nebo PX4. Živá mapa, telemetrie, stav, terminál a přiřazení streamů jsou stejné. Ovládací prvky letových režimů používají režimy ArduPilotu pro Copter, Plane, Rover a Sub a seznam příkazů mise odpovídá názvosloví ArduPilotu. U PX4 proto režimy měňte a mise plánujte z pozemní stanice.

### Můžu dron řídit jen z aplikace Fleet Manager?

Fleet Manager umí měnit režimy, armovat a spouštět, pozastavovat a zastavovat mise. Není určený pro ruční řízení pákami. Vždy nechte řízení v rukou pilota s pozemní stanicí nebo dálkovým ovladačem a dodržujte místní předpisy.

### Jak dlouho se uchovává historie letů?

Ve výchozím nastavení až 1 rok. Vlastníci a správci ji mohou zkrátit na 7, 14, 30, 60 nebo 90 dní, případně na 6 měsíců. Viz [Historie letů](https://docs.uavmatrix.com/cs/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Můžu exportovat záznamy letů?

Zatím ne. Fleet Manager přehrává lety na mapě, ale soubory neexportuje a `.tlog`, DataFlash ani video neukládá.

### Posílá Fleet Manager upozornění e-mailem?

Zatím ne. Stav se zobrazuje živě na mapě, v seznamu flotily a na stránkách dronů. Viz [Stavové indikátory a upozornění](https://docs.uavmatrix.com/cs/fleet-manager/alerts-and-status/).

### Co se stane, když dron ztratí spojení?

Po 20 sekundách bez dat se zobrazí jako **OFFLINE** a když se spojení obnoví, připojí se znovu sám. Co letadlo udělá, rozhodují vlastní failsafe řídicí jednotky. Fleet Manager při ztrátě spojení nevydává žádné příkazy.

### Jak přesunu dron do jiné organizace?

Odeberte ho z aktuální organizace (tím se smaže jeho historie v ní) a pak ho spárujte s novou. Viz [Odebrání nebo přesun dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/).

### Licence jsem koupil s jiným e-mailem. Co teď?

Pozvěte tento e-mail do organizace, nebo požádejte podporu, aby ho přidala na váš účet jako další e-mail pro licence. Viz [Licence koupené s jiným e-mailem](https://docs.uavmatrix.com/cs/fleet-manager/licenses/#licenses-bought-with-another-email).

### Existuje mobilní aplikace?

V prohlížeči je k dispozici [odlehčené zobrazení](https://docs.uavmatrix.com/cs/fleet-manager/lite-view/) vhodné pro telefon.

### Jsou moje data v bezpečí?

Každý dron má vlastní klientský certifikát TLS, každá organizace má vlastní šifrovanou VPN a role jsou vynucovány na serveru. Viz [Zabezpečení a soukromí](https://docs.uavmatrix.com/cs/fleet-manager/security/).

Source: https://docs.uavmatrix.com/cs/fleet-manager/faq/
