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

Ne. Fleet Manager už nemá vlastní VPN. Drony zobrazuje, mapuje a ovládá přes jejich šifrované spojení, bez jakéhokoli nastavení. Pro létání z MavCraftu se připojte přes přímé spojení dronu, které VPN nevyžaduje. Jen QGroundControl a Mission Planner potřebují síť k dronu, a pro ně použijete vlastní VPN dronu Tailscale nebo ZeroTier. Viz [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).

### Může jedna pozemní stanice přijímat více dronů?

Ano. V MavCraftu připojte každý dron pomocí jeho Connect ID. Pro QGroundControl nebo Mission Planner přes vlastní VPN přidejte v UAVcast-Pro cíl pro každý dron, každý s vlastními porty. Viz [Streamování na více pozemních stanic](https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/).

### Můžu používat vlastní síť ZeroTier nebo Tailscale?

Ano. Nastavte Tailscale nebo ZeroTier v UAVcast-Pro a Fleet Manager je nechá být. Párování už nemá krok VPN a Fleet Manager už nemá vlastní VPN, takže vaše vlastní síť je způsob, jak se QGroundControl nebo Mission Planner dostanou k dronu.

### Funguje to s ArduPilot a PX4?

Fleet Manager funguje s každou řídicí jednotkou MAVLink, se kterou UAVcast-Pro komunikuje, ať je to ArduPilot nebo PX4. Živá mapa, telemetrie, stav a terminál jsou stejné. Ovládací prvky letových režimů používají režimy ArduPilotu pro Copter, Plane, Rover a Sub a seznam příkazů mise odpovídá názvosloví ArduPilotu. U PX4 proto režimy měňte a mise plánujte z pozemní stanice.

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

Každý dron má vlastní klientský certifikát TLS, připojuje se k Fleet Manageru vlastním šifrovaným spojením a role jsou vynucovány na serveru. Viz [Zabezpečení a soukromí](https://docs.uavmatrix.com/cs/fleet-manager/security/).

Source: https://docs.uavmatrix.com/cs/fleet-manager/faq/
